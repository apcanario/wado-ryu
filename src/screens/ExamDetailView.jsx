import React from 'react';
import { EXAMS, EXAMS_PT, KIHON_SECTIONS, KUMITE_FORMS, WEAPONS_DATA, KATA } from '../content/index.js';
import { mono } from '../parts/fonts.js';
import { glabel, LANG } from '../language.js';
import { PageShell } from '../parts/page.jsx';

export function ExamDetailView({grade,onNav,onMenu,onHome}){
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
    // a row that leads on is reached by a key too. It stays a div, so that its text can still be marked
    const press=clickable?{role:"button",tabIndex:0,onClick:()=>onNav(target),onKeyDown:e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();onNav(target);}}}:null;
    return <div key={key} {...press} style={{background:"linear-gradient(160deg, rgba(255,25,67,0.03) 0%, #131316 40%, var(--code-bg) 100%)",border:"1px solid rgba(255,255,255,0.04)",borderRadius:14,padding:"var(--sp-5)",marginBottom:"0.45rem",cursor:clickable?"pointer":"default"}}>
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
