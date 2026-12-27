import React, { useState, useMemo } from 'react';
import { EX, EX_PT } from '../content/index.js';
import { mono, monoLight } from '../parts/fonts.js';
import { LANG, t } from '../language.js';
import { TopBar, BackLink, PrivacyLink } from '../parts/page.jsx';
import { CM } from '../parts/categories.js';

export function SearchView({query,onMenu,onHome}){
  const [q,setQ]=useState(query);const [exp,setExp]=useState(null);
  const results=useMemo(()=>{if(!q||q.length<2) return [];const ql=q.toLowerCase();const r=[];const SRC=(LANG==='pt')?EX_PT:EX;for(const [cat,list] of Object.entries(SRC)){for(const e of list){if(e.name.toLowerCase().includes(ql)||e.desc.toLowerCase().includes(ql)){r.push({...e,_cat:cat});}}}return r;},[q,LANG]);
  return <div><TopBar onMenu={onMenu} onHome={onHome} />
    <div className="responsive-container" style={{paddingTop:0,paddingBottom:"var(--sp-7)"}}>
    <BackLink/><input value={q} onChange={e=>setQ(e.target.value)} autoFocus placeholder={t('searchPlaceholder')} style={{width:"100%",background:"linear-gradient(160deg, rgba(255,25,67,0.03) 0%, #131316 40%, var(--code-bg) 100%)",border:"1px solid var(--border-active)",borderRadius:14,padding:"var(--sp-5)",color:"var(--text-primary)",fontSize:"var(--text-md)",fontFamily:"'DM Sans',sans-serif",margin:"var(--sp-5) 0"}} />
    <div style={{fontFamily:mono,fontWeight:500,fontSize:"var(--text-sm)",color:monoLight,marginBottom:"0.6rem"}}>{results.length} result{results.length!==1?"s":""}</div>
    {results.map((ex,i)=>{const isOpen=exp===i;const eColor=CM.find(m=>m[0]===ex._cat)?.[2]||"var(--accent-red)";return <div key={i} className="content-card" style={{marginBottom:"0.6rem"}}><button onClick={()=>setExp(isOpen?null:i)} aria-expanded={isOpen} style={{width:"100%",background:"transparent",border:"none",padding:"var(--sp-5)",cursor:"pointer",textAlign:"left"}}><div style={{fontWeight:700,fontSize:"var(--text-md)",color:"var(--text-primary)"}}>{ex.name}</div><div style={{fontSize:"var(--text-sm)",color:eColor,fontFamily:mono,fontWeight:500,marginTop:"0.1rem"}}>{ex._cat}</div></button>{isOpen&&<div style={{padding:"0 0.9rem 0.9rem"}}><p style={{fontSize:"var(--text-base)",color:"var(--text-secondary)",lineHeight:1.7}}>{ex.desc}</p></div>}</div>})}
    <div style={{textAlign:"center",padding:"0.8rem",color:"var(--text-dim)",fontSize:"var(--text-xs)",fontFamily:mono}}>Wado-Ryū Handbook v75 · AWIKP (EN+PT)<br/><span style={{color:"var(--text-ghost)"}}>{LANG==='pt'?"Projeto criado e desenvolvido por Pedro Canário":"Project created and curated by Pedro Canário"}</span><br/><PrivacyLink/></div>
  </div></div>
}
