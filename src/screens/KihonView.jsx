import React from 'react';
import { KIHON_SECTIONS, KIHON_SECTIONS_PT } from '../content/index.js';
import { mono, monoLight } from '../parts/fonts.js';
import { MI } from '../parts/icon.jsx';
import { LANG } from '../language.js';
import { PageShell } from '../parts/page.jsx';
import { Go } from '../parts/link.jsx';

export function KihonView({onNav,onMenu,onHome}){
  return <PageShell title={LANG==='pt'?"Refer\u00EAncia Kihon":"Kihon Reference"} subtitle={LANG==='pt'?"T\u00E9cnicas fundamentais do Wado-Ryū":"Fundamental techniques of Wado-Ryū"} onMenu={onMenu} onHome={onHome}>
    <p style={{fontSize:"var(--text-base)",color:"var(--text-muted)",margin:"var(--sp-2) 0 0.8rem",lineHeight:1.6}}>The building blocks of all Wado-Ryū technique. Tap a section for illustrated reference sheets and descriptions from the WIKF Belgium Handbook.</p>
    <div className="lvgrid">
      {(LANG==='pt'?KIHON_SECTIONS_PT:KIHON_SECTIONS).map(s=><Go key={s.id} className={"nav-tile nav-tile-row tile-grad-red-gold"} to={{type:"kihonSection",id:s.id}} onNav={onNav}>
        <div style={{position:"relative",zIndex:1,display:"flex",alignItems:"center",gap:"0.8rem",width:"100%"}}>
          <span className="tile-icon" style={{background:"var(--accent-orange)15",color:"var(--accent-orange)"}}>{MI({name:s.icon,size:20})}</span>
          <div style={{flex:1,minWidth:0}}>
            <div style={{fontWeight:700,fontSize:"var(--text-lg)",color:"var(--text-primary)"}}>{s.name}</div>
            <div style={{fontSize:"var(--text-sm)",color:monoLight,marginTop:"var(--sp-1)",fontFamily:mono,fontWeight:500}}>{s.count} {LANG==='pt'?'técnicas':'techniques'}</div>
          </div>
          <span style={{color:"var(--text-dim)",fontSize:"var(--text-md)",flexShrink:0}}>{"›"}</span>
        </div>
      </Go>)}
    </div>
    <div className="content-card" style={{textAlign:"center",marginTop:"var(--sp-5)",padding:"0.6rem"}}>
      <p style={{fontSize:"var(--text-sm)",color:monoLight,fontFamily:mono,fontWeight:500}}>Illustrations: WIKF Belgium Handbook (Stan Weckx, 2020)</p>
    </div>
  </PageShell>
}
