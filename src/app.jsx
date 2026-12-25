// The start of the page: which screen an address shows. Each screen is a file of screens/, the content is in content/.
import React, { useState, useRef, useEffect, useCallback } from 'react';
import ReactDOM from 'react-dom';
import { useSwipeBack, NavDrawer, BackgroundFX } from './parts/page.jsx';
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
import { WkfGesturesView } from './screens/WkfGesturesView.jsx';
import { viewToHash, hashToView } from './routes.js';
import './lib/choice.js';
import './lib/sheet.js';
import { mount } from './lib/core.js';

function App(){
  const [view,setView]=useState(()=>hashToView(window.location.hash));const [drawer,setDrawer]=useState(false);const [,setLangTick]=useState(0);
  // The number of the visit. A screen that keeps an open card or a word gets it as its key: else the next address of the same kind shows them too.
  const visit=useRef({view:null,n:0});if(visit.current.view!==view) visit.current={view,n:visit.current.n+1};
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
    {view.type==="category"&&<CategoryView key={visit.current.n} name={view.name} {...mp} />}
    {view.type==="search"&&<SearchView key={visit.current.n} query={view.query} {...mp} />}
    {view.type==="syllabus"&&<SyllabusView onNav={v=>go(v)} {...mp} />}
    {view.type==="exams"&&<ExamListView onSelectGrade={g=>go({type:"exam",grade:g})} onNav={v=>go(v)} {...mp} />}
    {view.type==="exam"&&<ExamDetailView grade={view.grade} onNav={v=>go(v)} {...mp} />}
    {view.type==="kata"&&<KataListView onNav={v=>go(v)} {...mp} />}
    {view.type==="kataDetail"&&<KataDetailView id={view.id} {...mp} />}
    {view.type==="kihon"&&<KihonView onNav={v=>go(v)} {...mp} />}
    {view.type==="kihonSection"&&<KihonSectionView key={visit.current.n} id={view.id} {...mp} />}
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
// The library (src/lib) adds keys to the parts that the page names with data-part. No tap goes through it, so without it the page is the one of before.
try{mount(document);}catch(e){}
