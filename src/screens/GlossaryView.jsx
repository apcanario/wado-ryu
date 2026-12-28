import React, { useState, useMemo } from 'react';
import { GLOSSARY, GLOSSARY_PT } from '../content/index.js';
import { mono, monoLight } from '../parts/fonts.js';
import { MI } from '../parts/icon.jsx';
import { PillRow, pillState } from '../parts/choice.jsx';
import { LANG } from '../language.js';
import { TopBar, BackLink, PrivacyLink } from '../parts/page.jsx';

export function GlossaryView({onMenu,onHome}){
  const [q,setQ]=useState("");const [showSearch,setShowSearch]=useState(false);const [cat,setCat]=useState("All");
  const GL=(LANG==='pt')?GLOSSARY_PT:GLOSSARY;const cats=useMemo(()=>["All",...GL.map(g=>g.cat)],[LANG]);
  const ql=q.trim().toLowerCase();
  const groups=useMemo(()=>GL.filter(g=>cat==="All"||g.cat===cat).map(g=>({cat:g.cat,terms:g.terms.filter(t=>!ql||t.jp.toLowerCase().includes(ql)||t.en.toLowerCase().includes(ql))})).filter(g=>g.terms.length>0),[ql,cat,LANG]);
  const total=groups.reduce((n,g)=>n+g.terms.length,0);
  const searchBtn=<button onClick={()=>setShowSearch(!showSearch)} aria-label={LANG==='pt'?"Pesquisar no glossário":"Search the glossary"} aria-expanded={showSearch} style={{background:"none",border:"none",color:showSearch?"var(--accent-orange)":"var(--text-muted)",cursor:"pointer",fontSize:"var(--text-lg)",padding:"0.2rem",minWidth:44,minHeight:44,display:"flex",alignItems:"center",justifyContent:"center"}}>{MI({name:"tune",size:20})}</button>;
  return <div><TopBar onMenu={onMenu} onHome={onHome} right={searchBtn} />
    <div className="responsive-container" style={{paddingTop:0,paddingBottom:"var(--sp-7)"}}>
    <div style={{padding:"var(--sp-5) 0 0.6rem",display:"flex",alignItems:"center",gap:"var(--sp-3)"}}><span style={{fontSize:"var(--text-xl)"}}>{MI({name:"translate",size:25})}</span><h2 style={{fontSize:"var(--text-xl)",fontWeight:700,color:"var(--accent-orange)"}}>Japanese Glossary</h2><span style={{fontFamily:mono,fontWeight:500,fontSize:"var(--text-sm)",color:monoLight}}>{total}</span></div><BackLink/>
    {showSearch&&<input value={q} onChange={e=>setQ(e.target.value)} placeholder={LANG==='pt'?"Pesquisar em japonês ou português…":"Search Japanese or English..."} autoFocus style={{width:"100%",background:"linear-gradient(160deg, rgba(255,25,67,0.03) 0%, #131316 40%, var(--code-bg) 100%)",border:"1px solid var(--border-active)",borderRadius:14,padding:"0.6rem 0.9rem",color:"var(--text-primary)",fontSize:"var(--text-md)",fontFamily:"'DM Sans',sans-serif",marginBottom:"0.6rem"}}/>}
    <PillRow name={LANG==='pt'?"Grupos de palavras":"Groups of words"} style={{display:"flex",gap:"var(--sp-2)",overflowX:"auto",WebkitOverflowScrolling:"touch",paddingBottom:"var(--sp-3)",marginBottom:"var(--sp-4)"}}>{cats.map(c=><button key={c} {...pillState(cat===c)} onClick={()=>setCat(c)} style={{fontFamily:mono,fontWeight:500,fontSize:"var(--text-xs)",padding:"0.4rem 0.7rem",minHeight:36,borderRadius:14,border:"1px solid "+(cat===c?"var(--accent-orange)":"var(--border)"),background:cat===c?"var(--accent-orange)18":"transparent",color:cat===c?"var(--accent-orange)":"var(--text-muted)",cursor:"pointer",whiteSpace:"nowrap",flexShrink:0}}>{c}</button>)}</PillRow>
    <div className="lvgrid3">{groups.map((g,i)=><div key={i} className="content-card" style={{padding:"var(--sp-5)"}}>
      <div style={{fontFamily:mono,fontWeight:500,fontSize:"var(--text-sm)",color:"var(--accent-orange)",letterSpacing:"0.05em",marginBottom:"var(--sp-4)"}}>{g.cat}</div>
      {g.terms.map((t,j)=><div key={j} style={{padding:"0.4rem 0",borderTop:j===0?"none":"var(--surface-border)"}}><div style={{fontWeight:700,fontSize:"var(--text-base)",color:"var(--text-primary)"}}>{t.jp}</div><div style={{fontSize:"var(--text-base)",color:"var(--text-secondary)",marginTop:"0.1rem",lineHeight:1.5}}>{t.en}</div></div>)}
    </div>)}</div>
    {total===0&&<p style={{color:"var(--text-muted)",textAlign:"center",padding:"var(--sp-7) 0",fontSize:"var(--text-base)"}}>No terms match your search.</p>}
    <div style={{textAlign:"center",padding:"0.8rem",color:"var(--text-dim)",fontSize:"var(--text-xs)",fontFamily:mono}}>Wado-Ryū Handbook v75 · AWIKP (EN+PT)<br/><span style={{color:"var(--text-ghost)"}}>{LANG==='pt'?"Projeto criado e desenvolvido por Pedro Canário":"Project created and curated by Pedro Canário"}</span><br/><PrivacyLink/></div>
  </div></div>
}
