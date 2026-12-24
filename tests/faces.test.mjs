// The faces are files of the site: the two style sheets of Google and their files, as they were on 2026-12-23 (tests/front/outside/).
// The icon face holds only the icons of src/fonts/icons.txt. The name of an icon is text: one that is not in the face is drawn as its name.
// So the list must be the names in src/, also those that come from data. That the face really has each of them: the case "faces" of tests/front/.
import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import ts from "typescript";
import { source } from "./source.mjs";

const read = (file, how = "utf8") => readFileSync(new URL(`../${file}`, import.meta.url), how);
const list = read("src/fonts/icons.txt").split("\n").filter(Boolean);
const strings = (node) => ts.isStringLiteral(node) ? [node.text] : ts.isConditionalExpression(node) ? [strings(node.whenTrue), strings(node.whenFalse)].map((s) => s ?? [null]).flat() : [null];

/** The icons that the sources name: MI({name:"x"}), icon:"x", icon="x", and the second word of each row of CM. unknown: a name that comes from another place. */
export function icons(files) {
  const found = new Set(), unknown = [];
  for (const [name, text] of Object.entries(files)) {
    const file = ts.createSourceFile(name, name.endsWith(".json") ? `(${text})` : text, ts.ScriptTarget.ESNext, true, name.endsWith("x") ? ts.ScriptKind.JSX : ts.ScriptKind.JS);
    const take = (node, from) => { for (const s of strings(node)) if (s) found.add(s); else if (!from.test(node.getText())) unknown.push(`${name} line ${file.getLineAndCharacterOfPosition(node.pos).line + 1}: ${node.getText()}`); };
    (function visit(node) {
      if (ts.isCallExpression(node) && node.expression.getText() === "MI") {
        const prop = node.arguments[0]?.properties?.find((p) => p.name?.getText() === "name");
        if (prop?.initializer) take(prop.initializer, /^(\w+\.icon|cc\[1\])$/); // the property `icon` of an entry, and the row of CM, are read below
        else unknown.push(`${name}: ${node.getText().slice(0, 60)}`);
      } else if (ts.isPropertyAssignment(node) && /^["']?icon["']?$/.test(node.name.getText())) take(node.initializer, /^$/);
      else if (ts.isJsxAttribute(node) && node.name.getText() === "icon" && ts.isStringLiteral(node.initializer)) found.add(node.initializer.text);
      else if (ts.isVariableDeclaration(node) && node.name.getText() === "CM") for (const row of node.initializer.elements) take(row.elements[1], /^$/);
      ts.forEachChild(node, visit);
    })(file);
  }
  return { found: [...found].sort(), unknown };
}

const files = source(undefined, /\.(jsx?|json)$/);

test("each icon that the page names is in the icon face, and no other", () => {
  const { found, unknown } = icons(files);
  assert.deepEqual(unknown, [], "the name of an icon comes from a place that this test does not know");
  assert.deepEqual(found, [...list].sort(), "src/fonts/icons.txt is not the list of the icons in src/: get the face again with the new list (README, Faces)");
});

test("a new icon in the screens or in the data is found", () => {
  for (const [was, now] of [['name:"tune"', 'name:"zoom_in"'], ['["Wado-Ryū Drills","exercise"', '["Wado-Ryū Drills","zoom_in"'], [/"?icon"?: ?"hub"/, '"icon":"zoom_in"'], ['name:"tune"', "name:what"]]) {
    const file = Object.keys(files).find((f) => (was instanceof RegExp ? was.test(files[f]) : files[f].includes(was)));
    assert.ok(file, String(was));
    const { found, unknown } = icons({ ...files, [file]: files[file].replace(was, now) });
    assert.ok(found.includes("zoom_in") || unknown.length === 1, `${now} is not found`);
  }
});

test("the faces and their style sheets are those of Google, but for the address", () => {
  const theirs = readdirSync(new URL("front/outside/", import.meta.url)), ours = readdirSync(new URL("../src/fonts/", import.meta.url));
  assert.deepEqual(ours.sort(), theirs.sort());
  for (const f of theirs) if (f.endsWith(".css")) {
    assert.equal(read(`src/fonts/${f}`).replace(/url\([^)]*\)/g, "url()"), read(`tests/front/outside/${f}`).replace(/url\([^)]*\)/g, "url()"), f);
    const at = (css) => [...css.matchAll(/url\(([^)]*)\)/g)].map((m) => m[1].split("/").at(-1));
    if (f === "text.css") assert.deepEqual(at(read(`src/fonts/${f}`)), at(read(`tests/front/outside/${f}`)));
    for (const [, url] of read(`src/fonts/${f}`).matchAll(/url\(([^)]*)\)/g)) assert.ok(url.startsWith("./") && existsSync(new URL(url, new URL("../src/fonts/", import.meta.url))), `${f}: ${url}`);
  } else assert.ok(read(`src/fonts/${f}`, null).equals(read(`tests/front/outside/${f}`, null)), f);
});
