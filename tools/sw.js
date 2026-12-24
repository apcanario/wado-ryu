// The page with no network. The build fills in the list and its number (vite.config.mjs) and puts this file beside the page.
//
// The page comes from the network first, then from the store. The files with letters in their name come from the store first: a new text
// has a new name, so an old page can never meet a new file, or a new page an old one. A new version takes over only when its store can open
// the page; until then the version before stays whole. The files of the version before stay until the next one, for a tab that is still open.
//
// This file stays at its address for ever. A phone that has it asks for it again; an answer 404 leaves the old one at work. To take it away: docs/plans/w2/way-back.md.
const FILES = __FILES__; // address: what its bytes must be. A page of a hotel network that comes in place of a file does not get into the store
const OURS = 'wado-ryu-', STORE = OURS + '__VERSION__'; // the host has other sites, and all of them see one list of stores
const full = file => new URL(file, self.registration.scope).href, PAGE = full('./');
const needed = file => file === './' || file.endsWith('.js'); // without these the page does not open

/** The stores of other versions, the newest first that can open the page. */
async function before() {
  const out = [];
  for (const name of (await caches.keys()).reverse()) if (name.startsWith(OURS) && name !== STORE) out.push([name, !!await (await caches.open(name)).match(PAGE)]);
  return out;
}
/** A file from the store of this version, or of the one before. */
async function kept(url) {
  const own = await (await caches.open(STORE)).match(url);
  if (own) return own;
  for (const [name] of await before()) { const old = await (await caches.open(name)).match(url); if (old) return old; }
}
/** Takes what is not in the store yet, the page last. A file that fails does not stop the others. Gives the files that are still not there. */
async function fill() {
  const store = await caches.open(STORE), lost = [];
  const take = async file => {
    const url = full(file);
    if (await store.match(url)) return;
    const ask = cache => fetch(url, { integrity: FILES[file], cache, redirect: 'error' }).then(r => { if (!r.ok) throw new Error(`${r.status} ${file}`); return r; });
    try { await store.put(url, file === './' ? await ask('reload') : await kept(url) ?? await ask('default').catch(() => ask('reload'))); }
    catch { lost.push(file); }
  };
  await Promise.all(Object.keys(FILES).filter(file => file !== './').map(take));
  if (!lost.some(needed)) await take('./'); // so a store that has the page can open it
  return lost.concat(await store.match(PAGE) ? [] : './');
}

self.addEventListener('install', e => e.waitUntil((async () => {
  let whole = false; // of the other versions one stays: the newest that can open the page
  for (const [name, opens] of await before()) if (opens && !whole) whole = true; else await caches.delete(name);
  const lost = await fill();
  if (lost.some(needed)) throw new Error(`not this time: ${lost}`); // what came stays in the store; the browser tries again at the next visit
  await self.skipWaiting();
})()));

self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

async function page(request) {
  let answer;
  try { answer = await fetch(request.url, { cache: 'no-cache', redirect: 'manual' }); } catch { /* no network */ }
  if (answer && answer.status < 500) return answer; // also a 404 and a way to another address: the site has the last word
  return await kept(PAGE) ?? answer ?? Response.error();
}

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = e.request.url.split(/[?#]/)[0];
  if (e.request.mode === 'navigate') {
    if (url !== PAGE && url !== PAGE + 'index.html') return;
    e.respondWith(page(e.request));
    e.waitUntil(fill()); // a file that did not come at the first visit
  } else if (url.startsWith(full('assets/'))) e.respondWith(kept(url).then(r => r ?? fetch(e.request)));
});
