// Opens every view of the page in a browser: every route of hashToView, every detail route that a list view leads to, EN and PT.
// Reports page errors and blank roots; takes the screenshots of the search and category pages. Not part of npm test (CI has no browser step).
// Usage: LIB_DIR=<node_modules with react 18.2.0, react-dom 18.2.0, @babel/standalone 7.23.9, marked 12.0.1> node <this file> <served url of index.html> <out dir> <tag>
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
const [url, out, tag] = process.argv.slice(2);
mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 375, height: 812 }, deviceScaleFactor: 2 });
const page = await ctx.newPage();
// cdnjs is not reachable from the sandbox: the same versions from npm stand in for it.
const LIB = { "react.production.min.js": "react/umd/react.production.min.js", "react-dom.production.min.js": "react-dom/umd/react-dom.production.min.js", "babel.min.js": "@babel/standalone/babel.min.js", "marked.min.js": "marked/marked.min.js" };
const NM = process.env.LIB_DIR;
await ctx.route("https://cdnjs.cloudflare.com/**", (route) => { const f = LIB[route.request().url().split("/").pop()]; return f && NM ? route.fulfill({ path: NM + "/" + f, contentType: "text/javascript" }) : route.abort(); });
await ctx.route(/fonts\.(googleapis|gstatic)\.com/, (route) => route.abort());
let errors = [];
page.on("pageerror", (e) => { if (!/Transition was skipped/.test(e.message)) errors.push(String(e.message)); }); // a skipped view transition is a rejected promise of fast navigation, not a fault of a view
page.on("console", (m) => { if (m.type() === "error" && !/Failed to load resource|\[BABEL\] Note/.test(m.text())) errors.push("console: " + m.text().slice(0, 120).replace(/\s+/g, " ")); });
await page.goto(url + "#/", { waitUntil: "networkidle" });
await page.waitForFunction(() => document.getElementById("root").children.length > 0, null, { timeout: 60000 });
const cats = await page.evaluate(() => Object.keys(EX));
const alive = () => page.evaluate(() => { const r = document.getElementById("root"); return r && r.children.length ? r.innerText.length : 0; });
// in-app navigation (the hashchange listener of App); a full load only after a crash, which unmounts the app
async function open(route) {
  if (!(await alive())) { await page.goto("about:blank"); await page.goto(url + "#/", { waitUntil: "load" }); await page.waitForFunction(() => document.getElementById("root").children.length > 0, null, { timeout: 60000 }); }
  await page.evaluate((h) => { window.location.hash = h; }, "#/" + route);
  await page.waitForTimeout(350);
}
// every detail route: click each button of each list view and keep the hash it leads to
const found = new Set();
for (const list of ["exams", "kata", "kihon", "kumite-forms", "weapons", "history", "principles", "wkf-rules", "syllabus"]) {
  await open(list);
  const n = await page.locator("#root .view-fade .responsive-container button:not(.backlink)").count();
  for (let i = 0; i < n; i++) {
    if (!page.url().endsWith("#/" + list)) await open(list);
    try { await page.locator("#root .view-fade .responsive-container button:not(.backlink)").nth(i).click({ timeout: 500 }); } catch { continue; }
    await page.waitForTimeout(80);
    const h = page.url().split("#/")[1];
    if (h !== undefined && h !== list && h.includes("/")) found.add(h);
  }
}
console.log(tag, "detail routes found:", found.size);
const routes = ["", "search/geri", "search/zz", ...cats.map((c) => "category/" + encodeURIComponent(c)), "category/Unknown", "syllabus", "exams", "kata", "kihon", "kumite-forms", "weapons", "history",
  "principles", "glossary", "credits", "library", "strength-mobility", "strength-mobility/strength", "strength-mobility/mobility",
  "strength-mobility/warmup", "sport-kumite", "sport-kumite/sessions", "sport-kumite/drills", "wkf-rules", "wkf-gestures", ...found];
let bad = 0;
for (const lang of ["en", "pt"]) {
  await page.evaluate((l) => localStorage.setItem("wrh-lang", l), lang);
  await page.goto("about:blank"); await page.goto(url + "#/", { waitUntil: "load" });
  await page.waitForFunction(() => document.getElementById("root").children.length > 0, null, { timeout: 60000 });
  for (const r of routes) {
    errors = [];
    await open(r);
    const text = await alive();
    if (text && /^(search|category)/.test(r)) { const rows = page.locator("#root .lvgrid button, #root .content-card button"); const n = Math.min(await rows.count(), 3); for (let i = 0; i < n; i++) { try { await rows.nth(i).click({ timeout: 500 }); } catch {} } await page.waitForTimeout(150); }
    const after = await alive();
    const blank = after < 40;
    if (blank || errors.length) bad++;
    if (blank || errors.length || process.env.VERBOSE) console.log(`${tag} ${lang} #/${r} text=${text}->${after} ${blank ? "BLANK" : "ok"} ${errors.length ? "ERRORS: " + [...new Set(errors)].join(" | ") : ""}`);
    if (/^(search\/geri|category\/Wado|category\/Sport)/.test(r)) await page.screenshot({ path: `${out}/${tag}-${lang}-${r.replace(/[^a-z]+/gi, "-").slice(0, 24)}.png` });
  }
}
console.log(tag, "views opened:", routes.length * 2, "with an error or blank:", bad);
await browser.close();
