import React from 'react';
import { MI } from '../parts/icon.jsx';
import { LANG } from '../language.js';
import { PageShell, NavTile } from '../parts/page.jsx';

export function StrengthMobilityPage({onNav,onMenu,onHome}){
  return <PageShell accent="var(--accent-teal)" onMenu={onMenu} onHome={onHome}>
    <div className="subpage-hero">
      <h1>{LANG==='pt'?"Força & Mobilidade":"Strength & Mobility"}</h1>
      <p className="subpage-hero-subtitle">{LANG==='pt'?"Treino estruturado para prevenir lesões, desenvolver capacidade atlética e melhorar o desempenho no karate. Exercícios de força, mobilidade, movimento específico e preparação de aquecimento.":"Structured training to prevent injuries, build athletic capacity, and improve karate performance. Exercises for strength, mobility, sport-specific movement, and warm-up preparation."}</p>
      <div className="subpage-hero-stats">{LANG==='pt'?"69 exercícios · 23 padrões · 10 zonas corporais · 3 níveis":"69 exercises · 23 patterns · 10 body zones · 3 levels"}</div>
      <div className="hero-divider" style={{height:"1px",background:"linear-gradient(90deg,transparent,var(--accent-teal),transparent)",margin:"var(--sp-6) auto 0",maxWidth:"60%"}}/>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:"var(--sp-4)",marginTop:"var(--sp-5)"}}>
      <NavTile icon={MI({name:"fitness_center",size:25})} name="Strength" desc={LANG==='pt'?"39 exercícios · 13 padrões · 3 níveis":"39 exercises · 13 patterns · 3 levels"} color="var(--accent-red)" onClick={()=>onNav({type:"strengthLibrary"})} gradClass="tile-grad-red"/>
      <NavTile icon={MI({name:"self_improvement",size:25})} name={LANG==='pt'?"Mobilidade":"Mobility"} desc={LANG==='pt'?"30 exercícios · 10 zonas corporais · 3 níveis":"30 exercises · 10 body zones · 3 levels"} color="var(--accent-gold)" onClick={()=>onNav({type:"mobilityLibrary"})} gradClass="tile-grad-gold"/>
      <NavTile icon={MI({name:"exercise",size:25})} name={LANG==='pt'?"Exercícios Específicos":"Karate Specific"} desc={LANG==='pt'?"26 exercícios específicos Wado-Ryū":"26 Wado-Ryū specific drills"} color="var(--accent-blue)" onClick={()=>onNav({type:"category",name:"Wado-Ryū Drills"})} gradClass="tile-grad-red-gold"/>
      <NavTile icon={MI({name:"local_fire_department",size:25})} name={LANG==='pt'?"Aquecimento":"Warm-Up"} desc={LANG==='pt'?"Protocolo RAMP · 10 slots · 30 opções":"RAMP framework · 10 slots · 30 options"} color="var(--accent-teal)" onClick={()=>onNav({type:"warmupLibrary"})} gradClass="tile-grad-aqua"/>
    </div>
  </PageShell>;
}
