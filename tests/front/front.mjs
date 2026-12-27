// The proof that a change of the page changes nothing that a person sees or does (docs/plans/2026-12-23-refactor.md).
//   node tests/front/front.mjs                 the check: each part against the record. GATE_PART=<part> runs one part (the gate does)
//   node tests/front/front.mjs plant           planted faults: each one must be found
//   node tests/front/front.mjs twice           two runs of the same page, the second in the other order: 0 differences
//   node tests/front/front.mjs write <commit>  make the record again, from a commit of main (never to make a red check green)
//   node tests/front/front.mjs live            the real YouTube, and the real hosts of the page of the record, not the stand-ins (needs a network that is open)
//   node tests/front/front.mjs live files      each file on the live site: those of the built site answer 200, all else of the repo 404 (seconds)
//   --only a,b  addresses or cases that begin with a or b    --part first,again,wide,press-pt,press-en,cases (or its halves cases-page, cases-net)    --shots <dir>  keep the pictures that differ
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { availableParallelism } from 'node:os';
import { join } from 'node:path';
import { gunzipSync, gzipSync, inflateSync } from 'node:zlib';
import { between, browser, HERE, open, pool, ROOT, serve } from './app.mjs';
import { CASES } from './cases.mjs';
import { PLANTS } from './plants.mjs';
import { live } from './live.mjs';

const args = process.argv.slice(2), opt = k => { const i = args.indexOf(k); return i < 0 ? undefined : args.splice(i, 2)[1]; };
const only = opt('--only')?.split(','), shots = opt('--shots'), part = opt('--part')?.split(',') ?? process.env.GATE_PART?.split(','), [command = 'check', from] = args;
const PARTS = ['first', 'again', 'wide', 'press-pt', 'press-en', 'cases'], WORKERS = Number(process.env.FRONT_WORKERS) || 2 * availableParallelism();
const NET = /^(network|offline|pictures|keys)/, HALVES = { 'cases-net': n => NET.test(n), 'cases-page': n => !NET.test(n) }; // the part `cases` on two machines: what the network and the worker do, and all else. A new case is in one of the two by itself
if (part?.some(p => ![...PARTS, 'live', ...Object.keys(HALVES)].includes(p))) throw new Error(`no part ${part}: ${PARTS}`);
const parts = part ?? PARTS, sha = b => createHash('sha256').update(b).digest('hex').slice(0, 16), at = f => join(HERE, 'record', f);

// ---- what is opened ----
export const ADDRESSES = readFileSync(join(HERE, 'addresses.txt'), 'utf8').split('\n').filter(l => l && !/^# /.test(l)).map(l => { const [kind, hash] = l.split('\t'); return { kind, hash }; });
const KINDS = ADDRESSES.filter((a, i) => ADDRESSES.findIndex(x => x.kind === a.kind) === i), one = new Set(KINDS.map(a => a.hash));
const wanted = n => !only || only.some(o => n.startsWith(o)), id = j => [j.screen, j.lang, j.mode, j.hash].join(' ');
const looks = (list, screen, lang, mode, how) => list.map(({ hash }) => ({ screen, lang, mode, hash, ...how }));
const LOOKS = {
  first: [...looks(ADDRESSES, 'p390', 'pt', 'dark', { fresh: true }).map(j => ({ ...j, shot: one.has(j.hash) }))], // each address is opened as from a link in a message, by a person who was never here
  again: [...looks(ADDRESSES, 'p390', 'en', 'dark'), ...looks(ADDRESSES, 'p390', 'pt', 'light'), ...looks(ADDRESSES, 'p390', 'en', 'light')], // in the page, one address after the other
  wide: ['t768', 'd1440'].flatMap(s => [...looks(KINDS, s, 'pt', 'dark', { shot: true }), ...looks(KINDS, s, 'en', 'light', { shot: true })]).concat(looks(ADDRESSES.filter(a => !one.has(a.hash)), 'd1440', 'pt', 'dark'), // a rule for wide screens can hit one address alone
    looks(KINDS, 'w580', 'pt', 'dark'), looks(KINDS, 'w1000', 'pt', 'dark')), // between the three: the page has rules at 560, 599, 600, 640, 900, 980, 1024 and 1100 px
};
const saved = j => ({ ...(j.lang !== 'pt' && { 'wrh-lang': j.lang }), ...(j.mode !== 'dark' && { 'wrh-theme': j.mode }) }); // Portuguese and dark are what a new person gets
const chunks = (l, n) => Array.from({ length: Math.ceil(l.length / n) }, (_, i) => l.slice(i * n, i * n + n));
const groups = (jobs, n) => { const by = new Map(); for (const j of jobs) { const k = [j.screen, j.lang, j.mode, !!j.fresh].join(); by.set(k, [...(by.get(k) ?? []), j]); } return [...by.values()].flatMap(g => chunks(g, g[0].fresh ? 6 : n)); };

/** Each job in its state: { id: { look, text, pictures, broken, shot } } */
async function see(b, url, jobs, full = false) {
  const out = {}; let done = 0; const t = Date.now();
  await pool(groups(jobs, 12), WORKERS, async g => { if (++done % 10 === 0 && process.env.GITHUB_ACTIONS) console.log(`  group ${done} of ${groups(jobs, 12).length}, ${Math.round((Date.now() - t) / 1000)} s`); const a = await open(b, url, { screen: g[0].screen, saved: saved(g[0]), low: !!g[0].fresh, flat: true });
    try { if (!g[0].fresh) await a.load();
      for (const j of g) { try { if (j.fresh) await a.load(j.hash); else { await a.go(between(j.hash)); await a.go(j.hash); } await a.call('walk'); const x = await a.call('look', full);
        if (await a.call('empty')) { x.broken.push('THE PAGE IS EMPTY'); await a.load(); }
        const bad = [...a.said.splice(0).filter(l => !KNOWN.test(l)), ...a.failed.splice(0)]; x.broken.push(...bad); out[id(j)] = x;
      } catch (e) { out[id(j)] = { look: 'none', text: '', pictures: [], broken: [`it does not open: ${e.message.split('\n')[0].slice(0, 150)}`], rows: [], props: [] }; } }
      // After a picture that is longer than the screen this browser says that a phone has a mouse (@media(hover:hover)); the touch is switched on again.
      for (const j of g.filter(j => j.shot && out[id(j)].look !== 'none')) { await a.go(between(j.hash)); await a.go(j.hash); await a.call('walk');
        const [w, h] = await a.soon(a.page.evaluate(async () => { const e = document.documentElement; for (const x of document.querySelectorAll('#root *')) if (getComputedStyle(x).position === 'sticky') Object.assign(x.style, { position: 'relative', top: 'auto' }); for (const z of ['1.01', '']) { e.style.zoom = z; await window.__t.frame(); } await window.__t.settle(); return [innerWidth, e.scrollHeight]; }), 'the bars'); // a bar that stands still while the page moves is a layer of its own, drawn on this or that half pixel: here at the top it is made a plain part, then one new layout
        const png = await a.page.screenshot({ fullPage: true, clip: { x: 0, y: 0, width: w, height: Math.min(3000, h) } }); if (j.screen === 'p390' || j.screen === 't768') await a.cdp.send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 1 }); Object.assign(out[id(j)], { png, shot: sha(pixels(png)) }); }
    } catch (e) { for (const j of g) out[id(j)] ??= { look: 'none', text: '', pictures: [], broken: [`it does not open: ${e.message.split('\n')[0].slice(0, 150)}`], rows: [], props: [] }; } finally { await a.close(); } });
  return Object.fromEntries(jobs.map(j => [id(j), out[id(j)]]));
}
const KNOWN = /\[BABEL\] Note/; // the one line that the page of 2026-12-23 writes in the console as an error: the compiler says that the script is large

// The pixels of a PNG of the browser (8 bits, RGB or RGBA), without the alpha: the same picture can come as the one or the other.
function pixels(png) {
  const w = png.readUInt32BE(16), h = png.readUInt32BE(20), n = png[25] === 6 ? 4 : 3, row = w * n, bits = [], out = Buffer.alloc(w * h * 3);
  for (let i = 8; i < png.length; i += 12 + png.readUInt32BE(i)) if (png.toString('latin1', i + 4, i + 8) === 'IDAT') bits.push(png.subarray(i + 8, i + 8 + png.readUInt32BE(i)));
  const raw = inflateSync(Buffer.concat(bits)); let up = Buffer.alloc(row);
  for (let y = 0; y < h; y++) { const f = raw[y * (row + 1)], line = raw.subarray(y * (row + 1) + 1, (y + 1) * (row + 1));
    for (let x = 0; x < row; x++) { const a = x < n ? 0 : line[x - n], b = up[x], c = x < n ? 0 : up[x - n], p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c);
      line[x] += f === 1 ? a : f === 2 ? b : f === 3 ? (a + b) >> 1 : f === 4 ? (pa <= pb && pa <= pc ? a : pb <= pc ? b : c) : 0; }
    for (let x = 0, o = y * w * 3; x < row; x += n) { out[o++] = line[x]; out[o++] = line[x + 1]; out[o++] = line[x + 2]; }
    up = line; }
  return out;
}

// ---- each thing that can be pressed, on each address, in both languages ----
// A button inside a card that is pressed itself is a tag of a drill: the case "filters: each tag" has them all.
const TOP = /^(Menu|Home|Início|Switch language \/ Mudar idioma|Toggle light or dark theme|Mudar entre modo claro e escuro)$/, BACK = /^← /;
const PRESS = ['pt', 'en'].flatMap(lang => ADDRESSES.filter(a => a.kind !== 'unknown' || a.hash === '#/nope').map(a => ({ lang, ...a })));
async function press(b, url, jobs) {
  const out = {}, list = jobs.flatMap(j => (j.hash === '#/sport-kumite/drills' ? [0, 1, 2, 3, 4, 5] : [0]).map(share => ({ ...j, share, of: j.hash === '#/sport-kumite/drills' ? 6 : 1 })));
  await pool(list.sort((x, y) => y.of - x.of), WORKERS, async j => { const key = `${j.lang} ${j.hash}`, lines = [], a = await open(b, url, { saved: j.lang === 'pt' ? {} : { 'wrh-lang': j.lang }, low: true, flat: true });
    try { await a.load(j.hash); const base = await a.call('words'), light = () => a.page.evaluate(async () => { const e = document.documentElement; e.dataset.theme = 'light'; await window.__t.settle(); const l = await window.__t.look(), hard = l.broken.filter(x => /^hard to read/.test(x)); delete e.dataset.theme; await window.__t.settle(); return `${l.look}${hard.length ? ` BROKEN ${hard}` : ''}`; }); const seen = new Set(), all = (await a.call('controls')).filter(c => { const k = `${c.tag} ${c.label}`; if (seen.has(k) || c.nested || BACK.test(c.label) || (TOP.test(c.label) && !one.has(j.hash))) return false; seen.add(k); return true; });
      for (const c of all.filter((_, i) => i % j.of === j.share)) { const out = await a.page.evaluate(at => { const l = window.__t.find(at).closest('a[href]'); return l && l.href.split('#')[0] !== location.href.split('#')[0] ? l.getAttribute('href') : ''; }, c.at); if (out) { lines.push(`${all.indexOf(c)}\t${c.label} -> out of the page, to ${out}`); continue; } // the page on privacy and the films: the cases "privacy" go there
        const over = await a.call('meets', c.at), was = await a.stored(); await a.click(c.at); const now = await a.where(), st = await a.stored(); let x = '';
        if (await a.call('empty')) { lines.push(`${all.indexOf(c)}\t${c.label} -> THE PAGE IS EMPTY: ${a.said.splice(0).filter(l => !KNOWN.test(l)).at(-1)?.slice(0, 160)}`); await a.load(j.hash); continue; }
        if (now === j.hash) { // The browser holds the place while a card opens, by a pixel more or less: the look is taken from the top (the case "scroll" has the place)
          if (await a.page.evaluate(() => { scrollTo({ top: 0, behavior: 'instant' }); return document.images.length; })) await a.call('walk'); else await a.call('settle'); const l = await a.call('look'); x = `${l.look} ${l.broken.length ? `BROKEN ${l.broken} ` : ''}`;
          if (j.lang === 'en' && !TOP.test(c.label) && all.indexOf(c) % 3 === 0 || c.label === 'Menu') x += `light ${await light()} `; } // another address has its own look
        lines.push(`${all.indexOf(c)}\t${c.label}${over ? ` (${over})` : ''} -> ${now === j.hash ? x : `${now} `}${sha(await a.call('words'))}${st === was ? '' : ` stored ${st}`}`);
        let back = false; if (now === j.hash && !TOP.test(c.label)) { // the same control a second time: a card shuts, a pill lets go
          const there = await a.page.evaluate(at => !!window.__t.find(at), c.at); if (there) { await a.click(c.at); const w = await a.call('words'); back = w === base; lines[lines.length - 1] += back ? ', again: as before' : `, again: ${sha(w)}`; } }
        if (/^Switch|^Toggle|^Mudar/.test(c.label)) await a.click(c.at); else if (c.label === 'Menu') { await a.page.evaluate(() => document.elementFromPoint(innerWidth - 4, innerHeight / 2).click()); await a.call('settle'); }
        if (!back) { await a.go(between(j.hash)); await a.go(j.hash); } }
      const bad = a.said.filter(l => !KNOWN.test(l)); if (bad.length) lines.push(`999\t${[...new Set(bad)].join(' | ')}`);
    } catch (e) { lines.push(`999\tit does not open: ${e.message.split('\n')[0].slice(0, 150)}`); } finally { await a.close(); }
    out[key] = [...(out[key] ?? []), ...lines]; });
  return jobs.map(j => { const k = `${j.lang} ${j.hash}`; return `## ${k}\n${out[k].sort((x, y) => parseInt(x) - parseInt(y)).map(l => l.slice(l.indexOf('\t') + 1)).join('\n')}`; }).join('\n') + '\n';
}

// ---- the cases: what a person does (cases.mjs) ----
const NONE = {};
// Those that take longest begin first, or the end waits for one of them.
const LONG = /^(network cut|offline: each|pictures|contrast: \w+, |sessions|filters: (each tag|sport))/, WAITS = /(a bad network|never ends|stands still|goes away|hang$)/;
// The worker plays no part in these: they look at colours, names, keys and filters. All others have it but "pictures: the place", so each reload, link and way back goes through it.
const ALONE = /^(contrast|lines|sessions|filters|library|names|states|cards|exam|mouse|tiles|drawer: its picture)/;
async function feel(b, url, names, from, plant = NONE, half) { const list = Object.keys(CASES).filter(n => !names || names.some(o => n.startsWith(o))).filter(n => !half || half(n));
  const limit = (work, clock) => Promise.race([work, new Promise((_, no) => { clock = setTimeout(() => no(new Error('no end in 5 minutes')), 300000); })]).finally(() => clearTimeout(clock)); // a case that hangs is red, with its name
  const took = [], one = async n => { const t = Date.now(); try { return await tell(n); } finally { took.push([Math.round((Date.now() - t) / 1000), n]); } }, tell = async n => { try { return `## ${n}\n${(await limit(CASES[n]({ b, url, from, plant, ADDRESSES, KINDS, open: (how, at = url) => open(b, at, { worker: !ALONE.test(n), ...how }) }))).join('\n')}`; } catch (e) { return `## ${n}\nit stops: ${e.message.split('\n')[0].slice(0, 200)}`; } };
  // The cases of the worker wait for real seconds, so a busy machine makes them unsteady: they come after the others, six at a time, which is no work for the machine (they wait). The one that opens each address waits for nothing: it goes with the others.
  // The keys that scroll go alone: with other pages beside it this browser can lose the scroll of a key for good, also on an empty page (1 of 4 with ten pages, 0 of 28 alone on a busy machine; 25 December 2026).
  const own = list.filter(n => /^offline/.test(n) && !/each address/.test(n)).sort((x, y) => WAITS.test(y) - WAITS.test(x)), alone = list.filter(n => /^keys/.test(n)), rest = list.filter(n => !own.includes(n) && !alone.includes(n)).sort((x, y) => LONG.test(y) - LONG.test(x)), said = [...await pool(rest, WORKERS, one), ...await pool(alone, 1, one), ...await pool(own, 6, one)], got = list.map(n => said[[...rest, ...alone, ...own].indexOf(n)]);
  if (process.env.GITHUB_ACTIONS || process.env.FRONT_SECONDS) console.log(took.sort((x, y) => y[0] - x[0]).map(([s, n]) => `  ${s} s ${n}`).join('\n')); return got.join('\n') + '\n'; }

// ---- the words of a difference ----
const cut = v => { const t = String(v).replace(/\s+/g, ' '); return t.length > 90 ? t.slice(0, 87) + '...' : t; };
function differ(was, now) { // rows of two looks -> lines
  const out = [], p = new Map(was.rows.map(r => [r[0], r])), q = new Map(now.rows.map(r => [r[0], r]));
  for (const k of new Set([...p.keys(), ...q.keys()])) { const a = p.get(k), b = q.get(k); if (!a || !b) { out.push(`${k}: ${a ? 'there -> none' : 'none -> there'}`); continue; }
    ['', 'tag', 'attributes', 'text', 'box'].forEach((f, i) => { if (i && a[i] !== b[i]) out.push(`${k} ${f}: ${cut(a[i])} -> ${cut(b[i])}`); });
    if (a[5] !== b[5]) { const v = a[5].split('\n'), w = b[5].split('\n'); was.props.forEach((x, i) => { if (v[i] !== w[i]) out.push(`${k} ${x}: ${cut(v[i])} -> ${cut(w[i])}`); }); } }
  return out;
}
const blocks = t => Object.fromEntries(t.trim().split(/\n(?=## )/).map(c => [c.split('\n')[0].slice(3), c.trimEnd()]));
function lines(was, now) { const m = (was ?? '').split('\n'), n = (now ?? '').split('\n'), gone = m.filter(l => !n.includes(l)), come = n.filter(l => !m.includes(l)); return gone.length + come.length ? [...gone.map(l => `was ${l}`), ...come.map(l => `now ${l}`)] : ['the same lines in another order']; }

// ---- the commands ----
const t0 = Date.now(), secs = () => Math.round((Date.now() - t0) / 1000), jobsOf = p => LOOKS[p].filter(j => wanted(j.hash)), pressed = l => PRESS.filter(j => wanted(j.hash) && l.includes(`press-${j.lang}`));
const read = f => readFileSync(at(f), 'utf8'), zip = f => gunzipSync(readFileSync(at(f))).toString(), commit = ref => execFileSync('git', ['rev-parse', `${ref}^{commit}`], { cwd: ROOT }).toString().trim();
let bad = 0; const fail = text => { bad++; console.log(`DIFFERENT ${text}`); };
const show = (n, l, room = 12) => l.slice(0, room).map(x => `    ${x.length > 260 ? x.slice(0, 257) + '...' : x}`).join('\n') + (l.length > room ? `\n    and ${l.length - room} more` : '');

/** The check. from: what is looked at. Gives the list of what was found, with words. */
async function check(b, from, plant, { list = parts, pick = {}, quiet = false } = {}) {
  const found = [], say = t => { found.push(t); if (!quiet) fail(t); }, s = await serve(from, plant), rec = JSON.parse(read('looks.json')); let other = 0, old;
  const before = async () => (old ??= await serve(`git:${rec.app}`)).url;
  try {
    for (const p of list.filter(p => LOOKS[p])) { const jobs = pick.looks ? LOOKS[p].filter(j => pick.looks.includes(id(j))) : jobsOf(p); if (!jobs.length) continue;
      const got = await see(b, s.url, jobs), text = JSON.parse(zip('text.json.gz')), off = [], words = j => (j.screen === 'p390' && j.mode === 'dark' ? text[`${j.lang} ${j.hash}`] : undefined);
      for (const j of jobs) { const k = id(j), g = got[k], r = rec.states[k]; if (g.broken.length) say(`${k}\n${show(0, g.broken.map(x => `broken: ${x}`))}`);
        else if (!r) say(`${k}: not in the record`); else if (r[0] !== g.look || (j.shot && r[1] !== g.shot) || (words(j) !== undefined && words(j) !== g.text)) off.push(j); }
      // The record is hashes. The page of the record, from its commit, is drawn here too: that gives the words, and it tells another machine from another page.
      for (const g of chunks(off, 24).slice(0, quiet ? 1 : 40)) { const now = await see(b, s.url, g, true), was = await see(b, await before(), g, true);
        for (const j of g) { const k = id(j), l = differ(was[k], now[k]), px = j.shot && was[k].shot !== now[k].shot && far(was[k].png, now[k].png);
          if (!l.length && !px) { other++; continue; }
          const w = words(j); if (w !== undefined && w !== now[k].text) l.unshift(...lines(w, now[k].text).slice(0, 4).map(x => `text ${x}`));
          if (px) { l.push(`${px} pixels of the picture`); keep(k, was[k].png, now[k].png); }
          say(`${k}: ${l.length} values\n${show(0, l)}`); } }
      if (!pick.looks && !only && !quiet && p !== 'wide') { const n = new Set(Object.values(got).flatMap(g => g.pictures)), all = read('pictures.txt').split('\n').filter(l => l && l[0] !== '#').map(l => l.split('\t')[0]), gone = all.filter(x => !n.has(x)); if (gone.length) say(`${gone.length} of ${all.length} pictures are on no address: ${gone.slice(0, 5)}`);
        console.log(`${p}: ${jobs.length} looks, ${Object.values(got).reduce((m, g) => m + g.pictures.length, 0)} pictures shown, ${n.size} different ones, none broken; ${secs()} s`); } }
    const compare = async (name, now, run) => { const was = blocks(name), is = blocks(now); for (const x of Object.keys(is).filter(x => !(x in was))) say(`${x}: not in the record\n${show(0, is[x].split('\n').slice(1), 40)}`);
      const k = Object.keys(is).filter(k => k in was && was[k] !== is[k]); if (!k.length) return;
      const own = /^(offline|network|faces|pictures|contrast|one kind|search: a second)/; // nothing of a machine is in these lines, only words and numbers of the page: what differs is a fault, also when the page of the record has the same one
      for (const x of k.filter(x => own.test(x))) say(`${x}\n${show(0, lines(was[x], is[x]))}`);
      const rest = k.filter(x => !own.test(x)); if (!rest.length) return;
      const again = blocks(await run(await before(), rest)); for (const x of rest) if (again[x] === is[x] && !/^it (stops|does not open):/m.test(is[x])) other++; /* a case that stops is no equal one, also when the page of the record stops too: a dead browser would be green */ else say(`${x}\n${show(0, lines(again[x], is[x]))}`); };
    if (list.some(p => /^press/.test(p))) { const j = pick.press ? PRESS.filter(j => pick.press.includes(`${j.lang} ${j.hash}`)) : pressed(list); if (j.length) { const now = await press(b, s.url, j); await compare(zip('press.txt.gz'), now, (u, k) => press(b, u, PRESS.filter(j => k.includes(`${j.lang} ${j.hash}`)))); if (!quiet) console.log(`${list.filter(p => /^press/.test(p))}: ${now.split('\n').length - 1 - j.length} controls on ${j.length} addresses; ${secs()} s`); } }
    for (const name of list.filter(p => p === 'cases' || HALVES[p])) { const now = await feel(b, s.url, pick.cases ?? only, from, plant, HALVES[name]); if (now.trim()) { await compare(read('behaviour.txt'), now, (u, k) => feel(b, u, k, `git:${rec.app}`)); if (!quiet) console.log(`${name}: ${now.split(/^## /m).length - 1}; ${secs()} s`); } }
    if (!quiet && !only && !part) { const have = new Set(Object.values(LOOKS).flat().map(id)), lost = Object.keys(rec.states).filter(k => !have.has(k)); if (lost.length) say(`${lost.length} states of the record are opened no more: ${lost.slice(0, 5)}`); }
  } finally { s.close(); old?.close(); }
  if (other && !quiet) console.log(`  ${other} are not as in the record, and equal to the page of the record drawn on this machine`);
  return found;
}
const keep = (k, was, now) => { if (!shots) return; mkdirSync(shots, { recursive: true }); const n = join(shots, k.replace(/[^\w]+/g, '-')); writeFileSync(`${n}-was.png`, was); writeFileSync(`${n}-now.png`, now); };
const NEAR = 2; // of 255: other rounding when a layer is put together in another order. Nobody sees it
function far(a, b) { const p = pixels(a), q = pixels(b); if (p.length !== q.length) return 'all'; let n = 0; for (let i = 0; i < p.length; i += 3) if (Math.max(Math.abs(p[i] - q[i]), Math.abs(p[i + 1] - q[i + 1]), Math.abs(p[i + 2] - q[i + 2])) > NEAR) n++; return n; }

if (parts.includes('live') || command === 'live') { process.exitCode = await live(ADDRESSES, KINDS, see, id, differ, from); }
else { const b = await browser(); try {
  if (command === 'write') {
    if (!from || only) throw new Error('write <commit>: the whole record, from a commit of main (or --part press-pt,press-en or cases: that file alone)');
    const app = commit(from), s = await serve(`git:${app}`), all = {}; mkdirSync(at(''), { recursive: true });
    if (part && JSON.parse(read('looks.json')).app !== app) throw new Error('one part alone: only from the commit that the record is from');
    if (!part) {
    for (const p of Object.keys(LOOKS)) Object.assign(all, await see(b, s.url, LOOKS[p]));
    const wrong = Object.entries(all).filter(([, g]) => g.broken.length); if (wrong.length) console.log(`BROKEN in the page of the record:\n${wrong.map(([k, g]) => `  ${k}: ${g.broken}`).join('\n')}`);
    const L = Object.values(LOOKS).flat(), text = Object.fromEntries(L.filter(j => j.screen === 'p390' && j.mode === 'dark').map(j => [`${j.lang} ${j.hash}`, all[id(j)].text])), pics = new Map();
    for (const j of L) for (const x of all[id(j)].pictures) pics.set(x, new Set([...(pics.get(x) ?? []), j.hash]));
    writeFileSync(at('looks.json'), `{"chromium":"${b.version()}","app":"${app}","states":{\n${L.map(j => `${JSON.stringify(id(j))}:${JSON.stringify([all[id(j)].look, all[id(j)].shot].filter(Boolean))}`).join(',\n')}\n}}\n`);
    writeFileSync(at('text.json.gz'), gzipSync(JSON.stringify(text), { level: 9 }));
    writeFileSync(at('pictures.txt'), `# Each picture: sha256 (16 letters), bytes, width x height, then each address that shows it.\n${[...pics].map(([k, v]) => `${k}\t${[...v].join(' ')}`).sort().join('\n')}\n`);
    console.log(`${L.length} looks, ${pics.size} pictures; ${secs()} s`);
    }
    if (parts.includes('press-pt') && parts.includes('press-en')) writeFileSync(at('press.txt.gz'), gzipSync(await press(b, s.url, PRESS), { level: 9 })); console.log(`presses; ${secs()} s`);
    if (parts.includes('cases')) writeFileSync(at('behaviour.txt'), await feel(b, s.url, undefined, `git:${app}`)); s.close(); console.log(`the record, from ${app}; ${secs()} s`);
  } else if (command === 'twice') {
    const s = await serve(from); let n = 0;
    for (const p of parts.filter(p => LOOKS[p])) { const j = jobsOf(p), full = !!only, x = await see(b, s.url, j, full), y = await see(b, s.url, [...j].reverse(), full), d = j.filter(k => x[id(k)].look !== y[id(k)].look || (k.shot && far(x[id(k)].png, y[id(k)].png))); n += d.length; for (const k of d) if (k.shot) keep(id(k), x[id(k)].png, y[id(k)].png); console.log(`${p}: ${j.length} looks twice, ${d.length} differ: ${d.slice(0, 5).map(id)}; ${secs()} s`); for (const k of d.slice(0, 10)) console.log(show(0, [id(k), ...x[id(k)].broken, ...y[id(k)].broken, ...(full ? [...differ(x[id(k)], y[id(k)]), k.shot && x[id(k)].png ? `${far(x[id(k)].png, y[id(k)].png)} pixels` : ''] : [])])); }
    for (const [p, run] of [...['press-pt', 'press-en'].map(p => [p, () => press(b, s.url, pressed([p]))]), ['cases', () => feel(b, s.url, only, from ?? ROOT)]]) if (parts.includes(p)) { const x = blocks(await run()), y = blocks(await run()), d = Object.keys(x).filter(k => x[k] !== y[k]); n += d.length; console.log(`${p}: ${Object.keys(x).length} twice, ${d.length} differ; ${secs()} s`); for (const k of d.slice(0, 10)) console.log(`  ${k}\n${show(0, lines(x[k], y[k]))}`); }
    s.close(); bad = n; console.log(`${n} differences`);
  } else if (command === 'plant') {
    let n = 0;
    for (const x of PLANTS.filter(p => wanted(p.name))) { const own = x.broken ? await browser({ broken: x.broken, many: 2 }) : b, found = await check(own, ROOT, { ...x.files }, /* a new object: site() lets go of its sites with it */ { list: PARTS.filter(p => (x.looks && LOOKS[p]?.some(j => x.looks.includes(id(j)))) || (/^press/.test(p) ? x.press : x[p])), pick: { looks: x.looks ?? [], press: x.press ?? [], cases: x.cases ?? [] }, quiet: true });
      if (x.broken) await own.close(); if (found.length) { n++; console.log(`found: ${x.name}\n${found[0].split('\n').slice(0, 3).join('\n').slice(0, 420)}`); } else fail(`NOT FOUND: ${x.name}`); }
    console.log(`${n} of ${n + bad} planted faults found; ${secs()} s`); if (!n) bad = 1;
  } else if (command === 'check') { await check(b, from ?? ROOT, {}); console.log(`${bad ? `DIFFERENT: ${bad}` : 'EQUAL'} (${parts}); ${secs()} s; Chromium ${b.version()}`); }
  else throw new Error(`no command ${command}`);
} finally { await b.close(); } process.exitCode = bad ? 1 : 0; }
