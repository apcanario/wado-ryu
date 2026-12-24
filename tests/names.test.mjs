// Every name that the scripts of the page use must be defined: in the file, by an import, or by the browser.
// A view that uses an undefined name draws a blank page and gives no build error, so this fails instead.
// And no `typeof X!=='undefined'` may be false by accident: 32 places of src/app.jsx ask that before they take the Portuguese text or a picture.
// A name that is not imported makes such a place quietly English, or empty, with no error (trap 1 of docs/plans/2026-12-23-refactor.md).
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const read = (file) => readFileSync(new URL(`../${file}`, import.meta.url), "utf8");
const root = fileURLToPath(new URL("..", import.meta.url));
const slim = (text) => text.replace(/(;base64,)[A-Za-z0-9+/=]+/g, "$1");
// "Cannot find name" (with and without a suggestion), "cannot find namespace", shorthand property without a value,
// a module that is not there, and a name that its module does not give out (with and without a suggestion).
const UNDEFINED_NAME = new Set([2304, 2552, 2503, 18004, 2307, 2305, 2724]);

/** What is wrong with the names of some scripts. files: { "src/app.jsx": text }. */
export function names(files) {
  const at = Object.fromEntries(Object.entries(files).map(([name, text]) => [root + name, slim(text)]));
  const options = { allowJs: true, checkJs: true, noEmit: true, jsx: ts.JsxEmit.Preserve, target: ts.ScriptTarget.ESNext, module: ts.ModuleKind.ESNext, moduleResolution: ts.ModuleResolutionKind.Bundler, lib: ["lib.esnext.d.ts", "lib.dom.d.ts"], types: [], strict: false };
  const host = ts.createCompilerHost(options);
  const source = host.getSourceFile.bind(host);
  host.getSourceFile = (name, ...rest) => (name in at ? ts.createSourceFile(name, at[name], options.target, true) : source(name, ...rest));
  host.fileExists = (name) => name in at || ts.sys.fileExists(name);
  const program = ts.createProgram(Object.keys(at), options, host);
  const checker = program.getTypeChecker();
  const out = { syntax: [], names: [], asked: [], lost: [] };
  for (const [name, path] of Object.keys(files).map((n) => [n, root + n])) {
    const file = program.getSourceFile(path);
    const line = (pos) => `${name} line ${file.getLineAndCharacterOfPosition(pos).line + 1}`;
    out.syntax.push(...program.getSyntacticDiagnostics(file).map((d) => `${line(d.start)}: ${ts.flattenDiagnosticMessageText(d.messageText, " ")}`));
    out.names.push(...program.getSemanticDiagnostics(file).filter((d) => UNDEFINED_NAME.has(d.code)).map((d) => `${line(d.start)}: ${file.text.slice(d.start, d.start + d.length)}`));
    (function visit(node) {
      if (ts.isBinaryExpression(node) && ts.isTypeOfExpression(node.left) && node.right.text === "undefined") {
        const what = node.left.expression;
        out.asked.push(what.getText());
        const symbol = ts.isIdentifier(what) && checker.getSymbolAtLocation(what);
        if (!symbol?.declarations?.length) out.lost.push(`${line(node.pos)}: ${what.getText()}`);
      }
      ts.forEachChild(node, visit);
    })(file);
  }
  return out;
}

/** The scripts that stand in a page itself, as one file. */
export function inline(html) {
  return [...html.replace(/<!--[\s\S]*?-->/g, "").matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)].map((m) => m[1]).join(";\n");
}

const files = { "src/data.js": read("src/data.js"), "src/app.jsx": read("src/app.jsx") };
const page = names(files);

test("the scripts parse", () => assert.deepEqual(page.syntax, []));
test("every name the scripts use is defined", () => assert.deepEqual(page.names, [], `used and not defined: ${page.names.join("; ")}`));
test("no typeof X!=='undefined' is false by accident", () => {
  assert.ok(page.asked.length >= 32, `only ${page.asked.length} such tests found: the search is broken`);
  assert.deepEqual(page.lost, [], `these names are not there, so the page shows English in Portuguese: ${page.lost.join("; ")}`);
});
test("the scripts in index.html parse, and their names are defined", () => {
  const code = inline(read("index.html"));
  assert.ok(code.includes("wrh-theme"), "no script found in index.html: the search is broken");
  const { syntax, names: lost } = names({ "inline.js": code });
  assert.deepEqual([...syntax, ...lost], []);
});

// The test must see the fault that it is for: three names at one time, because each run of the type checker takes seconds.
test("a name that is not imported is found", () => {
  const gone = ["KIHON_SECTIONS_PT", "KATA_IMAGES", "marked"];
  const app = files["src/app.jsx"].replace("import { marked } from 'marked';", "").replace(/\b(KIHON_SECTIONS_PT|KATA_IMAGES),/g, (all, name, at, text) => (at < text.indexOf("from './data.js'") ? "" : all));
  const { names: undefinedNames, lost } = names({ ...files, "src/app.jsx": app });
  for (const name of gone) {
    assert.ok(undefinedNames.some((l) => l.endsWith(`: ${name}`)), `${name}: not found as a name`);
    assert.ok(lost.some((l) => l.endsWith(`: ${name}`)), `${name}: not found as a typeof`);
  }
});
