import React from 'react';
import { mono } from '../parts/fonts.js';
import { MI } from '../parts/icon.jsx';
import { Logo, TopBar, NavTile, SecLabel, PrivacyLink } from '../parts/page.jsx';
import { LANG, t } from '../language.js';
import { TOPO_SVG } from '../parts/art.js';

function HeroHeader(){
  return <div className="hero" style={{borderRadius:16,padding:"var(--sp-7) 1.2rem 1.8rem",textAlign:"center",paddingTop:"5rem",paddingBottom:"4rem"}}>
    <div className="bgfx-topo hero-topo" style={{zIndex:0}} dangerouslySetInnerHTML={{__html:TOPO_SVG}}/>
    <div style={{position:"relative",zIndex:1,display:"flex",justifyContent:"center",marginBottom:"0.6rem"}}><div className="hero-glow" style={{position:"absolute",width:400,height:400,top:"50%",left:"50%",transform:"translate(-50%,-50%)",background:"radial-gradient(ellipse, rgba(255,25,67,0.035) 0%, transparent 55%)",pointerEvents:"none"}}/><div style={{animation:"pulse-glow 3s ease-in-out infinite",display:"inline-block"}}><Logo size={180}/></div></div>
    <h1 style={{position:"relative",zIndex:1,fontFamily:"'DM Sans',sans-serif",fontWeight:800,fontSize:"clamp(2.5rem, 5vw, 3.5rem)",letterSpacing:"0.08em",background:"linear-gradient(135deg, #f0eeeb, #c0bfbb)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",lineHeight:1.2}}>{LANG==="pt"?"MANUAL DE WADO-RYŪ":"WADO-RYŪ HANDBOOK"}</h1>
    <p className="hero-line" style={{position:"relative",zIndex:1,fontSize:"var(--text-base)",fontWeight:700,letterSpacing:"0.15em",textTransform:"uppercase",marginTop:"0.7rem",maxWidth:560,marginLeft:"auto",marginRight:"auto",lineHeight:1.6,fontFamily:"'DM Sans',system-ui,sans-serif"}}>{LANG==='pt'?"Manual interativo de Karate para atletas e treinadores de Wado-Ryū tradicional e Kumite WKF":"Interactive Karate Handbook for Athletes and Coaches of Traditional Wado-Ryū and WKF Kumite Karate"}</p>
  </div>;
}
export function Home({onNav,onMenu}){
  return <div className="home-fade">
    <TopBar onMenu={onMenu} />
    <div className="responsive-container" style={{paddingTop:0,paddingBottom:"var(--sp-7)"}}>
      <div style={{paddingTop:"var(--sp-5)",marginBottom:"var(--sp-5)"}}><HeroHeader/></div>
      <div className="hero-divider" style={{height:"1px",background:"linear-gradient(90deg,transparent,var(--accent-red),transparent)",margin:"0 auto",maxWidth:"60%",marginBottom:"var(--sp-6)"}}/>

      <SecLabel>{t('reference')}</SecLabel>
      <div style={{marginBottom:"var(--sp-5)"}}><NavTile icon={MI({name:"school",size:30})} name="Exam Syllabus" desc="Kyu & Dan grading requirements — AWIKP / WIKF" color="var(--accent-gold)" to={{type:"exams"}} onNav={onNav} big gradClass="tile-grad-gold"/></div>
      <div className="home-2" style={{marginBottom:"var(--sp-5)"}}>
        <NavTile icon={MI({name:"account_balance",size:25})} name="History" desc="Ōtsuka · Suzuki · WIKF · AWIKP" color="var(--accent-gold)" to={{type:"history"}} onNav={onNav} gradClass="tile-grad-gold-aqua"/>
        <NavTile icon={MI({name:"contrast",size:25})} name="Principles" desc="Dojo Kun · San Mi-Ittai · Shu Ha Ri" color="var(--accent-gold)" to={{type:"principles"}} onNav={onNav} gradClass="tile-grad-aqua-gold"/>
      </div>

      <SecLabel>{LANG==='pt'?'SYLLABUS WADO-RY\u016a':'WADO-RY\u016a SYLLABUS'}</SecLabel>
      <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:"var(--sp-4)",marginBottom:"var(--sp-5)"}}>
        <NavTile icon={MI({name:"sports_martial_arts",size:25})} name="Kihon" desc={LANG==='pt'?"Posições, golpes, pontapés, defesas":"Stances, strikes, kicks, blocks"} color="var(--accent-orange)" to={{type:"kihon"}} onNav={onNav} gradClass="tile-grad-gold-red"/>
        <NavTile icon={MI({name:"dry_cleaning",size:25})} name="Kata" desc={LANG==='pt'?"Os 15 kata do programa":"All 15 kata of the syllabus"} color="var(--accent-orange)" to={{type:"kata"}} onNav={onNav} gradClass="tile-grad-red-gold"/>
        <NavTile icon={MI({name:"sports_martial_arts",size:25})} name={LANG==='pt'?"Formas de Kumite":"Kumite Forms"} desc="Sanbon · Ohyo 1–8 · Kihon Kumite 1–10" color="var(--accent-orange)" to={{type:"kumiteForms"}} onNav={onNav} gradClass="tile-grad-gold"/>
        <NavTile icon={MI({name:"swords",size:25})} name={LANG==='pt'?"Armas e Defesa":"Weapons & Defence"} desc="Tanto Dori · Idori · Tachi Dori · Nage-Waza" color="var(--accent-purple)" to={{type:"weapons"}} onNav={onNav} gradClass="tile-grad-aqua-red"/>
      </div>

      <div className="home-2" style={{marginBottom:"var(--sp-5)"}}>
        <div style={{display:"flex",flexDirection:"column"}}>
          <SecLabel>{t('competition')}</SecLabel>
          <NavTile icon={MI({name:"sports_mma",size:30})} name={LANG==='pt'?"KUMITE DESPORTIVO":"SPORT KUMITE"} desc={LANG==='pt'?"Treino de competição WKF · exercícios, sessões e regras":"WKF competition training · drills, sessions & rules"} color="var(--accent-red)" to={{type:"sportKumite"}} onNav={onNav} gradClass="tile-grad-red-aqua"/>
        </div>
        <div style={{display:"flex",flexDirection:"column"}}>
          <SecLabel style={{color:"var(--accent-teal)"}}>{LANG==='pt'?'CONDICIONAMENTO F\u00cdSICO':'PHYSICAL CONDITIONING'}</SecLabel>
          <NavTile icon={MI({name:"fitness_center",size:30})} name={LANG==='pt'?"Força & Mobilidade":"Strength & Mobility"} desc={LANG==='pt'?"Força · Mobilidade · Exercícios específicos · Aquecimento":"Strength · Mobility · Karate drills · Warm-up"} color="var(--accent-teal)" to={{type:"strengthMobility"}} onNav={onNav} gradClass="tile-grad-aqua-gold"/>
        </div>
      </div>

      <SecLabel>{t('supporting')}</SecLabel>
      <div className="home-2" style={{marginBottom:"var(--sp-5)"}}>
        <NavTile icon={MI({name:"translate",size:25})} name="Glossary" desc="202 Japanese terms" color="var(--accent-teal)" to={{type:"glossary"}} onNav={onNav} gradClass="tile-grad-aqua"/>
        <NavTile icon={MI({name:"library_books",size:25})} name="Credits" desc="Sources & acknowledgements" color="var(--text-dim)" to={{type:"credits"}} onNav={onNav} gradClass="tile-grad-red"/>
      </div>
      

      <div style={{textAlign:"center",padding:"var(--sp-5) 0 0.4rem",color:"var(--text-dim)",fontSize:"var(--text-xs)",fontFamily:mono}}>Wado-Ryū Handbook v75 · AWIKP (EN+PT)<br/><span style={{color:"var(--text-ghost)"}}>{LANG==='pt'?"Projeto criado e desenvolvido por Pedro Canário":"Project created and curated by Pedro Canário"}</span><br/><PrivacyLink/></div>
    </div>
  </div>;
}
