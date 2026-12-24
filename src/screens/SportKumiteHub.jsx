import React from 'react';
import { mono, monoLight } from '../parts/fonts.js';
import { MI } from '../parts/icon.jsx';
import { LANG } from '../language.js';
import { PageShell, NavTile } from '../parts/page.jsx';

export function SportKumiteHub({onNav,onMenu,onHome}){
  const scoring=LANG==='pt'?[["YUKO","1 pt","Tsuki (soco) ou uchi (golpe) à cabeça ou ao tronco","var(--accent-gold)"],["WAZA-ARI","2 pts","Geri (pontapé) ao tronco","var(--accent-orange)"],["IPPON","3 pts","Pontapé à cabeça, ou técnica pontuada sobre adversário projetado/no chão","var(--accent-red)"]]:[["YUKO","1 pt","Tsuki (punch) or uchi (strike) to head or body","var(--accent-gold)"],["WAZA-ARI","2 pts","Geri (kick) to the body","var(--accent-orange)"],["IPPON","3 pts","Kick to the head, or a scoring technique on a thrown/downed opponent","var(--accent-red)"]];
  return <PageShell accent="var(--accent-red)" onMenu={onMenu} onHome={onHome}>
    <div className="subpage-hero">
      <h1>{LANG==='pt'?"Kumite Desportivo":"Sport Kumite"}</h1>
      <p className="subpage-hero-subtitle">{LANG==='pt'?"Exercícios de kumite WKF, sessões de treino estruturadas e recursos de competição para atletas e treinadores.":"WKF kumite drills, structured training sessions, and competition resources for athletes and coaches."}</p>
      <div className="subpage-hero-stats">{LANG==='pt'?"88 exercícios · 5 sessões · 5 categorias · 3 níveis":"88 drills · 5 sessions · 5 categories · 3 levels"}</div>
      <div className="hero-divider" style={{height:"1px",background:"linear-gradient(90deg,transparent,var(--accent-red),transparent)",margin:"var(--sp-6) auto 0",maxWidth:"60%"}}/>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:"var(--sp-4)",marginTop:"var(--sp-5)"}}>
      <NavTile icon={MI({name:"sports_mma",size:25})} name={LANG==='pt'?"Exercícios de Kumite":"Kumite Drills"} desc={LANG==='pt'?"88 exercícios · 5 categorias · 3 níveis":"88 drills · 5 categories · 3 levels"} color="var(--accent-red)" onClick={()=>onNav({type:"kumiteDrills"})} gradClass="tile-grad-red"/>
      <NavTile icon={MI({name:"assignment",size:25})} name={LANG==='pt'?"Sessões":"Sessions"} desc={LANG==='pt'?"5 sessões de 60 min + 30 exercícios":"5 ready-to-run 60-min sessions"} color="var(--accent-orange)" onClick={()=>onNav({type:"sportKumiteSessions"})} gradClass="tile-grad-red-aqua"/>
      <NavTile icon={MI({name:"menu_book",size:25})} name={LANG==='pt'?"Regras WKF":"WKF Rules"} desc={LANG==='pt'?"Pontuação, penalizações, decisões (2026.01)":"Scoring, penalties, decisions (2026.01)"} color="var(--accent-aqua)" onClick={()=>onNav({type:"wkfRules"})} gradClass="tile-grad-aqua"/>
      <NavTile icon={MI({name:"flag",size:25})} name={LANG==='pt'?"Sinais de Árbitro":"Referee Signals"} desc={LANG==='pt'?"64 gestos e sinais de bandeira":"64 gestures & flag signals"} color="var(--accent-purple)" onClick={()=>onNav({type:"wkfGestures"})} gradClass="tile-grad-aqua-red"/>
    </div>
    <div className="content-card" style={{marginTop:"1.1rem",padding:"var(--sp-5)"}}>
      <div style={{fontFamily:mono,fontSize:"var(--text-sm)",fontWeight:700,color:"var(--accent-aqua)",letterSpacing:"0.04em",marginBottom:"0.6rem"}}>{LANG==='pt'?"REGRAS E PONTUAÇÃO WKF":"WKF RULES & SCORING"}</div>
      <div style={{display:"flex",flexDirection:"column",gap:"0.4rem",marginBottom:"0.7rem"}}>
        {scoring.map(([k,p,d,c])=><div key={k} style={{display:"flex",alignItems:"baseline",gap:"var(--sp-3)",flexWrap:"wrap"}}>
          <span style={{fontFamily:mono,fontSize:"var(--text-xs)",fontWeight:700,color:c,minWidth:78}}>{k}</span>
          <span style={{fontFamily:mono,fontWeight:500,fontSize:"var(--text-xs)",color:monoLight,minWidth:42}}>{p}</span>
          <span style={{fontSize:"var(--text-sm)",color:"var(--text-muted)",flex:1}}>{d}</span>
        </div>)}
      </div>
      <p style={{fontSize:"var(--text-sm)",color:"var(--text-secondary)",lineHeight:1.6,margin:"0 0 0.8rem"}}><strong style={{color:"var(--accent-aqua)"}}>Senshu</strong>{LANG==='pt'?" — a vantagem de pontuar primeiro: o atleta que pontua primeiro vence um combate empatado. O contacto é controlado à distância de ":" — the first-score advantage: the athlete who scores first wins a drawn bout. Contact is controlled to "}<em>sun-dome</em>{LANG==='pt'?" (2cm mão / 5cm pé para seniores; 5cm / 10cm para cadetes e juniores).":" distance (2cm hand / 5cm foot for seniors; 5cm / 10cm for cadets & juniors)."}</p>
    </div>
  </PageShell>;
}
