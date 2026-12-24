// What the deploy sends: the folder dist/, built from index.html and src/, and in it the files of the app alone.
// A wrong path in the workflow gives a green deploy of an empty or a far too large site, so this fails before it.
// dist/ is the built site: `npm test` builds it first.
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";

const read = (file) => readFileSync(new URL(`../${file}`, import.meta.url), "utf8");
const dist = readdirSync(new URL("../dist/", import.meta.url), { recursive: true, withFileTypes: true }).filter((f) => f.isFile()).map((f) => `${f.parentPath}/${f.name}`.split("/dist/").at(-1).replace(/^\/+/, "")).sort();
const plain = (file) => file.replace(/-[\w-]{8}(\.\w+)$/, "$1");

test("the workflow builds the site, then uploads dist/ and nothing else", () => {
  const steps = read(".github/workflows/deploy.yml").split(/^ {6}- /m);
  const uploads = steps.filter((step) => /uses: actions\/upload-pages-artifact@/.test(step));
  assert.equal(uploads.length, 1);
  assert.equal(/^ {10}path: (.*)$/m.exec(uploads[0])?.[1], "dist");
  const build = steps.findIndex((step) => /^ {8}run: npm run build$/m.test(step));
  assert.ok(build > 0 && build < steps.indexOf(uploads[0]), "no step builds dist/ before the upload");
});

test("dist/ holds the files of the app and no other", () => {
  assert.deepEqual(dist.map(plain), ["assets/index.js", "index.html", "tokens.css"]);
});

test("tokens.css stays at its address for a page of v75 in a cache", () => assert.equal(read("dist/tokens.css"), read("src/tokens.css")));

test("each file that the page asks of its own site is in dist/", () => {
  const html = read("dist/index.html").replace(/<!--[\s\S]*?-->/g, "");
  const own = [...html.matchAll(/<(?:link|script|img)\b[^>]*?\s(?:href|src)="(?!https?:|data:|#)([^"]+)"/g), ...html.matchAll(/url\((?!data:|https?:)["']?([^"')]+)/g)].map((m) => m[1]);
  assert.ok(own.length > 0, "no such file found: the search is broken");
  for (const file of own) assert.ok(existsSync(new URL(`../dist/${file.split("?")[0]}`, import.meta.url)), `${file} is not in dist/`);
});
