import React from 'react';
import { EXAMS, EXAMS_PT } from '../content/index.js';
import { mono, monoLight } from '../parts/fonts.js';
import { glabel, LANG } from '../language.js';
import { MI } from '../parts/icon.jsx';
import { PageShell, NavTile } from '../parts/page.jsx';
import { Go } from '../parts/link.jsx';

export function ExamListView({onMenu,onHome,onNav}){
  const EXM=(LANG==='pt')?EXAMS_PT:EXAMS;const kyuGrades=EXM.filter(e=>e.grade.includes("Kyu"));
  const danGrades=EXM.filter(e=>!e.grade.includes("Kyu"));
  const journey=[{n:"White",c:"var(--belt-white)"},{n:"Yellow",c:"var(--accent-gold)"},{n:"Orange",c:"var(--accent-orange)"},{n:"Green",c:"var(--accent-teal)"},{n:"Blue",c:"var(--belt-blue)"},{n:"Red",c:"var(--belt-red)"},{n:"Brown",c:"var(--belt-brown)"},{n:"Black",c:"var(--code-bg)"}];
  const beltGradMap={"var(--accent-gold)":"tile-belt-yellow","var(--accent-orange)":"tile-belt-orange","var(--accent-teal)":"tile-belt-green","var(--accent-blue)":"tile-belt-blue","var(--accent-red)":"tile-belt-red","var(--accent-brown)":"tile-belt-brown","var(--text-primary)":"tile-belt-dan"};
  const renderCard=(ex)=>{
    const isDan=!ex.grade.includes("Kyu");
    const c=ex.color;
    const time=ex.min||(ex.from?(LANG==='pt'?"De ":"From ")+ex.from:"");
    const summary=ex.sections.map(s=>s.title).join(" · ");
    const gc=beltGradMap[c]||"tile-belt-dan";
    return <Go key={ex.grade} className={"nav-tile "+gc} to={{type:"exam",grade:ex.grade}} onNav={onNav} style={{padding:0,overflow:"hidden",flexDirection:"column"}}>
      <div style={{height:6,width:"100%",background:isDan?"linear-gradient(90deg,#f0eeeb,var(--code-bg))":c}}/>
      <div style={{padding:"var(--sp-5)",display:"flex",flexDirection:"column",gap:"0.22rem",flex:1,position:"relative",zIndex:1}}>
        <div style={{display:"flex",alignItems:"baseline",justifyContent:"space-between",gap:"var(--sp-3)"}}><span style={{fontWeight:700,fontSize:"var(--text-lg)",color:"var(--text-primary)"}}>{glabel(ex.grade)}</span><span style={{fontSize:"var(--text-md)",color:c}}>{"›"}</span></div>
        <div style={{fontSize:"var(--text-sm)",color:isDan?"var(--text-secondary)":c,fontWeight:700,fontFamily:mono}}>{ex.belt} {LANG==='pt'?'cinto':'belt'}</div>
        {time&&<div style={{fontSize:"var(--text-sm)",color:monoLight,fontFamily:mono,fontWeight:500}}>{time}</div>}
        <div style={{fontSize:"var(--text-sm)",color:"var(--text-muted)",marginTop:"0.2rem",lineHeight:1.5}}>{summary}</div>
      </div>
    </Go>;
  };
  return <PageShell title={LANG==='pt'?"Programa de Exames":"Exam Syllabus"} subtitle={LANG==='pt'?"Requisitos de gradua\u00e7\u00e3o AWIKP / WIKF":"AWIKP / WIKF grading requirements"} accent="var(--accent-orange)" onMenu={onMenu} onHome={onHome}>
    <p style={{fontSize:"var(--text-base)",color:"var(--text-secondary)",lineHeight:1.6,margin:"0.2rem 0 1.1rem"}}>Wado-Ryū grading climbs from <strong style={{color:"var(--text-primary)"}}>8th Kyu (Yellow belt)</strong> through the green, blue, red and brown grades to <strong style={{color:"var(--text-primary)"}}>Shodan</strong> and the Dan ranks. Each grade builds on every requirement before it — tap any belt to see its full syllabus.</p>
    <div className="beltbar">{journey.map(b=><div key={b.n} className="beltbar-seg"><div className={"beltbar-swatch"+(b.n==="White"?" beltbar-white":"")} style={{background:b.c}}/><div className="beltbar-lbl">{LANG==='pt'?({White:'Branco',Yellow:'Amarelo',Orange:'Laranja',Green:'Verde',Blue:'Azul',Red:'Vermelho',Brown:'Castanho',Black:'Preto'}[b.n]||b.n):b.n}</div></div>)}</div>
    <h3 style={{fontSize:"var(--text-sm)",letterSpacing:"0.1em",textTransform:"uppercase",color:"var(--accent-orange)",fontWeight:700,fontFamily:mono,margin:"0 0 0.8rem"}}>{LANG==='pt'?'Graus Kyu':'Kyu Grades'}</h3>
    <div className="lvgrid3">{kyuGrades.map(renderCard)}</div>
    <h3 style={{fontSize:"var(--text-sm)",letterSpacing:"0.1em",textTransform:"uppercase",color:"var(--text-primary)",fontWeight:700,fontFamily:mono,margin:"1.6rem 0 0.8rem"}}>{LANG==='pt'?'Graus Dan':'Dan Grades'}</h3>
    <div className="lvgrid3">{danGrades.map(renderCard)}</div>
    <NavTile row icon={MI({name:"description",size:25})} name="View Complete WIKF Syllabus" desc="Full grading reference text — every kyu and dan requirement" color="var(--accent-red)" to={{type:"syllabus"}} onNav={onNav} gradClass="tile-grad-gold" className="exam-syllabus-link"/>
  </PageShell>;
}
