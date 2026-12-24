// The page with no network. The build fills in the list and its number (vite.config.mjs) and puts this file beside the page.
//
// The page comes from the network first, then from the store. The store also answers when the network does not within some seconds, and when the
// script of a new page does not come. The files with letters in their name come from the store first: a new text
// has a new name, so an old page can never meet a new file, or a new page an old one. A new version takes over only when its store can open
// the page; until then the version before stays whole, and after that its files stay until the next one, for a tab that is still open.
//
// The pictures come last, when the page is open and its worker is at work, a few at a time. They have one store for all versions: a picture that did
// not change is never asked for again. One that fails does not stop the others, and no picture stops a version.
//
// This file stays at its address for ever. A phone that has it asks for it again; an answer 404 leaves the old one at work. To take it away: docs/plans/w2/way-back.md.
const FILES = __FILES__; // address: what its bytes must be. A page of a hotel network that comes in place of a file does not get into the store
const OURS = 'wado-ryu-', STORE = OURS + '__VERSION__'; // the host has other sites, and all of them see one list of stores
const full = file => new URL(file, self.registration.scope).href, PAGE = full('./'), SINCE = full('assets/since'); // since when a version is at work: a small text in its store
const PICTURES = OURS + 'pictures';
const needed = file => file === './' || file.endsWith('.js'), picture = file => file.endsWith('.jpg'); // without the first the page does not open
const FEW = 4, SOON = 4000, LONG = 20000, AGAIN = 5000; // pictures at one time; then milliseconds: for the page when a store has one, for a face or for the next part of a script, and for a new try after a script that failed
let failed = -AGAIN; // when a script did not come

const look = (name, url) => caches.match(url, { cacheName: name }).catch(() => undefined); // caches.open would make a store again that was taken away a moment before
/** The stores of the other versions, the one that was last at work first: [name, can it open the page]. After a way back to an older version the order is not that of their making. */
async function before() {
  const out = [];
  for (const name of await caches.keys()) if (name.startsWith(OURS) && name !== STORE && name !== PICTURES) {
    const since = await look(name, SINCE);
    out.push([name, !!await look(name, PAGE), since ? Number(await since.text()) : 0]);
  }
  return out.sort((a, b) => b[2] - a[2]);
}
/** A file from the store of this version, or of the one before. A store that does not work is as an empty one. */
async function kept(url) {
  try {
    if (picture(url)) return await look(PICTURES, url);
    const own = await look(STORE, url);
    if (own) return own;
    for (const [name] of await before()) { const old = await look(name, url); if (old) return old; }
  } catch { /* nothing kept */ }
}
const plain = (body, answer) => new Response(body, { headers: { 'content-type': answer.headers.get('content-type') || '' } }); // a body that is read is no longer packed
/** The next part of a file, or an error when nothing comes for a long time. */
function part(reader) {
  let clock;
  return Promise.race([reader.read(), new Promise((_, no) => { clock = setTimeout(() => no(new Error('it stands still')), LONG); })]).finally(() => clearTimeout(clock));
}
/** One file from the network, whole and with the right bytes. A question that stands still is given up: it would hold the same question of the page, and the next worker. */
async function get(file, cache, priority = 'auto') {
  const stop = new AbortController(), clock = setTimeout(() => stop.abort(), LONG), parts = [];
  try {
    const answer = await fetch(full(file), { cache, priority, redirect: 'error', signal: stop.signal });
    clearTimeout(clock);
    if (!answer.ok) throw Object.assign(new Error(`${answer.status} ${file}`), { status: answer.status });
    const reader = answer.body.getReader();
    for (let p = await part(reader); !p.done; p = await part(reader)) parts.push(p.value);
    const bytes = await new Blob(parts).arrayBuffer(), sum = new Uint8Array(await crypto.subtle.digest('SHA-256', bytes));
    if (`sha256-${btoa(String.fromCharCode(...sum))}` !== FILES[file]) throw new Error(`other bytes: ${file}`);
    return plain(bytes, answer);
  } catch (e) { stop.abort(); throw e; } finally { clearTimeout(clock); }
}
/** The same, and not from the cache of the browser when that has other bytes. */
const good = (file, priority) => get(file, 'default', priority).catch(e => { if (/^other/.test(e.message)) return get(file, 'reload', priority); throw e; });
/** Takes what is not in the store yet: the script, then the page, then the faces. A file that fails, or never ends, does not stop the others. */
async function fill() {
  const store = await caches.open(STORE), out = { lost: [], full: false };
  const take = async file => {
    const url = full(file);
    try {
      if (await store.match(url)) return;
      const old = file === './' ? undefined : await kept(url);
      await store.put(url, old || await (file === './' ? get(file, 'reload') : good(file)));
    } catch (e) { out.lost.push(file); if (e.name === 'QuotaExceededError') out.full = true; }
  };
  const list = Object.keys(FILES).filter(file => file !== './' && !picture(file));
  await Promise.all(list.filter(needed).map(take));
  if (!out.lost.some(needed)) await take('./'); // so a store that has the page can open it
  else out.lost.push('./');
  if (!out.full) await Promise.all(list.filter(file => !needed(file)).map(take));
  if (!await caches.has(STORE)) out.lost.push('./'); // another site of this host took all stores away
  return out;
}
let work; // two tabs, or a visit and a message, wait for the same work
const pictures = () => (work ??= takePictures().catch(() => {}).finally(() => { work = undefined; }));
/** Takes the pictures that are not in their store yet. The next visit goes on where this one ended. */
async function takePictures() {
  const store = await caches.open(PICTURES), has = new Set((await store.keys()).map(r => r.url)), list = Object.keys(FILES).filter(file => picture(file) && !has.has(full(file)));
  let stop = false;
  const take = async () => {
    while (list.length && !stop && !self.registration.waiting) { // a new version waits until the work of this one ends
      const file = list.shift();
      try { await store.put(full(file), await good(file, 'low')); }
      catch (e) { if (e.name === 'QuotaExceededError' || e.status === 429 || /^other/.test(e.message)) stop = true; } // a full phone, a site that has enough of the questions, a hotel that answers for the site: no use to go on now
    }
  };
  await Promise.all(Array.from({ length: FEW }, take));
}
/** Takes pictures away, one by one: a store that is deleted whole gives its room back only when no one holds it any more. Gives how many. */
async function drop(which) {
  const store = await caches.open(PICTURES), gone = (await store.keys()).filter(r => which(r.url));
  for (const { url } of gone) await store.delete(url);
  return gone.length;
}

self.addEventListener('install', e => e.waitUntil((async () => {
  let whole = false; // of the other versions one stays: the last at work that can open the page
  for (const [name, opens] of await before()) if (opens && !whole) whole = true; else await caches.delete(name);
  let { lost, full } = await fill();
  if (full && lost.some(needed) && await drop(() => true)) ({ lost, full } = await fill()); // the page is worth more than the pictures
  if (lost.some(needed)) { // what came stays in the store, and the browser tries again at the next visit; a full phone gets its room back
    if (full) await caches.delete(STORE);
    throw new Error(`not this time: ${lost}`);
  }
  await self.skipWaiting();
})()));

self.addEventListener('activate', e => e.waitUntil((async () => {
  await stamp(true);
  await self.clients.claim(); // the page hears that, and asks for the pictures: work in this event would hold each request of the page
  await drop(url => !FILES[url.slice(full('./').length)]); // pictures that this version does not have
})().catch(() => {})));
self.addEventListener('message', e => { if (e.data === 'pictures') e.waitUntil(pictures()); });
/** Writes since when this version is at work. Only the worker that is at work calls it. */
async function stamp(again) {
  try { if (again || await look(STORE, PAGE) && !await look(STORE, SINCE)) await (await caches.open(STORE)).put(SINCE, new Response(String(Date.now()))); } catch { /* a full phone */ }
}

async function page(request) {
  const own = await kept(PAGE);
  if (own && Date.now() - failed < AGAIN) return own; // the page asks again because its script did not come
  const stop = new AbortController(), clock = own && setTimeout(() => stop.abort(), SOON); // a question that hangs is given up: it would hold the next visit too
  let answer = await fetch(request.url, { cache: 'no-cache', redirect: 'manual', signal: stop.signal }).catch(() => undefined);
  if (own && answer && answer.ok) answer = await answer.arrayBuffer().then(all => plain(all, answer), () => undefined); // the whole page, not only its beginning
  clearTimeout(clock);
  if (answer && (answer.status < 400 || answer.status === 404 || answer.status === 410)) return answer; // a way to another address, and a site that is gone, are the word of the site
  return own || answer || Response.error();
}
async function asset(request, url) {
  const own = await kept(url);
  if (own) return own;
  if (!needed(url)) return fetch(request);
  try { const answer = await fetch(request); if (answer.ok) return watched(answer); failed = Date.now(); return answer; }
  catch (e) { failed = Date.now(); throw e; }
}
/** A script on its way to the page. One that breaks off, or stands still, ends with an error: then the page asks again and gets the stored version. */
function watched(answer) {
  let from;
  try {
    return plain(new ReadableStream({
      start() { from = answer.body.getReader(); },
      async pull(to) {
        try { const p = await part(from); if (p.done) to.close(); else to.enqueue(p.value); }
        catch (e) { failed = Date.now(); from.cancel().catch(() => {}); to.error(e); }
      },
      cancel(why) { return from.cancel(why); },
    }), answer);
  } catch { return answer; } // a browser that makes no such streams
}

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = e.request.url.split(/[?#]/)[0];
  if (e.request.mode === 'navigate') {
    if (url !== PAGE && url !== PAGE + 'index.html') return;
    e.respondWith(page(e.request));
    e.waitUntil(fill().then(() => stamp()).catch(() => {}).then(pictures)); // a file that did not come at the first visit
  } else if (url.startsWith(full('assets/'))) e.respondWith(asset(e.request, url));
});
