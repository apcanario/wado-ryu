import React from 'react';
import { WKF_GESTURES } from '../content/index.js';
import { WKF_IMAGES } from '../pictures.js';
import { mono, monoLight } from '../parts/fonts.js';
import { tL } from '../language.js';
import { PageShell } from '../parts/page.jsx';

export function WkfGesturesView({onMenu,onHome}){
  return <PageShell title={tL("Referee Signals")} subtitle={tL("Appendix 2 — gestures & flag signals (2026.01)")} accent="var(--accent-purple)" onMenu={onMenu} onHome={onHome}>
    <p style={{color:"var(--text-muted)",fontSize:"var(--text-base)",lineHeight:1.7,margin:"0.4rem 0 0.6rem"}}>{tL("The hand gestures and flag signals a referee uses on the tatami, as illustrated in the WKF rule book. Multi-part signals are shown as numbered steps.")}</p>
    {WKF_GESTURES.map((sec,si)=><div key={si} style={{marginTop:si===0?"0.6rem":"1.3rem"}}>
      <div style={{display:"flex",alignItems:"center",gap:"var(--sp-3)",marginBottom:"0.6rem"}}><span style={{fontFamily:mono,fontSize:"var(--text-sm)",color:"var(--accent-purple)",fontWeight:700,letterSpacing:"0.04em",textTransform:"uppercase"}}>{sec.section}</span><div style={{flex:1,height:1,background:"var(--border)"}}></div></div>
      <div className="wkfg">{sec.items.map((it,i)=><figure key={i} className="content-card" style={{margin:0,padding:"var(--sp-3)",display:"flex",flexDirection:"column",alignItems:"center"}}>
        <img className="wkfimg" {...WKF_IMAGES[it.picture]} alt={it.label} style={{width:"100%",maxWidth:130,height:120,objectFit:"contain",background:"white",display:"block"}} />
        <figcaption style={{fontFamily:mono,fontWeight:500,fontSize:"var(--text-xs)",color:monoLight,textAlign:"center",marginTop:"0.4rem",lineHeight:1.3}}>{it.label}</figcaption>
      </figure>)}</div>
    </div>)}
    <div className="content-card" style={{padding:"var(--sp-5)",marginTop:"1.1rem"}}>
      <p style={{fontSize:"var(--text-sm)",color:"var(--text-muted)",lineHeight:1.6}}>{tL("Note: the source rule book lists FEIGNING INJURY and JOGAI as gestures but prints no illustration for them.")}</p>
    </div>
    <div className="content-card" style={{textAlign:"center",marginTop:"var(--sp-5)",padding:"0.6rem"}}>
      <p style={{fontSize:"var(--text-sm)",color:monoLight,fontFamily:mono,fontWeight:500}}>WKF Kumite Competition Rules, Version 2026.01, World Karate Federation</p>
    </div>
  </PageShell>;
}
