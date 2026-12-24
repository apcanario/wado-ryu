// The page takes its custom properties from src/tokens.css, and the build changes nothing in its CSS.
// A page without the import draws without colours and sizes and gives no error, so this fails instead.
// dist/ is the built site: `npm test` builds it first.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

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

test("the page defines no custom property of its own", () => {
  const defined = [...source.join("\n").replace(/\/\*[\s\S]*?\*\//g, "").matchAll(/(?<=[{;]\s*)--[\w-]+(?=\s*:)/g)].map((m) => m[0]);
  assert.deepEqual(defined, [], `these belong in design/tokens.json: ${defined.join(", ")}`);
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
