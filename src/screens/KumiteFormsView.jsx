import React from 'react';
import { KUMITE_FORMS, KUMITE_FORMS_PT } from '../content/index.js';
import { mono } from '../parts/fonts.js';
import { LANG } from '../language.js';
import { PageShell } from '../parts/page.jsx';
import { Go } from '../parts/link.jsx';

export function KumiteFormsView({onNav,onMenu,onHome}){
  const KF=(LANG==='pt')?KUMITE_FORMS_PT:KUMITE_FORMS;const groups=[KF.sanbon,KF.ohyo,KF.kihon];
  return <PageShell title={LANG==='pt'?"Formas de Kumite":"Kumite Forms"} subtitle="Sanbon, Ohyo & Kihon Kumite" onMenu={onMenu} onHome={onHome}>
    {groups.map(g=><div key={g.name} style={{marginTop:"var(--sp-5)"}}>
      <h3 style={{fontSize:"var(--text-lg)",color:"var(--accent-red)",fontWeight:700,fontFamily:mono,marginBottom:"0.45rem"}}>{g.name}</h3>
      <p style={{fontSize:"var(--text-base)",color:"var(--text-muted)",marginBottom:"0.6rem"}}>{g.desc}</p>
      <div className="lvgrid">{g.items.map(item=><Go key={item.id} className={"nav-tile nav-tile-row tile-grad-red"} to={{type:"kumiteFormDetail",groupKey:g===KF.sanbon?"sanbon":g===KF.ohyo?"ohyo":"kihon",id:item.id}} onNav={onNav}>
        <div style={{position:"relative",zIndex:1,display:"flex",alignItems:"center",gap:"0.6rem",width:"100%"}}>
          {item.num!=null&&<span className="tile-icon-sm" style={{background:"var(--accent-red)22",color:"var(--accent-red)",fontFamily:mono,fontSize:"var(--text-sm)",fontWeight:700}}>{item.num}</span>}
          <div style={{flex:1}}><div style={{fontWeight:700,fontSize:"var(--text-md)",color:"var(--text-primary)"}}>{item.name}</div></div>
        </div>
      </Go>)}</div>
    </div>)}
  </PageShell>
}
