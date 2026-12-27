// The page takes its custom properties from src/tokens.css, and the build changes nothing in its CSS.
// A page without the import draws without colours and sizes and gives no error, so this fails instead.
// dist/ is the built site: `npm test` builds it first.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import ts from "typescript";
import { source as files } from "./source.mjs";

const read = (file) => readFileSync(new URL(`../${file}`, import.meta.url), "utf8");
const bare = (text) => text.replace(/<!--[\s\S]*?-->/g, "");
const styles = (html) => [...bare(html).matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map((m) => m[1]);
const source = styles(read("index.html"));
const built = styles(read("dist/index.html"));
const IMPORT = /^@import "\.\/([^"]+)";\n/gm;

test("the first styles of the page begin with src/tokens.css", () => {
  const head = bare(read("index.html")).split("</head>")[0];
  assert.ok(head.includes('@import "./src/tokens.css";'), "index.html does not import src/tokens.css");
  assert.match(source[0].trimStart(), /^(@import "[^"]+";\n)*@import "\.\/src\/tokens\.css";\n/);
});

const DECLARED = /(?<=[{;}]\s*)--[\w-]+(?=\s*:)|(?<=@property\s+)--[\w-]+/g;
const inCss = (css) => css.replace(/\/\*[\s\S]*?\*\//g, "").match(DECLARED) ?? [];
/** In text that is no script: `style="--x: 1px"` of a tag, `"--x": "1px"` of data that a screen could put in a style, and a script in an attribute (onclick). */
const inText = (text) => [...bare(text).matchAll(/(?<![\w(-])(--\w[\w-]*)["']?\s*:|setProperty\(\s*["'`]?(--[\w-]*)|@property\s+(--[\w-]+)/g)].map((m) => m[1] ?? m[2] ?? m[3]);
/** In a script: each string that is the name of a custom property (the key of a style, setProperty, registerProperty, a name in a constant) or that declares one
 *  (cssText, setAttribute, a <style>). A name that is put together counts by its beginning, `--`. var(--x) reads and is free; so is what stands in the two calls that only read or take away.
 *  A name in a constant counts also when it is only read later: write it in the call. */
const READS = new Set(["getPropertyValue", "removeProperty"]);
function inScript(code) {
  const out = [];
  (function visit(node) {
    let up = node.parent; while (up && !ts.isCallExpression(up) && !ts.isFunctionLike(up)) up = up.parent;
    const call = up && ts.isCallExpression(up) && up.expression.name?.text;
    if (typeof node.text === "string" && node.kind >= ts.SyntaxKind.FirstLiteralToken && node.kind <= ts.SyntaxKind.LastTemplateToken && !READS.has(call)) {
      out.push(...[...node.text.matchAll(/(?<![\w(-])(--\w[\w-]*(?=["']?\s*:)|--[\w-]*$|(?<=@property\s+)--[\w-]+)/g)].map((m) => m[1]));
    }
    ts.forEachChild(node, visit);
  })(ts.createSourceFile("x.jsx", code, ts.ScriptTarget.ESNext, true, ts.ScriptKind.JSX));
  return out;
}
/** Every custom property that a file of the page sets by itself. files: { name: text }. */
export function sets(list) {
  const SCRIPT = /<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g, STYLE = /<style[^>]*>[\s\S]*?<\/style>/g;
  return Object.entries(list).flatMap(([name, text]) => {
    const html = bare(text);
    const found = /\.jsx?$/.test(name) ? inScript(text) : /\.css$/.test(name) ? inCss(text) : !/\.html$/.test(name) ? inText(text)
      : [...inCss(styles(html).join("\n")), ...[...html.matchAll(SCRIPT)].flatMap((m) => inScript(m[1])), ...inText(html.replace(SCRIPT, "").replace(STYLE, ""))];
    return found.map((property) => `${name}: ${property}`);
  });
}

test("the page defines no custom property of its own: in no style sheet, no style of a part and no script", () => {
  const all = { "index.html": read("index.html"), "privacy.html": read("privacy.html"), ...files(undefined, /\.(jsx?|json|txt|css)$/) };
  delete all["src/tokens.css"]; // the one place, built from design/tokens.json
  assert.ok(Object.keys(all).length > 60 && all["src/app.jsx"] && all["src/fonts/text.css"], "the search is broken");
  assert.deepEqual(sets(all), [], "these belong in design/tokens.json");
});

test("a custom property that is set inline is found, and one that is only read is not", () => {
  const PLANTED = {
    "a style": ["a.jsx", '<i style={{"--x":1,color:"red"}}/>'], "a computed key": ["a.jsx", 's={["--x"]:1}'], "setProperty": ["a.js", 'e.style.setProperty("--x","1px")'],
    "a name in a constant": ["a.js", 'const N="--x";e.style.setProperty(N,1)'], "a name put together": ["a.js", "e.style.setProperty(`--x-${n}`,1)"], "a name put together with +": ["a.js", 'e.style.setProperty("--"+n,1)'],
    "cssText": ["a.js", 'e.style.cssText="color:red;--x:1px"'], "setAttribute": ["a.js", "e.setAttribute('style','--x: 1px')"], "a style sheet in a screen": ["a.jsx", "<style>{`.a{--x:1px}`}</style>"], "markup as text": ["a.js", `e.innerHTML='<i style="--x:1px">'`], "registerProperty": ["a.js", "CSS.registerProperty({name:'--x',inherits:true})"],
    "a style attribute of index.html": ["i.html", '<div id="root" style="color:red;--x:1px"></div>'], "a style block": ["i.html", "<style>.a{--x:1px}</style>"], "a script of index.html": ["i.html", "<script>b.style.setProperty('--x',1)</script>"],
    "a text of the content": ["a.txt", '<p style="--x:1px">a</p>'], "a value of the content": ["a.json", '{"style":{"--x":"1px"}}'], "a style sheet": ["a.css", ".a{color:red;--x:1px}"],
    "after a rule in a rule": ["a.css", ".a{.b{color:red}--x:1px}"], "@property": ["a.css", '@property --x{syntax:"*";inherits:true;initial-value:1px}'], "@property in a screen": ["a.jsx", "<style>{`@property --x{inherits:true}`}</style>"],
    "a script in an attribute": ["i.html", `<body onload="this.style.setProperty('--x',1)">`], "a script in an attribute of a text": ["a.txt", `<i onclick="this.style.setProperty('--x',1)">a</i>`],
  };
  for (const [what, [name, text]] of Object.entries(PLANTED)) assert.equal(sets({ [name]: text }).length, 1, `${what}: ${text}`);
  const FREE = { "a.jsx": '<i style={{color:"var(--x)",border:"1px solid var(--x)",n:a--,m:"a -- b: c"}}/>', "b.js": 'getComputedStyle(e).getPropertyValue("--x");e.style.removeProperty("--x");s.getPropertyValue(l?"--a":"--b");s.getPropertyValue("--"+n);s.getPropertyValue(`--${n}`)', "c.txt": "<!-- --x: 1 -->| a |\n| ---: |\n<i style=\"color:var(--x)\">", "d.css": "/* {--x:1} */.a{color:var(--x)}" };
  assert.deepEqual(sets(FREE), []);
});

test("the CSS of the built page is the CSS as written, in its order", () => {
  const plain = (css) => css.replace(/\s+/g, " ").trim();
  assert.equal(built.length, source.length);
  source.forEach((css, i) => assert.ok(plain(built[i]).endsWith(plain(css.replace(IMPORT, ""))), `style ${i + 1} is not as written`));
  const tokens = plain(read("src/tokens.css").replace(/\/\*[\s\S]*?\*\//g, ""));
  assert.ok(plain(built[0].replace(/\/\*[\s\S]*?\*\//g, "")).includes(tokens), "the values of tokens.css are not in the page");
  assert.ok(!/@import/.test(built.join("")), "an @import is left: it asks for a file");
});

test("no -webkit- declaration is lost in the build", () => {
  const prefixed = (css) => css.flatMap((c) => c.match(/-webkit-[\w-]+\s*:\s*[^;}]+/g) ?? []).map((d) => d.replace(/\s+/g, " ")).sort();
  const written = source.flatMap((css) => [css, ...[...css.matchAll(IMPORT)].map((m) => read(m[1]))]);
  assert.ok(prefixed(written).length >= 10, "the search is broken");
  assert.deepEqual(prefixed(built), prefixed(written));
});
