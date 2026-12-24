// What the deploy sends: the folder site/, and in it the files of the app alone.
// A wrong path in the workflow gives a green deploy of an empty or a far too large site, so this fails before it.
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";

const read = (file) => readFileSync(new URL(`../${file}`, import.meta.url), "utf8");

test("the workflow uploads site/ and nothing else", () => {
  const uploads = read(".github/workflows/deploy.yml").split(/^ {6}- /m).filter((step) => /uses: actions\/upload-pages-artifact@/.test(step));
  assert.equal(uploads.length, 1);
  assert.equal(/^ {10}path: (.*)$/m.exec(uploads[0])?.[1], "site");
});

test("site/ holds the files of the app and no other", () => {
  assert.deepEqual(readdirSync(new URL("../site/", import.meta.url)).sort(), ["index.html", "tokens.css"]);
});

test("each file that the page asks of its own site is in site/", () => {
  const html = read("site/index.html").replace(/<!--[\s\S]*?-->/g, "");
  const own = [...html.matchAll(/<(?:link|script|img)\b[^>]*?\s(?:href|src)="(?!https?:|data:|#)([^"]+)"/g)].map((m) => m[1]);
  assert.ok(own.length > 0, "no such file found: the search is broken");
  for (const file of own) assert.ok(readdirSync(new URL("../site/", import.meta.url)).includes(file.split("?")[0]), `${file} is not in site/`);
});
