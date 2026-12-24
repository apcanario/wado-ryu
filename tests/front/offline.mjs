// The page with no network, and the change from one version to the next. The lines are in record/behaviour.txt as those of cases.mjs.
// Each case has a server of its own: it can be cut, hold back a file, or get a second version while a tab is open.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { HERE, host, pool, ROOT, site } from './app.mjs';

const REC = JSON.parse(readFileSync(join(HERE, 'record/looks.json'), 'utf8')), wait = ms => new Promise(d => setTimeout(d, ms));
const OLD = `git:${REC.app}`; // the page of v75: one file and tokens.css, no worker
const SECOND = 'AWIKP (EN+PT)', cuts = async (a, s) => { await a.context.setOffline(true); await s.cut(); }, returns = async (a, s) => { await s.back(); await a.context.setOffline(false); };

/** Waits until the page has its worker and the worker has nothing more to do. A page that brings no worker is done at once. */
export async function ready(page, most = 30000) {
  return page.evaluate(async most => {
    if (!('serviceWorker' in navigator) || ![...document.scripts].some(s => /serviceWorker/.test(s.text))) return 'no worker';
    for (const end = Date.now() + most; Date.now() < end; await new Promise(d => setTimeout(d, 50))) { const r = await navigator.serviceWorker.getRegistration(); if (r?.active?.state === 'activated' && !r.installing && !r.waiting) return 'a worker'; }
    return 'no worker comes'; }, most);
}
/** The browser looks for a new sw.js (it does so by itself at each visit), and the page waits until that is done. */
const renew = async page => { await page.evaluate(async () => { const r = await navigator.serviceWorker.getRegistration(); await r?.update().catch(() => 0); for (let i = 0; i < 400 && (r?.installing || r?.waiting); i++) await new Promise(d => setTimeout(d, 50)); }); await wait(100); };
const stores = page => page.evaluate(async () => { const out = []; for (const n of await caches.keys()) { const k = (await (await caches.open(n)).keys()).map(r => new URL(r.url).pathname); out.push(`${k.length} files ${k.some(p => p.endsWith('/')) ? 'with' : 'without'} the page`); } return out.join(' + ') || 'none'; });
/** Which version a person sees, and which one its page file is. */
const seen = page => page.evaluate(second => { const t = document.querySelector('#root')?.innerText ?? ''; return !document.querySelector('#root') ? 'no page of ours' : t.length < 100 ? 'an empty page' : `version ${t.includes(second) ? 1 : 2}, page file ${document.title === 'Wado Ryu Handbook' ? 1 : 2}`; }, SECOND);
const visit = async (page, url) => { const r = await page.goto('about:blank').then(() => page.goto(url, { waitUntil: 'load' })).then(() => '', e => /ERR_\w+/.exec(e.message)?.[0] ?? 'no answer'); await wait(300); await page.waitForLoadState('load').catch(() => 0); if (r) return r; await page.waitForFunction(() => document.querySelector('#root')?.firstElementChild, null, { timeout: 3000 }).catch(() => 0); return seen(page); };
const second = (from, plant, n = 2) => { const was = plant.page ?? (t => t); return site(from, { ...plant, page: t => was(t).replaceAll(SECOND, `AWIKP (${n})`).replace('<title>Wado Ryu Handbook', `<title>Version ${n}`) }); };
const name = f => f.replace(/-[\w-]{8}(\.\w+)$/, '$1');
async function run({ from, plant, open }, how, work) { const s = await host(site(from, plant)), a = await open(how, s.url); try { return await work(a, s); } finally { await a.close(); s.close(); } }

const COMBOS = ['pt', 'en'].flatMap(lang => ['dark', 'light'].map(mode => ({ lang, mode })));
export const OFFLINE = {
  // Each address is opened one time with the network cut, as from a link: a new load. The four pairs of language and mode go in turn; FRONT_FULL=1 opens each address in all four.
  async 'offline: each address after a reload'(x) {
    const out = [], list = x.ADDRESSES.slice(0, 149), full = !!process.env.FRONT_FULL;
    await pool(COMBOS, 4, async ({ lang, mode }) => { const c = COMBOS.findIndex(o => o.lang === lang && o.mode === mode), mine = full ? list : list.filter((_, i) => i % 4 === c), saved = { ...(lang === 'en' && { 'wrh-lang': 'en' }), ...(mode === 'light' && { 'wrh-theme': 'light' }) };
      await run(x, { low: true, flat: true, saved }, async (a, s) => { await a.load('#/'); const w = await ready(a.page); await cuts(a, s); let ok = 0; const bad = [];
        for (const { hash } of mine) { try { await a.load(hash); await a.call('walk'); const l = await a.call('look'); let good = !l.broken.length && l.look === REC.states[`p390 ${lang} ${mode} ${hash}`]?.[0];
          if (!good && !l.broken.length) { const o = await x.open({ low: true, flat: true, saved }); try { await o.load(hash); await o.call('walk'); good = (await o.call('look')).look === l.look; } finally { await o.close(); } } // another machine draws other half pixels: then the same page with the network says
          if (good) ok++; else bad.push(`${hash} ${l.broken}`); } catch (e) { bad.push(`${hash} ${/ERR_\w+/.exec(e.message)?.[0] ?? e.message.split('\n')[0]}`); } }
        out[c] = `${lang} ${mode}: ${w}; ${ok === mine.length ? 'all' : ok} of its addresses open and look as with the network${bad.length ? `; not: ${bad.slice(0, 5).join(', ')}` : ''}`; }); }); return out; },

  async 'offline: what is asked for, and how often'(x) { // without sw.js: the browser asks for it when it has time
    return run(x, { lasting: true }, async (a, s) => { const out = [], say = w => { const n = {}; for (const l of s.log.splice(0)) if (l.file !== 'sw.js') n[`${name(l.file)} ${l.status}`] = (n[`${name(l.file)} ${l.status}`] ?? 0) + 1; out.push(`${w}: ${Object.entries(n).sort().map(([k, v]) => k + (v > 1 ? ` ${v} times` : '')).join(', ') || 'nothing'}`); };
      await a.load('#/'); out.push(await ready(a.page), await stores(a.page)); say('the first visit'); await a.load('#/kata/chinto'); await ready(a.page); await wait(300); say('the second visit'); await a.load('#/'); await renew(a.page); say('the third'); s.now = second(x.from, x.plant); await a.load('#/'); await renew(a.page); say('a second version'); return out; }); },

  async 'offline: a second version, with a tab open'(x) {
    return run(x, { lasting: true }, async (a, s) => { const out = [], say = async (w, p, v) => out.push(`${w}: ${v ?? await seen(p)}`), tab = await a.context.newPage(), one = s.now;
      await visit(a.page, s.url); await ready(a.page); await visit(tab, s.url + '#/kata'); await say('two tabs', tab); s.now = second(x.from, x.plant);
      await say('the first tab opens the page again', a.page, await visit(a.page, s.url)); await renew(a.page); await say('  the stores', a.page, await stores(a.page));
      await tab.evaluate(() => { location.hash = '#/glossary'; }); await wait(300); await say('the other tab goes on', tab); await tab.evaluate(() => window.__t.settle()); await say('  its faces', tab, await tab.evaluate(() => `${[...document.fonts].filter(f => f.status === 'error').length} did not come`));
      await cuts(a, s); await say('the network cut, the first tab', a.page, await visit(a.page, s.url + '#/kata')); await say('the other tab', tab, await visit(tab, s.url + '#/kata')); await returns(a, s);
      s.now = second(x.from, x.plant, 3); await visit(a.page, s.url); await renew(a.page); await say('a third version, the stores', a.page, await stores(a.page)); s.now = one; await say('the first version comes back', a.page, await visit(a.page, s.url)); await renew(a.page); await cuts(a, s); await say('  the network cut', a.page, await visit(a.page, s.url)); await say('  the stores', a.page, await stores(a.page)); return out; }); },

  async 'offline: the network goes away while a new version comes'(x) {
    return run(x, { lasting: true }, async (a, s) => { const out = [], one = s.now, two = second(x.from, x.plant); await visit(a.page, s.url); await ready(a.page);
      s.now = two; let n = 0; s.rule = f => (f === 'index.html' && !n++ ? undefined : 'cut'); out.push(`the new page file comes, then nothing more: ${await visit(a.page, s.url)}`, `  the stores: ${await stores(a.page)}`);
      s.rule = f => (/\.js$/.test(f) && f !== 'sw.js' ? 'cut' : undefined); await visit(a.page, s.url); await renew(a.page); await cuts(a, s); out.push(`all but the script came, then a cut: ${await visit(a.page, s.url)}`); await returns(a, s);
      s.rule = () => '<!doctype html><title>Hotel</title>Please pay'; out.push(`the page of a hotel in place of each file: ${await visit(a.page, s.url)}`); await wait(300); await cuts(a, s); out.push(`  then a cut: ${await visit(a.page, s.url)}`); await returns(a, s);
      s.rule = () => undefined; const cdn = [...one.keys()].filter(f => /\.js$/.test(f) && f !== 'sw.js'); s.now = new Map([...two, ['index.html', one.get('index.html')]]); out.push(`the new worker with the old page file, its script is gone from the site: ${await visit(a.page, s.url)}, ${cdn.length} script`); await renew(a.page); await cuts(a, s); out.push(`  then a cut: ${await visit(a.page, s.url)}`); await returns(a, s);
      s.now = two; out.push(`the network is good again: ${await visit(a.page, s.url)}`); await renew(a.page); await cuts(a, s); out.push(`  then a cut: ${await visit(a.page, s.url)}`); return out; }); },

  async 'offline: the first visit is cut in the middle'(x) {
    const out = []; await run(x, { lasting: true }, async (a, s) => { s.rule = f => (/^assets\/.*\.js$/.test(f) ? 'cut' : undefined); out.push(`the script does not come: ${await visit(a.page, s.url)}, tries again for ever: ${await (async () => { s.log.splice(0); await wait(1500); return s.log.length ? 'yes' : 'no'; })()}`); await cuts(a, s); out.push(`  the network cut: ${await visit(a.page, s.url)}`); await returns(a, s);
      s.rule = () => undefined; out.push(`the next visit: ${await visit(a.page, s.url)}, ${await ready(a.page)}`); await cuts(a, s); out.push(`  the network cut: ${await visit(a.page, s.url)}`); });
    await run(x, { lasting: true }, async (a, s) => { s.rule = f => (/^assets\/material.*woff2$/.test(f) ? 'gone' : undefined); out.push(`one face does not come: ${await visit(a.page, s.url)}, ${await ready(a.page)}, ${await stores(a.page)}`); await cuts(a, s); out.push(`  the network cut: ${await visit(a.page, s.url)}`); await returns(a, s);
      s.rule = () => undefined; await visit(a.page, s.url); await wait(700); out.push(`  the next visit: ${await stores(a.page)}`); }); return out; },

  async 'offline: a phone with a full store'(x) {
    const quota = async (a, s, bytes) => a.cdp.send('Storage.overrideQuotaForOrigin', { origin: new URL(s.url).origin, quotaSize: bytes }), out = [], errors = a => a.said.filter(l => /^error (?!Failed to load)/.test(l)).join(' ') || 'none';
    await run(x, { lasting: true }, async (a, s) => { await quota(a, s, 2e6); out.push(`full at the first visit: ${await visit(a.page, s.url)}, ${await ready(a.page, 4000)}, errors ${errors(a)}`); await cuts(a, s); out.push(`  the network cut: ${await visit(a.page, s.url)}`); await returns(a, s); await a.cdp.send('Storage.overrideQuotaForOrigin', { origin: new URL(s.url).origin }); await visit(a.page, s.url); out.push(`  room again: ${await ready(a.page)}`); });
    await run(x, { lasting: true }, async (a, s) => { await visit(a.page, s.url); await ready(a.page); const used = await a.page.evaluate(() => navigator.storage.estimate().then(e => e.usage)); await quota(a, s, used + 2e6); s.now = second(x.from, x.plant); out.push(`no room for the second version: ${await visit(a.page, s.url)}, errors ${errors(a)}`); await renew(a.page); await cuts(a, s); out.push(`  the network cut: ${await visit(a.page, s.url)}`); }); return out; },

  async 'offline: a browser with no worker'(x) {
    const out = []; for (const [w, how] of [['has none', () => { delete Navigator.prototype.serviceWorker; }], ['says no', () => { if (navigator.serviceWorker) navigator.serviceWorker.register = () => Promise.reject(new Error('no')); }], ['stops at the question', () => { Object.defineProperty(navigator, 'serviceWorker', { get() { throw new Error('not here'); } }); }]])
      await run(x, {}, async (a, s) => { await a.context.addInitScript(how); out.push(`${w}: ${await visit(a.page, s.url)}, errors ${a.said.join(' ') || 'none'}`); await wait(300); s.now = second(x.from, x.plant); out.push(`  a second version, a reload: ${await a.page.reload({ waitUntil: 'load' }).then(() => wait(300)).then(() => seen(a.page))}`); }); return out; },

  // docs/plans/w2/way-back.md: the site of v75, and the file tools/way-back.js at the address of the worker
  async 'offline: the way back'(x) {
    const back = new Map([...site(OLD), ['sw.js', readFileSync(join(ROOT, 'tools/way-back.js'))]]), workers = p => p.evaluate(async () => `${(await navigator.serviceWorker.getRegistrations()).length} workers`);
    return run(x, { lasting: true }, async (a, s) => { const out = [], tab = await a.context.newPage(), left = async p => { for (let i = 0; i < 100 && (await workers(p) !== '0 workers' || await stores(p) !== 'none'); i++) await wait(50); return `${await workers(p)}, stores ${await stores(p)}`; }, builds = p => p.evaluate(() => (document.querySelector('script[type="module"]') ? 'the new site' : document.querySelector('script[type="text/babel"]') ? 'the old site' : 'no site'));
      await visit(a.page, s.url); out.push(`with the worker: ${await ready(a.page)}, ${await builds(a.page)}`); await visit(tab, s.url + '#/kata'); await a.page.evaluate(() => caches.open('of another site'));
      const none = new Map(site(OLD)); s.now = none; await visit(a.page, s.url); await wait(500); out.push(`a revert alone: ${await builds(a.page)}, ${await workers(a.page)}`); await cuts(a, s); await visit(a.page, s.url); out.push(`  then a cut: ${await builds(a.page)}`); await returns(a, s);
      s.now = back; await visit(a.page, s.url); await a.page.evaluate(() => caches.delete('x')); out.push(`the way back: ${await builds(a.page)}`); for (let i = 0; i < 100 && await workers(a.page) !== '0 workers'; i++) await wait(50); await wait(200); out.push(`  the store of another site stays: ${await a.page.evaluate(async () => { const k = await caches.keys(), i = k.indexOf('of another site'); await caches.delete('of another site'); return i >= 0; })}`); out.push(`  what is left: ${await left(a.page)}`);
      await visit(tab, s.url + '#/kata'); out.push(`the other tab: ${await builds(tab)}`); await visit(a.page, s.url); out.push(`a second visit: ${await builds(a.page)}, ${await left(a.page)}`); await cuts(a, s); out.push(`  the network cut, a reload: ${await a.page.reload({ waitUntil: 'load' }).then(() => 'it opens', e => /ERR_\w+/.exec(e.message)[0])}`); await returns(a, s);
      s.now = second(x.from, x.plant); await visit(a.page, s.url); await a.page.reload({ waitUntil: 'load' }); await wait(300); out.push(`the new site again: ${await seen(a.page)}, ${await ready(a.page)}`); return out; }); },
};
