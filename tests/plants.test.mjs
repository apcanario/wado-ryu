// Each planted fault of the front proof fits its place in the files of today. One that fits nowhere tests nothing, and `npm run front -- plant` says so only when a person runs it.
// Found on 25 December 2026: a change of the cards had taken the place of one of them away.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { PLANTS } from "./front/plants.mjs";
import { source } from "./source.mjs";

const read = (file) => readFileSync(new URL(`../${file}`, import.meta.url), "utf8");
const page = ["index.html", ...Object.keys(source())].map(read).join("\0");

test("each planted fault fits its place", () => {
  assert.ok(PLANTS.length >= 144, "planted faults are gone");
  const lost = [];
  // '/name' is a file of the built site: the proof looks for it itself
  for (const plant of PLANTS) for (const [file, how] of Object.entries(plant.files ?? {})) if (file[0] !== "/") {
    try { const text = file === "page" ? page : read(file); if (how(text) === text) throw new Error("it changes nothing"); } catch (e) { lost.push(`${plant.name}: ${e.message.slice(0, 160)}`); }
  }
  assert.deepEqual(lost, []);
});
