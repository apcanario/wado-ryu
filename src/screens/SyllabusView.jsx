import React, { useRef, useEffect } from 'react';
import { marked } from 'marked';
import { SYL, SYL_PT } from '../content/index.js';
import { mono } from '../parts/fonts.js';
import { MI } from '../parts/icon.jsx';
import { LANG, tL } from '../language.js';
import { TopBar, BackLink, PrivacyLink } from '../parts/page.jsx';
import { Go } from '../parts/link.jsx';

export function SyllabusView({onNav,onMenu,onHome}){
  const ref=useRef(null);
  useEffect(()=>{if(ref.current){ref.current.innerHTML=marked.parse((LANG==='pt')?SYL_PT:SYL);}},[LANG]);
  return <div><TopBar onMenu={onMenu} onHome={onHome} />
    <div className="responsive-container" style={{paddingTop:0,paddingBottom:"var(--sp-7)"}}>
      <div style={{padding:"var(--sp-5) 0 var(--sp-3)"}}><h1 style={{fontSize:"var(--text-xl)",fontWeight:700,fontFamily:mono,color:"var(--accent-red)"}}>{tL("WIKF Syllabus")}</h1><p style={{fontSize:"var(--text-base)",color:"var(--text-muted)",marginTop:"0.2rem"}}>{tL("Complete reference text. For structured content, use the dedicated sections below.")}</p></div><BackLink/>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0.4rem",marginBottom:"1.2rem"}}>{[{icon:"dry_cleaning",name:"Kata",v:{type:"kata"}},{icon:"sports_martial_arts",name:"Kihon",v:{type:"kihon"}},{icon:"sports_martial_arts",name:"Kumite Forms",v:{type:"kumiteForms"}},{icon:"swords",name:"Weapons",v:{type:"weapons"}},{icon:"account_balance",name:"History",v:{type:"history"}},{icon:"contrast",name:"Principles",v:{type:"principles"}}].map(s=><Go key={s.name} to={s.v} onNav={onNav} style={{background:"linear-gradient(160deg, rgba(255,25,67,0.03) 0%, #131316 40%, var(--code-bg) 100%)",border:"1px solid rgba(255,255,255,0.04)",borderRadius:14,padding:"0.7rem",cursor:"pointer",textAlign:"center",display:"flex",alignItems:"center",justifyContent:"center",gap:"0.4rem",color:"var(--text-primary)"}}>{MI({name:s.icon,size:18})}<span style={{fontSize:"var(--text-base)",color:"var(--text-secondary)",fontWeight:700}}>{tL(s.name)}</span></Go>)}</div>
      <div ref={ref} className="syl" style={{paddingBottom:"var(--sp-7)"}} />
      <div style={{textAlign:"center",padding:"0.8rem",color:"var(--text-dim)",fontSize:"var(--text-xs)",fontFamily:mono}}>Wado-Ryū Handbook v75 · AWIKP (EN+PT)<br/><span style={{color:"var(--text-ghost)"}}>{LANG==='pt'?"Projeto criado e desenvolvido por Pedro Canário":"Project created and curated by Pedro Canário"}</span><br/><PrivacyLink/></div>
    </div>
  </div>
}
