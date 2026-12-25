// WCAG AA: each pair of a text colour and its ground has 4.5:1 or more, in dark and in light. The pairs are in design/tokens.json ("pairs").
// Not seen here: a literal colour, a gradient, a tint (-faint), and a text whose ground is set on another part of the page.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { source } from "./source.mjs";

const read = (file) => readFileSync(new URL(`../${file}`, import.meta.url), "utf8");
const css = read("src/tokens.css"), pairs = JSON.parse(read("design/tokens.json")).$extensions["com.apcanario.toolkit"].pairs;
/** The colours of one block of src/tokens.css. */
const block = (selector) => {
  const at = css.indexOf(`${selector} {`);
  assert.ok(at >= 0, `src/tokens.css has no ${selector}`);
  return Object.fromEntries([...css.slice(at, css.indexOf("}", at)).matchAll(/--([\w-]+): (#[0-9a-fA-F]{6});/g)].map((m) => [m[1], m[2]]));
};
const dark = block(":root"), light = { ...dark, ...block('[data-theme="light"]') };
const MODES = {
  dark, light,
  "dark, teal": { ...dark, ...block('html[data-accent="teal"]') }, "dark, gold": { ...dark, ...block('html[data-accent="gold"]') },
  "light, teal": { ...light, ...block('[data-theme="light"][data-accent="teal"], html[data-accent="teal"][data-theme="light"]') }, "light, gold": { ...light, ...block('[data-theme="light"][data-accent="gold"], html[data-accent="gold"][data-theme="light"]') },
};
const luminance = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)).reduce((sum, c, i) => sum + c * [0.2126, 0.7152, 0.0722][i], 0);
const ratio = (a, b) => { const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const low = (list, modes) => modes.flatMap((m) => list.map(({ fg, bg }) => ({ m, fg, bg, r: ratio(MODES[m][fg], MODES[m][bg]) })).filter((p) => !(p.r >= 4.5)).map((p) => `${p.m}: --${p.fg} on --${p.bg} is ${p.r.toFixed(2)}`));

test("the measure is that of WCAG", () => assert.deepEqual([ratio("#ffffff", "#000000").toFixed(2), ratio("#777777", "#ffffff").toFixed(2)], ["21.00", "4.48"]));

test("each pair of text and ground has 4.5:1 in dark and in light", () => {
  assert.ok(pairs.length >= 44, "pairs are gone from design/tokens.json");
  assert.deepEqual(low(pairs, ["dark", "light"]), []);
  assert.deepEqual(low([{ fg: "accent-ink", bg: "bg" }, { fg: "accent-ink", bg: "surface-bg" }], Object.keys(MODES)), []);
});

/** Each pair that one style names: in the CSS of the page, and in a style of a screen. */
export function named(html, app) {
  const styles = [...html.matchAll(/\{([^{}]*)\}/g), ...app.matchAll(/style=\{\{((?:[^{}]|\{[^{}]*\})*)\}\}/g)].map((m) => m[1]), out = new Set();
  for (const s of styles) {
    const bg = /background(?:-color|Color)?\s*:\s*"?var\(--([\w-]+)\)"?\s*(?:[,;!]|$)/.exec(s)?.[1], fg = /(?:^|[;,\s])color\s*:\s*"?var\(--([\w-]+)\)"?\s*(?:[,;!]|$)/.exec(s)?.[1];
    if (bg && fg) out.add(`${fg} on ${bg}`);
  }
  return [...out].sort();
}
test("each pair that a style of the page names is in the list", () => {
  const found = named(read("index.html"), Object.values(source(undefined, /\.jsx$/)).join("\n")), list = pairs.map((p) => `${p.fg} on ${p.bg}`);
  assert.ok(found.length >= 3, `only ${found.length} pairs found: the search is broken`);
  assert.deepEqual(found.filter((p) => !list.includes(p) && !/-faint$/.test(p)), [], "put these in the pairs of design/tokens.json");
});

// The token tools of the toolkit refuse a name that stands in two tiers, and a site that reads this file then loses its page of it (25 December 2026).
test("a token name stands in one tier, the same in every set", () => {
  const tiers = {};
  for (const set of Object.values(JSON.parse(read("design/tokens.json")).sets)) {
    for (const [tier, tokens] of Object.entries(set)) for (const name of Object.keys(tokens)) (tiers[name] ??= new Set()).add(tier);
  }
  assert.deepEqual(Object.keys(tiers).filter((name) => tiers[name].size > 1), []);
});
