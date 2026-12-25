// The language of the page. Only setLang writes LANG: an import can be read, not written.
import { LABELS_PT, UI } from './content/index.js';

export function glabel(g){if(LANG==='pt'&&typeof g==='string'){var m=g.match(/^(\d+)(st|nd|rd|th)\s+Kyu$/i);if(m)return m[1]+'.º Kyu';var d=g.match(/^(\d+)(st|nd|rd|th)\s+Dan$/i);if(d)return d[1]+'.º Dan';}return g;}
/* ===== i18n framework (Phase 8A) ===== */
export let LANG=(function(){try{var l=localStorage.getItem('wrh-lang');return (l==='pt'||l==='en')?l:'pt';}catch(e){return 'pt';}})();
/** What the page says of itself, for a screen reader, a hyphen and the translator of a browser. Before the first drawing, and with each change. */
function say(){document.documentElement.lang=LANG;}
say();
export function tL(s){return (LANG==='pt'&&LABELS_PT&&LABELS_PT[s])?LABELS_PT[s]:s;}
export function t(k){var d=UI[LANG]||UI.en;return (d&&Object.prototype.hasOwnProperty.call(d,k))?d[k]:(UI.en[k]!==undefined?UI.en[k]:k);}
export function setLang(l){LANG=l;say();try{localStorage.setItem('wrh-lang',l);}catch(e){}try{window.dispatchEvent(new Event('langchange'));}catch(e){}}
