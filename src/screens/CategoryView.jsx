import React, { useState, useMemo } from 'react';
import { EX, EX_PT } from '../content/index.js';
import { mono, monoLight } from '../parts/fonts.js';
import { MI } from '../parts/icon.jsx';
import { PillRow, pillState } from '../parts/choice.jsx';
import { LANG, tL } from '../language.js';
import { TopBar, BackLink, PrivacyLink } from '../parts/page.jsx';
import { CM } from '../parts/categories.js';

export function CategoryView({name,onMenu,onHome}){
  const [exp,setExp]=useState(null);const [sub,setSub]=useState("All");const [q,setQ]=useState("");const [showSearch,setShowSearch]=useState(false);
  const cc=CM.find(m=>m[0]===name);const color=cc?cc[2]:"var(--accent-red)";const tint=cc?cc[3]:"var(--accent-red-faint)";const icon=cc?MI({name:cc[1],size:24}):"";const exs=((LANG==='pt'&&EX_PT[name])?EX_PT[name]:EX[name])||[];
  const subs=useMemo(()=>{const s=new Set(exs.map(e=>e.group||e.chapter).filter(Boolean));return["All",...s];},[name,LANG]);
  const filtered=useMemo(()=>{let f=exs;if(sub!=="All") f=f.filter(e=>(e.group||e.chapter)===sub);if(q.trim()&&q.length>=2){const ql=q.toLowerCase();f=f.filter(e=>e.name.toLowerCase().includes(ql)||e.desc.toLowerCase().includes(ql));}return f;},[name,sub,q,LANG]);
  const searchBtn=<button onClick={()=>setShowSearch(!showSearch)} aria-label={LANG==='pt'?"Filtrar os exercícios":"Filter the exercises"} aria-expanded={showSearch} style={{background:"none",border:"none",color:showSearch?"var(--accent-red)":"var(--text-muted)",cursor:"pointer",fontSize:"var(--text-lg)",padding:"0.2rem",minWidth:44,minHeight:44,display:"flex",alignItems:"center",justifyContent:"center"}}>{MI({name:"tune",size:20})}</button>;
  return <div><TopBar onMenu={onMenu} onHome={onHome} right={searchBtn} />
    <div className="responsive-container" style={{paddingTop:0,paddingBottom:"var(--sp-7)"}}>
    <div style={{padding:"var(--sp-5) 0 0.6rem",display:"flex",alignItems:"center",gap:"var(--sp-3)"}}><span style={{fontSize:"var(--text-xl)"}}>{icon}</span><h2 style={{fontSize:"var(--text-xl)",fontWeight:700,color}}>{tL(name)}</h2><span style={{fontFamily:mono,fontWeight:500,fontSize:"var(--text-sm)",color:monoLight}}>{filtered.length}</span></div><BackLink/>
    {showSearch&&<input value={q} onChange={e=>setQ(e.target.value)} placeholder={LANG==='pt'?"Filtrar…":"Filter..."} autoFocus style={{width:"100%",background:"linear-gradient(160deg, rgba(255,25,67,0.03) 0%, #131316 40%, var(--code-bg) 100%)",border:"1px solid var(--border-active)",borderRadius:14,padding:"0.6rem 0.9rem",color:"var(--text-primary)",fontSize:"var(--text-md)",fontFamily:"'DM Sans',sans-serif",marginBottom:"0.6rem"}}/>}
    {subs.length>2&&<PillRow name={LANG==='pt'?"Grupos de exercícios":"Groups of exercises"} style={{display:"flex",gap:"var(--sp-2)",overflowX:"auto",WebkitOverflowScrolling:"touch",paddingBottom:"var(--sp-3)",marginBottom:"0.45rem"}}>{subs.map(s=><button key={s} {...pillState(sub===s)} onClick={()=>setSub(s)} style={{fontFamily:mono,fontWeight:500,fontSize:"var(--text-xs)",padding:"0.4rem 0.7rem",minHeight:36,borderRadius:14,border:"1px solid "+(sub===s?color:"var(--border)"),background:sub===s?tint:"transparent",color:sub===s?color:"var(--text-muted)",cursor:"pointer",whiteSpace:"nowrap",flexShrink:0}}>{s}</button>)}</PillRow>}
    <div className="lvgrid">{filtered.map((ex,i)=>{const isOpen=exp===i;return <div key={i} style={{background:"linear-gradient(160deg, rgba(255,25,67,0.03) 0%, #131316 40%, var(--code-bg) 100%)",border:"1px solid "+(isOpen?"var(--border-active)":"var(--border)"),borderRadius:14}}><button onClick={()=>setExp(isOpen?null:i)} aria-expanded={isOpen} style={{width:"100%",background:"transparent",border:"none",padding:"var(--sp-5)",cursor:"pointer",textAlign:"left",display:"flex",alignItems:"center",gap:"var(--sp-3)"}}><div style={{width:6,height:6,borderRadius:14,background:color,flexShrink:0,opacity:0.6}}/><span style={{flex:1,fontWeight:700,fontSize:"var(--text-md)",color:isOpen?"var(--text-primary)":"var(--text-secondary)",lineHeight:1.4}}>{ex.name}</span><span style={{fontSize:"var(--text-sm)",color:"var(--text-dim)",transform:isOpen?"rotate(180deg)":"none",transition:"transform 0.15s"}}>▼</span></button>{isOpen&&<div style={{padding:"0 0.9rem 0.9rem"}}><p style={{fontSize:"var(--text-base)",color:"var(--text-secondary)",lineHeight:1.7}}>{ex.desc}</p></div>}</div>})}</div>
    <div style={{textAlign:"center",padding:"0.8rem",color:"var(--text-dim)",fontSize:"var(--text-xs)",fontFamily:mono}}>Wado-Ryū Handbook v75 · AWIKP (EN+PT)<br/><span style={{color:"var(--text-ghost)"}}>{LANG==='pt'?"Projeto criado e desenvolvido por Pedro Canário":"Project created and curated by Pedro Canário"}</span><br/><PrivacyLink/></div>
  </div></div>
}
