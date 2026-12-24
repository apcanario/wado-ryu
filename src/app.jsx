// The start of the page: which screen an address shows. Each screen is a file of screens/, the content is in content/.
import React, { useState, useEffect, useCallback } from 'react';
import ReactDOM from 'react-dom';
import { WKF_GESTURES } from './content/index.js';
import { WKF_IMAGES } from './pictures.js';
import { mono, monoLight } from './parts/fonts.js';
import { useSwipeBack, NavDrawer, PageShell, BackgroundFX } from './parts/page.jsx';
import { tL } from './language.js';
import { Home } from './screens/Home.jsx';
import { StrengthMobilityPage } from './screens/StrengthMobilityPage.jsx';
import { KumiteDrillsLibrary } from './screens/KumiteDrillsLibrary.jsx';
import { StrengthLibrary } from './screens/StrengthLibrary.jsx';
import { MobilityLibrary } from './screens/MobilityLibrary.jsx';
import { WarmupLibrary } from './screens/WarmupLibrary.jsx';
import { SportKumiteHub } from './screens/SportKumiteHub.jsx';
import { SportKumiteSessionsView } from './screens/SportKumiteSessionsView.jsx';
import { KataListView } from './screens/KataListView.jsx';
import { KataDetailView } from './screens/KataDetailView.jsx';
import { KihonView } from './screens/KihonView.jsx';
import { KihonSectionView } from './screens/KihonSectionView.jsx';
import { KumiteFormsView } from './screens/KumiteFormsView.jsx';
import { KumiteFormDetailView } from './screens/KumiteFormDetailView.jsx';
import { WeaponsView } from './screens/WeaponsView.jsx';
import { WeaponDetailView } from './screens/WeaponDetailView.jsx';
import { HistoryView } from './screens/HistoryView.jsx';
import { HistoryDetailView } from './screens/HistoryDetailView.jsx';
import { PrinciplesView } from './screens/PrinciplesView.jsx';
import { PrincipleDetailView } from './screens/PrincipleDetailView.jsx';
import { CreditsView } from './screens/CreditsView.jsx';
import { GlossaryView } from './screens/GlossaryView.jsx';
import { CategoryView } from './screens/CategoryView.jsx';
import { SearchView } from './screens/SearchView.jsx';
import { SyllabusView } from './screens/SyllabusView.jsx';
import { ExamListView } from './screens/ExamListView.jsx';
import { ExamDetailView } from './screens/ExamDetailView.jsx';
import { WkfRulesView } from './screens/WkfRulesView.jsx';
import { WkfRuleDetailView } from './screens/WkfRuleDetailView.jsx';
import { viewToHash, hashToView } from './routes.js';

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
