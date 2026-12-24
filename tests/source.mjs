// The source of the page as text, for the tests: each script and each content file of src/. A new file is in the list by itself.
import { readdirSync, readFileSync } from "node:fs";
import { join, sep } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = fileURLToPath(new URL("..", import.meta.url));
/** { "src/app.jsx": text }. root: the folder that holds src/. */
export function source(root = HERE, kind = /\.(jsx?|json|txt)$/) {
  const files = readdirSync(join(root, "src"), { recursive: true }).map((f) => `src/${f.split(sep).join("/")}`).filter((f) => kind.test(f)).sort();
  return Object.fromEntries(files.map((f) => [f, readFileSync(join(root, f), "utf8")]));
}
