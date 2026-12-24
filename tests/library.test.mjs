// The files of src/lib are those of apcanario/toolkit at the commit of src/lib/lock.json, byte for byte. A change goes there, and then `ui/take.py --into src/lib` takes it.
// The same as gate/adopt/taken.mjs of the toolkit.
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";

const dir = new URL("../src/lib/", import.meta.url), lock = JSON.parse(readFileSync(new URL("lock.json", dir), "utf8"));
const there = readdirSync(dir, { recursive: true, withFileTypes: true }).filter((f) => f.isFile()).map((f) => `${f.parentPath}/${f.name}`.split("/src/lib/").at(-1).replace(/^\/+/, "")).filter((f) => f !== "lock.json").sort();

test("the lock names the repo, one whole commit and its files", () => {
  assert.equal(lock.repo, "apcanario/toolkit");
  assert.match(lock.commit, /^[0-9a-f]{40}$/);
  assert.deepEqual(there, Object.keys(lock.files).sort());
  assert.ok(there.includes("core.js"));
});
test("each file is the one of the lock", () => {
  for (const [f, sum] of Object.entries(lock.files)) assert.equal(createHash("sha256").update(readFileSync(new URL(f, dir))).digest("hex"), sum, `src/lib/${f} was edited by hand: change it in ${lock.repo}`);
});
test("no look of the library comes in", () => assert.deepEqual(there.filter((f) => f.startsWith("look/")), []));
