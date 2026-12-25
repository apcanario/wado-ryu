import React from 'react';
import { WKF_RULES, WKF_RULES_PT, WKF_TERMINOLOGY, WKF_TERMINOLOGY_PT, WKF_CATEGORIES, WKF_CATEGORIES_PT } from '../content/index.js';
import { mono, monoLight } from '../parts/fonts.js';
import { LANG, tL } from '../language.js';
import { PageShell } from '../parts/page.jsx';
import { Go } from '../parts/link.jsx';

export function WkfRuleDetailView({id,onNav,onMenu,onHome}){
  if(id==="terminology"){
    return <PageShell title={tL("Referee Terminology")} subtitle={tL("Appendix 1 — the language of the tatami")} accent="var(--accent-gold)" onMenu={onMenu} onHome={onHome}>
      <div className="lvgrid3" style={{marginTop:"0.6rem"}}>{((LANG==='pt')?WKF_TERMINOLOGY_PT:WKF_TERMINOLOGY).map((t,i)=><div key={i} className="content-card" style={{padding:"var(--sp-5)"}}>
        <div style={{fontWeight:700,fontSize:"var(--text-md)",color:"var(--accent-gold)",fontFamily:mono}}>{t.cmd}</div>
        <p style={{fontSize:"var(--text-base)",color:"var(--text-secondary)",lineHeight:1.6,marginTop:"0.25rem"}}>{t.desc}</p>
      </div>)}</div>
      <Go to={{type:"glossary"}} onNav={onNav} style={{width:"100%",marginTop:"0.8rem",background:"linear-gradient(160deg, rgba(255,25,67,0.03) 0%, #131316 40%, var(--code-bg) 100%)",border:"1px dashed var(--border-active)",borderRadius:14,padding:"var(--sp-5)",cursor:"pointer",textAlign:"left",color:"var(--text-secondary)",fontSize:"var(--text-base)",fontFamily:"'DM Sans',sans-serif"}}>See the full <strong style={{color:"var(--accent-orange)"}}>Japanese Glossary</strong> for stances, techniques and more &rarr;</Go>
    </PageShell>;
  }
  if(id==="categories"){
    return <PageShell title={tL("Categories & Weight Divisions")} subtitle={tL("Appendix 3 — age groups and weight classes")} accent="var(--accent-orange)" onMenu={onMenu} onHome={onHome}>
      <div className="lvgrid" style={{marginTop:"0.6rem"}}>{((LANG==='pt')?WKF_CATEGORIES_PT:WKF_CATEGORIES).map((c,i)=><div key={i} className="content-card" style={{padding:"var(--sp-5)"}}>
        <div style={{fontWeight:700,fontSize:"var(--text-md)",color:"var(--text-primary)",marginBottom:"var(--sp-4)"}}>{c.group}</div>
        <div style={{display:"flex",gap:"var(--sp-5)"}}>
          <div style={{flex:1}}>
            <div style={{fontFamily:mono,fontSize:"var(--text-xs)",color:"var(--accent-blue)",fontWeight:700,letterSpacing:"0.05em",marginBottom:"0.45rem"}}>{tL("MALE")}</div>
            {c.male.map((w,k)=><div key={k} style={{fontSize:"var(--text-base)",color:"var(--text-secondary)",padding:"0.12rem 0"}}>{w}</div>)}
          </div>
          <div style={{flex:1}}>
            <div style={{fontFamily:mono,fontSize:"var(--text-xs)",color:"var(--accent-red)",fontWeight:700,letterSpacing:"0.05em",marginBottom:"0.45rem"}}>{tL("FEMALE")}</div>
            {c.female.map((w,k)=><div key={k} style={{fontSize:"var(--text-base)",color:"var(--text-secondary)",padding:"0.12rem 0"}}>{w}</div>)}
          </div>
        </div>
      </div>)}</div>
    </PageShell>;
  }
  const r=((LANG==='pt')?WKF_RULES_PT:WKF_RULES).find(x=>x.id===id);
  if(!r) return <PageShell title={tL("Not Found")} onMenu={onMenu} onHome={onHome}><p style={{color:"var(--text-muted)"}}>{tL("Rule not found.")}</p></PageShell>;
  return <PageShell title={r.title} subtitle={r.sub} accent="var(--accent-aqua)" onMenu={onMenu} onHome={onHome}>
    {r.sections.map((s,i)=><div key={i} className="content-card" style={{padding:"var(--sp-5)",marginTop:"0.7rem"}}>
      <div style={{fontFamily:mono,fontSize:"var(--text-sm)",fontWeight:700,color:"var(--accent-aqua)",letterSpacing:"0.04em",textTransform:"uppercase",marginBottom:"0.45rem"}}>{s.heading}</div>
      <p style={{fontSize:"var(--text-base)",color:"var(--text-secondary)",lineHeight:1.7}}>{s.text}</p>
    </div>)}
    <div className="content-card" style={{textAlign:"center",marginTop:"var(--sp-5)",padding:"0.6rem"}}>
      <p style={{fontSize:"var(--text-sm)",color:monoLight,fontFamily:mono,fontWeight:500}}>WKF Kumite Competition Rules, Version 2026.01, World Karate Federation</p>
    </div>
  </PageShell>;
}
