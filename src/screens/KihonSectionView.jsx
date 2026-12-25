import React, { useState } from 'react';
import { KIHON_SECTIONS, KIHON_SECTIONS_PT } from '../content/index.js';
import { KIHON_IMAGES } from '../pictures.js';
import { mono } from '../parts/fonts.js';
import { LANG } from '../language.js';
import { PageShell } from '../parts/page.jsx';

export function KihonSectionView({id,onMenu,onHome}){
  const section=(LANG==='pt'?KIHON_SECTIONS_PT:KIHON_SECTIONS).find(s=>s.id===id);
  const [expanded,setExpanded]=useState(null);
  if(!section) return <PageShell title="Not Found" onMenu={onMenu} onHome={onHome}><p style={{color:"var(--text-muted)"}}>Section not found.</p></PageShell>;
  return <PageShell title={section.name} subtitle={section.count+(LANG==='pt'?" técnicas":" techniques")} onMenu={onMenu} onHome={onHome}>
    {section.images&&section.images.map((imgKey,i)=>KIHON_IMAGES[imgKey]?<div key={imgKey} style={{marginTop:i===0?"var(--sp-3)":"0.8rem",background:"var(--bg-code)",border:"var(--surface-border)",borderRadius:14,overflow:"hidden"}}>
      <img {...KIHON_IMAGES[imgKey]} className="kihonimg" alt={section.name+" reference "+i} style={{width:"100%",display:"block"}} />
    </div>:null)}
    {section.intro&&<div className="content-card" style={{padding:"var(--sp-5)",marginTop:"var(--sp-5)"}}><p style={{color:"var(--text-secondary)",fontSize:"var(--text-md)",lineHeight:1.7}}>{section.intro}</p></div>}
    <div style={{marginTop:"var(--sp-5)"}}>
      <div style={{display:"flex",alignItems:"center",gap:"var(--sp-3)",marginBottom:"0.6rem"}}><span style={{fontFamily:mono,fontSize:"var(--text-sm)",color:"var(--accent-red)",fontWeight:700}}>{LANG==='pt'?'REFER\u00caNCIA DE T\u00c9CNICAS':'TECHNIQUE REFERENCE'}</span><div style={{flex:1,height:1,background:"var(--border)"}}></div></div>
      {section.techniques.map((t,i)=>{
        const isOpen=expanded===i;
        return <div key={i} style={{background:"linear-gradient(160deg, rgba(255,25,67,0.03) 0%, #131316 40%, var(--code-bg) 100%)",border:"1px solid "+(isOpen?"var(--border-active)":"var(--border)"),borderRadius:14,marginBottom:"0.35rem",overflow:"hidden"}}>
          <button onClick={()=>setExpanded(isOpen?null:i)} aria-expanded={isOpen} style={{width:"100%",padding:"var(--sp-5)",cursor:"pointer",textAlign:"left",display:"flex",alignItems:"center",gap:"0.6rem",background:"transparent",border:"none"}}>
            <div style={{width:24,height:24,borderRadius:14,background:"var(--accent-red)15",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:mono,fontSize:"var(--text-xs)",fontWeight:700,color:"var(--accent-red)",flexShrink:0}}>{i+1}</div>
            <div style={{flex:1,minWidth:0}}>
              <div style={{fontWeight:700,fontSize:"var(--text-base)",color:"var(--text-primary)"}}>{t.jp}</div>
              <div style={{fontSize:"var(--text-sm)",color:"var(--text-muted)",marginTop:"0.05rem"}}>{t.en}</div>
            </div>
            <span style={{color:"var(--text-dim)",fontSize:"var(--text-base)",flexShrink:0,transform:isOpen?"rotate(90deg)":"none",transition:"transform 0.15s"}}>{"›"}</span>
          </button>
          {isOpen&&<div style={{padding:"0 0.9rem 0.8rem",borderTop:"var(--surface-border)"}}>
            <p style={{color:"var(--text-secondary)",fontSize:"var(--text-base)",lineHeight:1.7,marginTop:"0.6rem"}}>{t.desc}</p>
          </div>}
        </div>
      })}
    </div>
  </PageShell>
}
