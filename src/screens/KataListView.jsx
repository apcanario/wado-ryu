import React from 'react';
import { KATA_INTRO, KATA_INTRO_PT, KATA } from '../content/index.js';
import { mono, monoLight } from '../parts/fonts.js';
import { glabel, LANG } from '../language.js';
import { PageShell } from '../parts/page.jsx';
import { gradeColor } from '../parts/grade.js';
import { Go } from '../parts/link.jsx';

export function KataListView({onNav,onMenu,onHome}){
  const pinan=KATA.filter(k=>k.series==="Pinan");const adv=KATA.filter(k=>k.series==="Advanced");
  const renderKata=(list)=>list.map(k=><Go key={k.id} className={"nav-tile nav-tile-row tile-grad-gold-red"} to={{type:"kataDetail",id:k.id}} onNav={onNav}>
    <div style={{position:"relative",zIndex:1,display:"flex",alignItems:"center",gap:"0.8rem",width:"100%"}}>
      <span className="tile-icon-sm" style={{background:gradeColor(k.grade)+"22",color:gradeColor(k.grade),fontFamily:mono,fontSize:"var(--text-sm)",fontWeight:700}}>{k.num}</span>
      <div style={{flex:1}}><div style={{fontWeight:700,fontSize:"var(--text-md)",color:"var(--text-primary)"}}>{k.name}</div><div style={{fontSize:"var(--text-sm)",color:monoLight,fontFamily:mono,fontWeight:500}}>{k.jp}</div></div>
      <div style={{fontSize:"var(--text-sm)",color:gradeColor(k.grade),fontFamily:mono,fontWeight:700,flexShrink:0}}>{glabel(k.grade)}</div>
    </div>
  </Go>);
  return <PageShell title={LANG==='pt'?"Biblioteca de Kata":"Kata Library"} subtitle={LANG==='pt'?"Os 15 kata do programa WIKF Wado-Ryū":"All 15 kata of the WIKF Wado-Ryū syllabus"} onMenu={onMenu} onHome={onHome}>
    {(() => {
      const intro = (LANG==='pt') ? KATA_INTRO_PT : KATA_INTRO;
      return <div className="content-card" style={{padding:"var(--sp-5)",marginTop:"var(--sp-3)",marginBottom:"var(--sp-5)"}}>{intro.split("\n\n").map((p,i)=>{if(p.startsWith("## ")) return <h3 key={i} style={{color:"var(--text-primary)",fontSize:"var(--text-lg)",fontWeight:700,marginTop:i===0?"0":"1.2rem",marginBottom:"var(--sp-3)",letterSpacing:"-0.01em"}}>{p.slice(3)}</h3>; return <p key={i} style={{color:"var(--text-secondary)",fontSize:"var(--text-md)",lineHeight:1.7,marginBottom:"0.6rem"}}>{p}</p>;})}</div>;
    })()}
    <h3 style={{fontSize:"var(--text-md)",color:"var(--accent-orange)",fontWeight:700,marginBottom:"var(--sp-4)",marginTop:"var(--sp-3)"}}>{LANG==='pt'?'Série Pinan (B\u00e1sica)':'Pinan Series (Basic)'}</h3><div className="lvgrid">{renderKata(pinan)}</div>
    <h3 style={{fontSize:"var(--text-md)",color:"var(--accent-orange)",fontWeight:700,marginBottom:"var(--sp-4)",marginTop:"1.2rem"}}>{LANG==='pt'?'Kata Avan\u00e7ados':'Advanced Kata'}</h3><div className="lvgrid">{renderKata(adv)}</div>
  </PageShell>
}
