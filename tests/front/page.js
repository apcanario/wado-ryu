// Runs in the page beside the app (an init script). It waits, reads the look and presses; it changes nothing of the app.
// The parts of the page have no ids, so a part is named by its place: root/0/2/1 is the second child of the third child of ...
(() => {
  const raf = window.requestAnimationFrame.bind(window), frame = () => new Promise(d => raf(() => raf(d)));
  let drawn = false, busy = 0, last = ''; // changes of the page since the last question
  const watch = () => new MutationObserver(l => { busy += l.length; const m = l.at(-1); last = `${m.type} ${m.attributeName ?? ''} of ${m.target.localName ?? 'a text'} ${m.target.id ?? ''}`; }).observe(document, { subtree: true, childList: true, attributes: true, characterData: true });
  if (document.documentElement) watch(); else new MutationObserver((l, o) => { if (document.documentElement) { o.disconnect(); watch(); } }).observe(document, { childList: true });

  // ---- waiting: React has drawn one time (an error can empty the page after that: then it is empty, and that is what a person sees), each face that the page asked for is there, nothing moves ----
  const ends = a => { const e = a.effect?.getComputedTiming().endTime; return e !== Infinity && e != null; };
  function calm() { // a motion that ends is at its end; one that never ends stands at its first moment. Gives how many still ran
    let ran = 0; for (const a of document.getAnimations()) { if (ends(a)) { if (a.playState === 'finished') continue; ran++; try { a.finish(); } catch { a.cancel(); } } else { a.pause(); a.currentTime = 0; } } return ran; }
  async function settle() {
    for (let quiet = 0, n = 0; quiet < 2; n++) { if (n > 400) throw new Error(`the page does not come to rest: ${last}, faces ${document.fonts.status}, at ${scrollY}`); busy = 0; await frame(); const ran = calm(); await null; // the end of one motion can start the next: a colour that is handed down
      const still = !busy && !ran && document.fonts.status === 'loaded' && (drawn ||= !!document.querySelector('#root')?.firstElementChild); quiet = still ? quiet + 1 : 0; } }
  /** Down the page as a person goes, one screen at a time: each picture that waits for its turn loads, each card that waits comes. Then the start again. */
  async function walk() {
    const step = Math.max(200, innerHeight * .8), was = scrollY;
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) { scrollTo({ top: y, behavior: 'instant' }); await frame(); }
    await Promise.all([...document.images].map(i => (i.complete ? 0 : new Promise(d => { i.addEventListener('load', d, { once: true }); i.addEventListener('error', d, { once: true }); setTimeout(d, 4000); }))));
    scrollTo({ top: was, behavior: 'instant' }); await settle(); }

  // ---- what the page looks like ----
  const hash = s => { let a = 0xdeadbeef, b = 0x41c6ce57; for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); }
    a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909); b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
    return (b >>> 0).toString(16).padStart(8, '0') + (a >>> 0).toString(16).padStart(8, '0'); };
  // `style` and `class` are left out: what they do is in the computed values. `src` of a picture is its bytes, not its address. The width and height that
  // a picture has in the markup, and the form that the browser takes from them, are left out too: what they do is in the box, and in the case "pictures: the place".
  const LEFT = /^(style|class|src|srcset|xmlns|data-rv)$/, SIZE = /^(width|height)$/, styles = new Map(), bytes = new Map();
  const name = el => (el === document.documentElement ? 'html' : el === document.body ? 'body' : el.id ? `#${el.id}` : `${name(el.parentElement)}/${[...el.parentElement.children].indexOf(el)}`);
  let props;
  const PSEUDO = ['::before', '::after', '::marker', '::placeholder'];
  const round = v => Math.round(v * 100) / 100;
  async function picture(img) {
    const src = img.currentSrc || img.src;
    if (!bytes.has(src)) bytes.set(src, fetch(src).then(async r => { if (!r.ok) throw 0; const b = await r.arrayBuffer(); return [...new Uint8Array(await crypto.subtle.digest('SHA-256', b))].slice(0, 8).map(x => x.toString(16).padStart(2, '0')).join('') + ' ' + b.byteLength; }).catch(() => 'no bytes'));
    return `${await bytes.get(src)} ${img.naturalWidth}x${img.naturalHeight}`; }
  // ---- contrast: WCAG AA, as the page is drawn ----
  const rgba = c => { const m = c.match(/[\d.]+/g).map(Number); return /^color\(srgb/.test(c) ? [m[0] * 255, m[1] * 255, m[2] * 255, m[3] ?? 1] : [m[0], m[1], m[2], m[3] ?? 1]; }, over = (f, g) => [0, 1, 2].map(i => f[i] * f[3] + g[i] * (1 - f[3]));
  const light = c => { const [r, g, b] = c.map(v => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b; };
  const least = (s, own) => { const size = parseFloat(s.fontSize); return s.fontFamily.includes('Material Symbols') || !/[\p{L}\p{N}]/u.test(own) || size >= 24 || size >= 18.66 && s.fontWeight >= 700 ? 3 : 4.5; }; // signs (icons, arrows) and large texts need less
  const against = (f, g) => { const [x, y] = [light(over(f, g)), light(g)].sort((a, b) => b - a); return (x + .05) / (y + .05); };
  /** The texts that are hard to read: under 4.5:1 on the colour behind them, large ones and signs under 3:1. A gradient behind a text is measured by the cases "contrast"; one in its letters is not measured. */
  function dim(texts) {
    const grounds = new Map(), ground = el => { if (!el) return [255, 255, 255]; if (!grounds.has(el)) { const c = rgba(getComputedStyle(el).backgroundColor); grounds.set(el, c[3] === 1 ? c.slice(0, 3) : over(c, ground(el.parentElement))); } return grounds.get(el); }, out = [];
    for (const [el, s, own] of texts) { if (!el.getClientRects().length || /, 0\)$/.test(s.webkitTextFillColor)) continue; const g = ground(el), r = against(rgba(s.color), g);
      if (r < least(s, own)) out.push(`hard to read, ${r.toFixed(2)}:1: "${own.slice(0, 40)}" ${s.color} on ${g.map(Math.round)}`); }
    return [...new Set(out)]; }
  /** Where each text stands, and its colour; then the letters are away, for a picture of what is behind them. The bar on top is left out: it lies over the page. */
  function letters() {
    scrollTo({ top: 0, behavior: 'instant' }); const out = [];
    for (const el of document.querySelectorAll('#root *')) { const own = [...el.childNodes].filter(n => n.nodeType === 3 && n.data.trim()); if (!own.length || !el.getClientRects().length) continue;
      const s = getComputedStyle(el); let shown = 1, bar = false; for (let x = el; x; x = x.parentElement) { const c = getComputedStyle(x); shown *= +c.opacity; bar ||= /sticky|fixed/.test(c.position); } if (bar || /, 0\)$/.test(s.webkitTextFillColor)) continue;
      const f = rgba(s.color), words = own.map(n => n.data.trim()).join('|'); out.push({ words: words.slice(0, 40), color: s.color, f: [...f.slice(0, 3), f[3] * shown], least: least(s, words), boxes: own.flatMap(n => { const r = document.createRange(); r.selectNodeContents(n); return [...r.getClientRects()].map(b => [b.x + scrollX, b.y + scrollY, b.width, b.height]); }) }); }
    out.push(...fields().filter(f => !f.over)); hide(); return out; }
  const hide = () => { const st = document.createElement('style'); st.textContent = '#root *,#root *::placeholder{color:transparent!important;-webkit-text-fill-color:transparent!important;transition:none!important;caret-color:transparent!important}'; document.head.append(st); };
  /** The words in the fields: they are no text of the page, so nothing else here sees them. What a person typed, or the words that wait there, and where they stand. over: the field is in the bar or in the drawer. */
  function fields() { const g = document.createElement('canvas').getContext('2d');
    return [...document.querySelectorAll('#root input, #root textarea')].filter(el => el.getClientRects().length && (el.value || el.placeholder)).map(el => { const s = getComputedStyle(el), q = el.value ? s : getComputedStyle(el, '::placeholder'), r = el.getBoundingClientRect(), n = p => parseFloat(s[p]), size = n('fontSize'), left = n('borderLeftWidth') + n('paddingLeft'), f = rgba(q.color);
      g.font = `${s.fontWeight} ${s.fontSize} ${s.fontFamily}`; const words = el.value || el.placeholder; let over = false; for (let x = el; x; x = x.parentElement) over ||= /sticky|fixed/.test(getComputedStyle(x).position);
      return { words, color: q.color, f: [...f.slice(0, 3), f[3] * q.opacity], least: 4.5, over, waits: !el.value, boxes: [[r.x + left + scrollX, r.y + (r.height - size) / 2 + scrollY, Math.min(g.measureText(words).width, r.width - left - n('borderRightWidth') - n('paddingRight')), size]] }; }); }
  /** The texts that are hard to read on the pixels of that picture. One text counts by the worst tenth of what is behind it: one thin line of the background is no ground. */
  async function behind(png, texts) {
    const im = await createImageBitmap(await (await fetch(`data:image/png;base64,${png}`)).blob()), c = new OffscreenCanvas(im.width, im.height).getContext('2d', { willReadFrequently: true }), k = im.width / document.documentElement.clientWidth, out = []; c.drawImage(im, 0, 0); let n = 0;
    for (const t of texts) { let worst = [99]; for (const b of t.boxes) { const [x, y, w, h] = [Math.floor(b[0] * k), Math.floor(b[1] * k), Math.ceil(b[2] * k), Math.ceil(b[3] * k)]; if (w < 1 || h < 1 || x < 0 || x + w > im.width || y + h > im.height) continue;
        const d = c.getImageData(x, y, w, h).data, all = []; for (let i = 0; i < d.length; i += 28) { const g = [d[i], d[i + 1], d[i + 2]]; all.push([against(t.f, g), g]); } all.sort((p, q) => p[0] - q[0]); const m = all[Math.floor(all.length / 10)]; if (m[0] < worst[0]) worst = m; }
      if (worst[0] < 99) n++; t.r = worst[0]; if (worst[0] < t.least) out.push(`${worst[0].toFixed(2)}:1 "${t.words}" ${t.color} on ${worst[1]}`); }
    return { n, hard: [...new Set(out)], each: texts.map(t => t.r) }; }
  /** rows: one for each part. full: with each computed value, for the words of a difference; else the values are one hash. */
  async function look(full = false) {
    props ??= [...getComputedStyle(document.body)].filter(p => !p.startsWith('--')).sort();
    const rows = [], text = [], texts = [], pictures = [], broken = [], D = document.documentElement;
    const style = (s, img) => { let v = ''; for (const p of props) v += (img && p === 'aspect-ratio' ? s.getPropertyValue(p).replace(/^auto .*/, 'auto') : s.getPropertyValue(p)) + '\n'; if (full) return v; let h = styles.get(v); if (!h) styles.set(v, h = hash(v)); return h; };
    for (const el of [D, document.body, ...document.body.querySelectorAll('*:not(script)')]) {
      const s = getComputedStyle(el), r = el.getBoundingClientRect(), key = name(el);
      const own = [...el.childNodes].filter(n => n.nodeType === 3 && el.localName !== 'style').map(n => n.data.trim()).filter(Boolean).join('|');
      let more = [...el.attributes].filter(a => !LEFT.test(a.name) && !(el.localName === 'img' && SIZE.test(a.name))).map(a => `${a.name}=${a.value}`).sort().join(' ');
      if (el.localName === 'img') { const p = await picture(el); pictures.push(p); more += ` picture=${p}`; if (!el.complete || !el.naturalWidth || p.startsWith('no bytes')) broken.push(`${key} ${el.alt}`); }
      if (el.localName === 'iframe') more += ` src=${el.src}`;
      if ('value' in el && el.localName === 'input') more += ` value=${el.value}`;
      if (s.fontFamily.includes('Material Symbols') && Math.max(r.width, el.scrollWidth) > 1.5 * parseFloat(s.fontSize)) broken.push(`${key}: the icon ${own} is drawn as its name`);
      if (own) { text.push(own); texts.push([el, s, own]); } for (const a of ['alt', 'title', 'placeholder', 'aria-label']) if (el.getAttribute(a)) text.push(`[${el.getAttribute(a)}]`);
      rows.push([key, el.localName, more, own, `${round(r.x)} ${round(r.y)} ${round(r.width)} ${round(r.height)}${el.scrollWidth > el.clientWidth + 1 && s.overflowX !== 'visible' ? ` wide ${el.scrollWidth} at ${el.scrollLeft}` : ''}`, style(s, el.localName === 'img')]);
      for (const p of PSEUDO) { if (p === '::marker' ? s.display !== 'list-item' : p === '::placeholder' ? el.localName !== 'input' : false) continue;
        const q = getComputedStyle(el, p); if (/before|after/.test(p) && q.content === 'none') continue; rows.push([key + p, p, '', q.content, '', style(q)]); }
    }
    broken.push(...dim(texts)); const faces = [...document.fonts].filter(f => f.status === 'error').map(f => f.family); if (faces.length) broken.push(`face ${faces}`);
    for (const p of ['::-webkit-scrollbar', '::-webkit-scrollbar-thumb']) rows.push([`body${p}`, p, '', '', '', style(getComputedStyle(document.body, p))]);
    // The ground of chosen text is what the page sets. Its other values come from the text, and this browser keeps an old one of them after a change of mode.
    rows.push(['body::selection', '::selection', getComputedStyle(document.body, '::selection').backgroundColor, '', '', '']);
    rows.push(['page', 'page', `title ${document.title} ${[...document.querySelectorAll('meta')].map(m => `${m.name || 'charset'}=${m.content || m.getAttribute('charset')}`).join(' ')}`, '', `${D.scrollWidth} ${D.scrollHeight} at ${scrollX} ${scrollY}`, '']);
    return { look: hash(rows.map(r => r.join('\t')).join('\n')), text: text.join('\n'), pictures, broken, ...(full && { props, rows }) };
  }

  // ---- what can be pressed: a part with the hand over it, or a button, a link, a field ----
  const label = el => (el.getAttribute('aria-label') || el.innerText || el.placeholder || el.value || el.localName).trim().replace(/\s+/g, ' ').slice(0, 70);
  const controls = () => [...document.querySelectorAll('#root *')].filter(el => /^(button|a|input|select|summary|textarea|label)$/.test(el.localName) || (getComputedStyle(el).cursor === 'pointer' && getComputedStyle(el.parentElement).cursor !== 'pointer')).map(el => ({ at: name(el), label: label(el), tag: el.localName, nested: getComputedStyle(el.parentElement).cursor === 'pointer' }));
  const find = at => { const [root, ...way] = at.split('/'); let el = root === 'html' ? document.documentElement : root === 'body' ? document.body : document.getElementById(root.slice(1)); for (const i of way) el = el?.children[i]; return el ?? null; };
  /** Bring it into view and ask the browser what a finger there would meet. */
  function meets(at) { const el = find(at); if (!el) return 'gone'; el.scrollIntoView({ block: 'center', inline: 'center', behavior: 'instant' }); const r = el.getBoundingClientRect(), hit = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
    return !hit ? 'nothing there' : el.contains(hit) ? '' : `${name(hit)} is over it`; }
  const words2 = () => document.querySelector('#root').innerText, empty = () => !document.querySelector('#root').firstElementChild;

  // ---- motion: the words of each transition and animation that runs now ----
  const moves = () => [...new Set(document.getAnimations().map(a => { const e = a.effect, x = e.getTiming(); return `${e.target.id ? '#' + e.target.id : e.target.localName}${e.target.className && typeof e.target.className === 'string' ? '.' + e.target.className.trim().split(/\s+/)[0] : ''}${e.pseudoElement ?? ''} ${a.transitionProperty ?? a.animationName ?? 'other'} ${x.duration}ms${x.delay ? ` after ${x.delay}ms` : ''}${x.iterations === Infinity ? ' for ever' : ''} ${x.easing}${/^-ua-/.test(a.animationName) ? '' : `: ${e.getKeyframes().map(({ offset, computedOffset, easing, composite, ...k }) => `${computedOffset} ${Object.entries(k).sort().map(([p, v]) => `${p} ${v}`).join(', ')}`).join(' > ').slice(0, 300)}`}`; }))].sort();
  window.__t = { frame, settle, walk, look, letters, fields, hide, behind, controls, find, meets, name, label, moves, calm, hash, empty, words: words2 };
})();
