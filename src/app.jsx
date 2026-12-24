// The start of the page: which screen an address shows. Each screen is a file of screens/, the content is in content/.
import React, { useState, useMemo, useRef, useEffect, useCallback } from 'react';
import ReactDOM from 'react-dom';
import { marked } from 'marked';
import {
  EX, EX_PT, SYL, SYL_PT, EXAMS, EXAMS_PT, KATA_INTRO, KATA_INTRO_PT, KIHON_SECTIONS, KIHON_SECTIONS_PT, KUMITE_FORMS, KUMITE_FORMS_PT, WEAPONS_DATA,
  WEAPONS_DATA_PT, HISTORY_PAGES, HISTORY_PAGES_PT, HISTORY_C, HISTORY_C_PT, PRINCIPLES_PAGES, PRINCIPLES_PAGES_PT, PRINCIPLES_C, PRINCIPLES_C_PT,
  CREDITS_C, CREDITS_C_PT, CREDITS_INTRO, CREDITS_INTRO_PT, CREDITS_LINEAGE, CREDITS_LINEAGE_PT, ACK_INTRO, ACK_INTRO_PT, SK_DRILLS, SK_DRILLS_PT,
  SK_RI, SK_RI_PT, GLOSSARY, GLOSSARY_PT, WKF_RULES, WKF_RULES_PT, WKF_TERMINOLOGY, WKF_TERMINOLOGY_PT, WKF_CATEGORIES, WKF_CATEGORIES_PT,
  KUMITE_DRILLS, STRENGTH_MOBILITY, WARMUP_DATA, KUMITE_SESSIONS, KATA, WKF_GESTURES, KATA_VIDEOS, KUMITE_VIDEOS,
} from './content/index.js';
import { KIHON_IMAGES, KATA_IMAGES, KUMITE_IMAGES, HISTORY_IMAGES, CORNERSTONES_IMAGE, WEAPONS_IMAGES, WKF_IMAGES } from './pictures.js';
import { mono, monoLight } from './parts/fonts.js';
import { glabel, LANG, tL, t } from './language.js';
import { useSwipeBack, NavDrawer, Logo, TopBar, PageShell, NavTile, SecLabel, BackLink, BackgroundFX } from './parts/page.jsx';
import { MI } from './parts/icon.jsx';
import { ContentHero, ContentTile, SectionTile } from './parts/cards.jsx';
import {
  LevelBadge, MetaBadge, LIB_FILTER_ROW_STYLE, FilterPill, FilterLabel, FilterToggle, FilterSummaryPill, ClearAllBtn, ExpandableCard,
} from './parts/library.jsx';
import { SM_LEVELS, smL, smPill, SM_ROW, smSec, smPara, smList, smNote, smZoneHeader } from './parts/strength.jsx';
import { gradeColor } from './parts/grade.js';
import { CM } from './parts/categories.js';
import { TOPO_SVG } from './parts/art.js';
import { viewToHash, hashToView } from './routes.js';

function LineageConnector({color}){
  var c=color||"var(--accent-orange)";
  return <div style={{height:32,width:1,borderLeft:"1px solid "+c,opacity:0.55,margin:"0 auto"}}/>;
}
function HeroHeader(){
  return <div className="hero" style={{borderRadius:16,padding:"var(--sp-7) 1.2rem 1.8rem",textAlign:"center",paddingTop:"5rem",paddingBottom:"4rem"}}>
    <div className="bgfx-topo hero-topo" style={{zIndex:0}} dangerouslySetInnerHTML={{__html:TOPO_SVG}}/>
    <div style={{position:"relative",zIndex:1,display:"flex",justifyContent:"center",marginBottom:"0.6rem"}}><div className="hero-glow" style={{position:"absolute",width:400,height:400,top:"50%",left:"50%",transform:"translate(-50%,-50%)",background:"radial-gradient(ellipse, rgba(255,25,67,0.035) 0%, transparent 55%)",pointerEvents:"none"}}/><div style={{animation:"pulse-glow 3s ease-in-out infinite",display:"inline-block"}}><Logo size={180}/></div></div>
    <h1 style={{position:"relative",zIndex:1,fontFamily:"'DM Sans',sans-serif",fontWeight:800,fontSize:"clamp(2.5rem, 5vw, 3.5rem)",letterSpacing:"0.08em",background:"linear-gradient(135deg, #f0eeeb, #c0bfbb)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",lineHeight:1.2}}>{LANG==="pt"?"MANUAL DE WADO-RYŪ":"WADO-RYŪ HANDBOOK"}</h1>
    <p style={{position:"relative",zIndex:1,fontSize:"var(--text-base)",fontWeight:700,letterSpacing:"0.15em",textTransform:"uppercase",color:"var(--text-secondary)",marginTop:"0.7rem",maxWidth:560,marginLeft:"auto",marginRight:"auto",lineHeight:1.6,fontFamily:"'DM Sans',system-ui,sans-serif"}}>{LANG==='pt'?"Manual interativo de Karate para atletas e treinadores de Wado-Ryū tradicional e Kumite WKF":"Interactive Karate Handbook for Athletes and Coaches of Traditional Wado-Ryū and WKF Kumite Karate"}</p>
  </div>;
}
function Home({onNav,onMenu}){
  return <div className="home-fade">
    <TopBar onMenu={onMenu} />
    <div className="responsive-container" style={{paddingTop:0,paddingBottom:"var(--sp-7)"}}>
      <div style={{paddingTop:"var(--sp-5)",marginBottom:"var(--sp-5)"}}><HeroHeader/></div>
      <div className="hero-divider" style={{height:"1px",background:"linear-gradient(90deg,transparent,var(--accent-red),transparent)",margin:"0 auto",maxWidth:"60%",marginBottom:"var(--sp-6)"}}/>

      <SecLabel>{t('reference')}</SecLabel>
      <div style={{marginBottom:"var(--sp-5)"}}><NavTile icon={MI({name:"school",size:30})} name="Exam Syllabus" desc="Kyu & Dan grading requirements — AWIKP / WIKF" color="var(--accent-gold)" onClick={()=>onNav({type:"exams"})} big gradClass="tile-grad-gold"/></div>
      <div className="home-2" style={{marginBottom:"var(--sp-5)"}}>
        <NavTile icon={MI({name:"account_balance",size:25})} name="History" desc="Ōtsuka · Suzuki · WIKF · AWIKP" color="var(--accent-gold)" onClick={()=>onNav({type:"history"})} gradClass="tile-grad-gold-aqua"/>
        <NavTile icon={MI({name:"contrast",size:25})} name="Principles" desc="Dojo Kun · San Mi-Ittai · Shu Ha Ri" color="var(--accent-gold)" onClick={()=>onNav({type:"principles"})} gradClass="tile-grad-aqua-gold"/>
      </div>

      <SecLabel>{LANG==='pt'?'SYLLABUS WADO-RY\u016a':'WADO-RY\u016a SYLLABUS'}</SecLabel>
      <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:"var(--sp-4)",marginBottom:"var(--sp-5)"}}>
        <NavTile icon={MI({name:"sports_martial_arts",size:25})} name="Kihon" desc={LANG==='pt'?"Posições, golpes, pontapés, defesas":"Stances, strikes, kicks, blocks"} color="var(--accent-orange)" onClick={()=>onNav({type:"kihon"})} gradClass="tile-grad-gold-red"/>
        <NavTile icon={MI({name:"dry_cleaning",size:25})} name="Kata" desc={LANG==='pt'?"Os 15 kata do programa":"All 15 kata of the syllabus"} color="var(--accent-orange)" onClick={()=>onNav({type:"kata"})} gradClass="tile-grad-red-gold"/>
        <NavTile icon={MI({name:"sports_martial_arts",size:25})} name={LANG==='pt'?"Formas de Kumite":"Kumite Forms"} desc="Sanbon · Ohyo 1–8 · Kihon Kumite 1–10" color="var(--accent-orange)" onClick={()=>onNav({type:"kumiteForms"})} gradClass="tile-grad-gold"/>
        <NavTile icon={MI({name:"swords",size:25})} name={LANG==='pt'?"Armas e Defesa":"Weapons & Defence"} desc="Tanto Dori · Idori · Tachi Dori · Nage-Waza" color="var(--accent-purple)" onClick={()=>onNav({type:"weapons"})} gradClass="tile-grad-aqua-red"/>
      </div>

      <div className="home-2" style={{marginBottom:"var(--sp-5)"}}>
        <div style={{display:"flex",flexDirection:"column"}}>
          <SecLabel>{t('competition')}</SecLabel>
          <NavTile icon={MI({name:"sports_mma",size:30})} name={LANG==='pt'?"KUMITE DESPORTIVO":"SPORT KUMITE"} desc={LANG==='pt'?"Treino de competição WKF · exercícios, sessões e regras":"WKF competition training · drills, sessions & rules"} color="var(--accent-red)" onClick={()=>onNav({type:"sportKumite"})} gradClass="tile-grad-red-aqua"/>
        </div>
        <div style={{display:"flex",flexDirection:"column"}}>
          <SecLabel style={{color:"var(--accent-teal)"}}>{LANG==='pt'?'CONDICIONAMENTO F\u00cdSICO':'PHYSICAL CONDITIONING'}</SecLabel>
          <NavTile icon={MI({name:"fitness_center",size:30})} name={LANG==='pt'?"Força & Mobilidade":"Strength & Mobility"} desc={LANG==='pt'?"Força · Mobilidade · Exercícios específicos · Aquecimento":"Strength · Mobility · Karate drills · Warm-up"} color="var(--accent-teal)" onClick={()=>onNav({type:"strengthMobility"})} gradClass="tile-grad-aqua-gold"/>
        </div>
      </div>

      <SecLabel>{t('supporting')}</SecLabel>
      <div className="home-2" style={{marginBottom:"var(--sp-5)"}}>
        <NavTile icon={MI({name:"translate",size:25})} name="Glossary" desc="202 Japanese terms" color="var(--accent-teal)" onClick={()=>onNav({type:"glossary"})} gradClass="tile-grad-aqua"/>
        <NavTile icon={MI({name:"library_books",size:25})} name="Credits" desc="Sources & acknowledgements" color="var(--text-dim)" onClick={()=>onNav({type:"credits"})} gradClass="tile-grad-red"/>
      </div>
      

      <div style={{textAlign:"center",padding:"var(--sp-5) 0 0.4rem",color:"var(--text-dim)",fontSize:"var(--text-xs)",fontFamily:mono}}>Wado-Ryū Handbook v75 · AWIKP (EN+PT)<br/><span style={{color:"var(--text-ghost)"}}>{LANG==='pt'?"Projeto criado e desenvolvido por Pedro Canário":"Project created and curated by Pedro Canário"}</span></div>
    </div>
  </div>;
}
function StrengthMobilityPage({onNav,onMenu,onHome}){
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
const SK_TC={OFF:"var(--accent-red)",DEF:"var(--belt-blue)",CTR:"var(--accent-orange)",REA:"var(--accent-purple)",TRN:"var(--accent-teal)",POS:"var(--accent-gold)",WU:"var(--neutral-gray)","—":"var(--neutral-gray)"};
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
        {[[(LANG==='pt'?"Nível":"Level"),d.level,"var(--accent-red)"],[(LANG==='pt'?"Época":"Season"),d.season,"var(--accent-orange)"],[(LANG==='pt'?"Intensidade":"Intensity"),d.intensity,"var(--accent-teal)"],[(LANG==='pt'?"Foco":"Focus"),d.focus,"var(--accent-purple)"],[(LANG==='pt'?"Formato":"Format"),d.format,"var(--belt-blue)"],[(LANG==='pt'?"Bloco":"Slot"),d.slot,"var(--accent-gold)"]].map(([l,v,cl])=>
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
function KumiteDrillsLibrary({onMenu,onHome}){
  const [cat,setCat]=useState('all');
  const [lvl,setLvl]=useState('all');
  const [fmt,setFmt]=useState('all');
  const [tag,setTag]=useState(null);
  const [open,setOpen]=useState(null);
  const [fOpen,setFOpen]=useState(false);
  const L=function(s){return (s&&typeof s==='object')?(s[LANG]!==undefined?s[LANG]:s.en):s;};
  const cats=KUMITE_DRILLS.categories;
  const levels=KUMITE_DRILLS.levels;
  const formats=KUMITE_DRILLS.formats;
  const catMap={};cats.forEach(function(c){catMap[c.id]=c;});
  const accent="var(--accent-red)";
  const allLbl=LANG==='pt'?"Todos":"All";
  const hasTag=function(d,t){var a=(d.tags&&(d.tags[LANG]||d.tags.en))||[];var b=(d.tags&&d.tags.en)||[];return a.indexOf(t)>=0||b.indexOf(t)>=0;};
  const match=function(d,c,l,f,t){return (c==='all'||d.category===c)&&(l==='all'||d.level===l)&&(f==='all'||d.format===f)&&(!t||hasTag(d,t));};
  const cnt=function(o){var c=('cat'in o)?o.cat:cat,l=('lvl'in o)?o.lvl:lvl,f=('fmt'in o)?o.fmt:fmt,t=('tag'in o)?o.tag:tag;return KUMITE_DRILLS.drills.filter(function(d){return match(d,c,l,f,t);}).length;};
  const drills=KUMITE_DRILLS.drills.filter(function(d){return match(d,cat,lvl,fmt,tag);});
  const pill=function(key,label,count,active,color,onClick){return <FilterPill pillKey={key} label={label} count={count} active={active} color={color} onClick={onClick}/>;};
  const rowStyle=LIB_FILTER_ROW_STYLE;
  const activeCount=(cat!=='all'?1:0)+(lvl!=='all'?1:0)+(fmt!=='all'?1:0);
  const clearAll=function(){setCat('all');setLvl('all');setFmt('all');setTag(null);};
  const sumPill=function(key,label,color,onClear){return <FilterSummaryPill key={key} label={label} color={color} onClear={onClear}/>;};
  const fBtn=<FilterToggle activeCount={activeCount} isOpen={fOpen} accent={accent} onClick={function(){setFOpen(!fOpen);}}/>;
  return <PageShell title={LANG==='pt'?"Exercícios de Kumite":"Kumite Drills"} subtitle={LANG==='pt'?"88 exercícios de combate de competição WKF":"88 WKF competition sparring drills"} accent={accent} onMenu={onMenu} onHome={onHome}>
    <div style={{position:"sticky",top:48,zIndex:90,background:"var(--bg)",margin:"0 -1rem 0.8rem",padding:"0.6rem var(--sp-5) var(--sp-3)",borderBottom:"var(--surface-border)"}}>
      {fBtn}
      <div className={"lib-filter-panel"+(fOpen?" open":"")}>
        <div className="content-card" style={{padding:16,marginTop:"var(--sp-3)",boxShadow:"0 2px 12px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.02)"}}>
          <FilterLabel>{LANG==='pt'?"Categoria":"Category"}</FilterLabel>
          <div style={rowStyle}>
            {pill('c-all',allLbl,cnt({cat:'all'}),cat==='all',accent,function(){setCat('all');})}
            {cats.map(function(c){return pill('c-'+c.id,L(c.name),cnt({cat:c.id}),cat===c.id,c.color,function(){setCat(cat===c.id?'all':c.id);});})}
          </div>
          <FilterLabel>{LANG==='pt'?"Nível":"Level"}</FilterLabel>
          <div style={rowStyle}>
            {pill('l-all',allLbl,cnt({lvl:'all'}),lvl==='all',accent,function(){setLvl('all');})}
            {Object.keys(levels).map(function(k){return pill('l-'+k,L(levels[k].label),cnt({lvl:k}),lvl===k,levels[k].color,function(){setLvl(lvl===k?'all':k);});})}
          </div>
          <FilterLabel>{LANG==='pt'?"Formato":"Format"}</FilterLabel>
          <div style={rowStyle}>
            {pill('f-all',allLbl,cnt({fmt:'all'}),fmt==='all',accent,function(){setFmt('all');})}
            {Object.keys(formats).map(function(k){return pill('f-'+k,L(formats[k].label),cnt({fmt:k}),fmt===k,"var(--accent-aqua)",function(){setFmt(fmt===k?'all':k);});})}
          </div>
          <ClearAllBtn onClick={clearAll} color={accent}/>
        </div>
      </div>
      {!fOpen&&activeCount>0&&<div style={{display:"flex",flexWrap:"wrap",gap:"0.4rem",marginTop:"var(--sp-3)"}}>
        {cat!=='all'&&sumPill('s-cat',L((catMap[cat]||{}).name),(catMap[cat]||{}).color||accent,function(){setCat('all');})}
        {lvl!=='all'&&sumPill('s-lvl',L(levels[lvl].label),levels[lvl].color,function(){setLvl('all');})}
        {fmt!=='all'&&sumPill('s-fmt',L(formats[fmt].label),"var(--accent-aqua)",function(){setFmt('all');})}
      </div>}
      {tag&&<div style={{display:"flex",alignItems:"center",gap:"0.4rem",marginTop:"0.4rem"}}>
        <span style={{fontSize:"var(--text-sm)",color:"var(--text-muted)",fontFamily:mono}}>{LANG==='pt'?"Etiqueta:":"Tag:"}</span>
        <button onClick={function(){setTag(null);}} style={{fontSize:"var(--text-sm)",fontFamily:mono,padding:"3px 9px",borderRadius:12,border:"1px solid var(--accent-red)",background:"var(--accent-red)",color:"var(--bg)",fontWeight:700,cursor:"pointer"}}>{tag} ✕</button>
      </div>}
    </div>
    <div style={{fontFamily:mono,fontSize:"var(--text-sm)",color:"var(--text-muted)",margin:"0 0 0.7rem"}}>{drills.length} {LANG==='pt'?(drills.length===1?"exercício":"exercícios"):(drills.length===1?"drill":"drills")}</div>
    {drills.length===0&&<div style={{textAlign:"center",padding:"2.5rem var(--sp-5)",color:"var(--text-muted)"}}>
      <div style={{fontSize:"var(--text-2xl)",marginBottom:"var(--sp-3)"}}>{MI({name:"dry_cleaning",size:60})}</div>
      <div style={{fontFamily:mono,fontSize:"var(--text-base)",fontWeight:700,color:"var(--text-secondary)"}}>{LANG==='pt'?"Nenhum exercício corresponde":"No drills match"}</div>
      <div style={{fontSize:"var(--text-sm)",marginTop:"var(--sp-2)"}}>{LANG==='pt'?"Ajusta ou limpa os filtros acima.":"Adjust or clear the filters above."}</div>
    </div>}
    <div className="lib-grid">{drills.map(function(d){
      var c=catMap[d.category]||{};var col=c.color||accent;
      var lev=levels[d.level]||{};var fm=formats[d.format]||{};
      var isOpen=open===d.id;
      var dtags=(d.tags&&(d.tags[LANG]||d.tags.en))||[];
      var equip=(d.equipment&&(d.equipment[LANG]||d.equipment.en))||[];
      var sec=function(title,body){return <div style={{marginBottom:"0.7rem"}}><div style={{fontFamily:mono,fontSize:"var(--text-xs)",fontWeight:700,letterSpacing:"0.04em",color:col,marginBottom:"var(--sp-2)"}}>{title}</div>{body}</div>;};
      return <ExpandableCard key={d.id} accentColor={col} isExpanded={isOpen} onToggle={function(){setOpen(isOpen?null:d.id);}} header={<>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:"0.6rem"}}>
            <div style={{flex:1,minWidth:0}}>
              <div style={{fontWeight:700,fontSize:"var(--text-md)",letterSpacing:"-0.01em",color:"var(--text-primary)",lineHeight:1.3}}>{L(d.name)}</div>
              {d.japanese_term&&<div style={{fontFamily:mono,fontSize:"var(--text-sm)",color:col,marginTop:"var(--sp-1)"}}>{d.japanese_term}</div>}
            </div>
            <span style={{fontSize:"var(--text-lg)",color:"var(--text-muted)",transform:isOpen?"rotate(180deg)":"none",transition:"transform .2s ease",flexShrink:0}}>⌄</span>
          </div>
          {dtags.length>0&&<div style={{display:"flex",flexWrap:"wrap",gap:"var(--sp-2)",marginTop:"0.45rem"}}>
            {dtags.map(function(t,i){return <button key={i} onClick={function(e){e.stopPropagation();setTag(tag===t?null:t);}} style={{fontSize:"var(--text-xs)",fontFamily:"'DM Sans',sans-serif",padding:"4px 10px",minHeight:28,borderRadius:4,border:"none",background:tag===t?col:"rgba(255,255,255,0.03)",color:tag===t?"var(--bg)":"var(--text-muted)",cursor:"pointer",fontWeight:tag===t?700:500}}>{t}</button>;})}
          </div>}
          <div style={{display:"flex",flexWrap:"wrap",gap:"0.35rem",marginTop:"var(--sp-3)",alignItems:"center"}}>
            {d.scoring_value&&<span style={{fontFamily:mono,fontSize:"var(--text-xs)",fontWeight:700,color:"var(--accent-gold)",background:"rgba(233,196,106,0.08)",border:"none",borderRadius:4,padding:"2px 6px"}}>{d.scoring_value}</span>}
            {lev.label&&<span style={{fontFamily:mono,fontSize:"var(--text-xs)",fontWeight:700,color:lev.color,background:lev.color+"15",border:"none",borderRadius:4,padding:"2px 6px"}}>{L(lev.label)}</span>}
            {fm.label&&<span style={{fontFamily:mono,fontSize:"var(--text-xs)",fontWeight:700,color:"var(--text-secondary)",background:"rgba(255,255,255,0.04)",border:"none",borderRadius:4,padding:"2px 6px"}}>{L(fm.label)}</span>}
          </div>
</>}>
          {d.description&&sec(LANG==='pt'?"DESCRIÇÃO":"DESCRIPTION",<p style={{fontSize:"var(--text-base)",color:"var(--text-secondary)",lineHeight:1.6,margin:0}}>{L(d.description)}</p>)}
          {d.key_points&&d.key_points.length>0&&sec(LANG==='pt'?"PONTOS-CHAVE":"KEY POINTS",<ul style={{margin:0,paddingLeft:"1.1rem",display:"flex",flexDirection:"column",gap:"var(--sp-2)"}}>{d.key_points.map(function(kp,i){return <li key={i} style={{fontSize:"var(--text-base)",color:"var(--text-secondary)",lineHeight:1.5}}>{L(kp)}</li>;})}</ul>)}
          {d.common_error&&sec(LANG==='pt'?"ERRO COMUM":"COMMON ERROR",<p style={{fontSize:"var(--text-base)",color:"var(--text-secondary)",lineHeight:1.6,margin:0}}>{L(d.common_error)}</p>)}
          {d.levels&&d.levels.length>0&&sec(LANG==='pt'?"NÍVEIS DE PROGRESSÃO":"PROGRESSION LEVELS",<div style={{display:"flex",flexDirection:"column",gap:"var(--sp-3)"}}>{d.levels.map(function(lv,i){return <div key={i} style={{display:"flex",gap:"0.6rem",alignItems:"flex-start"}}><span style={{fontFamily:mono,fontSize:"var(--text-xs)",fontWeight:700,color:"var(--accent-red)",background:"rgba(255,25,67,0.10)",borderRadius:4,padding:"2px 7px",minWidth:18,textAlign:"center",flexShrink:0,marginTop:2}}>{lv.level}</span><p style={{fontSize:"var(--text-base)",color:"var(--text-secondary)",lineHeight:1.5,margin:0}}>{L(lv.description)}</p></div>;})}</div>)}
          {d.variations&&sec(LANG==='pt'?"VARIAÇÕES":"VARIATIONS",<p style={{fontSize:"var(--text-base)",color:"var(--text-secondary)",lineHeight:1.6,margin:0}}>{L(d.variations)}</p>)}
          {d.duration_or_reps&&sec(LANG==='pt'?"DURAÇÃO / REPETIÇÕES":"DURATION / REPS",<p style={{fontSize:"var(--text-base)",color:"var(--text-secondary)",lineHeight:1.6,margin:0}}>{L(d.duration_or_reps)}</p>)}
          {equip.length>0&&sec(LANG==='pt'?"EQUIPAMENTO":"EQUIPMENT",<p style={{fontSize:"var(--text-base)",color:"var(--text-secondary)",lineHeight:1.6,margin:0}}>{equip.join(", ")}</p>)}
          {d.wkf_tactical_note&&<div style={{marginTop:"0.2rem",background:"rgba(0,212,232,0.06)",border:"1px solid rgba(0,212,232,0.25)",borderRadius:8,padding:"0.6rem 0.7rem"}}>
            <div style={{fontFamily:mono,fontSize:"var(--text-xs)",fontWeight:700,letterSpacing:"0.04em",color:"var(--accent-aqua)",marginBottom:"var(--sp-2)"}}>{LANG==='pt'?"NOTA TÁTICA WKF":"WKF TACTICAL NOTE"}</div>
            <p style={{fontSize:"var(--text-base)",color:"var(--text-secondary)",lineHeight:1.6,margin:0}}>{L(d.wkf_tactical_note)}</p>
          </div>}
      </ExpandableCard>;
    })}</div>
  </PageShell>;
}
function StrengthLibrary({onMenu,onHome}){
  const [lvl,setLvl]=useState('all');
  const [pat,setPat]=useState('all');
  const [open,setOpen]=useState(null);
  const [fOpen,setFOpen]=useState(false);
  const accent="var(--accent-red)";
  const allLbl=LANG==='pt'?"Todos":"All";
  const patterns=STRENGTH_MOBILITY.strength;
  const matchEx=function(e,l){return l==='all'||e.level===l;};
  const exCount=function(l,p){var n=0;patterns.forEach(function(P){if(p!=='all'&&P.pattern_id!==p)return;P.exercises.forEach(function(e){if(matchEx(e,l))n++;});});return n;};
  const shown=patterns.filter(function(P){return pat==='all'||P.pattern_id===pat;});
  const total=exCount(lvl,pat);
  const activeCount=(lvl!=='all'?1:0)+(pat!=='all'?1:0);
  const clearAll=function(){setLvl('all');setPat('all');};
  const patObj=patterns.filter(function(P){return P.pattern_id===pat;})[0]||{};
  const sumPill=function(key,label,color,onClear){return <FilterSummaryPill key={key} label={label} color={color} onClear={onClear}/>;};
  const fBtn=<FilterToggle activeCount={activeCount} isOpen={fOpen} accent={accent} onClick={function(){setFOpen(!fOpen);}}/>;
  return <PageShell title={LANG==='pt'?"Força":"Strength"} subtitle={LANG==='pt'?"13 padrões de movimento · 39 exercícios para karate":"13 movement patterns · 39 karate-specific exercises"} accent={accent} onMenu={onMenu} onHome={onHome}>
    <div style={{position:"sticky",top:48,zIndex:90,background:"var(--bg)",margin:"0 -1rem 0.8rem",padding:"0.6rem var(--sp-5) var(--sp-3)",borderBottom:"var(--surface-border)"}}>
      {fBtn}
      <div className={"lib-filter-panel"+(fOpen?" open":"")}>
        <div className="content-card" style={{padding:16,marginTop:"var(--sp-3)",boxShadow:"0 2px 12px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.02)"}}>
          <FilterLabel>{LANG==='pt'?"Nível":"Level"}</FilterLabel>
          <div style={SM_ROW}>
            {smPill('l-all',allLbl,exCount('all',pat),lvl==='all',accent,function(){setLvl('all');})}
            {Object.keys(SM_LEVELS).map(function(k){return smPill('l-'+k,smL(SM_LEVELS[k].l),exCount(k,pat),lvl===k,SM_LEVELS[k].c,function(){setLvl(lvl===k?'all':k);});})}
          </div>
          <FilterLabel>{LANG==='pt'?"Padrão":"Pattern"}</FilterLabel>
          <div style={SM_ROW}>
            {smPill('p-all',allLbl,null,pat==='all',accent,function(){setPat('all');})}
            {patterns.map(function(P){return smPill('p-'+P.pattern_id,smL(P.pattern),null,pat===P.pattern_id,"var(--accent-aqua)",function(){setPat(pat===P.pattern_id?'all':P.pattern_id);});})}
          </div>
          <ClearAllBtn onClick={clearAll} color={accent}/>
        </div>
      </div>
      {!fOpen&&activeCount>0&&<div style={{display:"flex",flexWrap:"wrap",gap:"0.4rem",marginTop:"var(--sp-3)"}}>
        {lvl!=='all'&&sumPill('s-lvl',smL(SM_LEVELS[lvl].l),SM_LEVELS[lvl].c,function(){setLvl('all');})}
        {pat!=='all'&&sumPill('s-pat',smL(patObj.pattern),"var(--accent-aqua)",function(){setPat('all');})}
      </div>}
    </div>
    <div style={{fontFamily:mono,fontSize:"var(--text-sm)",color:"var(--text-muted)",margin:"0 0 0.7rem"}}>{total} {LANG==='pt'?(total===1?"exercício":"exercícios"):(total===1?"exercise":"exercises")}</div>
    {total===0&&<div style={{textAlign:"center",padding:"2.5rem var(--sp-5)",color:"var(--text-muted)"}}>
      <div style={{fontSize:"var(--text-2xl)",marginBottom:"var(--sp-3)"}}>{MI({name:"fitness_center",size:60})}</div>
      <div style={{fontFamily:mono,fontSize:"var(--text-base)",fontWeight:700,color:"var(--text-secondary)"}}>{LANG==='pt'?"Nenhum exercício corresponde":"No exercises match"}</div>
    </div>}
    {shown.map(function(P){
      var exs=P.exercises.filter(function(e){return matchEx(e,lvl);});
      if(exs.length===0) return null;
      return <div key={P.pattern_id} style={{marginBottom:"1.2rem"}}>
        {smZoneHeader(smL(P.pattern),smL(P.karate_relevance),(P.muscles_primary||[]).concat(P.muscles_secondary||[]),accent)}
        <div className="lib-grid">{exs.map(function(e,i){
          var lm=SM_LEVELS[e.level]||{};var col=lm.c||accent;
          var key=P.pattern_id+'-'+e.level+'-'+i;var isOpen=open===key;
          var equip=(e.equipment||[]).map(function(q){return smL(q);}).filter(function(x){return x&&x!=='None'&&x!=='Nenhum';});
          var cues=(e.cues||[]).map(function(c){return smL(c);});
          return <ExpandableCard key={key} accentColor={col} isExpanded={isOpen} onToggle={function(){setOpen(isOpen?null:key);}} header={<>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:"0.6rem"}}>
                <div style={{flex:1,minWidth:0}}><div style={{fontWeight:700,fontSize:"var(--text-md)",letterSpacing:"-0.01em",color:"var(--text-primary)",lineHeight:1.3}}>{smL(e.name)}</div></div>
                <span style={{fontSize:"var(--text-lg)",color:"var(--text-muted)",transform:isOpen?"rotate(180deg)":"none",transition:"transform .2s ease",flexShrink:0}}>⌄</span>
              </div>
              <div style={{display:"flex",flexWrap:"wrap",gap:"0.35rem",marginTop:"var(--sp-3)",alignItems:"center"}}>
                {lm.l&&<LevelBadge label={smL(lm.l)} color={col}/>}
                {e.sets_reps&&<MetaBadge>{e.sets_reps}</MetaBadge>}
                {equip.length>0&&<MetaBadge>{equip.join(", ")}</MetaBadge>}
              </div>
</>}>
              {e.description&&smSec(LANG==='pt'?"DESCRIÇÃO":"DESCRIPTION",col,smPara(smL(e.description)))}
              {cues.length>0&&smSec(LANG==='pt'?"INDICAÇÕES":"CUES",col,smList(cues))}
              {e.tempo&&smSec(LANG==='pt'?"TEMPO":"TEMPO",col,smPara(e.tempo))}
              {e.sets_reps&&smSec(LANG==='pt'?"SÉRIES / REPETIÇÕES":"SETS / REPS",col,smPara(e.sets_reps))}
              {e.common_error&&smSec(LANG==='pt'?"ERRO COMUM":"COMMON ERROR",col,smPara(smL(e.common_error)))}
              {e.progression_note&&smSec(LANG==='pt'?"PROGRESSÃO":"PROGRESSION",col,smPara(smL(e.progression_note)))}
              {e.readiness_criteria&&smSec(LANG==='pt'?"CRITÉRIOS DE PRONTIDÃO":"READINESS CRITERIA",col,smPara(smL(e.readiness_criteria)))}
              {e.no_bar_alternative&&smSec(LANG==='pt'?"ALTERNATIVA SEM BARRA":"NO-BAR ALTERNATIVE",col,smPara(smL(e.no_bar_alternative)))}
              {(e.min_age!=null)&&smSec(LANG==='pt'?"IDADE MÍNIMA":"MINIMUM AGE",col,smPara((LANG==='pt'?"A partir dos ":"From age ")+e.min_age))}
              {e.contraindications&&smNote(LANG==='pt'?"CONTRAINDICAÇÕES":"CONTRAINDICATIONS","var(--belt-red)","rgba(255,25,67,0.06)","rgba(255,25,67,0.25)",smL(e.contraindications))}
              {e.masters_note&&smNote(LANG==='pt'?"NOTA PARA MASTERS":"MASTERS NOTE","var(--accent-gold)","rgba(212,175,55,0.06)","rgba(212,175,55,0.25)",smL(e.masters_note))}
          </ExpandableCard>;
        })}</div>
      </div>;
    })}
  </PageShell>;
}
function MobilityLibrary({onMenu,onHome}){
  const [lvl,setLvl]=useState('all');
  const [zone,setZone]=useState('all');
  const [open,setOpen]=useState(null);
  const [fOpen,setFOpen]=useState(false);
  const [hsOpen,setHsOpen]=useState(false);
  const accent="var(--accent-red)";
  const allLbl=LANG==='pt'?"Todos":"All";
  const zones=STRENGTH_MOBILITY.flexibility;
  const hotspots=STRENGTH_MOBILITY.injury_hotspots||[];
  const matchEx=function(e,l){return l==='all'||e.level===l;};
  const exCount=function(l,z){var n=0;zones.forEach(function(Z){if(z!=='all'&&Z.zone_id!==z)return;Z.exercises.forEach(function(e){if(matchEx(e,l))n++;});});return n;};
  const shown=zones.filter(function(Z){return zone==='all'||Z.zone_id===zone;});
  const total=exCount(lvl,zone);
  const activeCount=(lvl!=='all'?1:0)+(zone!=='all'?1:0);
  const clearAll=function(){setLvl('all');setZone('all');};
  const zoneObj=zones.filter(function(Z){return Z.zone_id===zone;})[0]||{};
  const sumPill=function(key,label,color,onClear){return <FilterSummaryPill key={key} label={label} color={color} onClear={onClear}/>;};
  const fBtn=<FilterToggle activeCount={activeCount} isOpen={fOpen} accent={accent} onClick={function(){setFOpen(!fOpen);}}/>;
  return <PageShell title={LANG==='pt'?"Mobilidade":"Mobility"} subtitle={LANG==='pt'?"10 zonas corporais · 30 exercícios de flexibilidade":"10 body zones · 30 flexibility exercises"} accent={accent} onMenu={onMenu} onHome={onHome}>
    <div style={{position:"sticky",top:48,zIndex:90,background:"var(--bg)",margin:"0 -1rem 0.8rem",padding:"0.6rem var(--sp-5) var(--sp-3)",borderBottom:"var(--surface-border)"}}>
      {fBtn}
      <div className={"lib-filter-panel"+(fOpen?" open":"")}>
        <div className="content-card" style={{padding:16,marginTop:"var(--sp-3)",boxShadow:"0 2px 12px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.02)"}}>
          <FilterLabel>{LANG==='pt'?"Nível":"Level"}</FilterLabel>
          <div style={SM_ROW}>
            {smPill('l-all',allLbl,exCount('all',zone),lvl==='all',accent,function(){setLvl('all');})}
            {Object.keys(SM_LEVELS).map(function(k){return smPill('l-'+k,smL(SM_LEVELS[k].l),exCount(k,zone),lvl===k,SM_LEVELS[k].c,function(){setLvl(lvl===k?'all':k);});})}
          </div>
          <FilterLabel>{LANG==='pt'?"Zona":"Zone"}</FilterLabel>
          <div style={SM_ROW}>
            {smPill('z-all',allLbl,null,zone==='all',accent,function(){setZone('all');})}
            {zones.map(function(Z){return smPill('z-'+Z.zone_id,smL(Z.zone),null,zone===Z.zone_id,"var(--accent-aqua)",function(){setZone(zone===Z.zone_id?'all':Z.zone_id);});})}
          </div>
          <ClearAllBtn onClick={clearAll} color={accent}/>
        </div>
      </div>
      {!fOpen&&activeCount>0&&<div style={{display:"flex",flexWrap:"wrap",gap:"0.4rem",marginTop:"var(--sp-3)"}}>
        {lvl!=='all'&&sumPill('s-lvl',smL(SM_LEVELS[lvl].l),SM_LEVELS[lvl].c,function(){setLvl('all');})}
        {zone!=='all'&&sumPill('s-zone',smL(zoneObj.zone),"var(--accent-aqua)",function(){setZone('all');})}
      </div>}
    </div>
    {hotspots.length>0&&<div className="content-card" style={{marginBottom:"var(--sp-5)"}}>
      <div onClick={function(){setHsOpen(!hsOpen);}} style={{cursor:"pointer",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"var(--sp-4) 0.9rem"}}>
        <div style={{fontFamily:mono,fontSize:"var(--text-sm)",fontWeight:700,color:"var(--accent-gold)"}}>{MI({name:"warning",size:20})} {LANG==='pt'?"Zonas de Risco de Lesão":"Injury Hotspots"}</div>
        <span style={{fontSize:"var(--text-lg)",color:"var(--text-muted)",transform:hsOpen?"rotate(180deg)":"none",transition:"transform .2s ease"}}>⌄</span>
      </div>
      {hsOpen&&<div style={{padding:"0 0.9rem 0.85rem"}}>
        {hotspots.map(function(h,i){return <div key={i} style={{paddingTop:"0.7rem",marginTop:"0.7rem",borderTop:"1px solid #1e1e24"}}>
          <div style={{fontWeight:700,fontSize:"var(--text-base)",color:"var(--text-primary)",marginBottom:"0.25rem"}}>{smL(h.zone)}</div>
          {h.prevalence&&smSec(LANG==='pt'?"PREVALÊNCIA":"PREVALENCE","var(--accent-gold)",smPara(smL(h.prevalence)))}
          {h.mechanism&&smSec(LANG==='pt'?"MECANISMO":"MECHANISM","var(--accent-gold)",smPara(smL(h.mechanism)))}
        </div>;})}
      </div>}
    </div>}
    <div style={{fontFamily:mono,fontSize:"var(--text-sm)",color:"var(--text-muted)",margin:"0 0 0.7rem"}}>{total} {LANG==='pt'?(total===1?"exercício":"exercícios"):(total===1?"exercise":"exercises")}</div>
    {total===0&&<div style={{textAlign:"center",padding:"2.5rem var(--sp-5)",color:"var(--text-muted)"}}>
      <div style={{fontSize:"var(--text-2xl)",marginBottom:"var(--sp-3)"}}>{MI({name:"self_improvement",size:60})}</div>
      <div style={{fontFamily:mono,fontSize:"var(--text-base)",fontWeight:700,color:"var(--text-secondary)"}}>{LANG==='pt'?"Nenhum exercício corresponde":"No exercises match"}</div>
    </div>}
    {shown.map(function(Z){
      var exs=Z.exercises.filter(function(e){return matchEx(e,lvl);});
      if(exs.length===0) return null;
      return <div key={Z.zone_id} style={{marginBottom:"1.2rem"}}>
        {smZoneHeader(smL(Z.zone),smL(Z.karate_relevance),Z.muscles_target,accent)}
        {Z.pre_training_caution&&smNote(LANG==='pt'?"CAUTELA PRÉ-TREINO":"PRE-TRAINING CAUTION","var(--accent-aqua)","rgba(0,212,232,0.06)","rgba(0,212,232,0.25)",smL(Z.pre_training_caution))}
        <div className="lib-grid">{exs.map(function(e,i){
          var lm=SM_LEVELS[e.level]||{};var col=lm.c||accent;
          var key=Z.zone_id+'-'+e.level+'-'+i;var isOpen=open===key;
          var equip=(e.equipment||[]).map(function(q){return smL(q);}).filter(function(x){return x&&x!=='None'&&x!=='Nenhum';});
          var cues=(e.cues||[]).map(function(c){return smL(c);});
          return <ExpandableCard key={key} accentColor={col} isExpanded={isOpen} onToggle={function(){setOpen(isOpen?null:key);}} header={<>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:"0.6rem"}}>
                <div style={{flex:1,minWidth:0}}><div style={{fontWeight:700,fontSize:"var(--text-md)",letterSpacing:"-0.01em",color:"var(--text-primary)",lineHeight:1.3}}>{smL(e.name)}</div></div>
                <span style={{fontSize:"var(--text-lg)",color:"var(--text-muted)",transform:isOpen?"rotate(180deg)":"none",transition:"transform .2s ease",flexShrink:0}}>⌄</span>
              </div>
              <div style={{display:"flex",flexWrap:"wrap",gap:"0.35rem",marginTop:"var(--sp-3)",alignItems:"center"}}>
                {lm.l&&<LevelBadge label={smL(lm.l)} color={col}/>}
                {e.hold_or_reps&&<MetaBadge>{e.hold_or_reps}</MetaBadge>}
                {equip.length>0&&<MetaBadge>{equip.join(", ")}</MetaBadge>}
              </div>
</>}>
              {e.description&&smSec(LANG==='pt'?"DESCRIÇÃO":"DESCRIPTION",col,smPara(smL(e.description)))}
              {cues.length>0&&smSec(LANG==='pt'?"INDICAÇÕES":"CUES",col,smList(cues))}
              {e.hold_or_reps&&smSec(LANG==='pt'?"DURAÇÃO / REPETIÇÕES":"HOLD / REPS",col,smPara(e.hold_or_reps))}
              {e.common_error&&smSec(LANG==='pt'?"ERRO COMUM":"COMMON ERROR",col,smPara(smL(e.common_error)))}
              {e.no_bar_alternative&&smSec(LANG==='pt'?"ALTERNATIVA SEM BARRA":"NO-BAR ALTERNATIVE",col,smPara(smL(e.no_bar_alternative)))}
              {(e.min_age!=null)&&smSec(LANG==='pt'?"IDADE MÍNIMA":"MINIMUM AGE",col,smPara((LANG==='pt'?"A partir dos ":"From age ")+e.min_age))}
              {e.contraindications&&smNote(LANG==='pt'?"CONTRAINDICAÇÕES":"CONTRAINDICATIONS","var(--belt-red)","rgba(255,25,67,0.06)","rgba(255,25,67,0.25)",smL(e.contraindications))}
              {e.masters_note&&smNote(LANG==='pt'?"NOTA PARA MASTERS":"MASTERS NOTE","var(--accent-gold)","rgba(212,175,55,0.06)","rgba(212,175,55,0.25)",smL(e.masters_note))}
          </ExpandableCard>;
        })}</div>
      </div>;
    })}
  </PageShell>;
}
function WarmupLibrary({onMenu,onHome}){
  const [open,setOpen]=useState(null);
  const accent="var(--accent-red)";
  const phases=WARMUP_DATA.phases;
  const meta=WARMUP_DATA.meta||{};
  return <PageShell title={LANG==='pt'?"Aquecimento":"Warm-Up"} subtitle={LANG==='pt'?"Aquecimento estruturado RAMP de 10–15 minutos":"Structured 10–15 minute RAMP warm-up"} accent={accent} onMenu={onMenu} onHome={onHome}>
    <div className="content-card" style={{padding:"0.85rem 0.9rem",marginBottom:"var(--sp-5)",boxShadow:"0 2px 12px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.02)"}}>
      <div style={{fontFamily:mono,fontSize:"var(--text-sm)",fontWeight:700,color:accent,marginBottom:"0.35rem"}}>{LANG==='pt'?"Estrutura RAMP":"RAMP Framework"}{meta.total_duration_minutes?" · "+meta.total_duration_minutes+" min":""}</div>
      {meta.description&&smPara(smL(meta.description))}
      {meta.source_note&&<p style={{fontSize:"var(--text-sm)",color:"var(--text-muted)",lineHeight:1.5,margin:"var(--sp-3) 0 0",fontStyle:"italic"}}>{smL(meta.source_note)}</p>}
    </div>
    {phases.map(function(P){
      var col=accent;
      return <div key={P.id} style={{marginBottom:"1.4rem"}}>
        <div style={{margin:"0.2rem 0 0.7rem",paddingBottom:"var(--sp-3)",borderBottom:"var(--surface-border)"}}>
          <div style={{display:"flex",alignItems:"baseline",gap:"var(--sp-3)"}}>
            <span style={{fontFamily:mono,fontSize:"var(--text-sm)",fontWeight:700,color:col}}>{P.order}</span>
            <span style={{fontFamily:mono,fontSize:"var(--text-lg)",fontWeight:700,color:col}}>{smL(P.name)}</span>
            {P.duration&&<span style={{fontFamily:mono,fontSize:"var(--text-sm)",color:"var(--text-muted)"}}>{smL(P.duration)}</span>}
          </div>
          {P.purpose&&<p style={{fontSize:"var(--text-base)",color:"var(--text-secondary)",lineHeight:1.6,margin:"0.35rem 0 0"}}>{smL(P.purpose)}</p>}
        </div>
        {(P.slots||[]).map(function(S){
          return <div key={S.slot_number} style={{marginBottom:"0.9rem"}}>
            <div style={{display:"flex",alignItems:"baseline",gap:"0.4rem",marginBottom:"0.45rem"}}>
              <span style={{fontFamily:mono,fontSize:"var(--text-sm)",fontWeight:700,color:"var(--accent-aqua)"}}>{smL(S.slot_name)}</span>
              {S.duration&&<span style={{fontFamily:mono,fontSize:"var(--text-xs)",color:"var(--text-muted)"}}>{smL(S.duration)}</span>}
            </div>
            <div className="lib-grid">{(S.options||[]).map(function(o){
              var isOpen=open===o.id;
              var cues=smL(o.coaching_cues)||[];
              var ageNote=smL(o.age_note);
              return <div key={o.id} className="content-card" style={{padding:"var(--sp-4) 0.85rem",boxShadow:"0 2px 12px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.02)"}}>
                <div onClick={function(){setOpen(isOpen?null:o.id);}} style={{cursor:"pointer",display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:"0.6rem"}}>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{fontWeight:700,fontSize:"var(--text-base)",color:"var(--text-primary)",lineHeight:1.3}}>{smL(o.name)}</div>
                    {S.duration&&<div style={{fontFamily:mono,fontSize:"var(--text-sm)",color:"var(--text-muted)",marginTop:"0.2rem"}}>{smL(S.duration)}</div>}
                  </div>
                  <span style={{fontSize:"var(--text-lg)",color:"var(--text-muted)",transform:isOpen?"rotate(180deg)":"none",transition:"transform .2s ease",flexShrink:0}}>⌄</span>
                </div>
                {isOpen&&<div style={{marginTop:"0.7rem",paddingTop:"0.7rem",borderTop:"1px solid #1e1e24"}}>
                  {o.description&&smSec(LANG==='pt'?"DESCRIÇÃO":"DESCRIPTION",col,smPara(smL(o.description)))}
                  {cues&&cues.length>0&&smSec(LANG==='pt'?"INDICAÇÕES TÉCNICAS":"COACHING CUES",col,smList(cues))}
                  {ageNote&&smNote(LANG==='pt'?"NOTA DE IDADE":"AGE NOTE","var(--accent-aqua)","rgba(0,212,232,0.06)","rgba(0,212,232,0.25)",ageNote)}
                </div>}
              </div>;
            })}</div>
          </div>;
        })}
      </div>;
    })}
  </PageShell>;
}
function SportKumiteHub({onNav,onMenu,onHome}){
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
function SportKumiteSessionsView({onNav,onMenu,onHome}){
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
function KataListView({onNav,onMenu,onHome}){
  const pinan=KATA.filter(k=>k.series==="Pinan");const adv=KATA.filter(k=>k.series==="Advanced");
  const renderKata=(list)=>list.map(k=><button key={k.id} className={"nav-tile nav-tile-row tile-grad-gold-red"} onClick={()=>onNav({type:"kataDetail",id:k.id})}>
    <div style={{position:"relative",zIndex:1,display:"flex",alignItems:"center",gap:"0.8rem",width:"100%"}}>
      <span className="tile-icon-sm" style={{background:gradeColor(k.grade)+"22",color:gradeColor(k.grade),fontFamily:mono,fontSize:"var(--text-sm)",fontWeight:700}}>{k.num}</span>
      <div style={{flex:1}}><div style={{fontWeight:700,fontSize:"var(--text-md)",color:"var(--text-primary)"}}>{k.name}</div><div style={{fontSize:"var(--text-sm)",color:monoLight,fontFamily:mono,fontWeight:500}}>{k.jp}</div></div>
      <div style={{fontSize:"var(--text-sm)",color:gradeColor(k.grade),fontFamily:mono,fontWeight:700,flexShrink:0}}>{glabel(k.grade)}</div>
    </div>
  </button>);
  return <PageShell title={LANG==='pt'?"Biblioteca de Kata":"Kata Library"} subtitle={LANG==='pt'?"Os 15 kata do programa WIKF Wado-Ryū":"All 15 kata of the WIKF Wado-Ryū syllabus"} onMenu={onMenu} onHome={onHome}>
    {(() => {
      const intro = (LANG==='pt') ? KATA_INTRO_PT : KATA_INTRO;
      return <div className="content-card" style={{padding:"var(--sp-5)",marginTop:"var(--sp-3)",marginBottom:"var(--sp-5)"}}>{intro.split("\n\n").map((p,i)=>{if(p.startsWith("## ")) return <h3 key={i} style={{color:"var(--text-primary)",fontSize:"var(--text-lg)",fontWeight:700,marginTop:i===0?"0":"1.2rem",marginBottom:"var(--sp-3)",letterSpacing:"-0.01em"}}>{p.slice(3)}</h3>; return <p key={i} style={{color:"var(--text-secondary)",fontSize:"var(--text-md)",lineHeight:1.7,marginBottom:"0.6rem"}}>{p}</p>;})}</div>;
    })()}
    <h3 style={{fontSize:"var(--text-md)",color:"var(--accent-orange)",fontWeight:700,marginBottom:"var(--sp-4)",marginTop:"var(--sp-3)"}}>{LANG==='pt'?'Série Pinan (B\u00e1sica)':'Pinan Series (Basic)'}</h3><div className="lvgrid">{renderKata(pinan)}</div>
    <h3 style={{fontSize:"var(--text-md)",color:"var(--accent-orange)",fontWeight:700,marginBottom:"var(--sp-4)",marginTop:"1.2rem"}}>{LANG==='pt'?'Kata Avan\u00e7ados':'Advanced Kata'}</h3><div className="lvgrid">{renderKata(adv)}</div>
  </PageShell>
}
function KataDetailView({id,onMenu,onHome}){
  const k=KATA.find(x=>x.id===id);
  if(!k) return <PageShell title="Not Found" onMenu={onMenu} onHome={onHome}><p style={{color:"var(--text-muted)"}}>Kata not found.</p></PageShell>;
  const photoKey=k.id+"_photo";
  const diagramKey=k.id+"_diagram";
  const embusenKey=k.id+"_embusen";
  const hasImages=(KATA_IMAGES[photoKey]||KATA_IMAGES[diagramKey]);
  const imgStyle={width:"100%",display:"block"};
  const cardStyle={background:"var(--bg-code)",border:"var(--surface-border)",borderRadius:14,overflow:"hidden",marginTop:"0.8rem"};
  const labelStyle={fontFamily:mono,fontSize:"var(--text-xs)",color:monoLight,fontWeight:700,letterSpacing:"0.04em",padding:"0.6rem 0.8rem var(--sp-2)",background:"var(--bg-code)"};
  return <PageShell title={k.name} subtitle={k.jp+" — "+k.series+" kata"} accent={gradeColor(k.grade)} onMenu={onMenu} onHome={onHome}>
    {k.desc && <div className="content-card" style={{padding:"var(--sp-5)",marginTop:"var(--sp-3)"}}>{k.desc.split("\n\n").map((p,i)=>{if(p.startsWith("## ")) return <h3 key={i} style={{color:"var(--text-primary)",fontSize:"var(--text-lg)",fontWeight:700,marginTop:i===0?"0":"var(--sp-5)",marginBottom:"0.4rem"}}>{p.slice(3)}</h3>; return <p key={i} style={{color:"var(--text-secondary)",fontSize:"var(--text-md)",lineHeight:1.7,marginBottom:"0.6rem"}}>{p}</p>;})}</div>}
    <div className="content-card" style={{padding:"var(--sp-5)",marginTop:"var(--sp-3)"}}>
      <div style={{display:"flex",gap:"var(--sp-5)",flexWrap:"wrap"}}>
        <div><span style={{fontSize:"var(--text-sm)",color:monoLight,fontFamily:mono,fontWeight:500}}>EXAM GRADE</span><div style={{fontSize:"var(--text-md)",fontWeight:700,color:gradeColor(k.grade),marginTop:"var(--sp-1)"}}>{glabel(k.grade)}</div></div>
        <div><span style={{fontSize:"var(--text-sm)",color:monoLight,fontFamily:mono,fontWeight:500}}>SERIES</span><div style={{fontSize:"var(--text-md)",fontWeight:700,color:"var(--text-secondary)",marginTop:"var(--sp-1)"}}>{k.series}</div></div>
        <div><span style={{fontSize:"var(--text-sm)",color:monoLight,fontFamily:mono,fontWeight:500}}>NUMBER</span><div style={{fontSize:"var(--text-md)",fontWeight:700,color:"var(--text-secondary)",marginTop:"var(--sp-1)"}}>#{k.num}</div></div>
      </div>
    </div>
    {hasImages?<div>
      {KATA_IMAGES[photoKey]&&<div style={cardStyle}><div style={labelStyle}>PHOTO REFERENCE</div><img {...KATA_IMAGES[photoKey]} alt={k.name+" photo sequence"} style={imgStyle} /></div>}
      {KATA_IMAGES[diagramKey]&&<div style={cardStyle}><div style={labelStyle}>ILLUSTRATED SEQUENCE</div><img {...KATA_IMAGES[diagramKey]} alt={k.name+" illustrated diagram"} style={imgStyle} /></div>}
      {KATA_IMAGES[embusenKey]&&<div style={cardStyle}><div style={labelStyle}>EMBUSEN — FLOOR PATTERN</div><img {...KATA_IMAGES[embusenKey]} alt={k.name+" embusen diagram"} style={imgStyle} /></div>}
      <div className="content-card" style={{textAlign:"center",marginTop:"0.8rem",padding:"var(--sp-3)"}}>
        <p style={{fontSize:"var(--text-sm)",color:monoLight,fontFamily:mono,fontWeight:500}}>Photos: wadokarate.hu · Illustrations: WIKF Belgium Handbook (Stan Weckx, 2020)</p>
      </div>
    </div>:<div className="content-card" style={{padding:"var(--sp-6)",marginTop:"0.8rem",textAlign:"center"}}>
      <div style={{fontSize:"var(--text-3xl)",marginBottom:"var(--sp-4)"}}>{"\ud83d\udcf7"}</div>
      <p style={{color:"var(--text-muted)",fontSize:"var(--text-base)"}}>No photo sequence available for this kata yet.</p>
    </div>}
  {(KATA_VIDEOS[k.id]&&KATA_VIDEOS[k.id].length>0)?<div style={{marginTop:"0.8rem"}}><div style={{display:"flex",alignItems:"center",gap:"var(--sp-3)",marginBottom:"var(--sp-4)"}}><span style={{fontFamily:mono,fontSize:"var(--text-sm)",color:"var(--accent-red)",fontWeight:700,letterSpacing:"0.05em"}}>{LANG==='pt'?'VÍDEO':'VIDEO'}</span><div style={{flex:1,height:1,background:"var(--border)"}}></div></div>{KATA_VIDEOS[k.id].map(v=><div key={v.id} style={cardStyle}><div style={labelStyle}>{v.label}</div><iframe src={"https://www.youtube.com/embed/"+v.id} loading="lazy" allowFullScreen title={k.name+" — "+v.label} style={{width:"100%",aspectRatio:"16 / 9",border:0,display:"block"}}></iframe></div>)}</div>:null}
  </PageShell>
}
function KihonView({onNav,onMenu,onHome}){
  return <PageShell title={LANG==='pt'?"Refer\u00EAncia Kihon":"Kihon Reference"} subtitle={LANG==='pt'?"T\u00E9cnicas fundamentais do Wado-Ryū":"Fundamental techniques of Wado-Ryū"} onMenu={onMenu} onHome={onHome}>
    <p style={{fontSize:"var(--text-base)",color:"var(--text-muted)",margin:"var(--sp-2) 0 0.8rem",lineHeight:1.6}}>The building blocks of all Wado-Ryū technique. Tap a section for illustrated reference sheets and descriptions from the WIKF Belgium Handbook.</p>
    <div className="lvgrid">
      {(LANG==='pt'?KIHON_SECTIONS_PT:KIHON_SECTIONS).map(s=><button key={s.id} className={"nav-tile nav-tile-row tile-grad-red-gold"} onClick={()=>onNav({type:"kihonSection",id:s.id})}>
        <div style={{position:"relative",zIndex:1,display:"flex",alignItems:"center",gap:"0.8rem",width:"100%"}}>
          <span className="tile-icon" style={{background:"var(--accent-orange)15",color:"var(--accent-orange)"}}>{MI({name:s.icon,size:20})}</span>
          <div style={{flex:1,minWidth:0}}>
            <div style={{fontWeight:700,fontSize:"var(--text-lg)",color:"var(--text-primary)"}}>{s.name}</div>
            <div style={{fontSize:"var(--text-sm)",color:monoLight,marginTop:"var(--sp-1)",fontFamily:mono,fontWeight:500}}>{s.count} {LANG==='pt'?'técnicas':'techniques'}</div>
          </div>
          <span style={{color:"var(--text-dim)",fontSize:"var(--text-md)",flexShrink:0}}>{"›"}</span>
        </div>
      </button>)}
    </div>
    <div className="content-card" style={{textAlign:"center",marginTop:"var(--sp-5)",padding:"0.6rem"}}>
      <p style={{fontSize:"var(--text-sm)",color:monoLight,fontFamily:mono,fontWeight:500}}>Illustrations: WIKF Belgium Handbook (Stan Weckx, 2020)</p>
    </div>
  </PageShell>
}
function KihonSectionView({id,onMenu,onHome}){
  const section=(LANG==='pt'?KIHON_SECTIONS_PT:KIHON_SECTIONS).find(s=>s.id===id);
  const [expanded,setExpanded]=useState(null);
  if(!section) return <PageShell title="Not Found" onMenu={onMenu} onHome={onHome}><p style={{color:"var(--text-muted)"}}>Section not found.</p></PageShell>;
  return <PageShell title={section.name} subtitle={section.count+(LANG==='pt'?" técnicas":" techniques")} onMenu={onMenu} onHome={onHome}>
    {section.images&&section.images.map((imgKey,i)=>KIHON_IMAGES[imgKey]?<div key={imgKey} style={{marginTop:i===0?"var(--sp-3)":"0.8rem",background:"var(--bg-code)",border:"var(--surface-border)",borderRadius:14,overflow:"hidden"}}>
      <img {...KIHON_IMAGES[imgKey]} className="kihonimg" alt={section.name+" reference "+i} style={{width:"100%",display:"block"}} />
    </div>:null)}
    {section.intro&&<div className="content-card" style={{padding:"var(--sp-5)",marginTop:"var(--sp-5)"}}><p style={{color:"var(--text-secondary)",fontSize:"var(--text-md)",lineHeight:1.7}}>{section.intro}</p></div>}
    <div style={{marginTop:"var(--sp-5)"}}>
      <div style={{display:"flex",alignItems:"center",gap:"var(--sp-3)",marginBottom:"0.6rem"}}><span style={{fontFamily:mono,fontSize:"var(--text-sm)",color:"var(--accent-red)",fontWeight:700}}>{LANG==='pt'?'REFER\u00caNCIA DE T\u00c9CNICAS':'TECHNIQUE REFERENCE'}</span><div style={{flex:1,height:1,background:"var(--border)"}}></div></div>
      {section.techniques.map((t,i)=>{
        const isOpen=expanded===i;
        return <div key={i} style={{background:"linear-gradient(160deg, rgba(255,25,67,0.03) 0%, #131316 40%, var(--code-bg) 100%)",border:"1px solid "+(isOpen?"var(--border-active)":"var(--border)"),borderRadius:14,marginBottom:"0.35rem",overflow:"hidden"}}>
          <button onClick={()=>setExpanded(isOpen?null:i)} style={{width:"100%",padding:"var(--sp-5)",cursor:"pointer",textAlign:"left",display:"flex",alignItems:"center",gap:"0.6rem",background:"transparent",border:"none"}}>
            <div style={{width:24,height:24,borderRadius:14,background:"var(--accent-red)15",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:mono,fontSize:"var(--text-xs)",fontWeight:700,color:"var(--accent-red)",flexShrink:0}}>{i+1}</div>
            <div style={{flex:1,minWidth:0}}>
              <div style={{fontWeight:700,fontSize:"var(--text-base)",color:"var(--text-primary)"}}>{t.jp}</div>
              <div style={{fontSize:"var(--text-sm)",color:"var(--text-muted)",marginTop:"0.05rem"}}>{t.en}</div>
            </div>
            <span style={{color:"var(--text-dim)",fontSize:"var(--text-base)",flexShrink:0,transform:isOpen?"rotate(90deg)":"none",transition:"transform 0.15s"}}>{"›"}</span>
          </button>
          {isOpen&&<div style={{padding:"0 0.9rem 0.8rem",borderTop:"var(--surface-border)"}}>
            <p style={{color:"var(--text-secondary)",fontSize:"var(--text-base)",lineHeight:1.7,marginTop:"0.6rem"}}>{t.desc}</p>
          </div>}
        </div>
      })}
    </div>
  </PageShell>
}
function KumiteFormsView({onNav,onMenu,onHome}){
  const KF=(LANG==='pt')?KUMITE_FORMS_PT:KUMITE_FORMS;const groups=[KF.sanbon,KF.ohyo,KF.kihon];
  return <PageShell title={LANG==='pt'?"Formas de Kumite":"Kumite Forms"} subtitle="Sanbon, Ohyo & Kihon Kumite" onMenu={onMenu} onHome={onHome}>
    {groups.map(g=><div key={g.name} style={{marginTop:"var(--sp-5)"}}>
      <h3 style={{fontSize:"var(--text-lg)",color:"var(--accent-red)",fontWeight:700,fontFamily:mono,marginBottom:"0.45rem"}}>{g.name}</h3>
      <p style={{fontSize:"var(--text-base)",color:"var(--text-muted)",marginBottom:"0.6rem"}}>{g.desc}</p>
      <div className="lvgrid">{g.items.map(item=><button key={item.id} className={"nav-tile nav-tile-row tile-grad-red"} onClick={()=>onNav({type:"kumiteFormDetail",groupKey:g===KF.sanbon?"sanbon":g===KF.ohyo?"ohyo":"kihon",id:item.id})}>
        <div style={{position:"relative",zIndex:1,display:"flex",alignItems:"center",gap:"0.6rem",width:"100%"}}>
          {item.num!=null&&<span className="tile-icon-sm" style={{background:"var(--accent-red)22",color:"var(--accent-red)",fontFamily:mono,fontSize:"var(--text-sm)",fontWeight:700}}>{item.num}</span>}
          <div style={{flex:1}}><div style={{fontWeight:700,fontSize:"var(--text-md)",color:"var(--text-primary)"}}>{item.name}</div></div>
        </div>
      </button>)}</div>
    </div>)}
  </PageShell>
}
function KumiteFormDetailView({groupKey,id,onMenu,onHome}){
  const group=(LANG==='pt'?KUMITE_FORMS_PT:KUMITE_FORMS)[groupKey];const form=group?group.items.find(x=>x.id===id):null;
  if(!form) return <PageShell title="Not Found" onMenu={onMenu} onHome={onHome}><p style={{color:"var(--text-muted)"}}>Form not found.</p></PageShell>;
  return <PageShell title={form.name} subtitle={group.name} onMenu={onMenu} onHome={onHome}>
    <div className="content-card" style={{padding:"var(--sp-5)",marginTop:"var(--sp-3)"}}>
      <p style={{color:"var(--text-secondary)",fontSize:"var(--text-md)",lineHeight:1.7}}>{form.desc}</p>
      {form.taisabaki&&<div style={{marginTop:"0.6rem"}}><span style={{fontFamily:mono,fontWeight:500,fontSize:"var(--text-sm)",color:monoLight}}>TAISABAKI: </span><span style={{fontFamily:mono,fontSize:"var(--text-sm)",color:"var(--accent-teal)",fontWeight:700}}>{form.taisabaki}</span></div>}
    </div>
    {(form.attacker||form.defender)&&<div className="content-card" style={{padding:"var(--sp-5)",marginTop:"0.8rem"}}>{form.attacker&&<div style={{marginBottom:"0.7rem"}}><div style={{fontFamily:mono,fontSize:"var(--text-sm)",color:"var(--accent-red)",fontWeight:700,letterSpacing:"0.05em",marginBottom:"0.25rem"}}>ATTACKER</div><p style={{color:"var(--text-secondary)",fontSize:"var(--text-base)",lineHeight:1.7}}>{form.attacker}</p></div>}{form.defender&&<div><div style={{fontFamily:mono,fontSize:"var(--text-sm)",color:"var(--accent-teal)",fontWeight:700,letterSpacing:"0.05em",marginBottom:"0.25rem"}}>DEFENDER</div><p style={{color:"var(--text-secondary)",fontSize:"var(--text-base)",lineHeight:1.7}}>{form.defender}</p></div>}</div>}{(KUMITE_IMAGES[form.id])?<div className="content-card" style={{padding:"var(--sp-5)",marginTop:"0.8rem"}}><div style={{fontFamily:mono,fontWeight:500,fontSize:"var(--text-sm)",color:monoLight,letterSpacing:"0.05em",marginBottom:"var(--sp-4)"}}>PHOTO SEQUENCE</div><img {...KUMITE_IMAGES[form.id]} alt={form.name+" photo sequence"} style={{width:"100%",borderRadius:14,display:"block"}} /><div style={{fontFamily:mono,fontWeight:500,fontSize:"var(--text-xs)",color:monoLight,marginTop:"var(--sp-3)"}}>WIKF Belgium Handbook</div></div>:<div className="content-card" style={{padding:"var(--sp-6)",marginTop:"0.8rem",textAlign:"center"}}><div style={{fontSize:"var(--text-3xl)",marginBottom:"var(--sp-4)"}}>{MI({name:"photo_camera",size:60})}</div><p style={{color:"var(--text-muted)",fontSize:"var(--text-base)"}}>Photo sequence not yet available</p></div>}
  {(KUMITE_VIDEOS[form.id])?<div className="content-card" style={{padding:"var(--sp-5)",marginTop:"0.8rem"}}><div style={{fontFamily:mono,fontWeight:500,fontSize:"var(--text-sm)",color:monoLight,letterSpacing:"0.05em",marginBottom:"var(--sp-4)"}}>{(LANG==='pt'?'VÍDEO':'VIDEO')+' — SUZUKI SENSEI'}</div><iframe src={"https://www.youtube.com/embed/"+KUMITE_VIDEOS[form.id]} loading="lazy" allowFullScreen title={form.name+" — Suzuki Sensei"} style={{width:"100%",aspectRatio:"16 / 9",border:0,display:"block"}}></iframe></div>:null}
  </PageShell>
}
function WeaponsView({onNav,onMenu,onHome}){
  return <PageShell title={LANG==='pt'?"Armas e Defesa":"Weapons & Defence"} subtitle="Tanto Dori, Idori, Tachi Dori, Nage-Waza" onMenu={onMenu} onHome={onHome}>
    {(LANG==='pt'?WEAPONS_DATA_PT:WEAPONS_DATA).map(w=><div key={w.id} style={{marginTop:"var(--sp-5)"}}>
      <div style={{display:"flex",alignItems:"center",gap:"var(--sp-3)",marginBottom:"0.45rem"}}>{MI({name:w.icon,size:20})}<h3 style={{fontSize:"var(--text-lg)",color:"var(--accent-red)",fontWeight:700,fontFamily:mono}}>{w.name}</h3><span style={{fontFamily:mono,fontWeight:500,fontSize:"var(--text-sm)",color:monoLight}}>{w.count} {LANG==='pt'?'formas':'forms'}</span></div>
      <p style={{fontSize:"var(--text-base)",color:"var(--text-muted)",marginBottom:"0.6rem"}}>{w.desc}</p>
      <div className="wpgrid">{w.items.map(item=><button key={item.id} className={"nav-tile nav-tile-row tile-grad-aqua"} onClick={()=>onNav({type:"weaponDetail",weaponGroup:w.id,id:item.id})} style={{padding:"0.6rem 0.8rem"}}>
        <div style={{position:"relative",zIndex:1,display:"flex",alignItems:"center",gap:"var(--sp-3)",width:"100%",minWidth:0}}>
          <span className="tile-icon-sm" style={{background:"var(--accent-teal)22",color:"var(--accent-teal)",fontFamily:mono,fontSize:"var(--text-xs)",fontWeight:700}}>{item.num}</span>
          <div style={{flex:1,minWidth:0}}><div style={{fontWeight:700,fontSize:"var(--text-base)",color:"var(--text-primary)",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{item.name}</div>{item.desc&&<div style={{fontSize:"var(--text-sm)",color:"var(--text-muted)",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{item.desc}</div>}</div>
        </div>
      </button>)}</div>
    </div>)}
  </PageShell>
}
function WeaponDetailView({weaponGroup,id,onMenu,onHome}){
  const group=(LANG==='pt'?WEAPONS_DATA_PT:WEAPONS_DATA).find(w=>w.id===weaponGroup);const item=group?group.items.find(x=>x.id===id):null;
  if(!item) return <PageShell title="Not Found" onMenu={onMenu} onHome={onHome}><p style={{color:"var(--text-muted)"}}>Technique not found.</p></PageShell>;
  return <PageShell title={item.name} subtitle={group.name} onMenu={onMenu} onHome={onHome}>
    <div className="content-card" style={{padding:"var(--sp-5)",marginTop:"var(--sp-3)"}}>
      <p style={{color:"var(--text-secondary)",fontSize:"var(--text-md)",lineHeight:1.7}}>{item.desc}</p>
    </div>
    {(item.attacker||item.defender)&&<div className="content-card" style={{padding:"var(--sp-5)",marginTop:"0.8rem"}}>{item.attacker&&<div style={{marginBottom:"0.7rem"}}><div style={{fontFamily:mono,fontSize:"var(--text-sm)",color:"var(--accent-red)",fontWeight:700,letterSpacing:"0.05em",marginBottom:"0.25rem"}}>ATTACKER</div><p style={{color:"var(--text-secondary)",fontSize:"var(--text-base)",lineHeight:1.7}}>{item.attacker}</p></div>}{item.defender&&<div><div style={{fontFamily:mono,fontSize:"var(--text-sm)",color:"var(--accent-teal)",fontWeight:700,letterSpacing:"0.05em",marginBottom:"0.25rem"}}>DEFENDER</div><p style={{color:"var(--text-secondary)",fontSize:"var(--text-base)",lineHeight:1.7}}>{item.defender}</p></div>}</div>}{(WEAPONS_IMAGES[item.id])?<div className="content-card" style={{padding:"var(--sp-5)",marginTop:"0.8rem"}}><div style={{fontFamily:mono,fontWeight:500,fontSize:"var(--text-sm)",color:monoLight,letterSpacing:"0.05em",marginBottom:"var(--sp-4)"}}>PHOTO SEQUENCE</div><img {...WEAPONS_IMAGES[item.id]} alt={item.name+" photo sequence"} style={{width:"100%",borderRadius:14,display:"block"}} /><div style={{fontFamily:mono,fontWeight:500,fontSize:"var(--text-xs)",color:monoLight,marginTop:"var(--sp-3)"}}>WIKF Belgium Handbook</div></div>:<div className="content-card" style={{padding:"var(--sp-6)",marginTop:"0.8rem",textAlign:"center"}}><div style={{fontSize:"var(--text-3xl)",marginBottom:"var(--sp-4)"}}>{MI({name:"photo_camera",size:60})}</div><p style={{color:"var(--text-muted)",fontSize:"var(--text-base)"}}>Photo sequence not yet available</p></div>}
  </PageShell>
}
function HistoryView({onNav,onMenu,onHome}){
  var pages=(LANG==='pt'?HISTORY_PAGES_PT:HISTORY_PAGES);
  var find=function(id){return pages.find(function(h){return h.id===id;});};
  var nav=function(id){return function(){onNav({type:"historyDetail",id:id});};};
  var origins=find("karate-origins"),japan=find("karate-schools-japan"),otsuka=find("otsuka"),suzuki=find("suzuki"),wikf=find("wikf"),joaquim=find("joaquim"),awikp=find("awikp");
  var storyLbl=LANG==='pt'?"AS DUAS HIST\u00d3RIAS":"THE TWO HISTORIES";
  var lineageLbl=LANG==='pt'?"LINHAGEM":"LINEAGE";
  var wicksNote=LANG==='pt'?"\u21B3 Jon Wicks foi nomeado Instrutor-Chefe Mundial em 2009.":"\u21B3 Appointed Jon Wicks as World Chief Instructor in 2009.";
  var tileLineage=function(p,color,grad){return <ContentTile icon={MI({name:p.icon,size:25})} title={p.name} subtitle={p.dates} body={p.desc} color={color} gradClass={grad} onClick={nav(p.id)}/>;};
  return <PageShell accent="var(--accent-orange)" onMenu={onMenu} onHome={onHome}>
    <ContentHero
      title={LANG==='pt'?"Hist\u00f3ria e Linhagem":"History & Lineage"}
      subtitle={LANG==='pt'?"Do Pankration grego ao dojo em Braga \u2014 duas hist\u00f3rias e uma linhagem.":"From Greek Pankration to a dojo in Braga \u2014 two histories and one lineage."}
      stats={LANG==='pt'?"2 cap\u00edtulos \u00b7 5 marcos \u00b7 1 linhagem":"2 chapters \u00b7 5 tiles \u00b7 1 lineage"}
      accent="var(--accent-orange)"
    />
    <SecLabel>{storyLbl}</SecLabel>
    <div className="home-2" style={{marginBottom:"var(--sp-6)"}}>
      <ContentTile icon={MI({name:origins.icon,size:25})} title={origins.name} subtitle={origins.dates} body={origins.desc} color="var(--accent-gold)" gradClass="tile-grad-gold-red" onClick={nav("karate-origins")} big/>
      <ContentTile icon={MI({name:japan.icon,size:25})} title={japan.name} subtitle={japan.dates} body={japan.desc} color="var(--accent-aqua)" gradClass="tile-grad-aqua-gold" onClick={nav("karate-schools-japan")} big/>
    </div>
    <SecLabel>{lineageLbl}</SecLabel>
    <div style={{maxWidth:720,margin:"0 auto"}}>
      <div style={{maxWidth:480,margin:"0 auto"}}>{tileLineage(otsuka,"var(--accent-gold)","tile-grad-gold")}</div>
      <LineageConnector/>
      <div style={{maxWidth:480,margin:"0 auto"}}>
        <ContentTile
          icon={MI({name:suzuki.icon,size:25})}
          title={suzuki.name}
          subtitle={suzuki.dates}
          body={<><div>{suzuki.desc}</div><div style={{color:"var(--accent-teal)",fontFamily:mono,fontSize:"var(--text-sm)",fontWeight:500,marginTop:"0.4rem"}}>{wicksNote}</div></>}
          color="var(--accent-orange)"
          gradClass="tile-grad-gold-aqua"
          onClick={nav("suzuki")}
        />
      </div>
      <LineageConnector/>
      {tileLineage(wikf,"var(--accent-aqua)","tile-grad-aqua")}
      <LineageConnector/>
      <div style={{maxWidth:480,margin:"0 auto"}}>{tileLineage(joaquim,"var(--accent-orange)","tile-grad-gold-red")}</div>
      <LineageConnector color="var(--accent-red)"/>
      <div style={{maxWidth:480,margin:"0 auto"}}>{tileLineage(awikp,"var(--accent-red)","tile-grad-red")}</div>
    </div>
  </PageShell>;
}
function HistoryDetailView({id,onMenu,onHome}){
  const page=(LANG==='pt'?HISTORY_PAGES_PT:HISTORY_PAGES).find(h=>h.id===id);
  if(!page) return <PageShell title="Not Found" onMenu={onMenu} onHome={onHome}><p style={{color:"var(--text-muted)"}}>Page not found.</p></PageShell>;
  const C=(LANG==='pt')?HISTORY_C_PT:HISTORY_C;
  return <PageShell accent="var(--accent-orange)" onMenu={onMenu} onHome={onHome}>
    <ContentHero title={page.name} subtitle={page.desc||""} stats={page.dates} accent="var(--accent-orange)"/>
    {(function(){
      var raw=C[id]||"Content not yet available.";
      var isChapter=id==="karate-origins"||id==="karate-schools-japan";
      if(!isChapter){
        return <SectionTile markdownBody={raw}/>;
      }
      var sections=raw.split("\n## ");
      var intro=sections[0];
      var rest=sections.slice(1);
      return <><div style={{marginTop:"0.4rem"}}>{intro && <SectionTile markdownBody={intro}/>}</div>
        <div className="lvgrid" style={{marginTop:"var(--sp-5)"}}>
          {rest.map(function(s,i){
            var nl=s.indexOf("\n");
            var heading=nl<0?s:s.slice(0,nl);
            var body=nl<0?"":s.slice(nl+1).trim();
            return <SectionTile key={i} heading={heading} markdownBody={body}/>;
          })}
        </div></>;
    })()}
    {(HISTORY_IMAGES[id])?<div className="content-card" style={{padding:"var(--sp-5)",marginTop:"0.8rem"}}><div style={{fontFamily:mono,fontWeight:500,fontSize:"var(--text-sm)",color:monoLight,letterSpacing:"0.05em",marginBottom:"var(--sp-4)",textAlign:"center"}}>PORTRAIT</div><img {...HISTORY_IMAGES[id]} alt={page.name+" portrait"} style={{width:"100%",maxWidth:300,borderRadius:14,display:"block",margin:"0 auto"}} /><div style={{fontFamily:mono,fontWeight:500,fontSize:"var(--text-xs)",color:monoLight,marginTop:"var(--sp-3)",textAlign:"center"}}>{id==="joaquim"?"AWIKP":"WIKF Belgium Handbook"}</div></div>:null}
  </PageShell>;
}
function PrinciplesView({onNav,onMenu,onHome}){
  var pages=(LANG==='pt'?PRINCIPLES_PAGES_PT:PRINCIPLES_PAGES);
  var find=function(id){return pages.find(function(p){return p.id===id;});};
  var nav=function(id){return function(){onNav({type:"principleDetail",id:id});};};
  var what=find("what-is-karate"), foundations=find("kihon-foundations");
  var rest=pages.filter(function(p){return p.id!=="what-is-karate" && p.id!=="kihon-foundations";});
  var suzukiLbl=LANG==='pt'?"DE SUZUKI \u00B7 KARATE-DO 1967":"FROM SUZUKI \u00B7 KARATE-DO 1967";
  var coreLbl=LANG==='pt'?"PRINC\u00CDPIOS WADO-RY\u016A":"WADO-RY\u016A PRINCIPLES";
  return <PageShell accent="var(--accent-orange)" onMenu={onMenu} onHome={onHome}>
    <ContentHero
      title={LANG==='pt'?"Princ\u00EDpios e Filosofia":"Principles & Philosophy"}
      subtitle={LANG==='pt'?"O fundamento filos\u00F3fico do Wado-Ryū":"The philosophical foundation of Wado-Ryū"}
      stats={LANG==='pt'?"11 princ\u00EDpios \u00B7 2 de Suzuki, 1967":"11 principles \u00B7 2 from Suzuki, 1967"}
      accent="var(--accent-orange)"
    />
    <SecLabel>{suzukiLbl}</SecLabel>
    <div className="home-2" style={{marginBottom:"var(--sp-6)"}}>
      <ContentTile icon={MI({name:what.icon,size:25})} title={what.name} body={what.desc} color="var(--accent-gold)" gradClass="tile-grad-gold-red" onClick={nav("what-is-karate")} big/>
      <ContentTile icon={MI({name:foundations.icon,size:25})} title={foundations.name} body={foundations.desc} color="var(--accent-orange)" gradClass="tile-grad-red-gold" onClick={nav("kihon-foundations")} big/>
    </div>
    <SecLabel>{coreLbl}</SecLabel>
    <div className="lvgrid">
      {rest.map(function(p){return <ContentTile key={p.id} icon={MI({name:p.icon,size:25})} title={p.name} body={p.desc} color="var(--accent-aqua)" gradClass="tile-grad-aqua" onClick={nav(p.id)}/>;})}
    </div>
  </PageShell>;
}
function PrincipleDetailView({id,onMenu,onHome}){
  const page=(LANG==='pt'?PRINCIPLES_PAGES_PT:PRINCIPLES_PAGES).find(p=>p.id===id);
  if(!page) return <PageShell title="Not Found" onMenu={onMenu} onHome={onHome}><p style={{color:"var(--text-muted)"}}>Page not found.</p></PageShell>;
  const C=(LANG==='pt')?PRINCIPLES_C_PT:PRINCIPLES_C;
  return <PageShell accent="var(--accent-orange)" onMenu={onMenu} onHome={onHome}>
    <ContentHero title={page.name} subtitle={page.desc} accent="var(--accent-orange)"/>
    {(function(){
      var raw=C[id]||"Content not yet available.";
      if(id==="kihon-foundations"){
        var sections=raw.split("\n## ");
        var intro=sections[0];
        var rest=sections.slice(1);
        return <><div style={{marginTop:"0.4rem"}}>{intro && <SectionTile markdownBody={intro}/>}</div>
          <div className="lvgrid" style={{marginTop:"var(--sp-5)"}}>
            {rest.map(function(s,i){
              var nl=s.indexOf("\n");
              var heading=nl<0?s:s.slice(0,nl);
              var body=nl<0?"":s.slice(nl+1).trim();
              return <SectionTile key={i} heading={heading} markdownBody={body}/>;
            })}
          </div></>;
      }
      if(id==="what-is-karate"){
        var paras=raw.split("\n\n");
        var groups=(LANG==='pt')?[
          {heading:"PR\u00D3LOGO", from:0, to:2},
          {heading:"TAKUAN E A MENTE PURA", from:2, to:4},
          {heading:"A MENTE EM COMBATE", from:4, to:8},
          {heading:"SEM APEGO", from:8, to:paras.length}
        ]:[
          {heading:"PROLOGUE", from:0, to:2},
          {heading:"TAKUAN & THE PURE MIND", from:2, to:4},
          {heading:"MIND IN COMBAT", from:4, to:8},
          {heading:"NO ATTACHMENT", from:8, to:paras.length}
        ];
        return <div className="lvgrid" style={{marginTop:"0.4rem"}}>
          {groups.map(function(g,i){
            var body=paras.slice(g.from,g.to).join("\n\n");
            return <SectionTile key={i} heading={g.heading} markdownBody={body}/>;
          })}
        </div>;
      }
      return <div style={{marginTop:"0.4rem"}}><SectionTile markdownBody={raw}/></div>;
    })()}
  </PageShell>;
}
function CreditsView({onMenu,onHome}){
  const C=(LANG==='pt')?CREDITS_C_PT:CREDITS_C;
  const ackIntro=(LANG==='pt')?ACK_INTRO_PT:ACK_INTRO;
  const _isAck=(x)=>["Cornerstones","Pilares","Training Partners","Parceiros de Treino"].includes(x);
  const _pillarsRaw=C.find(c=>c.src==="Cornerstones"||c.src==="Pilares");
  const _pillars=_pillarsRaw?Object.assign({},_pillarsRaw,{image:CORNERSTONES_IMAGE}):null;
  const _partners=C.find(c=>c.src==="Training Partners"||c.src==="Parceiros de Treino");
  const _suzuki={src:"Tatsuo Suzuki (1928–2011)",meta:(LANG==='pt')?"8.º Dan Hanshi · Fundador e Instrutor-Chefe da WIKF":"8th Dan Hanshi · WIKF Founder & Chief Instructor",detail:(LANG==='pt')?"O nosso \"avô\" no karate. Espalhou a arte do Wado-Ryū pela Europa desde 1963 e fundou a WIKF em 1989 para proteger e manter vivos os ensinamentos do mestre Ōtsuka.\n\nO seu livro de 1967, *Karate-Do*, é a fonte dos capítulos **Origens do Karate** e **Karate no Japão**, do princípio **O Que é o Karate?** (Capítulo 1), do princípio **Fundamentos do Karate** (Capítulo 5) e da introdução aos kata.\n\nO DVD Budo Attitude forneceu as demonstrações de formas de kumite e de kata referenciadas ao longo do manual.":"Our grandfather in karate. He spread Wado-Ryū across Europe from 1963 onwards and founded WIKF in 1989 to protect Ōtsuka's authentic teachings.\n\nHis 1967 book *Karate-Do* is the source for the **Origins of Karate** and **Karate in Japan** chapters, the **What is Karate?** principle (Chapter 1), the **Foundations of Karate** principle (Chapter 5), and the kata introduction.\n\nHis Budo Attitude DVD provided the kumite-form and kata demonstrations referenced throughout."};
  const _ack=[_pillars,_partners,_suzuki].filter(Boolean);
  const _credits=C.filter(c=>!_isAck(c.src));
  const card=(c,i)=><div key={i} className="content-card" style={{padding:"var(--sp-5)",marginTop:"0.7rem"}}>
      {c.image&&<img {...c.image} alt={c.src} style={{width:"100%",maxWidth:"100%",display:"block",margin:"0 0 0.8rem"}}/>}
      <div style={{fontFamily:"'DM Sans',sans-serif",fontWeight:700,fontSize:"var(--text-md)",color:"var(--text-primary)"}}>{c.src}</div>
      {c.meta&&<div style={{fontFamily:mono,fontWeight:500,fontSize:"var(--text-sm)",color:"var(--accent-orange)",marginTop:"var(--sp-1)"}}>{c.meta}</div>}
      {(c.detail||"").split("\n\n").map(function(para,j){return <p key={j} style={{fontSize:"var(--text-base)",color:"var(--text-secondary)",lineHeight:1.6,marginTop:j===0?"0.4rem":"0.6rem"}}>{para}</p>;})}
    </div>;
  return <PageShell title={LANG==='pt'?"Créditos e Agradecimentos":"Credits & Acknowledgements"} subtitle={LANG==='pt'?"Fontes do conteúdo deste manual":"Sources for the content in this handbook"} accent="var(--accent-orange)" onMenu={onMenu} onHome={onHome}>
    <h2 style={{fontFamily:"'DM Sans',sans-serif",fontWeight:700,fontSize:"var(--text-xl)",color:"var(--text-primary)",marginTop:"0.8rem"}}>{LANG==='pt'?"Agradecimentos":"Acknowledgements"}</h2>
    <p style={{color:"var(--text-secondary)",fontSize:"var(--text-md)",lineHeight:1.6,marginTop:"var(--sp-3)"}}>{ackIntro}</p>
    {_ack.map(card)}
    <div style={{height:1,background:"var(--border)",margin:"2.4rem 0 0"}}/>
    <h2 style={{fontFamily:"'DM Sans',sans-serif",fontWeight:700,fontSize:"var(--text-xl)",color:"var(--text-primary)",marginTop:"1.6rem"}}>{LANG==='pt'?"Créditos":"Credits"}</h2>
    <p style={{color:"var(--text-secondary)",fontSize:"var(--text-base)",lineHeight:1.7,marginTop:"var(--sp-3)"}}>{LANG==='pt'?CREDITS_INTRO_PT:CREDITS_INTRO}</p>
    {_credits.map(card)}
    <div className="content-card" style={{padding:"var(--sp-5)",marginTop:"0.7rem"}}>
      <p style={{fontSize:"var(--text-base)",color:"var(--text-muted)",lineHeight:1.6}}>{LANG==='pt'?CREDITS_LINEAGE_PT:CREDITS_LINEAGE}</p>
    </div>
  </PageShell>
}
function GlossaryView({onMenu,onHome}){
  const [q,setQ]=useState("");const [showSearch,setShowSearch]=useState(false);const [cat,setCat]=useState("All");
  const GL=(LANG==='pt')?GLOSSARY_PT:GLOSSARY;const cats=useMemo(()=>["All",...GL.map(g=>g.cat)],[LANG]);
  const ql=q.trim().toLowerCase();
  const groups=useMemo(()=>GL.filter(g=>cat==="All"||g.cat===cat).map(g=>({cat:g.cat,terms:g.terms.filter(t=>!ql||t.jp.toLowerCase().includes(ql)||t.en.toLowerCase().includes(ql))})).filter(g=>g.terms.length>0),[ql,cat,LANG]);
  const total=groups.reduce((n,g)=>n+g.terms.length,0);
  const searchBtn=<button onClick={()=>setShowSearch(!showSearch)} style={{background:"none",border:"none",color:showSearch?"var(--accent-orange)":"var(--text-muted)",cursor:"pointer",fontSize:"var(--text-lg)",padding:"0.2rem",minWidth:44,minHeight:44,display:"flex",alignItems:"center",justifyContent:"center"}}>{MI({name:"tune",size:20})}</button>;
  return <div><TopBar onMenu={onMenu} onHome={onHome} right={searchBtn} />
    <div className="responsive-container" style={{paddingTop:0,paddingBottom:"var(--sp-7)"}}>
    <div style={{padding:"var(--sp-5) 0 0.6rem",display:"flex",alignItems:"center",gap:"var(--sp-3)"}}><span style={{fontSize:"var(--text-xl)"}}>{MI({name:"translate",size:25})}</span><h2 style={{fontSize:"var(--text-xl)",fontWeight:700,color:"var(--accent-orange)"}}>Japanese Glossary</h2><span style={{fontFamily:mono,fontWeight:500,fontSize:"var(--text-sm)",color:monoLight}}>{total}</span></div><BackLink/>
    {showSearch&&<input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search Japanese or English..." autoFocus style={{width:"100%",background:"linear-gradient(160deg, rgba(255,25,67,0.03) 0%, #131316 40%, var(--code-bg) 100%)",border:"1px solid var(--border-active)",borderRadius:14,padding:"0.6rem 0.9rem",color:"var(--text-primary)",fontSize:"var(--text-md)",fontFamily:"'DM Sans',sans-serif",marginBottom:"0.6rem",outline:"none"}}/>}
    <div style={{display:"flex",gap:"var(--sp-2)",overflowX:"auto",WebkitOverflowScrolling:"touch",paddingBottom:"var(--sp-3)",marginBottom:"var(--sp-4)"}}>{cats.map(c=><button key={c} onClick={()=>setCat(c)} style={{fontFamily:mono,fontWeight:500,fontSize:"var(--text-xs)",padding:"0.4rem 0.7rem",minHeight:36,borderRadius:14,border:"1px solid "+(cat===c?"var(--accent-orange)":"var(--border)"),background:cat===c?"var(--accent-orange)18":"transparent",color:cat===c?"var(--accent-orange)":"var(--text-muted)",cursor:"pointer",whiteSpace:"nowrap",flexShrink:0}}>{c}</button>)}</div>
    <div className="lvgrid3">{groups.map((g,i)=><div key={i} className="content-card" style={{padding:"var(--sp-5)"}}>
      <div style={{fontFamily:mono,fontWeight:500,fontSize:"var(--text-sm)",color:"var(--accent-orange)",letterSpacing:"0.05em",marginBottom:"var(--sp-4)"}}>{g.cat}</div>
      {g.terms.map((t,j)=><div key={j} style={{padding:"0.4rem 0",borderTop:j===0?"none":"var(--surface-border)"}}><div style={{fontWeight:700,fontSize:"var(--text-base)",color:"var(--text-primary)"}}>{t.jp}</div><div style={{fontSize:"var(--text-base)",color:"var(--text-secondary)",marginTop:"0.1rem",lineHeight:1.5}}>{t.en}</div></div>)}
    </div>)}</div>
    {total===0&&<p style={{color:"var(--text-muted)",textAlign:"center",padding:"var(--sp-7) 0",fontSize:"var(--text-base)"}}>No terms match your search.</p>}
    <div style={{textAlign:"center",padding:"0.8rem",color:"var(--text-dim)",fontSize:"var(--text-xs)",fontFamily:mono}}>Wado-Ryū Handbook v75 · AWIKP (EN+PT)<br/><span style={{color:"var(--text-ghost)"}}>{LANG==='pt'?"Projeto criado e desenvolvido por Pedro Canário":"Project created and curated by Pedro Canário"}</span></div>
  </div></div>
}
function CategoryView({name,onMenu,onHome}){
  const [exp,setExp]=useState(null);const [sub,setSub]=useState("All");const [q,setQ]=useState("");const [showSearch,setShowSearch]=useState(false);
  const cc=CM.find(m=>m[0]===name);const color=cc?cc[2]:"var(--accent-red)";const tint=cc?cc[3]:"var(--accent-red-faint)";const icon=cc?MI({name:cc[1],size:24}):"";const exs=((LANG==='pt'&&EX_PT[name])?EX_PT[name]:EX[name])||[];
  const subs=useMemo(()=>{const s=new Set(exs.map(e=>e.group||e.chapter).filter(Boolean));return["All",...s];},[name,LANG]);
  const filtered=useMemo(()=>{let f=exs;if(sub!=="All") f=f.filter(e=>(e.group||e.chapter)===sub);if(q.trim()&&q.length>=2){const ql=q.toLowerCase();f=f.filter(e=>e.name.toLowerCase().includes(ql)||e.desc.toLowerCase().includes(ql));}return f;},[name,sub,q,LANG]);
  const searchBtn=<button onClick={()=>setShowSearch(!showSearch)} style={{background:"none",border:"none",color:showSearch?"var(--accent-red)":"var(--text-muted)",cursor:"pointer",fontSize:"var(--text-lg)",padding:"0.2rem",minWidth:44,minHeight:44,display:"flex",alignItems:"center",justifyContent:"center"}}>{MI({name:"tune",size:20})}</button>;
  return <div><TopBar onMenu={onMenu} onHome={onHome} right={searchBtn} />
    <div className="responsive-container" style={{paddingTop:0,paddingBottom:"var(--sp-7)"}}>
    <div style={{padding:"var(--sp-5) 0 0.6rem",display:"flex",alignItems:"center",gap:"var(--sp-3)"}}><span style={{fontSize:"var(--text-xl)"}}>{icon}</span><h2 style={{fontSize:"var(--text-xl)",fontWeight:700,color}}>{tL(name)}</h2><span style={{fontFamily:mono,fontWeight:500,fontSize:"var(--text-sm)",color:monoLight}}>{filtered.length}</span></div><BackLink/>
    {showSearch&&<input value={q} onChange={e=>setQ(e.target.value)} placeholder="Filter..." autoFocus style={{width:"100%",background:"linear-gradient(160deg, rgba(255,25,67,0.03) 0%, #131316 40%, var(--code-bg) 100%)",border:"1px solid var(--border-active)",borderRadius:14,padding:"0.6rem 0.9rem",color:"var(--text-primary)",fontSize:"var(--text-md)",fontFamily:"'DM Sans',sans-serif",marginBottom:"0.6rem",outline:"none"}}/>}
    {subs.length>2&&<div style={{display:"flex",gap:"var(--sp-2)",overflowX:"auto",WebkitOverflowScrolling:"touch",paddingBottom:"var(--sp-3)",marginBottom:"0.45rem"}}>{subs.map(s=><button key={s} onClick={()=>setSub(s)} style={{fontFamily:mono,fontWeight:500,fontSize:"var(--text-xs)",padding:"0.4rem 0.7rem",minHeight:36,borderRadius:14,border:"1px solid "+(sub===s?color:"var(--border)"),background:sub===s?tint:"transparent",color:sub===s?color:"var(--text-muted)",cursor:"pointer",whiteSpace:"nowrap",flexShrink:0}}>{s}</button>)}</div>}
    <div className="lvgrid">{filtered.map((ex,i)=>{const isOpen=exp===i;return <div key={i} style={{background:"linear-gradient(160deg, rgba(255,25,67,0.03) 0%, #131316 40%, var(--code-bg) 100%)",border:"1px solid "+(isOpen?"var(--border-active)":"var(--border)"),borderRadius:14}}><button onClick={()=>setExp(isOpen?null:i)} style={{width:"100%",background:"transparent",border:"none",padding:"var(--sp-5)",cursor:"pointer",textAlign:"left",display:"flex",alignItems:"center",gap:"var(--sp-3)"}}><div style={{width:6,height:6,borderRadius:14,background:color,flexShrink:0,opacity:0.6}}/><span style={{flex:1,fontWeight:700,fontSize:"var(--text-md)",color:isOpen?"var(--text-primary)":"var(--text-secondary)",lineHeight:1.4}}>{ex.name}</span><span style={{fontSize:"var(--text-sm)",color:"var(--text-dim)",transform:isOpen?"rotate(180deg)":"none",transition:"transform 0.15s"}}>▼</span></button>{isOpen&&<div style={{padding:"0 0.9rem 0.9rem"}}><p style={{fontSize:"var(--text-base)",color:"var(--text-secondary)",lineHeight:1.7}}>{ex.desc}</p></div>}</div>})}</div>
    <div style={{textAlign:"center",padding:"0.8rem",color:"var(--text-dim)",fontSize:"var(--text-xs)",fontFamily:mono}}>Wado-Ryū Handbook v75 · AWIKP (EN+PT)<br/><span style={{color:"var(--text-ghost)"}}>{LANG==='pt'?"Projeto criado e desenvolvido por Pedro Canário":"Project created and curated by Pedro Canário"}</span></div>
  </div></div>
}
function SearchView({query,onMenu,onHome}){
  const [q,setQ]=useState(query);const [exp,setExp]=useState(null);
  const results=useMemo(()=>{if(!q||q.length<2) return [];const ql=q.toLowerCase();const r=[];const SRC=(LANG==='pt')?EX_PT:EX;for(const [cat,list] of Object.entries(SRC)){for(const e of list){if(e.name.toLowerCase().includes(ql)||e.desc.toLowerCase().includes(ql)){r.push({...e,_cat:cat});}}}return r;},[q,LANG]);
  return <div><TopBar onMenu={onMenu} onHome={onHome} />
    <div className="responsive-container" style={{paddingTop:0,paddingBottom:"var(--sp-7)"}}>
    <BackLink/><input value={q} onChange={e=>setQ(e.target.value)} autoFocus placeholder={t('searchPlaceholder')} style={{width:"100%",background:"linear-gradient(160deg, rgba(255,25,67,0.03) 0%, #131316 40%, var(--code-bg) 100%)",border:"1px solid var(--border-active)",borderRadius:14,padding:"var(--sp-5)",color:"var(--text-primary)",fontSize:"var(--text-md)",fontFamily:"'DM Sans',sans-serif",margin:"var(--sp-5) 0",outline:"none"}} />
    <div style={{fontFamily:mono,fontWeight:500,fontSize:"var(--text-sm)",color:monoLight,marginBottom:"0.6rem"}}>{results.length} result{results.length!==1?"s":""}</div>
    {results.map((ex,i)=>{const isOpen=exp===i;const eColor=CM.find(m=>m[0]===ex._cat)?.[2]||"var(--accent-red)";return <div key={i} className="content-card" style={{marginBottom:"0.6rem"}}><button onClick={()=>setExp(isOpen?null:i)} style={{width:"100%",background:"transparent",border:"none",padding:"var(--sp-5)",cursor:"pointer",textAlign:"left"}}><div style={{fontWeight:700,fontSize:"var(--text-md)",color:"var(--text-primary)"}}>{ex.name}</div><div style={{fontSize:"var(--text-sm)",color:eColor,fontFamily:mono,fontWeight:500,marginTop:"0.1rem"}}>{ex._cat}</div></button>{isOpen&&<div style={{padding:"0 0.9rem 0.9rem"}}><p style={{fontSize:"var(--text-base)",color:"var(--text-secondary)",lineHeight:1.7}}>{ex.desc}</p></div>}</div>})}
    <div style={{textAlign:"center",padding:"0.8rem",color:"var(--text-dim)",fontSize:"var(--text-xs)",fontFamily:mono}}>Wado-Ryū Handbook v75 · AWIKP (EN+PT)<br/><span style={{color:"var(--text-ghost)"}}>{LANG==='pt'?"Projeto criado e desenvolvido por Pedro Canário":"Project created and curated by Pedro Canário"}</span></div>
  </div></div>
}
function SyllabusView({onNav,onMenu,onHome}){
  const ref=useRef(null);
  useEffect(()=>{if(ref.current){ref.current.innerHTML=marked.parse((LANG==='pt')?SYL_PT:SYL);}},[LANG]);
  return <div><TopBar onMenu={onMenu} onHome={onHome} />
    <div className="responsive-container" style={{paddingTop:0,paddingBottom:"var(--sp-7)"}}>
      <div style={{padding:"var(--sp-5) 0 var(--sp-3)"}}><h1 style={{fontSize:"var(--text-xl)",fontWeight:700,fontFamily:mono,color:"var(--accent-red)"}}>{tL("WIKF Syllabus")}</h1><p style={{fontSize:"var(--text-base)",color:"var(--text-muted)",marginTop:"0.2rem"}}>{tL("Complete reference text. For structured content, use the dedicated sections below.")}</p></div><BackLink/>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0.4rem",marginBottom:"1.2rem"}}>{[{icon:"dry_cleaning",name:"Kata",v:{type:"kata"}},{icon:"sports_martial_arts",name:"Kihon",v:{type:"kihon"}},{icon:"sports_martial_arts",name:"Kumite Forms",v:{type:"kumiteForms"}},{icon:"swords",name:"Weapons",v:{type:"weapons"}},{icon:"account_balance",name:"History",v:{type:"history"}},{icon:"contrast",name:"Principles",v:{type:"principles"}}].map(s=><button key={s.name} onClick={()=>onNav(s.v)} style={{background:"linear-gradient(160deg, rgba(255,25,67,0.03) 0%, #131316 40%, var(--code-bg) 100%)",border:"1px solid rgba(255,255,255,0.04)",borderRadius:14,padding:"0.7rem",cursor:"pointer",textAlign:"center",display:"flex",alignItems:"center",justifyContent:"center",gap:"0.4rem"}}>{MI({name:s.icon,size:18})}<span style={{fontSize:"var(--text-base)",color:"var(--text-secondary)",fontWeight:700}}>{tL(s.name)}</span></button>)}</div>
      <div ref={ref} className="syl" style={{paddingBottom:"var(--sp-7)"}} />
      <div style={{textAlign:"center",padding:"0.8rem",color:"var(--text-dim)",fontSize:"var(--text-xs)",fontFamily:mono}}>Wado-Ryū Handbook v75 · AWIKP (EN+PT)<br/><span style={{color:"var(--text-ghost)"}}>{LANG==='pt'?"Projeto criado e desenvolvido por Pedro Canário":"Project created and curated by Pedro Canário"}</span></div>
    </div>
  </div>
}
function ExamListView({onMenu,onHome,onSelectGrade,onNav}){
  const EXM=(LANG==='pt')?EXAMS_PT:EXAMS;const kyuGrades=EXM.filter(e=>e.grade.includes("Kyu"));
  const danGrades=EXM.filter(e=>!e.grade.includes("Kyu"));
  const journey=[{n:"White",c:"var(--logo-body)"},{n:"Yellow",c:"var(--accent-gold)"},{n:"Orange",c:"var(--accent-orange)"},{n:"Green",c:"var(--accent-teal)"},{n:"Blue",c:"var(--belt-blue)"},{n:"Red",c:"var(--belt-red)"},{n:"Brown",c:"var(--belt-brown)"},{n:"Black",c:"var(--code-bg)"}];
  const beltGradMap={"var(--accent-gold)":"tile-belt-yellow","var(--accent-orange)":"tile-belt-orange","var(--accent-teal)":"tile-belt-green","var(--accent-blue)":"tile-belt-blue","var(--accent-red)":"tile-belt-red","var(--accent-brown)":"tile-belt-brown","var(--text-primary)":"tile-belt-dan"};
  const renderCard=(ex)=>{
    const isDan=!ex.grade.includes("Kyu");
    const c=ex.color;
    const time=ex.min||(ex.from?(LANG==='pt'?"De ":"From ")+ex.from:"");
    const summary=ex.sections.map(s=>s.title).join(" · ");
    const gc=beltGradMap[c]||"tile-belt-dan";
    return <button key={ex.grade} className={"nav-tile "+gc} onClick={()=>onSelectGrade(ex.grade)} style={{padding:0,overflow:"hidden",flexDirection:"column"}}>
      <div style={{height:6,width:"100%",background:isDan?"linear-gradient(90deg,#f0eeeb,var(--code-bg))":c}}/>
      <div style={{padding:"var(--sp-5)",display:"flex",flexDirection:"column",gap:"0.22rem",flex:1,position:"relative",zIndex:1}}>
        <div style={{display:"flex",alignItems:"baseline",justifyContent:"space-between",gap:"var(--sp-3)"}}><span style={{fontWeight:700,fontSize:"var(--text-lg)",color:"var(--text-primary)"}}>{glabel(ex.grade)}</span><span style={{fontSize:"var(--text-md)",color:c}}>{"›"}</span></div>
        <div style={{fontSize:"var(--text-sm)",color:isDan?"var(--text-secondary)":c,fontWeight:700,fontFamily:mono}}>{ex.belt} {LANG==='pt'?'cinto':'belt'}</div>
        {time&&<div style={{fontSize:"var(--text-sm)",color:monoLight,fontFamily:mono,fontWeight:500}}>{time}</div>}
        <div style={{fontSize:"var(--text-sm)",color:"var(--text-muted)",marginTop:"0.2rem",lineHeight:1.5}}>{summary}</div>
      </div>
    </button>;
  };
  return <PageShell title={LANG==='pt'?"Programa de Exames":"Exam Syllabus"} subtitle={LANG==='pt'?"Requisitos de gradua\u00e7\u00e3o AWIKP / WIKF":"AWIKP / WIKF grading requirements"} accent="var(--accent-orange)" onMenu={onMenu} onHome={onHome}>
    <p style={{fontSize:"var(--text-base)",color:"var(--text-secondary)",lineHeight:1.6,margin:"0.2rem 0 1.1rem"}}>Wado-Ryū grading climbs from <strong style={{color:"var(--text-primary)"}}>8th Kyu (Yellow belt)</strong> through the green, blue, red and brown grades to <strong style={{color:"var(--text-primary)"}}>Shodan</strong> and the Dan ranks. Each grade builds on every requirement before it — tap any belt to see its full syllabus.</p>
    <div className="beltbar">{journey.map(b=><div key={b.n} className="beltbar-seg"><div className="beltbar-swatch" style={{background:b.c}}/><div className="beltbar-lbl">{LANG==='pt'?({White:'Branco',Yellow:'Amarelo',Orange:'Laranja',Green:'Verde',Blue:'Azul',Red:'Vermelho',Brown:'Castanho',Black:'Preto'}[b.n]||b.n):b.n}</div></div>)}</div>
    <h3 style={{fontSize:"var(--text-sm)",letterSpacing:"0.1em",textTransform:"uppercase",color:"var(--accent-orange)",fontWeight:700,fontFamily:mono,margin:"0 0 0.8rem"}}>{LANG==='pt'?'Graus Kyu':'Kyu Grades'}</h3>
    <div className="lvgrid3">{kyuGrades.map(renderCard)}</div>
    <h3 style={{fontSize:"var(--text-sm)",letterSpacing:"0.1em",textTransform:"uppercase",color:"var(--text-primary)",fontWeight:700,fontFamily:mono,margin:"1.6rem 0 0.8rem"}}>{LANG==='pt'?'Graus Dan':'Dan Grades'}</h3>
    <div className="lvgrid3">{danGrades.map(renderCard)}</div>
    {onNav&&<NavTile row icon={MI({name:"description",size:25})} name="View Complete WIKF Syllabus" desc="Full grading reference text — every kyu and dan requirement" color="var(--accent-red)" onClick={()=>onNav({type:"syllabus"})} gradClass="tile-grad-gold" className="exam-syllabus-link"/>}
  </PageShell>;
}
function ExamDetailView({grade,onNav,onMenu,onHome}){
  const ex=(LANG==='pt'?EXAMS_PT:EXAMS).find(e=>e.grade===grade);
  if(!ex) return <PageShell title="Not Found" onMenu={onMenu} onHome={onHome}><p style={{color:"var(--text-muted)"}}>Grade not found.</p></PageShell>;
  const kataLookup={};KATA.forEach(k=>{kataLookup[k.name.toLowerCase()]=k.id;});
  const findKata=(txt)=>{if(!txt||typeof txt!=="string")return null;const t=txt.toLowerCase().replace("yodan","yondan");return kataLookup[t]||null;};
  const formExists=(gk,id)=>{const g=KUMITE_FORMS[gk];return !!(g&&g.items.some(x=>x.id===id));};
  const weaponExists=(wg,id)=>{const g=WEAPONS_DATA.find(w=>w.id===wg);return !!(g&&g.items.some(x=>x.id===id));};
  const kihonSectionExists=(id)=>KIHON_SECTIONS.some(s=>s.id===id);
  // Resolve a syllabus line to zero or more link targets.
  // Returns array of {target, label}. label is the number string (for multi-target rows), or null.
  const resolveTargets=(secTitle,txt)=>{
    if(!txt||typeof txt!=="string")return [];
    const t=txt.toLowerCase();const st=(secTitle||"").toLowerCase();
    // Hard exclusions — these never link.
    if(st.includes("renraku"))return [];
    if(st.includes("jiyu")||st.includes("jiyū")||st.includes("written"))return [];
    if(t.includes("ji yu")||t.includes("jiyu")||t.includes("jiyū")||t.includes("free spar"))return [];
    const nums=(txt.match(/\d+/g)||[]).map(n=>parseInt(n,10));
    const out=[];
    const push=(target,label)=>{if(target)out.push({target,label:label});};
    // Weapons (per number)
    if(st.includes("tanto")){nums.forEach(n=>{const id="tanto-"+n;if(weaponExists("tanto-dori",id))push({type:"weaponDetail",weaponGroup:"tanto-dori",id:id},String(n));});return out;}
    if(st.includes("idori")){nums.forEach(n=>{const id="idori-"+n;if(weaponExists("idori",id))push({type:"weaponDetail",weaponGroup:"idori",id:id},String(n));});return out;}
    if(st.includes("tachi")){nums.forEach(n=>{const id="tachi-"+n;if(weaponExists("tachi-dori",id))push({type:"weaponDetail",weaponGroup:"tachi-dori",id:id},String(n));});return out;}
    // Ohyo Kumite
    if(st.includes("ohyo")){nums.forEach(n=>{const id="ohyo-"+n;if(formExists("ohyo",id))push({type:"kumiteFormDetail",groupKey:"ohyo",id:id},String(n));});return out;}
    // Kihon Kumite (numbered forms)
    if(st.includes("kihon")&&st.includes("kumite")){nums.forEach(n=>{const id="kihon-"+n;if(formExists("kihon",id))push({type:"kumiteFormDetail",groupKey:"kihon",id:id},String(n));});return out;}
    // Sanbon Kumite
    if(st.includes("sanbon")){
      if(t.includes("jodan")){nums.forEach(n=>{const id="jodan-uke-"+n;if(formExists("sanbon",id))push({type:"kumiteFormDetail",groupKey:"sanbon",id:id},String(n));});return out;}
      if(t.includes("maegeri")){nums.forEach(n=>{const id="maegeri-uke-"+n;if(formExists("sanbon",id))push({type:"kumiteFormDetail",groupKey:"sanbon",id:id},String(n));});return out;}
      if(t.includes("chudan soto uke")&&formExists("sanbon","chudan-soto-uke")){push({type:"kumiteFormDetail",groupKey:"sanbon",id:"chudan-soto-uke"},null);return out;}
      if(t.includes("chudan uchi uke")&&formExists("sanbon","chudan-uchi-uke")){push({type:"kumiteFormDetail",groupKey:"sanbon",id:"chudan-uchi-uke"},null);return out;}
      return out;
    }
    // Kihon technique sections (basics / ukes / tsuki & keri) -> Kihon reference section
    if(st.includes("kihon")||st.includes("ukes")||st.includes("tsuki & keri")){
      if(t.includes("any "))return out;
      let kid=null;
      if(t.includes("uke"))kid="blocks";
      else if(t.includes("geri")||t.includes("sokuto")||t.includes("fumikomi"))kid="kicks";
      else if(t.includes("zuki")||t.includes("tsuki"))kid="punches";
      else if(t.includes("uchi"))kid="strikes";
      if(kid&&kihonSectionExists(kid))push({type:"kihonSection",id:kid},null);
      return out;
    }
    return out;
  };
  // One uniform row — whole-row tap + › chevron, matching Ohyo/Kihon everywhere.
  const renderRow=(key,label,target,desc)=>{
    const clickable=!!(target&&onNav);
    return <div key={key} onClick={clickable?()=>onNav(target):undefined} style={{background:"linear-gradient(160deg, rgba(255,25,67,0.03) 0%, #131316 40%, var(--code-bg) 100%)",border:"1px solid rgba(255,255,255,0.04)",borderRadius:14,padding:"var(--sp-5)",marginBottom:"0.45rem",cursor:clickable?"pointer":"default"}}>
      <div style={{fontWeight:700,fontSize:"var(--text-base)",color:"var(--text-primary)",display:"flex",alignItems:"center",gap:"0.4rem"}}>
        <span>{label}</span>
        {target&&<span style={{fontSize:"var(--text-sm)",color:ex.color}}>{"›"}</span>}
      </div>
      {desc&&<div style={{fontSize:"var(--text-base)",color:"var(--text-muted)",marginTop:"var(--sp-1)",lineHeight:1.5}}>{desc}</div>}
    </div>;
  };
  const renderItem=(item,ii,secTitle)=>{
    const isObj=item&&typeof item==="object";const txt=isObj?item.t:item;
    const kataId=findKata(txt);
    const targets=kataId?[{target:{type:"kataDetail",id:kataId},label:null}]:resolveTargets(secTitle,txt);
    if(targets.length>1){
      // Split a multi-target line (e.g. "Jodan Uke 2 & 3") into one chevron row per form.
      const base=((txt.match(/^(.*?)\s*\d/)||[null,txt])[1]||txt).trim();
      return targets.map((tg,ci)=>renderRow(ii+"-"+ci,(base?base+" ":"")+tg.label,tg.target,null));
    }
    const single=targets.length===1?targets[0].target:null;
    return renderRow(ii,txt,single,isObj?item.d:null);
  };
  return <PageShell title={glabel(ex.grade)} subtitle={(ex.belt||"")+(LANG==='pt'?" cinto":" belt")+(ex.min?" · "+ex.min:"")} accent={ex.color} onMenu={onMenu} onHome={onHome}>
    {ex.sections.map((sec,si)=><div key={si} style={{marginTop:"var(--sp-5)"}}><h3 style={{fontSize:"var(--text-md)",fontWeight:700,color:ex.color,marginBottom:"0.6rem"}}>{sec.title}</h3>
      {sec.note&&<p style={{color:"var(--text-muted)",fontSize:"var(--text-sm)",fontFamily:mono,margin:"0 0 0.6rem",lineHeight:1.5}}>{sec.note}</p>}
      {sec.items.map((item,ii)=>renderItem(item,ii,sec.title))}</div>)}
  </PageShell>
}
function WkfRulesView({onNav,onMenu,onHome}){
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
function WkfRuleDetailView({id,onNav,onMenu,onHome}){
  if(id==="terminology"){
    return <PageShell title={tL("Referee Terminology")} subtitle={tL("Appendix 1 — the language of the tatami")} accent="var(--accent-gold)" onMenu={onMenu} onHome={onHome}>
      <div className="lvgrid3" style={{marginTop:"0.6rem"}}>{((LANG==='pt')?WKF_TERMINOLOGY_PT:WKF_TERMINOLOGY).map((t,i)=><div key={i} className="content-card" style={{padding:"var(--sp-5)"}}>
        <div style={{fontWeight:700,fontSize:"var(--text-md)",color:"var(--accent-gold)",fontFamily:mono}}>{t.cmd}</div>
        <p style={{fontSize:"var(--text-base)",color:"var(--text-secondary)",lineHeight:1.6,marginTop:"0.25rem"}}>{t.desc}</p>
      </div>)}</div>
      <button onClick={()=>onNav({type:"glossary"})} style={{width:"100%",marginTop:"0.8rem",background:"linear-gradient(160deg, rgba(255,25,67,0.03) 0%, #131316 40%, var(--code-bg) 100%)",border:"1px dashed var(--border-active)",borderRadius:14,padding:"var(--sp-5)",cursor:"pointer",textAlign:"left",color:"var(--text-secondary)",fontSize:"var(--text-base)",fontFamily:"'DM Sans',sans-serif"}}>See the full <strong style={{color:"var(--accent-orange)"}}>Japanese Glossary</strong> for stances, techniques and more &rarr;</button>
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
function WkfGesturesView({onMenu,onHome}){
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
function App(){
  const [view,setView]=useState(()=>hashToView(window.location.hash));const [drawer,setDrawer]=useState(false);const [,setLangTick]=useState(0);
  const vt=useCallback((fn)=>{if(!document.startViewTransition||window.matchMedia('(prefers-reduced-motion: reduce)').matches){fn();return;}document.documentElement.classList.add('vt');let t;try{t=document.startViewTransition(()=>{ReactDOM.flushSync(fn);});}catch(e){document.documentElement.classList.remove('vt');fn();return;}t.finished.finally(()=>document.documentElement.classList.remove('vt'));},[]);const go=useCallback((v)=>{vt(()=>{setView(v);window.history.pushState(null,"",viewToHash(v));window.scrollTo(0,0);});},[vt]);
  const navTo=useCallback((v)=>{vt(()=>{setView(v);window.history.pushState(null,"",viewToHash(v));window.scrollTo(0,0);});},[vt]);
  const menu=useCallback(()=>setDrawer(true),[]);
  const home=useCallback(()=>{vt(()=>{const v={type:"home"};setView(v);window.history.pushState(null,"",viewToHash(v));window.scrollTo(0,0);});},[vt]);
  useSwipeBack(()=>window.history.back(), view.type!=="home");
  useEffect(()=>{const onHash=()=>{vt(()=>{setView(hashToView(window.location.hash));window.scrollTo(0,0);});};window.addEventListener("hashchange",onHash);return()=>window.removeEventListener("hashchange",onHash);},[vt]);useEffect(()=>{const onLang=()=>setLangTick(x=>x+1);window.addEventListener("langchange",onLang);return()=>window.removeEventListener("langchange",onLang);},[]);
  useEffect(()=>{const ACC={home:"red",kata:"red",kataDetail:"red",kihon:"red",kihonSection:"red",kumiteForms:"red",kumiteFormDetail:"red",sportKumite:"red",sportKumiteSessions:"red",kumiteDrills:"red",wkfRules:"red",wkfRuleDetail:"red",wkfGestures:"red",exams:"red",exam:"red",syllabus:"red",credits:"red",strengthMobility:"teal",strengthLibrary:"teal",mobilityLibrary:"teal",warmupLibrary:"teal",library:"teal",category:"teal",search:"teal",glossary:"teal",history:"gold",historyDetail:"gold",principles:"gold",principleDetail:"gold",weapons:"gold",weaponDetail:"gold"};const KJ={kata:"型",kataDetail:"型",kihon:"基本",kihonSection:"基本",kumiteForms:"組手",kumiteFormDetail:"組手",weapons:"武",weaponDetail:"武",strengthMobility:"体",strengthLibrary:"体",mobilityLibrary:"体",warmupLibrary:"体",library:"体",sportKumite:"試合",sportKumiteSessions:"試合",kumiteDrills:"試合",wkfRules:"試合",wkfRuleDetail:"試合",wkfGestures:"試合",history:"歴史",historyDetail:"歴史",principles:"道",principleDetail:"道",glossary:"語",exams:"段",exam:"段",syllabus:"段",credits:"礼",category:"技",search:"技"};const d=document.documentElement;d.setAttribute("data-accent",ACC[view.type]||"red");if(KJ[view.type])d.setAttribute("data-kanji",KJ[view.type]);else d.removeAttribute("data-kanji");},[view]);const mp={onMenu:menu,onHome:home};
  return <>
    <BackgroundFX/>
    <NavDrawer open={drawer} onClose={()=>setDrawer(false)} onNav={navTo} />
    <div className="view-fade" key={view.type}>
    {view.type==="home"&&<Home onNav={v=>go(v)} onMenu={menu} />}
    {view.type==="category"&&<CategoryView name={view.name} {...mp} />}
    {view.type==="search"&&<SearchView query={view.query} {...mp} />}
    {view.type==="syllabus"&&<SyllabusView onNav={v=>go(v)} {...mp} />}
    {view.type==="exams"&&<ExamListView onSelectGrade={g=>go({type:"exam",grade:g})} onNav={v=>go(v)} {...mp} />}
    {view.type==="exam"&&<ExamDetailView grade={view.grade} onNav={v=>go(v)} {...mp} />}
    {view.type==="kata"&&<KataListView onNav={v=>go(v)} {...mp} />}
    {view.type==="kataDetail"&&<KataDetailView id={view.id} {...mp} />}
    {view.type==="kihon"&&<KihonView onNav={v=>go(v)} {...mp} />}
    {view.type==="kihonSection"&&<KihonSectionView id={view.id} {...mp} />}
    {view.type==="kumiteForms"&&<KumiteFormsView onNav={v=>go(v)} {...mp} />}
    {view.type==="kumiteFormDetail"&&<KumiteFormDetailView groupKey={view.groupKey} id={view.id} {...mp} />}
    {view.type==="weapons"&&<WeaponsView onNav={v=>go(v)} {...mp} />}
    {view.type==="weaponDetail"&&<WeaponDetailView weaponGroup={view.weaponGroup} id={view.id} {...mp} />}
    {view.type==="history"&&<HistoryView onNav={v=>go(v)} {...mp} />}
    {view.type==="historyDetail"&&<HistoryDetailView id={view.id} {...mp} />}
    {view.type==="principles"&&<PrinciplesView onNav={v=>go(v)} {...mp} />}
    {view.type==="principleDetail"&&<PrincipleDetailView id={view.id} {...mp} />}
    {view.type==="glossary"&&<GlossaryView {...mp} />}
    {view.type==="credits"&&<CreditsView {...mp} />}
    {view.type==="strengthMobility"&&<StrengthMobilityPage onNav={v=>go(v)} {...mp} />}
    {view.type==="sportKumite"&&<SportKumiteHub onNav={v=>go(v)} {...mp} />}
    {view.type==="sportKumiteSessions"&&<SportKumiteSessionsView onNav={v=>go(v)} {...mp} />}
    {view.type==="kumiteDrills"&&<KumiteDrillsLibrary onNav={v=>go(v)} {...mp} />}
    {view.type==="strengthLibrary"&&<StrengthLibrary {...mp} />}
    {view.type==="mobilityLibrary"&&<MobilityLibrary {...mp} />}
    {view.type==="warmupLibrary"&&<WarmupLibrary {...mp} />}
    {view.type==="wkfRules"&&<WkfRulesView onNav={v=>go(v)} {...mp} />}
    {view.type==="wkfRuleDetail"&&<WkfRuleDetailView id={view.id} onNav={v=>go(v)} {...mp} />}
    {view.type==="wkfGestures"&&<WkfGesturesView {...mp} />}
    </div>
  </>
}
ReactDOM.createRoot(document.getElementById("root")).render(<App/>);
