import React from 'react';
import { WKF_RULES, WKF_RULES_PT } from '../content/index.js';
import { mono, monoLight } from '../parts/fonts.js';
import { LANG, tL } from '../language.js';
import { PageShell } from '../parts/page.jsx';

export function WkfRulesView({onNav,onMenu,onHome}){
  const card={width:"100%",background:"linear-gradient(160deg, rgba(255,25,67,0.03) 0%, #131316 40%, var(--code-bg) 100%)",border:"1px solid rgba(255,255,255,0.04)",borderRadius:14,padding:"var(--sp-5)",cursor:"pointer",textAlign:"left",display:"flex",flexDirection:"column",gap:"0.25rem"};
  return <PageShell title={tL("WKF Competition Rules")} subtitle={tL("Kumite — Version 2026.01")} accent="var(--accent-aqua)" onMenu={onMenu} onHome={onHome}>
    <p style={{color:"var(--text-muted)",fontSize:"var(--text-base)",lineHeight:1.7,margin:"0.4rem 0 0.9rem"}}>{tL("Athlete-friendly summaries of the WKF kumite rules that govern sport-kumite competition: bout duration, scoring, prohibited behaviour, penalties, injuries and how winners are decided. Tap an article for the detail.")}</p>
    <div className="lvgrid">
      {((LANG==='pt')?WKF_RULES_PT:WKF_RULES).map(r=><button key={r.id} style={card} onClick={()=>onNav({type:"wkfRuleDetail",id:r.id})}>
        <span style={{fontWeight:700,fontSize:"var(--text-md)",color:"var(--text-primary)",lineHeight:1.3}}>{r.title}</span>
        <span style={{fontSize:"var(--text-sm)",color:"var(--text-muted)",lineHeight:1.4}}>{r.sub}</span>
      </button>)}
      <button style={{...card}} onClick={()=>onNav({type:"wkfRuleDetail",id:"terminology"})}>
        <span style={{fontWeight:700,fontSize:"var(--text-md)",color:"var(--text-primary)"}}>{tL("Referee Terminology")}</span>
        <span style={{fontSize:"var(--text-sm)",color:"var(--text-muted)"}}>{tL("Appendix 1 — the referee commands and what each means")}</span>
      </button>
      <button style={{...card}} onClick={()=>onNav({type:"wkfRuleDetail",id:"categories"})}>
        <span style={{fontWeight:700,fontSize:"var(--text-md)",color:"var(--text-primary)"}}>{tL("Categories & Weight Divisions")}</span>
        <span style={{fontSize:"var(--text-sm)",color:"var(--text-muted)"}}>{tL("Appendix 3 — age groups and weight classes")}</span>
      </button>
      <button style={{...card}} onClick={()=>onNav({type:"wkfGestures"})}>
        <span style={{fontWeight:700,fontSize:"var(--text-md)",color:"var(--text-primary)"}}>{tL("Referee Signals")}</span>
        <span style={{fontSize:"var(--text-sm)",color:"var(--text-muted)"}}>{tL("Appendix 2 — 64 gesture & flag-signal illustrations")}</span>
      </button>
    </div>
    <button onClick={()=>onNav({type:"glossary"})} style={{width:"100%",marginTop:"0.8rem",background:"linear-gradient(160deg, rgba(255,25,67,0.03) 0%, #131316 40%, var(--code-bg) 100%)",border:"1px dashed var(--border-active)",borderRadius:14,padding:"var(--sp-5)",cursor:"pointer",textAlign:"left",color:"var(--text-secondary)",fontSize:"var(--text-base)",fontFamily:"'DM Sans',sans-serif"}}>Many of these terms also appear in the <strong style={{color:"var(--accent-orange)"}}>Japanese Glossary</strong> &rarr;</button>
    <div className="content-card" style={{textAlign:"center",marginTop:"var(--sp-5)",padding:"0.6rem"}}>
      <p style={{fontSize:"var(--text-sm)",color:monoLight,fontFamily:mono,fontWeight:500}}>WKF Kumite Competition Rules, Version 2026.01, World Karate Federation</p>
    </div>
  </PageShell>;
}
