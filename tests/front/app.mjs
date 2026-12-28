// The site and the outside hosts of the page, served on this machine, and a browser that can reach nothing else. For the tests alone.
// The page of the record (v75) asks cdnjs for four scripts and Google for three faces. Here they come from the lock file (the same versions) and from
// outside/ (the faces of Google as they were on 2026-12-23; of the icon face only the icons in outside/icons.txt).
import { createServer } from 'node:http';
import { createServer as secure } from 'node:https';
import { execFileSync } from 'node:child_process';
import { createHash, X509Certificate } from 'node:crypto';
import { cpSync, existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { availableParallelism, tmpdir } from 'node:os';
import { dirname, extname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
import { source } from '../source.mjs';

export const HERE = dirname(fileURLToPath(import.meta.url)), ROOT = resolve(HERE, '../..');
const need = createRequire(import.meta.url), PAGE = readFileSync(join(HERE, 'page.js'), 'utf8');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp' };
const PATH = '/wado-ryu/', AT = /^(\/old)?\/wado-ryu\//; // the site is not at the root of its host

// ---- the site ----
// from: this repo or a commit of it (the site is built from its index.html and src/), a commit from before the build (site/, or the top), or a folder that is the upload itself.
// plant: { file: text => text }, a change that is not on the disk. 'page': index.html and each script and content file of src/ as one text. '/name': a file of the built site,
// without the letters that the build puts in its name; null: it is not there.
const parts = dir => ['index.html', ...Object.keys(source(dir))], plain = f => f.replace(/-[\w-]{8}(\.\w+)$/, '$1');
const git = (...a) => execFileSync('git', a, { cwd: ROOT, stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 1 << 28 });
const change = (what, text, how) => { const next = how(text); if (next === text) throw new Error(`the plant in ${what} changes nothing`); return next; };
/** The site as a list: { file: bytes }. A build takes a second and stops everything else here meanwhile, so each site is built one time in a run: the same place and the same plant give the same bytes. The list is a new one each time; its bytes are not to be changed. */
export function site(from = ROOT, plant = NONE) { const had = builds.get(plant) ?? new Map(); builds.set(plant, had); if (!had.has(from)) had.set(from, make(from, plant)); return new Map(had.get(from)); }
const NONE = {}, builds = new WeakMap();
function make(from, plant) {
  const commit = from.startsWith('git:') && from.slice(4), in_ = f => (commit ? git('ls-tree', '--name-only', commit, f).length : existsSync(join(from, f))), out = new Map();
  const dir = mkdtempSync(join(tmpdir(), 'site-')), take = d => { for (const f of readdirSync(d, { recursive: true, withFileTypes: true })) if (f.isFile()) { const p = join(f.parentPath, f.name); out.set(relative(d, p).split(sep).join('/'), readFileSync(p)); } };
  try {
    if (in_('vite.config.mjs')) {
      const WANT = ['index.html', 'src', 'tools', 'vite.config.mjs', 'package.json', ...['privacy.html'].filter(in_)]; // a commit from before 27 December 2026 has no page on privacy
      if (commit) execFileSync('tar', ['-x', '-C', dir], { input: git('archive', commit, ...WANT) }); else for (const f of WANT) cpSync(join(from, f), join(dir, f), { recursive: true });
      for (const [f, how] of Object.entries(plant)) { if (f[0] === '/') continue; const list = f === 'page' ? parts(dir) : [f], now = change(f, list.map(x => readFileSync(join(dir, x), 'utf8')).join('\0'), how).split('\0'); list.forEach((x, i) => writeFileSync(join(dir, x), now[i])); }
      symlinkSync(join(ROOT, 'node_modules'), join(dir, 'node_modules'));
      execFileSync(process.execPath, [join(ROOT, 'node_modules/vite/bin/vite.js'), 'build', '--logLevel', 'error'], { cwd: dir, stdio: ['ignore', 'pipe', 'pipe'] }); take(join(dir, 'dist'));
    } else if (commit) { const top = in_('site/index.html') ? 'site/' : ''; for (const f of ['index.html', 'tokens.css']) out.set(f, git('show', `${commit}:${top}${f}`)); }
    else take(resolve(from));
  } finally { rmSync(dir, { recursive: true, force: true }); }
  for (const [f, how] of Object.entries(plant)) if (f[0] === '/') { const list = [...out.keys()].filter(x => plain(x) === f.slice(1)); if (!list.length) throw new Error(`the plant finds no file ${f}`);
    for (const x of list) if (how) { const text = x.endsWith('.jpg') ? 'latin1' : 'utf8'; out.set(x, Buffer.from(change(f, out.get(x).toString(text), how), text)); } else out.delete(x); }
  return out;
}
/** A server with one site at /wado-ryu/. `now`: the files; a case can put others in their place while a tab is open. `rule`: file => 'cut' (no answer), 'gone' (404), a text that comes in place of the file, { status }, { half: 'cut' or 'stop' } (half of the file, then an end or nothing more), 'never' (no answer and no end), milliseconds to wait, or { until }: a promise, the answer waits for it. */
export async function serve(from = ROOT, plant = NONE) { return host(site(from, plant)); }
export async function host(files) {
  const s = { now: files, rule: () => undefined, log: [] };
  const server = createServer(async (q, r) => { const path = decodeURIComponent(new URL(q.url, 'http://x').pathname), file = AT.test(path) ? path.replace(AT, '') || 'index.html' : null, rule = s.rule(file), body = rule === 'gone' ? undefined : typeof rule === 'string' ? Buffer.from(rule) : s.now.get(file);
    if (rule === 'cut') { r.destroy(); return; } if (rule === 'never') return; if (rule?.status) { r.writeHead(rule.status); r.end(); return; } if (typeof rule === 'number') await new Promise(d => setTimeout(d, rule)); if (rule?.until) await rule.until;
    if (!body) { r.writeHead(path === '/favicon.ico' ? 204 : 404); r.end(); return; }
    const etag = `"${createHash('sha256').update(body).digest('hex').slice(0, 16)}"`, head = { 'content-type': typeof rule === 'string' ? 'text/html' : TYPES[extname(file)] ?? 'application/octet-stream', etag, 'content-length': body.length, 'cache-control': path.startsWith('/old') ? 'max-age=0' : 'max-age=600' }; // GitHub Pages says 600 seconds; under /old they are over
    const same = q.headers['if-none-match'] === etag; s.log.push({ file, bytes: same ? 0 : body.length, status: same ? 304 : 200 }); if (same) delete head['content-length']; r.writeHead(same ? 304 : 200, head); if (rule?.half && !same) { r.write(body.subarray(0, body.length / 2), () => { if (rule.half === 'cut') setTimeout(() => r.destroy(), 100); }); return; } r.end(same ? undefined : body); });
  await new Promise(done => server.listen(0, '127.0.0.1', done));
  const port = server.address().port;
  return Object.assign(s, { url: `http://127.0.0.1:${port}${PATH}`, close: () => { server.closeAllConnections(); server.close(); },
    // a request can come in while the server closes: without `again` it would never end, and close() with it
    cut: () => new Promise(done => { const again = setInterval(() => server.closeAllConnections(), 50); server.close(() => { clearInterval(again); done(); }); server.closeAllConnections(); }), back: () => new Promise(done => server.listen(port, '127.0.0.1', done)) });
}

// ---- the outside hosts: what they answer, with their own cache times ----
const YEAR = 'public, max-age=31536000', pack = (name, file) => join(dirname(need.resolve(`${name}/package.json`)), file), here = f => join(HERE, 'outside', f), CDN = 'cdnjs.cloudflare.com/ajax/libs/';
export const OUTSIDE = {
  [`${CDN}react/18.2.0/umd/react.production.min.js`]: pack('react', 'umd/react.production.min.js'),
  [`${CDN}react-dom/18.2.0/umd/react-dom.production.min.js`]: pack('react-dom', 'umd/react-dom.production.min.js'),
  [`${CDN}babel-standalone/7.23.9/babel.min.js`]: pack('@babel/standalone', 'babel.min.js'),
  [`${CDN}marked/12.0.1/marked.min.js`]: pack('marked', 'marked.min.js'),
};
const faces = [...readFileSync(here('text.css'), 'utf8').matchAll(/https:\/\/(\S+?)\)/g)].map(m => m[1]);
for (const f of faces) OUTSIDE[f] = here(f.split('/').pop());
OUTSIDE[/https:\/\/(\S+?)\)/.exec(readFileSync(here('icons.css'), 'utf8'))[1]] = here('material-symbols-rounded.woff2');
function outside(q, broken) { // what the stand-in says to one request
  const { host, pathname, searchParams } = new URL(q.url, `https://${q.headers.host}`), at = host + pathname;
  if (broken.some(b => at.includes(b) || q.url.includes(b))) return [404, 'text/plain', 'no-store', 'planted'];
  if (at === 'fonts.googleapis.com/css2') return [200, 'text/css; charset=utf-8', 'private, max-age=86400, stale-while-revalidate=604800', readFileSync(here(searchParams.get('family').startsWith('Material') ? 'icons.css' : 'text.css'))];
  if (at.startsWith('www.youtube.com/embed/')) return [200, 'text/html', 'no-cache', '<!doctype html><title>a film</title><body style="background:#000">'];
  return OUTSIDE[at] ? [200, TYPES[extname(OUTSIDE[at])], YEAR, readFileSync(OUTSIDE[at])] : [404, 'text/plain', 'no-store', 'the stand-in does not have it'];
}

// One raster thread and no partial tiles: without these a picture of the same page differs by some edge pixels.
// One set of fallback letters (from the lock file) on each machine: a sign that no face of the page has takes its width from there.
const ARGS = ['--disable-partial-raster', '--num-raster-threads=1', '--disable-gpu', '--disable-lcd-text', '--disable-skia-runtime-opts', '--font-render-hinting=none', '--force-color-profile=srgb'];
/** A browser. live: with the real hosts; else each host but this machine is the stand-in. broken: parts of outside addresses that answer 404. slow: { part: milliseconds } that an answer waits. */
export async function browser({ live = false, broken = [], slow = {}, many = 8 } = {}) {
  const dir = mkdtempSync(join(tmpdir(), 'front-')), env = { ...process.env, CHROMIUM_HEADLESS_SHELL: 'playwright' }; let server, args = ARGS; // the shell that Playwright downloads: a cloud session can have another build beside it
  writeFileSync(join(dir, 'fonts.conf'), `<?xml version="1.0"?><!DOCTYPE fontconfig SYSTEM "fonts.dtd"><fontconfig><dir>${pack('dejavu-fonts-ttf', 'ttf')}</dir><cachedir>${join(dir, 'cache')}</cachedir></fontconfig>`);
  env.FONTCONFIG_FILE = join(dir, 'fonts.conf');
  if (!live) {
    const key = join(dir, 'key.pem'), cert = join(dir, 'cert.pem'); // made for this run, never kept in the repo
    execFileSync('openssl', ['req', '-x509', '-newkey', 'ec', '-pkeyopt', 'ec_paramgen_curve:prime256v1', '-nodes', '-days', '2', '-subj', '/CN=outside', '-keyout', key, '-out', cert], { stdio: 'ignore' });
    const x = new X509Certificate(readFileSync(cert)), pin = createHash('sha256').update(x.publicKey.export({ type: 'spki', format: 'der' })).digest('base64');
    server = secure({ key: readFileSync(key), cert: readFileSync(cert) }, async (q, r) => { const [code, type, cache, body] = outside(q, broken), late = Object.entries(slow).find(([k]) => (q.headers.host + q.url).includes(k)); if (late) await new Promise(d => setTimeout(d, late[1])); r.writeHead(code, { 'content-type': type, 'cache-control': cache, 'access-control-allow-origin': '*' }); r.end(body); });
    await new Promise(done => server.listen(0, '127.0.0.1', done));
    for (const k of Object.keys(env)) if (/_proxy$/i.test(k)) delete env[k];
    args = [...ARGS, '--no-proxy-server', `--host-resolver-rules=MAP * 127.0.0.1:${server.address().port}, EXCLUDE 127.0.0.1`, `--ignore-certificate-errors-spki-list=${pin}`];
  }
  const launch = () => chromium.launch({ args, env });
  const first = await launch().catch(e => { if (!/Executable doesn't exist/.test(e.message)) throw e; // not the package `playwright`: with it the gate installs system packages too
    execFileSync(process.execPath, [join(dirname(need.resolve('playwright-core/package.json')), 'cli.js'), 'install', '--only-shell', 'chromium'], { stdio: 'inherit' }); return launch(); });
  // One browser draws all its pages in one process, and that is the slow part here. So there are more, and the pages go to them in turn.
  const all = [first, ...await Promise.all(Array.from({ length: Math.min(many, availableParallelism()) - 1 }, launch))]; let turn = 0;
  return { version: () => first.version(), newContext: how => all[turn++ % all.length].newContext(how), lasting: how => chromium.launchPersistentContext(mkdtempSync(join(dir, 'person-')), { args, env, ...how }),
    close: async () => { await Promise.all(all.map(x => x.close())); server?.closeAllConnections(); server?.close(); } };
}

const phone = (width, height) => ({ viewport: { width, height }, isMobile: true, hasTouch: true });
export const SCREENS = { p390: phone(390, 844), w580: phone(580, 900), t768: phone(768, 1024), d1024: { viewport: { width: 1024, height: 768 } }, w1000: { viewport: { width: 1000, height: 800 } }, d1440: { viewport: { width: 1440, height: 900 } } };

/** One person with one browser: a screen, a language, a mode. worker: false is a browser that has none (then nothing fetches the 167 pictures beside the page). A new page has an empty storage but for `saved`. */
export async function open(b, url, { screen = 'p390', saved = {}, low = false, flat = false, blocked = false, held = true, lasting = false, worker = true } = {}) {
  const context = await b[lasting ? 'lasting' : 'newContext']({ ...SCREENS[screen], reducedMotion: low ? 'reduce' : 'no-preference', locale: 'en-GB', timezoneId: 'UTC' }), page = await context.newPage(), cdp = await context.newCDPSession(page);
  const said = [], asked = [], failed = [];
  page.on('pageerror', e => said.push(`error ${e.message.split('\n')[0]}`));
  page.on('console', m => { if (m.type() === 'error') said.push(`error ${m.text().split('\n')[0]}`); });
  page.on('request', r => { if (!r.url().startsWith('data:')) asked.push(r.url().replace(url, '')); });
  page.on('response', r => { if (r.status() >= 400) failed.push(`${r.status()} ${r.url().replace(url, '')}`); });
  page.on('requestfailed', r => { if (!/ERR_ABORTED/.test(r.failure()?.errorText)) failed.push(`${r.failure()?.errorText} ${r.url().replace(url, '')}`); });
  if (held) { await cdp.send('Animation.enable'); await cdp.send('Animation.setPlaybackRate', { playbackRate: 0 }); } // a motion stands at its first moment until calm() ends it
  await context.addInitScript(({ saved, flat, blocked }) => {
    if (blocked) Object.defineProperty(window, 'localStorage', { get() { throw new Error('the storage is blocked'); } });
    else try { if (!sessionStorage.getItem('__t')) { sessionStorage.setItem('__t', '1'); for (const [k, v] of Object.entries(saved)) localStorage.setItem(k, v); } } catch { /* a frame of another host */ }
    if (flat) delete Document.prototype.startViewTransition; // the change of a view, without its film: faster, the same end
  }, { saved, flat, blocked });
  if (!worker) await context.addInitScript(() => { delete Navigator.prototype.serviceWorker; });
  await context.addInitScript(PAGE);
  // A page that draws no more frames gives no answer and no error: then this says so, and the run goes on.
  const soon = (work, what) => { let clock; return Promise.race([work, new Promise((_, no) => { clock = setTimeout(() => no(new Error(`no answer in 60 s: ${what}`)), 60000); })]).finally(() => clearTimeout(clock)); };
  const call = (f, ...a) => soon(page.evaluate(([f, a]) => window.__t[f](...a), [f, a]), f);
  const app = { context, page, cdp, said, asked, failed, call, soon, url,
    /** A new load of an address, as from a link in a message. */
    load: async (hash = '#/') => { await page.goto('about:blank'); await page.goto(url + hash, { waitUntil: 'load' }); await call('settle'); },
    /** The same page goes to an address. */
    go: async hash => { await soon(page.evaluate(h => new Promise(done => { if (location.hash === h) return done(); addEventListener('hashchange', done, { once: true }); location.hash = h; }), hash), `go to ${hash}`); await call('settle'); },
    click: async at => { await page.evaluate(at => window.__t.find(at).click(), at); await call('settle'); },
    where: () => page.evaluate(() => location.hash),
    /** A picture as base64, of the top `height` of the page or of what the screen shows: the same pixels as page.screenshot(), packed for speed and not for size. */
    picture: async height => (await soon(cdp.send('Page.captureScreenshot', { format: 'png', optimizeForSpeed: true, ...(height && { captureBeyondViewport: true, clip: { x: 0, y: 0, width: page.viewportSize().width, height, scale: 1 } }) }), 'a picture')).data,
    stored: () => page.evaluate(() => { try { return Object.entries(localStorage).map(([k, v]) => `${k}=${v}`).sort().join(' ') || 'nothing'; } catch { return 'blocked'; } }),
    close: () => context.close().catch(() => {}) };
  return app;
}
// A small page of another kind goes before each address: the page keeps the cards of one kind from one item to the next (what is open, what has come), so without it a look hangs on the address before.
export const between = hash => (/^#\/exam/.test(hash) ? '#/kata/nope' : '#/exam/nope');
export async function pool(jobs, n, work) { // n at a time; the order of the results is that of the jobs
  const out = []; let i = 0;
  await Promise.all(Array.from({ length: Math.min(n, jobs.length) }, async () => { while (i < jobs.length) { const k = i++; out[k] = await work(jobs[k]); } }));
  return out;
}
