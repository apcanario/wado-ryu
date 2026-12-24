// Planted faults: each one is a change of the page that a person could make by accident, and the proof must find it.
// files: { file: text => text }, not on the disk ('page': index.html, src/data.js and src/app.jsx as one text; '/name': a file of the built site; app.mjs). broken: parts of outside addresses that answer 404. Then where to look: looks, press, cases.
const page = (was, now) => ({ page: t => { const n = t.split(was).length - 1; if (n !== 1) throw new Error(`the plant fits ${n} places: ${was.slice(0, 80)}`); return t.replace(was, () => now); } });
const each = (was, now) => ({ page: t => t.replaceAll(was, () => now) });
const first = (was, now) => ({ page: t => t.replace(was, () => now) });
const D = 'p390 pt dark ', E = 'p390 en dark ', L = 'p390 pt light ';

export const PLANTS = [
  // ---- looks ----
  { name: '1 px: the inside of a tile', files: page('  padding: 1.25rem;\n  cursor: pointer;', '  padding: calc(1.25rem + 1px);\n  cursor: pointer;'), looks: [D + '#/'] },
  { name: '1 px: the place of one title', files: page('<BackLink/>\n      {children}', '<BackLink/>\n      <div style={{height:1}}/>{children}'), looks: [E + '#/kata'] },
  { name: 'one step of one colour, in the light mode alone', files: page('[data-theme="light"] .tile-grad-gold { background: linear-gradient(160deg, rgba(135,109,31,0.16)', '[data-theme="light"] .tile-grad-gold { background: linear-gradient(160deg, rgba(135,109,32,0.16)'), looks: [L + '#/'] },
  { name: 'a value in tokens.css', files: { 'src/tokens.css': t => t.replace(/(--text-md:\s*)([^;]+);/, '$1calc($2 + .5px);') }, looks: [D + '#/kihon'] },
  { name: 'tokens.css is not there', files: page('@import "./src/tokens.css";\n', ''), looks: [D + '#/'] },
  { name: 'two columns come at 769 px, not at 768', files: first('@media(min-width:768px){.lvgrid{', '@media(min-width:769px){.lvgrid{'), looks: ['t768 pt dark #/kata'] },
  { name: 'three columns are two on a desk', files: page('@media(min-width:1100px){.lvgrid{grid-template-columns:1fr 1fr 1fr}}', ''), looks: ['d1440 pt dark #/kata'] },
  { name: 'the signs of the referee are not turned dark', files: first('.wkfimg{filter:invert(1) contrast(1.15)}', '.wkfimg{}'), looks: [D + '#/wkf-gestures'] },
  { name: 'the large sign behind one title', files: page('html[data-kanji="歴史"] .subpage-hero::before{content:"歴史";}', 'html[data-kanji="歴史"] .subpage-hero::before{content:"史歴";}'), looks: [D + '#/history'] },
  { name: 'the text face does not come', broken: ['/dmsans/'], looks: [D + '#/kata'] },
  { name: 'the icon face does not come', broken: ['materialsymbols'], looks: [D + '#/kata'] },
  // ---- words ----
  { name: 'one word on the start page, in Portuguese alone', files: page(`desc={LANG==='pt'?"Os 15 kata do programa"`, `desc={LANG==='pt'?"Os 15 katas do programa"`), looks: [D + '#/'] },
  { name: 'one word on the start page, in English alone', files: page(`"Os 15 kata do programa":"All 15 kata of the syllabus"} color`, `"Os 15 kata do programa":"All 15 katas of the syllabus"} color`), looks: [E + '#/'] },
  { name: 'the footer of every page', files: each('AWIKP (EN+PT)', 'AWIKP (PT+EN)'), looks: [D + '#/credits'] },
  { name: 'the words of a picture for a screen reader', files: page('alt={k.name+" embusen diagram"}', 'alt=""'), looks: [D + '#/kata/pinan-godan'] },
  { name: 'the text of the page has another language in English', files: page("(LANG==='pt'&&typeof GLOSSARY_PT!=='undefined')?GLOSSARY_PT:GLOSSARY;", 'GLOSSARY_PT;'), looks: [E + '#/glossary'] },
  // ---- pictures ----
  { name: 'one picture is another one', files: page('src={KATA_IMAGES[photoKey]}', 'src={KATA_IMAGES[k.id==="chinto"?"bassai_photo":photoKey]}'), looks: [D + '#/kata/chinto'] },
  { name: 'one picture does not load: a file that is not there', files: page('src={KATA_IMAGES[photoKey]}', 'src={k.id==="bassai"?"images/none.jpg":KATA_IMAGES[photoKey]}'), looks: [D + '#/kata/bassai'] },
  { name: 'one picture does not load: broken bytes', files: page('src={WKF_IMAGES[it.key]}', 'src={i===2?"data:image/jpeg;base64,/9j/AAAA":WKF_IMAGES[it.key]}'), looks: [E + '#/wkf-gestures'] },
  { name: 'one byte of one picture', files: { page: t => { const i = t.indexOf(';base64,', t.indexOf('const HISTORY_IMAGES=')) + 5000; return t.slice(0, i) + (t[i] === 'A' ? 'B' : 'A') + t.slice(i + 1); } }, looks: [D + '#/history/otsuka', D + '#/history/suzuki', D + '#/history/karate-origins', D + '#/history/wikf', D + '#/history/joaquim'] },
  { name: 'a picture no longer waits for its turn', files: page('<img className="wkfimg" src={WKF_IMAGES[it.key]} alt={it.label} loading="lazy"', '<img className="wkfimg" src={WKF_IMAGES[it.key]} alt={it.label}'), looks: [D + '#/wkf-gestures'] },
  { name: 'one film is another one', files: page('"chinto":[{id:"Q435vgXtmi8"', '"chinto":[{id:"KfdAQnWqHtk"'), looks: [D + '#/kata/chinto'] },
  // ---- addresses ----
  { name: 'one address opens the wrong page', files: page('case "glossary": return {type:"glossary"};', 'case "glossary": return {type:"credits"};'), looks: [D + '#/glossary'] },
  { name: 'a name with a blank is not found', files: page('decodeURIComponent(String(s).replace(/\\+/g,"%20"))', 'decodeURIComponent(String(s))'), looks: [D + '#/exam/8th+Kyu'] },
  { name: 'an unknown address gives an empty page', files: page('default: return {type:"home"};\n', 'default: return {type:p0};\n'), looks: [D + '#/nope'] },
  { name: 'one tile leads to another page', files: page('onClick={()=>onNav({type:"warmupLibrary"})}', 'onClick={()=>onNav({type:"mobilityLibrary"})}'), press: ['pt #/strength-mobility'] },
  // ---- what is pressed ----
  { name: 'one word in an open card', files: { page: t => { const i = t.indexOf('"readiness_criteria":{"en":"'); return t.slice(0, i + 27) + 'X' + t.slice(i + 27); } }, press: ['en #/strength-mobility/strength'] },
  { name: 'a clear layer lies over the page', files: page('<BackgroundFX/>\n', '<BackgroundFX/><div style={{position:"fixed",inset:"300px 0 0 0",zIndex:95}}/>\n'), press: ['pt #/weapons'] },
  { name: 'the filter lets one drill through', files: page("return (c==='all'||d.category===c)&&", "return (c==='all'||d.category===c||d===KUMITE_DRILLS.drills[7])&&"), cases: ['filters: sport-kumite/drills'] },
  { name: 'the number over the list is not the number of the list', files: page("{drills.length} {LANG==='pt'?(drills.length===1", "{KUMITE_DRILLS.drills.length} {LANG==='pt'?(drills.length===1"), cases: ['filters: sport-kumite/drills'] },
  { name: 'two filters are OR, not AND', files: page("shown=patterns.filter(function(P){return pat==='all'||P.pattern_id===pat;})", "shown=patterns.filter(function(P){return pat==='all'||lvl!=='all'||P.pattern_id===pat;})"), cases: ['filters: strength-mobility/strength'] },
  { name: 'the first card stays open when the second opens', files: page('var isOpen=open===d.id;', 'var isOpen=open===d.id||(open&&d===KUMITE_DRILLS.drills[1]);'), cases: ['filters: a tag'] },
  { name: 'the search begins at one letter', files: page("if(!q||q.length<2) return [];const ql", "if(!q||q.length<1) return [];const ql"), cases: ['search: from the drawer'] },
  { name: 'the search sees large letters as other letters', files: page('const ql=q.toLowerCase();const r=[];', 'const ql=q;const r=[];'), cases: ['search: from the drawer'] },
  { name: 'a list where the card expects one text empties the page', files: page('Array.isArray(body)?', 'false?'), cases: ['cards with a warning'] },
  { name: 'the drawer stays after a link', files: page('const go=(v)=>{onNav(v);onClose();};', 'const go=(v)=>{onNav(v);};'), cases: ['drawer'] },
  // ---- what the first fresh reader found (2026-12-23) ----
  { name: 'the text of one drill under the sessions', files: { page: t => { const i = t.indexOf('desc:', t.indexOf('const SK_DRILLS_PT=')); return t.slice(0, i + 6) + 'X' + t.slice(i + 6); } }, cases: ['sessions'] },
  { name: 'a picture far down is a file, and the network is cut', files: page('src={WKF_IMAGES[it.key]}', 'src={it.key==="ippon"?"images/kata/none.jpg":WKF_IMAGES[it.key]}'), cases: ['network cut'] },
  { name: 'a card opens and does not shut', files: page('onToggle={function(){setOpen(isOpen?null:key);}} header={<>\n              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:"0.6rem"}}>\n                <div style={{flex:1,minWidth:0}}><div style={{fontWeight:700,fontSize:"var(--text-md)",letterSpacing:"-0.01em",color:"var(--text-primary)",lineHeight:1.3}}>{smL(e.name)}</div></div>\n                <span style={{fontSize:"var(--text-lg)",color:"var(--text-muted)",transform:isOpen?"rotate(180deg)":"none",transition:"transform .2s ease",flexShrink:0}}>⌄</span>\n              </div>\n              <div style={{display:"flex",flexWrap:"wrap",gap:"0.35rem",marginTop:"var(--sp-3)",alignItems:"center"}}>\n                {lm.l&&<LevelBadge label={smL(lm.l)} color={col}/>}\n                {e.sets_reps', 'onToggle={function(){setOpen(key);}} header={<>\n              <div>\n                <div style={{flex:1,minWidth:0}}><div>{smL(e.name)}</div></div>\n              </div>\n              <div>\n                {lm.l&&<LevelBadge label={smL(lm.l)} color={col}/>}\n                {e.sets_reps'), press: ['en #/strength-mobility/strength'] },
  { name: 'the word Back does nothing on one screen', files: { page: t => { const i = t.indexOf('<BackLink/>', t.indexOf('function GlossaryView(')); return t.slice(0, i) + '<button className="backlink">{"← "}{t(\'back\')}</button>' + t.slice(i + 11); } }, cases: ['back:'] },
  { name: 'light comes after the first paint', files: { page: t => { const x = "<script>try{var _t=localStorage.getItem('wrh-theme')", i = t.indexOf(x), e = t.indexOf('</script>', i) + 9; return t.slice(0, i) + t.slice(e).replace('</body>', () => t.slice(i, e) + '</body>'); } }, cases: ['mode: before'] },
  { name: 'white on white in the drawer, in the light mode', files: page('.syl hr{', '[data-theme="light"] div[style*="slideIn"]{color:#fff;background:#fff!important}.syl hr{'), press: ['en #/exams'] },
  { name: 'two columns of the glossary come at 760 px', files: { page: t => t.replace('@media(min-width:560px){.lvgrid3{', '@media(min-width:760px){.lvgrid3{') }, looks: ['w580 pt dark #/glossary'] },
  { name: 'one picture is gone on a wide screen', files: page('.syl hr{', '@media(min-width:700px){img[alt="Bassai photo sequence"]{display:none!important}}.syl hr{'), looks: ['d1440 pt dark #/kata/bassai'] },
  { name: 'the pills do not count the tag', files: page("t=('tag'in o)?o.tag:tag;", 't=null;'), cases: ['filters: each tag'] },
  { name: 'cards fly in from far above', files: page('@keyframes fadeSlideUp{from{opacity:0;transform:translateY(12px)}', '@keyframes fadeSlideUp{from{opacity:0;transform:translateY(-400px)}'), cases: ['motion: what moves'] },
  { name: 'the icon does not turn under the mouse', files: page('.nav-tile:hover .tile-icon{transform:rotate(-6deg) scale(1.08);}', ''), cases: ['mouse'] },
  { name: 'chosen text has no ground', files: page('::selection{background:var(--selection)}', '::selection{background:transparent}'), looks: [D + '#/credits'] },
  { name: 'nobody can make the page larger', files: page('content="width=device-width, initial-scale=1.0"', 'content="width=device-width, initial-scale=1.0, user-scalable=no"'), looks: [D + '#/credits'] },
  // ---- language, mode, history, place, fingers, keys ----
  { name: 'the language is lost at a link', files: page('const go=useCallback((v)=>{vt(()=>{setView(v);', "const go=useCallback((v)=>{vt(()=>{LANG='pt';setView(v);"), cases: ['language and mode'] },
  { name: 'the language is not kept for the next visit', files: page("try{localStorage.setItem('wrh-lang',l);}catch(e){}", ''), cases: ['language and mode'] },
  { name: 'the mode is not kept for the next visit', files: page("localStorage.setItem('wrh-theme',n);", ''), cases: ['language and mode'] },
  { name: 'a blocked storage stops the page', files: page("try{localStorage.setItem('wrh-lang',l);}catch(e){}", "localStorage.setItem('wrh-lang',l);"), cases: ['language and mode'] },
  { name: 'a new person gets English', files: page("return (l==='pt'||l==='en')?l:'pt';", "return (l==='pt'||l==='en')?l:'en';"), looks: [D + '#/'] },
  { name: 'the scroll place is lost: a new page begins in the middle', files: page('const go=useCallback((v)=>{vt(()=>{setView(v);window.history.pushState(null,"",viewToHash(v));window.scrollTo(0,0);});},[vt]);', 'const go=useCallback((v)=>{vt(()=>{setView(v);window.history.pushState(null,"",viewToHash(v));});},[vt]);'), cases: ['scroll'] },
  { name: 'back goes to another place', files: page('setView(hashToView(window.location.hash));window.scrollTo(0,0);', 'setView(hashToView(window.location.hash));'), cases: ['scroll'] },
  { name: 'a link leaves no step in the history', files: page('const go=useCallback((v)=>{vt(()=>{setView(v);window.history.pushState(', 'const go=useCallback((v)=>{vt(()=>{setView(v);window.history.replaceState('), cases: ['history'] },
  { name: 'a short swipe goes back', files: page('if(dx>70&&dy<dx*1.5)', 'if(dx>50&&dy<dx*1.5)'), cases: ['swipe'] },
  { name: 'a swipe that begins in the middle goes back', files: page('if(t.clientX<30)', 'if(t.clientX<60)'), cases: ['swipe'] },
  { name: 'the ring of the keyboard is gone', files: page('outline:2px solid var(--accent-ink);outline-offset:2px;border-radius:4px;', 'outline:none;'), cases: ['keys'] },
  { name: 'a card is not a button for a key', files: page('<button key={k.id} className={"nav-tile nav-tile-row tile-grad-gold-red"} onClick', '<button tabIndex={-1} key={k.id} className={"nav-tile nav-tile-row tile-grad-gold-red"} onClick'), cases: ['keys'] },
  { name: 'a tile does not rise under the mouse', files: page('.nav-tile:hover,.content-card:hover,.expand-card:hover{transform:translateY(-3px);', '.nav-tile:hover,.content-card:hover,.expand-card:hover{transform:none;'), cases: ['mouse'] },
  // ---- motion, network, start ----
  { name: 'the film between two views is slower', files: page('::view-transition-new(root){animation:vtIn .26s ease both;}', '::view-transition-new(root){animation:vtIn .36s ease both;}'), cases: ['motion: what moves'] },
  { name: 'cards no longer come on the way down', files: page("el.classList.add('rv');", ''), cases: ['motion: cards'] },
  { name: 'a person who wants less motion gets it all', files: page('.subpage-hero h1{animation:none!important}', ''), cases: ['motion: a person'] },
  { name: 'the bar on top does not move', files: page("bar.style.width=(max>0?", "bar.style.width=(max<0?"), cases: ['scroll'] },
  { name: 'a new outside host', files: page('<title>Wado Ryu Handbook</title>', '<title>Wado Ryu Handbook</title><script async src="https://example.com/count.js"></script>'), cases: ['network: each file'] },
  { name: 'an error at the start', files: page('ReactDOM.createRoot(document.getElementById("root"))', 'setTimeout(()=>{throw new Error("x")},0);ReactDOM.createRoot(document.getElementById("root"))'), looks: [D + '#/'] },
  { name: 'the text of the syllabus does not come: marked is not imported', files: page("import { marked } from 'marked';\n", ''), looks: [D + '#/syllabus'] },
];
