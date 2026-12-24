import React from 'react';
import { WEAPONS_DATA, WEAPONS_DATA_PT } from '../content/index.js';
import { WEAPONS_IMAGES } from '../pictures.js';
import { mono, monoLight } from '../parts/fonts.js';
import { MI } from '../parts/icon.jsx';
import { LANG } from '../language.js';
import { PageShell } from '../parts/page.jsx';

export function WeaponDetailView({weaponGroup,id,onMenu,onHome}){
  const group=(LANG==='pt'?WEAPONS_DATA_PT:WEAPONS_DATA).find(w=>w.id===weaponGroup);const item=group?group.items.find(x=>x.id===id):null;
  if(!item) return <PageShell title="Not Found" onMenu={onMenu} onHome={onHome}><p style={{color:"var(--text-muted)"}}>Technique not found.</p></PageShell>;
  return <PageShell title={item.name} subtitle={group.name} onMenu={onMenu} onHome={onHome}>
    <div className="content-card" style={{padding:"var(--sp-5)",marginTop:"var(--sp-3)"}}>
      <p style={{color:"var(--text-secondary)",fontSize:"var(--text-md)",lineHeight:1.7}}>{item.desc}</p>
    </div>
    {(item.attacker||item.defender)&&<div className="content-card" style={{padding:"var(--sp-5)",marginTop:"0.8rem"}}>{item.attacker&&<div style={{marginBottom:"0.7rem"}}><div style={{fontFamily:mono,fontSize:"var(--text-sm)",color:"var(--accent-red)",fontWeight:700,letterSpacing:"0.05em",marginBottom:"0.25rem"}}>ATTACKER</div><p style={{color:"var(--text-secondary)",fontSize:"var(--text-base)",lineHeight:1.7}}>{item.attacker}</p></div>}{item.defender&&<div><div style={{fontFamily:mono,fontSize:"var(--text-sm)",color:"var(--accent-teal)",fontWeight:700,letterSpacing:"0.05em",marginBottom:"0.25rem"}}>DEFENDER</div><p style={{color:"var(--text-secondary)",fontSize:"var(--text-base)",lineHeight:1.7}}>{item.defender}</p></div>}</div>}{(WEAPONS_IMAGES[item.id])?<div className="content-card" style={{padding:"var(--sp-5)",marginTop:"0.8rem"}}><div style={{fontFamily:mono,fontWeight:500,fontSize:"var(--text-sm)",color:monoLight,letterSpacing:"0.05em",marginBottom:"var(--sp-4)"}}>PHOTO SEQUENCE</div><img {...WEAPONS_IMAGES[item.id]} alt={item.name+" photo sequence"} style={{width:"100%",borderRadius:14,display:"block"}} /><div style={{fontFamily:mono,fontWeight:500,fontSize:"var(--text-xs)",color:monoLight,marginTop:"var(--sp-3)"}}>WIKF Belgium Handbook</div></div>:<div className="content-card" style={{padding:"var(--sp-6)",marginTop:"0.8rem",textAlign:"center"}}><div style={{fontSize:"var(--text-3xl)",marginBottom:"var(--sp-4)"}}>{MI({name:"photo_camera",size:60})}</div><p style={{color:"var(--text-muted)",fontSize:"var(--text-base)"}}>Photo sequence not yet available</p></div>}
  </PageShell>
}
