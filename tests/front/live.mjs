// The real outside hosts, not the stand-ins. The page asks YouTube alone; the page of the record (v75) asked cdnjs and Google too: are their
// files still the ones that the proof uses, and does the page of today open on an open network?
// Needs an open network, so it runs on GitHub (the part `live` of the gate). A host that gives no answer is told and is no failure: it says
// nothing about the change. A wrong file, a page that does not open or a picture that does not load is a failure.
//   node tests/front/front.mjs live          the four scripts, the faces, one address of each kind
//   node tests/front/front.mjs live site     also `live files`, each film, and the live page with the network cut (eleven minutes)
//   node tests/front/front.mjs live files     each file of the built site answers 200 on the live site, each other file of the repo 404 (seconds; HEAD must be what is live)
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { browser, HERE, open, OUTSIDE, pool, ROOT, serve, site as built } from './app.mjs';
import { ready } from './offline.mjs';

const UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36', SITE = 'https://apcanario.github.io/wado-ryu/';
const sha = b => createHash('sha256').update(b).digest('hex').slice(0, 16);
const ask = async (url, how = {}) => { for (let n = 0; ; n++) try { return await fetch(url, { headers: { 'user-agent': UA }, signal: AbortSignal.timeout(20000), ...how }); } catch (e) { if (n === 2) return { status: 0, ok: false, why: e.cause?.code ?? e.message }; } };

const ROUNDS = Number(process.env.FRONT_ROUNDS) || 1; // more, to look for an unsteady look
/** The site built from HEAD: each of its files must answer 200 with its size, each other file of the repo 404. Gives what is wrong. */
export async function files(site) {
  const app = built('git:HEAD'), l = [...app].map(([p, body]) => ({ p, app: true, size: body.length })), wrong = [];
  l.push(...execFileSync('git', ['ls-tree', '-r', '--name-only', '-z', 'HEAD'], { cwd: ROOT }).toString().split('\0').filter(p => p && !app.has(p)).map(p => ({ p, app: false })));
  l.push(...['', 'site/index.html', 'src/app.jsx', 'archive/', 'sources/', 'docs/', 'node_modules/typescript/package.json', 'nope'].map(p => ({ p, app: !p }))); // the address of the site itself, and what is no file
  await pool(l, 8, async f => { const r = await ask(site + f.p.split('/').map(encodeURIComponent).join('/'), { method: 'HEAD', headers: { 'user-agent': UA, 'accept-encoding': 'identity' } }), is = r.headers?.get('content-length'); f.status = r.status;
    if (r.status !== (f.app ? 200 : 404)) wrong.push(`${r.status} ${r.why ?? ''} in place of ${f.app ? 200 : 404}: ${f.p || 'the page'}`); else if (f.app && f.size && is && Number(is) !== f.size) wrong.push(`${is} bytes in place of ${f.size}: ${f.p}`); });
  console.log(`SITE ${site}: ${l.length} addresses asked; 200: ${l.filter(f => f.status === 200).map(f => f.p || 'the page').join(', ')}; 404: ${l.filter(f => f.status === 404).length}`);
  return wrong;
}

export async function live(ADDRESSES, KINDS, see, id, differ, what) {
  let bad = 0, closed = 0; const fail = t => { bad++; console.log(`DIFFERENT ${t}`); }, note = t => console.log(`  ${t}`);
  if (what === 'files') { for (const w of await files(SITE)) fail(w); return bad ? 1 : 0; }
  for (const [name, file] of [['family=DM+Sans:ital,wght@0,400;0,500;0,700;0,800&family=Space+Mono:wght@400;700&display=swap', 'text.css'], ['family=Material+Symbols+Rounded:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap', 'icons.css']]) {
    const r = await ask(`https://fonts.googleapis.com/css2?${name}`); if (!r.ok) { closed++; note(`Google gives no style sheet: ${r.status} ${r.why ?? ''}`); continue; }
    note(`${file}: ${(await r.text()) === readFileSync(join(HERE, 'outside', file), 'utf8') ? 'the same as the stand-in' : 'Google has another one now; the site keeps its own'}`); }
  for (const [at, file] of Object.entries(OUTSIDE)) { const r = await ask(`https://${at}`), body = r.ok && Buffer.from(await r.arrayBuffer()), icon = at.includes('materialsymbols');
    if (!r.status || r.status === 403) { closed++; note(`no answer: ${at} (${r.status} ${r.why ?? ''})`); } else if (!r.ok) fail(`${r.status} ${at}`);
    else if (icon) note(`the icon face: ${body.length} bytes; the stand-in holds the icons in use, ${readFileSync(file).length} bytes`);
    else if (sha(body) !== sha(readFileSync(file))) (at.startsWith('cdnjs') ? fail : note)(`${at}: not the bytes of the stand-in`); else note(`the same bytes: ${at} (${body.length}, ${r.headers.get('cache-control')})`); }
  if (closed) console.log(`NOT PROVED: ${closed} outside files of the page of the record gave no answer here`);
  // The same page, one time with the real network and one time with the stand-ins, on this machine: what differs then comes from the network.
  const b = await browser({ live: true }), s = await serve(), own = await browser();
  try { const jobs = KINDS.map(({ hash }) => ({ screen: 'p390', lang: 'pt', mode: 'dark', hash, fresh: true }));
    for (let round = 0; round < ROUNDS; round++) { const [got, stand] = [await see(b, s.url, jobs, true), await see(own, s.url, jobs, true)]; let n = 0;
      for (const j of jobs) { const g = got[id(j)], w = g.broken.filter(x => !/youtube|doubleclick|google\.com|Permissions policy|play\.google/i.test(x)); if (w.length) { fail(`${id(j)} with the real hosts: ${w}`); continue; }
        const l = differ(stand[id(j)], g); if (!l.length) n++; else fail(`${j.hash}: ${l.length} values are others with the real hosts (stand-in -> real)\n${l.slice(0, 12).map(x => `    ${x}`).join('\n')}`); }
      console.log(`${jobs.length} addresses opened with the real network: ${n} look as with the stand-ins`); }
    if (what === 'site') await whole(b, ADDRESSES);
  } finally { await b.close(); await own.close(); s.close(); }
  return bad ? 1 : 0;

  async function whole(b) {
    for (const w of await files(SITE)) fail(w);
    for (const p of ['', 'tokens.css', 'sw.js']) { const r = await ask(SITE + p); console.log(`SITE HEAD ${p || 'the page'}: ${r.status} ${['cache-control', 'etag', 'content-length', 'content-encoding', 'last-modified'].map(h => `${h}=${r.headers?.get(h)}`).join(' ')}`); }
    const page = readFileSync(join(ROOT, 'src/app.jsx'), 'utf8'), v = page.slice(page.indexOf('const KATA_VIDEOS'), page.indexOf('function KataDetailView')), films = [...new Set([...v.matchAll(/(?:id:|":)"([\w-]{11})"/g)].map(m => m[1]))];
    for (const f of films) { const r = await ask(`https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${f}&format=json`); console.log(`FILM ${f} ${r.status} ${r.ok ? (await r.json()).title : ''}`); }
    const a = await open(b, SITE, { lasting: true }); try { await a.load('#/kata'); console.log(`CUT the live page opens (${await ready(a.page)}): ${await a.page.evaluate(() => document.querySelector('h1').innerText)}`); await a.context.setOffline(true);
      const how = async (w, p, go) => console.log(`CUT ${w}: ${await go().then(() => 'opens', e => /ERR_\w+/.exec(e.message)?.[0] ?? e.message)}; ${await p.evaluate(() => `${document.querySelector('#root')?.innerText.length ?? 'no'} letters, faces ${[...document.fonts].filter(f => f.status === 'loaded').length}`).catch(() => 'no page')}`);
      const p = await a.context.newPage(); await how('a new tab at once', p, () => p.goto(SITE + '#/kata', { waitUntil: 'load' })); await how('  its reload', p, () => p.reload({ waitUntil: 'load' }));
      await new Promise(d => setTimeout(d, 630000)); const q = await a.context.newPage(); await how('a new tab after ten minutes', q, () => q.goto(SITE + '#/kata', { waitUntil: 'load' })); } finally { await a.close(); }
  }
}
