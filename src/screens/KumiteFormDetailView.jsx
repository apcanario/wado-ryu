import React from 'react';
import { KUMITE_FORMS, KUMITE_FORMS_PT, KUMITE_VIDEOS } from '../content/index.js';
import { KUMITE_IMAGES } from '../pictures.js';
import { mono, monoLight } from '../parts/fonts.js';
import { MI } from '../parts/icon.jsx';
import { LANG } from '../language.js';
import { PageShell } from '../parts/page.jsx';

export function KumiteFormDetailView({groupKey,id,onMenu,onHome}){
  const group=(LANG==='pt'?KUMITE_FORMS_PT:KUMITE_FORMS)[groupKey];const form=group?group.items.find(x=>x.id===id):null;
  if(!form) return <PageShell title="Not Found" onMenu={onMenu} onHome={onHome}><p style={{color:"var(--text-muted)"}}>Form not found.</p></PageShell>;
  return <PageShell title={form.name} subtitle={group.name} onMenu={onMenu} onHome={onHome}>
    <div className="content-card" style={{padding:"var(--sp-5)",marginTop:"var(--sp-3)"}}>
      <p style={{color:"var(--text-secondary)",fontSize:"var(--text-md)",lineHeight:1.7}}>{form.desc}</p>
      {form.taisabaki&&<div style={{marginTop:"0.6rem"}}><span style={{fontFamily:mono,fontWeight:500,fontSize:"var(--text-sm)",color:monoLight}}>TAISABAKI: </span><span style={{fontFamily:mono,fontSize:"var(--text-sm)",color:"var(--accent-teal)",fontWeight:700}}>{form.taisabaki}</span></div>}
    </div>
    {(form.attacker||form.defender)&&<div className="content-card" style={{padding:"var(--sp-5)",marginTop:"0.8rem"}}>{form.attacker&&<div style={{marginBottom:"0.7rem"}}><div style={{fontFamily:mono,fontSize:"var(--text-sm)",color:"var(--accent-red)",fontWeight:700,letterSpacing:"0.05em",marginBottom:"0.25rem"}}>ATTACKER</div><p style={{color:"var(--text-secondary)",fontSize:"var(--text-base)",lineHeight:1.7}}>{form.attacker}</p></div>}{form.defender&&<div><div style={{fontFamily:mono,fontSize:"var(--text-sm)",color:"var(--accent-teal)",fontWeight:700,letterSpacing:"0.05em",marginBottom:"0.25rem"}}>DEFENDER</div><p style={{color:"var(--text-secondary)",fontSize:"var(--text-base)",lineHeight:1.7}}>{form.defender}</p></div>}</div>}{(KUMITE_IMAGES[form.id])?<div className="content-card" style={{padding:"var(--sp-5)",marginTop:"0.8rem"}}><div style={{fontFamily:mono,fontWeight:500,fontSize:"var(--text-sm)",color:monoLight,letterSpacing:"0.05em",marginBottom:"var(--sp-4)"}}>PHOTO SEQUENCE</div><img {...KUMITE_IMAGES[form.id]} alt={form.name+" photo sequence"} style={{width:"100%",borderRadius:14,display:"block"}} /><div style={{fontFamily:mono,fontWeight:500,fontSize:"var(--text-xs)",color:monoLight,marginTop:"var(--sp-3)"}}>WIKF Belgium Handbook</div></div>:<div className="content-card" style={{padding:"var(--sp-6)",marginTop:"0.8rem",textAlign:"center"}}><div style={{fontSize:"var(--text-3xl)",marginBottom:"var(--sp-4)"}}>{MI({name:"photo_camera",size:60})}</div><p style={{color:"var(--text-muted)",fontSize:"var(--text-base)"}}>Photo sequence not yet available</p></div>}
  {(KUMITE_VIDEOS[form.id])?<div className="content-card" style={{padding:"var(--sp-5)",marginTop:"0.8rem"}}><div style={{fontFamily:mono,fontWeight:500,fontSize:"var(--text-sm)",color:monoLight,letterSpacing:"0.05em",marginBottom:"var(--sp-4)"}}>{(LANG==='pt'?'VÍDEO':'VIDEO')+' — SUZUKI SENSEI'}</div><iframe src={"https://www.youtube.com/embed/"+KUMITE_VIDEOS[form.id]} loading="lazy" allowFullScreen title={form.name+" — Suzuki Sensei"} style={{width:"100%",aspectRatio:"16 / 9",border:0,display:"block"}}></iframe></div>:null}
  </PageShell>
}
