export const widths = [[375, 812], [1280, 800]];
export const ready = async (page) => {
  await page.waitForFunction(() => document.querySelector("#root .view-fade *"), null, { timeout: 60000, polling: 200 });
  await page.evaluate(() => Promise.all([...document.fonts].map((f) => f.load())).then(() => {}));
};
const settle = async (page, run) => { for (let i = 0; i < 4; i++) { await run(500); await new Promise((r) => setTimeout(r, 120)); } };
const at = (hash, theme, lang, after) => ({
  init: `localStorage.setItem('wrh-theme','${theme}');localStorage.setItem('wrh-lang','${lang}');history.replaceState(null,'','${hash}');`,
  go: async (page, run) => { await settle(page, run); if (after) { await after(page, run); await settle(page, run); } },
});
const clickIn = (sel, n = 0) => (page) => page.evaluate(([s, i]) => { const el = document.querySelectorAll(s)[i]; if (!el) throw new Error("no element " + s + " at " + location.hash); el.click(); }, [sel, n]);
const clickCard = (p) => p.evaluate(() => { const el = [...document.querySelectorAll("#root .view-fade div")].find((d) => d.style.cursor === "pointer" || d.classList.contains("card-interactive")); if (!el) throw new Error("no card at " + location.hash); el.click(); });
const openSearch = (page) => page.evaluate(() => [...document.querySelectorAll("#root button")].find((b) => !b.ariaLabel && b.style.fontSize === "var(--text-lg)").click());
const type = (text) => async (page, run) => { await openSearch(page); await run(100); await page.locator("#root input").first().focus(); await page.keyboard.type(text); };
const list = [
  ["home", "#/", "en"],
  ["home-pt", "#/", "pt"],
  ["drawer", "#/", "en", clickIn('button[aria-label="Menu"]')],
  ["focus", "#/", "en", async (p) => { for (let i = 0; i < 3; i++) await p.keyboard.press("Tab"); }],
  ["hover", "#/", "en", async (p) => { await p.locator(".home-tech > *, .home-2 > *").first().hover({ force: true }); }],
  ["drawer-search", "#/", "en", async (p, run) => { await clickIn('button[aria-label="Menu"]')(p); await run(300); await p.locator("#root input").first().focus(); await p.keyboard.type("geri"); }],
  ["exam-dan", "#/exam/1st%20Dan", "en"],
  ["syllabus", "#/syllabus", "en"],
  ["exams", "#/exams", "en"],
  ["exam", "#/exam/1st%20Kyu", "en"],
  ["kata", "#/kata", "en"],
  ["kata-detail", "#/kata/pinan-nidan", "pt"],
  ["kihon", "#/kihon", "en"],
  ["kumite-forms", "#/kumite-forms", "en"],
  ["kumite-detail", "#/kumite-forms/sanbon/chudan-soto-uke", "en"],
  ["weapons", "#/weapons", "en"],
  ["history", "#/history", "en"],
  ["history-detail", "#/history/karate-origins", "en"],
  ["principles", "#/principles", "en"],
  ["glossary-filter", "#/glossary", "en", type("ge")],
  ["credits", "#/credits", "en"],
  ["strength-hub", "#/strength-mobility", "en"],
  ["strength-lib", "#/strength-mobility/strength", "en"],
  ["mobility-lib", "#/strength-mobility/mobility", "en"],
  ["warmup", "#/strength-mobility/warmup", "en"],
  ["sport-hub", "#/sport-kumite", "en"],
  ["sessions-open", "#/sport-kumite/sessions", "en", clickCard],
  ["drills", "#/sport-kumite/drills", "en"],
  ["drill-open", "#/sport-kumite/drills", "en", clickCard],
  ["weapon-detail", "#/weapons", "en", async (p) => { await p.evaluate(() => [...document.querySelectorAll("#root .view-fade div")].filter((d) => getComputedStyle(d).cursor === "pointer").at(-1).click()); }],
  ["wkf-rule", "#/wkf-rules", "en", clickIn("#root .view-fade button[style*='linear-gradient']", 0)],
  ["wkf", "#/wkf-rules", "en"],
  ["wkf-gestures", "#/wkf-gestures", "en"],
];
const only = process.env.ONLY?.split(",");
export const states = {};
for (const theme of ["dark", "light"]) for (const [name, hash, lang, after] of list) if (!only || only.includes(`${theme}-${name}`)) states[`${theme}-${name}`] = at(hash, theme, lang, after);
