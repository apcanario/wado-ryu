// Before a new record: is each difference between two commits one that has a name? The record is one hash for each look, so one new attribute makes a look red, and nothing says that it is alone.
//   node tests/front/named.mjs <commit> <list.json> [address address ...]     this folder beside that commit. Exit 1 at the first kind of difference that is not in the list
// list.json: { "what it is": "a regular expression for one line" }. The lines: `<tag> <property>: <was> -> <now>`; for an attribute `<tag> +name=value` and `<tag> -name=value`.
import { readFileSync } from 'node:fs';
import { browser, open, pool, ROOT, serve } from './app.mjs';

const [commit, file, ...only] = process.argv.slice(2), names = Object.entries(JSON.parse(readFileSync(file, 'utf8'))).map(([k, v]) => [k, new RegExp(v)]);
const all = readFileSync(new URL('addresses.txt', import.meta.url), 'utf8').split('\n').filter(l => l && !/^# /.test(l)).map(l => l.split('\t')[1]), list = only.length ? only : all;
const MODES = [['p390', 'pt', 'dark'], ['p390', 'en', 'light'], ['d1440', 'pt', 'light'], ['d1440', 'en', 'dark']];
/** Two looks as lines. The parts are taken in the order of the page: an id that is new does not hide the part behind another name. */
export function compare(was, now) {
  if (was.rows.length !== now.rows.length) return [`the page has ${was.rows.length} -> ${now.rows.length} parts`];
  const out = [], split = t => t.split(/ (?=[\w-]+=)/).filter(Boolean);
  was.rows.forEach((a, i) => { const b = now.rows[i], tag = b[1];
    if (a[1] !== b[1]) out.push(`${a[1]} tag: ${a[1]} -> ${b[1]}`);
    if (a[2] !== b[2]) { const p = split(a[2]), q = split(b[2]); out.push(...p.filter(x => !q.includes(x)).map(x => `${tag} -${x}`), ...q.filter(x => !p.includes(x)).map(x => `${tag} +${x}`)); }
    if (a[3] !== b[3]) out.push(`${tag} text: ${a[3]} -> ${b[3]}`); if (a[4] !== b[4]) out.push(`${tag} box: ${a[4]} -> ${b[4]}`);
    if (a[5] !== b[5]) { const v = a[5].split('\n'), w = b[5].split('\n'); was.props.forEach((x, n) => { if (v[n] !== w[n]) out.push(`${tag} ${x}: ${v[n]} -> ${w[n]}`); }); } });
  return out;
}
const count = new Map(), other = new Map(), add = (m, k, where) => { const e = m.get(k) ?? { n: 0, where }; e.n++; m.set(k, e); };
const b = await browser(), [old, fresh] = await Promise.all([serve(`git:${commit}`), serve(ROOT)]); let looks = 0;
try {
  const jobs = MODES.flatMap(m => { const n = Math.ceil(list.length / Math.max(1, Math.round(list.length / 10))); return Array.from({ length: Math.ceil(list.length / n) }, (_, i) => [m, list.slice(i * n, i * n + n)]); });
  await pool(jobs, 4, async ([[screen, lang, mode], some]) => { const how = { screen, low: true, flat: true, saved: { 'wrh-lang': lang, 'wrh-theme': mode } }, two = await Promise.all([open(b, old.url, how), open(b, fresh.url, how)]);
    const both = f => Promise.all(two.map(f)); await both(a => a.load());
    for (const hash of some) { await both(async a => { await a.go(/^#\/exam/.test(hash) ? '#/kata/nope' : '#/exam/nope'); await a.go(hash); await a.call('walk'); });
      // at rest, then with the filter, the first two cards and the drawer open; then a tap beside the drawer shuts it
      for (const step of ['at rest', 'opened', 'the drawer']) {
        if (step !== 'at rest') await both(async a => { await a.page.evaluate(s => { const click = e => e?.click(); if (s === 'opened') { click([...document.querySelectorAll('#root button')].find(e => e.innerText.startsWith('tune'))); [...document.querySelectorAll('.lib-grid > div, .lvgrid > div')].slice(0, 2).forEach(e => click(e.firstElementChild)); } else click(document.querySelector('button[aria-label="Menu"]')); }, step); await a.call('settle'); });
        const [x, y] = await both(a => a.call('look', true)), at = `${screen} ${lang} ${mode} ${hash}, ${step}`; looks++;
        for (const l of compare(x, y)) { const n = names.find(([, r]) => r.test(l)); add(n ? count : other, n ? n[0] : l.slice(0, 200), at); } }
      await both(async a => { await a.page.evaluate(() => document.elementFromPoint(innerWidth - 4, innerHeight / 2).click()); await a.call('settle'); }); }
    await both(a => a.close()); });
} finally { old.close(); fresh.close(); await b.close(); }
console.log(`${looks} looks of ${list.length} addresses, ${commit} beside this folder`);
for (const [k, e] of count) console.log(`named: ${k}: ${e.n}`);
for (const [n] of names) if (!count.has(n)) console.log(`never seen: ${n}`);
for (const [k, e] of [...other].slice(0, 40)) console.log(`NOT NAMED: ${k}  (${e.n}, first at ${e.where})`);
console.log(other.size ? `DIFFERENT: ${other.size}` : 'EACH DIFFERENCE HAS A NAME'); process.exit(other.size ? 1 : 0);
