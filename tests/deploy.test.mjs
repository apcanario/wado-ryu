// What the deploy sends: the folder dist/, built from index.html and src/, and in it the files of the app alone.
// A wrong path in the workflow gives a green deploy of an empty or a far too large site, so this fails before it.
// dist/ is the built site: `npm test` builds it first.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import ts from "typescript";

const read = (file, how = "utf8") => readFileSync(new URL(`../${file}`, import.meta.url), how);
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
  const faces = readdirSync(new URL("../src/fonts/", import.meta.url)).filter((f) => f.endsWith(".woff2")).map((f) => `assets/${f}`);
  const pictures = readdirSync(new URL("../src/pictures/", import.meta.url), { recursive: true }).filter((f) => f.endsWith(".jpg")).map((f) => `assets/${f.split("/").pop()}`);
  assert.ok(pictures.length >= 167, "no pictures found: the search is broken");
  assert.deepEqual(dist.map(plain).sort(), [...faces, ...pictures, "assets/index.js", "index.html", "privacy.html", "sw.js", "tokens.css"].sort());
});

test("tokens.css stays at its address for a page of v75 in a cache", () => assert.equal(read("dist/tokens.css"), read("src/tokens.css")));

test("each file that the page asks of its own site is in dist/", () => {
  const html = read("dist/index.html").replace(/<!--[\s\S]*?-->/g, "");
  const own = [...html.matchAll(/<(?:link|script|img)\b[^>]*?\s(?:href|src)="(?!https?:|data:|#)([^"]+)"/g), ...html.matchAll(/url\((?!data:|https?:)["']?([^"')]+)/g)].map((m) => m[1]);
  assert.ok(own.length > 0, "no such file found: the search is broken");
  for (const file of own) assert.ok(existsSync(new URL(`../dist/${file.split("?")[0]}`, import.meta.url)), `${file} is not in dist/`);
});

test("the pages and their script name no outside host but YouTube, and that only as a link", () => {
  // Text in the libraries, never asked for: the names of XML, the page of React that explains an error, the comment of marked.
  const known = /^https?:\/\/(www\.w3\.org\/|reactjs\.org\/docs\/error-decoder|github\.com\/markedjs\/marked|www\.youtube\.com\/watch$|$)/;
  const hosts = dist.filter((f) => /\.(html|js|css)$/.test(f)).flatMap((f) => read(`dist/${f}`).match(/https?:\/\/[\w./-]*/g) ?? []);
  assert.deepEqual(hosts.filter((h) => !known.test(h)), []);
});

// The build does not make the worker older, and a phone that cannot read a new worker keeps the one before, with its old site, for every visit with no network.
test("the two workers hold no word that is newer than ES2019", () => {
  const older = (text) => ts.transpileModule(text, { compilerOptions: { target: ts.ScriptTarget.ES2019 } }).outputText, same = (text) => ts.transpileModule(text, { compilerOptions: { target: ts.ScriptTarget.ESNext } }).outputText;
  for (const f of ["dist/sw.js", "tools/way-back.js"]) assert.equal(older(read(f)), same(read(f)), f);
  assert.notEqual(older("a ??= b"), same("a ??= b"), "the search is broken");
});

test("the worker has each file of the site in its list, with the bytes that are there", () => {
  const worker = read("dist/sw.js"), files = JSON.parse(/const FILES = (\{[\s\S]*?\});/.exec(worker)[1]);
  assert.deepEqual(Object.keys(files).sort(), dist.filter((f) => f !== "sw.js" && f !== "tokens.css").map((f) => (f === "index.html" ? "./" : f)).sort());
  for (const [f, sum] of Object.entries(files)) assert.equal(sum, `sha256-${createHash("sha256").update(read(`dist/${f === "./" ? "index.html" : f}`, null)).digest("base64")}`, f);
  assert.match(worker, /'wado-ryu-', STORE = OURS \+ '[0-9a-f]{12}'/);
});
