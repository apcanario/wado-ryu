// The app pages (the .html files in the root) take their custom properties from tokens.css.
// A page without the link draws without colours and sizes and gives no error, so this fails instead.
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";

const root = new URL("../", import.meta.url);
const pages = readdirSync(root).filter((name) => name.endsWith(".html"));
const LINK = /<link\b(?=[^>]*\brel="stylesheet")(?=[^>]*\bhref="tokens\.css")[^>]*>/;

test("the root has a page and tokens.css", () => {
  assert.ok(pages.includes("index.html"));
  assert.ok(existsSync(new URL("tokens.css", root)));
});

for (const name of pages) {
  const html = readFileSync(new URL(name, root), "utf8").replace(/<!--[\s\S]*?-->/g, "");
  const head = html.slice(0, html.indexOf("</head>"));

  test(`${name} links tokens.css in the head, before its own styles`, () => {
    const link = head.search(LINK);
    assert.ok(link >= 0, `${name}: no <link rel="stylesheet" href="tokens.css"> in the head`);
    const style = head.indexOf("<style");
    assert.ok(style < 0 || link < style, `${name}: tokens.css must load before the first <style>`);
  });

  test(`${name} defines no custom property of its own`, () => {
    const styles = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map((m) => m[1]).join("\n");
    const defined = [...styles.replace(/\/\*[\s\S]*?\*\//g, "").matchAll(/(?<=[{;]\s*)--[\w-]+(?=\s*:)/g)].map((m) => m[0]);
    assert.deepEqual(defined, [], `${name}: these belong in design/tokens.json: ${defined.join(", ")}`);
  });
}
