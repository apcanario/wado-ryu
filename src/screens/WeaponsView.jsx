import React from 'react';
import { WEAPONS_DATA, WEAPONS_DATA_PT } from '../content/index.js';
import { mono, monoLight } from '../parts/fonts.js';
import { MI } from '../parts/icon.jsx';
import { LANG } from '../language.js';
import { PageShell } from '../parts/page.jsx';
import { Go } from '../parts/link.jsx';

export function WeaponsView({onNav,onMenu,onHome}){
  return <PageShell title={LANG==='pt'?"Armas e Defesa":"Weapons & Defence"} subtitle="Tanto Dori, Idori, Tachi Dori, Nage-Waza" onMenu={onMenu} onHome={onHome}>
    {(LANG==='pt'?WEAPONS_DATA_PT:WEAPONS_DATA).map(w=><div key={w.id} style={{marginTop:"var(--sp-5)"}}>
      <div style={{display:"flex",alignItems:"center",gap:"var(--sp-3)",marginBottom:"0.45rem"}}>{MI({name:w.icon,size:20})}<h3 style={{fontSize:"var(--text-lg)",color:"var(--accent-red)",fontWeight:700,fontFamily:mono}}>{w.name}</h3><span style={{fontFamily:mono,fontWeight:500,fontSize:"var(--text-sm)",color:monoLight}}>{w.count} {LANG==='pt'?'formas':'forms'}</span></div>
      <p style={{fontSize:"var(--text-base)",color:"var(--text-muted)",marginBottom:"0.6rem"}}>{w.desc}</p>
      <div className="wpgrid">{w.items.map(item=><Go key={item.id} className={"nav-tile nav-tile-row tile-grad-aqua"} to={{type:"weaponDetail",weaponGroup:w.id,id:item.id}} onNav={onNav} style={{padding:"0.6rem 0.8rem"}}>
        <div style={{position:"relative",zIndex:1,display:"flex",alignItems:"center",gap:"var(--sp-3)",width:"100%",minWidth:0}}>
          <span className="tile-icon-sm" style={{background:"var(--accent-teal)22",color:"var(--accent-teal)",fontFamily:mono,fontSize:"var(--text-xs)",fontWeight:700}}>{item.num}</span>
          <div style={{flex:1,minWidth:0}}><div style={{fontWeight:700,fontSize:"var(--text-base)",color:"var(--text-primary)",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{item.name}</div>{item.desc&&<div style={{fontSize:"var(--text-sm)",color:"var(--text-muted)",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{item.desc}</div>}</div>
        </div>
      </Go>)}</div>
    </div>)}
  </PageShell>
}
