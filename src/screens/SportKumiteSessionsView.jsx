import React, { useState } from 'react';
import { SK_DRILLS, SK_DRILLS_PT, SK_RI, SK_RI_PT, KUMITE_SESSIONS } from '../content/index.js';
import { mono, monoLight } from '../parts/fonts.js';
import { LANG, tL } from '../language.js';
import { PageShell } from '../parts/page.jsx';
import { ExpandableCard } from '../parts/library.jsx';

const SK_TC={OFF:"var(--accent-red)",DEF:"var(--accent-blue)",CTR:"var(--accent-orange)",REA:"var(--accent-purple)",TRN:"var(--accent-teal)",POS:"var(--accent-gold)",WU:"var(--neutral-gray)","—":"var(--neutral-gray)"};
const SK_TL={OFF:"Offensive",DEF:"Defensive",CTR:"Counter",REA:"Reactive",TRN:"Transition",POS:"Positional",WU:"Warm-up","—":"Warm-up"};
const SK_TL_PT={OFF:"Ofensivo",DEF:"Defensivo",CTR:"Contra-ataque",REA:"Reativo",TRN:"Transição",POS:"Posicional",WU:"Aquecimento","—":"Aquecimento"};
function SKTag({children,color}){return <span style={{fontFamily:mono,fontWeight:500,fontSize:"var(--text-xs)",padding:"0.12rem 0.38rem",borderRadius:14,background:color+"22",color,display:"inline-block",margin:"0.08rem 0.12rem"}}>{children}</span>}
function SKRoleRow({r}){
  const RIM=(LANG==='pt'?SK_RI_PT:SK_RI);const ri=RIM[r.int]||RIM.controlled;
  return <div style={{display:"flex",alignItems:"flex-start",gap:"var(--sp-3)",padding:"0.35rem 0",borderBottom:"var(--surface-border)"}}>
    <span style={{fontFamily:mono,fontSize:"var(--text-xs)",fontWeight:700,color:ri.color,minWidth:62,flexShrink:0,padding:"0.12rem 0.38rem",borderRadius:14,background:ri.color+"22",textAlign:"center"}}>{ri.label.toUpperCase()}</span>
    <span style={{fontSize:"var(--text-sm)",color:"var(--text-secondary)",fontWeight:700,minWidth:96,flexShrink:0}}>{r.role}</span>
    <span style={{fontSize:"var(--text-sm)",color:"var(--text-muted)"}}>{r.cue}</span>
  </div>;
}
function SKDrillCard({d,open,toggle}){
  const c=SK_TC[d.type]||"var(--neutral-gray)";
  return <div onClick={toggle} style={{background:"linear-gradient(160deg, rgba(255,25,67,0.03) 0%, #131316 40%, var(--code-bg) 100%)",border:"1px solid rgba(255,255,255,0.04)",borderRadius:14,padding:"var(--sp-5)",marginBottom:"0.6rem",cursor:"pointer"}}>
    <div style={{display:"flex",alignItems:"center",gap:"var(--sp-3)",flexWrap:"wrap"}}>
      <span style={{fontFamily:mono,fontSize:"var(--text-xs)",fontWeight:700,color:c}}>{d.id}</span>
      <span style={{fontWeight:700,fontSize:"var(--text-base)",color:"var(--text-primary)"}}>{d.name}</span>
      <SKTag color={c}>{(LANG==='pt'?SK_TL_PT:SK_TL)[d.type]}</SKTag>
      <span style={{marginLeft:"auto",fontFamily:mono,fontWeight:500,fontSize:"var(--text-xs)",color:monoLight}}>{d.duration}</span>
      <span style={{fontSize:"var(--text-xs)",color:"var(--text-muted)",transform:open?"rotate(180deg)":"rotate(0)",transition:"transform 0.2s"}}>{"▼"}</span>
    </div>
    {open&&<div style={{marginTop:"0.7rem",paddingTop:"0.7rem",borderTop:"var(--surface-border)"}}>
      <p style={{fontSize:"var(--text-base)",lineHeight:1.6,marginBottom:"0.7rem",color:"var(--text-secondary)"}}>{d.desc}</p>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(150px,1fr))",gap:"0.4rem",marginBottom:"0.6rem"}}>
        {[[(LANG==='pt'?"Nível":"Level"),d.level,"var(--accent-red)"],[(LANG==='pt'?"Época":"Season"),d.season,"var(--accent-orange)"],[(LANG==='pt'?"Intensidade":"Intensity"),d.intensity,"var(--accent-teal)"],[(LANG==='pt'?"Foco":"Focus"),d.focus,"var(--accent-purple)"],[(LANG==='pt'?"Formato":"Format"),d.format,"var(--accent-blue)"],[(LANG==='pt'?"Bloco":"Slot"),d.slot,"var(--accent-gold)"]].map(([l,v,cl])=>
          <div key={l}><span style={{fontFamily:mono,fontWeight:500,fontSize:"var(--text-xs)",color:monoLight,textTransform:"uppercase",letterSpacing:"0.05em"}}>{l}</span><br/>{Array.isArray(v)?v.map(x=><SKTag key={x} color={cl}>{x}</SKTag>):<SKTag color={cl}>{v}</SKTag>}</div>
        )}
      </div>
      <div style={{display:"flex",gap:"0.8rem",flexWrap:"wrap",fontSize:"var(--text-sm)",marginBottom:"var(--sp-4)",color:"var(--text-secondary)"}}>
        <div><strong style={{color:monoLight,fontSize:"var(--text-xs)",fontFamily:mono,fontWeight:500}}>{LANG==='pt'?"SÉRIES:":"SETS:"}</strong> {d.sets}</div>
        <div><strong style={{color:monoLight,fontSize:"var(--text-xs)",fontFamily:mono,fontWeight:500}}>{LANG==='pt'?"EQUIP.:":"EQUIP:"}</strong> {d.equipment}</div>
      </div>
      {d.roles&&d.roles.length>0&&<div style={{background:"var(--bg-code)",border:"var(--surface-border)",borderRadius:14,padding:"0.6rem 0.8rem",marginBottom:"var(--sp-4)"}}>
        <div style={{fontFamily:mono,fontWeight:500,fontSize:"var(--text-xs)",color:monoLight,textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:"0.35rem"}}>{LANG==='pt'?"Intensidade de Papel":"Role Intensity"}</div>
        {d.roles.map((r,i)=><SKRoleRow key={i} r={r}/>)}
      </div>}
      <div style={{padding:"var(--sp-3) 0.7rem",background:"var(--accent-teal-faint)",borderRadius:14,fontSize:"var(--text-sm)",color:"var(--accent-teal)"}}>
        <strong style={{fontSize:"var(--text-xs)",fontFamily:mono,fontWeight:500,letterSpacing:"0.05em"}}>{LANG==='pt'?"PONTUAÇÃO WKF: ":"WKF SCORING: "}</strong>{d.score}
      </div>
    </div>}
  </div>;
}
function RIScaleLegend(){
  return <div className="content-card" style={{padding:"var(--sp-5)",marginBottom:"1.2rem"}}>
    <div style={{fontFamily:mono,fontWeight:500,fontSize:"var(--text-xs)",color:monoLight,textTransform:"uppercase",letterSpacing:"0.06em",marginBottom:"var(--sp-4)"}}>{LANG==='pt'?"Escala de Intensidade de Papel":"Role Intensity Scale"}</div>
    {Object.values(LANG==='pt'?SK_RI_PT:SK_RI).map((ri,i)=><div key={i} style={{display:"flex",alignItems:"flex-start",gap:"var(--sp-3)",padding:"var(--sp-2) 0",borderTop:i>0?"var(--surface-border)":"none"}}>
      <span style={{fontFamily:mono,fontSize:"var(--text-xs)",fontWeight:700,color:ri.color,minWidth:80,flexShrink:0,padding:"0.12rem 0.4rem",borderRadius:14,background:ri.color+"22",textAlign:"center"}}>{ri.label.toUpperCase()}</span>
      <span style={{fontSize:"var(--text-sm)",color:"var(--text-muted)"}}><strong style={{color:"var(--text-secondary)"}}>{ri.range}</strong> {"—"} {ri.desc}</span>
    </div>)}
  </div>;
}
export function SportKumiteSessionsView({onNav,onMenu,onHome}){
  var [openId,setOpenId]=useState(null);
  var [openDrill,setOpenDrill]=useState(null);
  var [showLib,setShowLib]=useState(false);
  var sessions=(KUMITE_SESSIONS[LANG]||KUMITE_SESSIONS.en);
  var pk=LANG==='pt'?["Nível","Duração","Tipo","Foco"]:["Level","Duration","Type","Focus"];
  var slotC=function(sl){var s=sl.toUpperCase();if(s.indexOf("WARM")>=0||s.indexOf("AQUEC")>=0)return "var(--accent-gold)";if(s.indexOf("MAIN")>=0||s.indexOf("PRINCIPAL")>=0||s.indexOf("BLOCK")>=0||s.indexOf("BLOCO")>=0)return "var(--accent-red)";if(s.indexOf("FINISH")>=0||s.indexOf("FINAL")>=0)return "var(--accent-orange)";if(s.indexOf("COOL")>=0||s.indexOf("CALMA")>=0)return "var(--accent-teal)";if(s.indexOf("REST")>=0||s.indexOf("RECOVER")>=0||s.indexOf("DESCANSO")>=0||s.indexOf("RECUPER")>=0)return "var(--text-dim)";return "var(--text-muted)";};
  return <PageShell title={tL("Sport Kumite Sessions")} subtitle={LANG==='pt'?"Cinco planos de treino de 60 min prontos a usar":"Five ready-to-run 60-minute training plans"} accent="var(--accent-orange)" onMenu={onMenu} onHome={onHome}>
    <p style={{color:"var(--text-muted)",fontSize:"var(--text-base)",lineHeight:1.7,margin:"0.4rem 0 var(--sp-5)"}}>{LANG==='pt'?"Cada sessão é construída a partir da biblioteca de exercícios abaixo. A intensidade de papel diz ao alimentador e ao atleta ativo com que dureza trabalhar em cada bloco.":"Each session is built from the drill library below. Role intensity tells the feeder and the active athlete how hard to work in every block."}</p>
    <RIScaleLegend/>
    <div className="lvgrid" style={{marginBottom:"1.2rem"}}>
    {sessions.map(function(s){var isOpen=openId===s.id;return <ExpandableCard key={s.id} accentColor={s.color} isExpanded={isOpen} onToggle={function(){setOpenId(isOpen?null:s.id);}} header={<>
      <div style={{display:"flex",alignItems:"center",gap:"var(--sp-3)",marginBottom:"0.4rem"}}>
        <div style={{width:4,height:24,background:s.color,flexShrink:0}}></div>
        <h3 style={{color:s.color,margin:0,fontSize:"var(--text-md)",fontWeight:700,flex:1}}>{s.title}</h3>
        <span style={{fontSize:"var(--text-lg)",color:"var(--text-muted)",transform:isOpen?"rotate(180deg)":"none",transition:"transform .2s ease",flexShrink:0}}>⌄</span>
      </div>
      <div style={{display:"flex",gap:"0.35rem",flexWrap:"wrap",paddingLeft:"0.6rem"}}>
        {pk.map(function(k){return s.params[k]?<span key={k} style={{fontFamily:mono,fontSize:"var(--text-xs)",fontWeight:500,padding:"var(--sp-1) 0.45rem",borderRadius:14,background:"rgba(255,255,255,0.04)",color:"var(--text-muted)"}}>{s.params[k]}</span>:null;})}
      </div>
    </>}>
      <div style={{marginBottom:"var(--sp-5)",fontSize:"var(--text-sm)"}}>
        {Object.entries(s.params).map(function(e){return <div key={e[0]} style={{display:"flex",gap:"0.8rem",padding:"var(--sp-1) 0"}}>
          <span style={{fontFamily:mono,fontWeight:500,fontSize:"var(--text-xs)",textTransform:"uppercase",letterSpacing:"0.05em",color:monoLight,minWidth:80,flexShrink:0}}>{e[0]}</span>
          <span style={{color:"var(--text-secondary)"}}>{e[1]}</span>
        </div>;})}
      </div>
      {s.blocks.map(function(b,i){var sc=slotC(b.slot);return <div key={i} style={{marginBottom:"0.8rem"}}>
        <div style={{display:"flex",alignItems:"center",gap:"var(--sp-3)",marginBottom:"var(--sp-3)",flexWrap:"wrap"}}>
          <span style={{fontFamily:mono,fontSize:"var(--text-xs)",fontWeight:700,padding:"0.12rem 0.4rem",borderRadius:14,background:sc+"22",color:sc}}>{b.slot}</span>
          <span style={{fontFamily:mono,fontWeight:500,fontSize:"var(--text-xs)",color:monoLight}}>{b.time}</span>
          <span style={{marginLeft:"auto",fontFamily:mono,fontWeight:500,fontSize:"var(--text-xs)",color:monoLight}}>{b.mins} min</span>
        </div>
        {b.drills.map(function(dr,j){return <div key={j} style={{padding:"0.4rem 0",borderTop:j>0?"var(--surface-border)":"none"}}>
          <div style={{display:"flex",alignItems:"baseline",gap:"0.45rem",flexWrap:"wrap"}}>
            <span style={{fontFamily:mono,fontSize:"var(--text-xs)",fontWeight:700,color:dr.ref==="—"?"var(--text-dim)":"var(--accent-red)"}}>{dr.ref}</span>
            <span style={{fontWeight:700,fontSize:"var(--text-base)",color:"var(--text-primary)"}}>{dr.name}</span>
            <span style={{marginLeft:"auto",fontFamily:mono,fontWeight:500,fontSize:"var(--text-xs)",color:monoLight}}>{dr.mins} min</span>
          </div>
          <p style={{fontSize:"var(--text-sm)",color:"var(--text-muted)",lineHeight:1.5,margin:"0.25rem 0 0"}}>{dr.notes}</p>
          {dr.ri&&<div style={{fontSize:"var(--text-sm)",color:"var(--accent-orange)",fontFamily:mono,fontWeight:500,marginTop:"0.25rem"}}>{dr.ri}</div>}
        </div>;})}
      </div>;})}
    </ExpandableCard>;})}
    </div>
    <button onClick={function(){setShowLib(function(v){return !v;});}} style={{width:"100%",background:"linear-gradient(160deg, rgba(255,25,67,0.03) 0%, #131316 40%, var(--code-bg) 100%)",border:"1px solid var(--border-active)",borderRadius:14,padding:"var(--sp-5)",cursor:"pointer",color:"var(--accent-red)",fontFamily:mono,fontSize:"var(--text-sm)",fontWeight:700,letterSpacing:"0.04em",marginBottom:"0.8rem"}}>{showLib?(LANG==='pt'?"− OCULTAR BIBLIOTECA DE EXERCÍCIOS":"− HIDE DRILL LIBRARY"):(LANG==='pt'?"+ VER BIBLIOTECA COMPLETA (30)":"+ SHOW FULL DRILL LIBRARY (30)")}</button>
    {showLib&&<div className="lvgrid">{(LANG==='pt'?SK_DRILLS_PT:SK_DRILLS).map(function(d){return <SKDrillCard key={d.id} d={d} open={openDrill===d.id} toggle={function(){setOpenDrill(openDrill===d.id?null:d.id);}}/>;})}</div>}
  </PageShell>;
}
