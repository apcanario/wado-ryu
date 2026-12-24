// Every name the page's scripts use must be defined: by the scripts, by the browser, or by a library the page loads.
// A view that uses an undefined name draws a blank page and gives no build error, so this fails instead.
// It reads every inline script of every page in site/ (all views, opened or not) and asks TypeScript for unresolved names.
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import ts from "typescript";

const root = new URL("../site/", import.meta.url);
const pages = readdirSync(root).filter((name) => name.endsWith(".html"));

// Globals from the <script src> libraries. A new library needs its global here.
const LIBRARIES = { react: "React", "react-dom": "ReactDOM", "babel-standalone": "Babel", marked: "marked" };
// "Cannot find name" (with and without a suggestion), "cannot find namespace", shorthand property without a value.
const UNDEFINED_NAME = new Set([2304, 2552, 2503, 18004]);

export function undefinedNames(html) {
  const slim = html.replace(/<!--[\s\S]*?-->/g, (c) => c.replace(/[^\n]/g, " ")).replace(/(;base64,)[A-Za-z0-9+/=]+/g, "$1");
  const globals = Object.entries(LIBRARIES).filter(([lib]) => new RegExp(`<script[^>]+src="[^"]*/${lib}/`).test(slim)).map(([, name]) => name);
  let code = "";
  let lines = 0;
  for (const m of slim.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)) {
    const start = slim.slice(0, m.index).split("\n").length - 1;
    code += "\n".repeat(start - lines) + m[1] + ";";
    lines = start + m[1].split("\n").length - 1;
  }
  const files = { "/page.jsx": code, "/globals.d.ts": globals.map((name) => `declare var ${name}: any;`).join("\n") };
  const options = { allowJs: true, checkJs: true, noEmit: true, jsx: ts.JsxEmit.Preserve, target: ts.ScriptTarget.ESNext, lib: ["lib.esnext.d.ts", "lib.dom.d.ts"], types: [], strict: false };
  const host = ts.createCompilerHost(options);
  const read = host.getSourceFile.bind(host);
  host.getSourceFile = (name, ...rest) => (name in files ? ts.createSourceFile(name, files[name], options.target, true) : read(name, ...rest));
  host.fileExists = (name) => name in files || ts.sys.fileExists(name);
  const program = ts.createProgram(Object.keys(files), options, host);
  const source = program.getSourceFile("/page.jsx");
  const syntax = program.getSyntacticDiagnostics(source).map((d) => `line ${source.getLineAndCharacterOfPosition(d.start).line + 1}: ${ts.flattenDiagnosticMessageText(d.messageText, " ")}`);
  const names = program.getSemanticDiagnostics(source).filter((d) => UNDEFINED_NAME.has(d.code)).map((d) => `line ${source.getLineAndCharacterOfPosition(d.start).line + 1}: ${source.text.slice(d.start, d.start + d.length)}`);
  return { syntax, names };
}

// With no page there is no case below, and no case is a pass.
test("there is a page to read", () => assert.ok(pages.includes("index.html"), "site/ has no index.html"));

for (const name of pages) {
  const { syntax, names } = undefinedNames(readFileSync(new URL(name, root), "utf8"));
  test(`${name}: the scripts parse`, () => assert.deepEqual(syntax, []));
  test(`${name}: every name the scripts use is defined`, () => assert.deepEqual(names, [], `${name}: used and not defined: ${names.join("; ")}`));
}
