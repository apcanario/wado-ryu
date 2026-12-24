// The pictures are files since 24 December 2026: the same bytes as in the page of v75, each with its size in src/pictures.js.
// A wrong size moves the page when the picture comes, or draws it too wide, and gives no error, so this fails instead.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { source } from "./source.mjs";

const read = (file, how = "utf8") => readFileSync(new URL(`../${file}`, import.meta.url), how);
const files = readdirSync(new URL("../src/pictures/", import.meta.url), { recursive: true }).filter((f) => /\.\w+$/.test(f)).sort();
const code = read("src/pictures.js"), app = Object.values(source(undefined, /\.jsx$/)).join("\n");
const SIZES = new Function(`return ${/const SIZES = (\{[\s\S]*?\n\});/.exec(code)[1]}`)();
const table = Object.entries(SIZES).flatMap(([group, all]) => Object.entries(all).map(([key, size]) => [`${group}/${key}.jpg`, size.join("x")]));

/** Width and height, from the frame header of a JPEG. */
function size(jpg) {
  for (let i = 2; i < jpg.length; i += 2 + jpg.readUInt16BE(i + 2)) if (jpg[i + 1] >= 0xc0 && jpg[i + 1] <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(jpg[i + 1])) return `${jpg.readUInt16BE(i + 7)}x${jpg.readUInt16BE(i + 5)}`;
}

test("each picture has its size in src/pictures.js, and each size its picture", () => {
  assert.deepEqual(files.map((f) => [f, size(read(`src/pictures/${f}`, null))]), table.sort(([a], [b]) => (a < b ? -1 : 1)));
});

test("the 167 pictures of v75 have the same bytes, each at its old key", () => {
  const list = read("docs/plans/w0/pictures.txt").split("\n").slice(2).filter(Boolean).map((l) => /^(\w{16})  (\d+)  \S+  ([A-Z]+)_IMAGES?(?:\["(.+?)"\])?/.exec(l));
  assert.equal(list.length, 167);
  for (const [, sum, bytes, group, key] of list) {
    const file = read(`src/pictures/${group.toLowerCase()}/${key ?? "cornerstones"}.jpg`, null);
    assert.equal(`${createHash("sha256").update(file).digest("hex").slice(0, 16)} ${file.length}`, `${sum} ${bytes}`, `${group} ${key}`);
  }
});

test("no picture stands as text in a script or in the page, and each <img> takes its size and its address together", () => {
  for (const f of ["index.html", ...Object.keys(source()), ...readdirSync(new URL("../dist/assets/", import.meta.url)).filter((f) => f.endsWith(".js")).map((f) => `dist/assets/${f}`)]) assert.ok(!read(f).includes(";base64,"), f);
  const tags = app.match(/<img [^>]*/g);
  assert.ok(tags.length >= 9, "the search is broken");
  assert.deepEqual(tags.filter((t) => !/\{\.\.\.(\w+_IMAGES\[|c\.image\})/.test(t) || /\b(src|width|height)=/.test(t)), []);
});

test("the script of the page makes no address with import.meta: a phone that does not know it gets an empty page", () => {
  for (const f of readdirSync(new URL("../dist/assets/", import.meta.url)).filter((f) => f.endsWith(".js"))) assert.ok(!read(`dist/assets/${f}`).includes("import.meta"), f);
});
