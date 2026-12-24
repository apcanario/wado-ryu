// What the three libraries of Strength and Mobility share.
import React from 'react';
import { mono } from './fonts.js';
import { LANG } from '../language.js';
import { pillState } from './choice.jsx';

export var SM_LEVELS={foundation:{c:"var(--accent-teal)",l:{en:"Foundation",pt:"Fundação"}},performance:{c:"var(--accent-orange)",l:{en:"Performance",pt:"Desempenho"}},competition:{c:"var(--belt-red-ink)",l:{en:"Competition",pt:"Competição"}}};
export function smL(s){return (s&&typeof s==='object'&&!Array.isArray(s))?(s[LANG]!==undefined?s[LANG]:s.en):s;}
function smPillStyle(active,color){return {height:44,padding:"0 14px",fontSize:"var(--text-sm)",borderRadius:18,border:"1px solid "+(active?color:"var(--text-floor)"),background:active?color:"var(--border)",color:active?"var(--bg)":"var(--text-secondary)",fontWeight:active?700:500,whiteSpace:"nowrap",cursor:"pointer",fontFamily:mono,flexShrink:0,display:"inline-flex",alignItems:"center",gap:6,lineHeight:1};}
export function smPill(key,label,count,active,color,onClick){return <button key={key} {...pillState(active)} onClick={onClick} style={smPillStyle(active,color)}><span>{label}</span>{count!=null&&<span style={{fontSize:"var(--text-sm)",opacity:0.85}}>{count}</span>}</button>;}
export var SM_ROW={display:"flex",gap:"0.4rem",overflowX:"auto",paddingBottom:"0.45rem",WebkitOverflowScrolling:"touch"};
export function smSec(title,col,body){return <div style={{marginBottom:"0.7rem"}}><div style={{fontFamily:mono,fontSize:"var(--text-xs)",fontWeight:700,letterSpacing:"0.04em",color:col,marginBottom:"var(--sp-2)"}}>{title}</div>{body}</div>;}
export function smPara(t){return <p style={{fontSize:"var(--text-base)",color:"var(--text-secondary)",lineHeight:1.6,margin:0}}>{t}</p>;}
export function smList(arr){return <ul style={{margin:0,paddingLeft:"1.1rem",display:"flex",flexDirection:"column",gap:"var(--sp-2)"}}>{arr.map(function(x,i){return <li key={i} style={{fontSize:"var(--text-base)",color:"var(--text-secondary)",lineHeight:1.5}}>{x}</li>;})}</ul>;}
export function smNote(title,col,bg,brd,body){return <div style={{marginTop:"0.2rem",marginBottom:"0.6rem",background:bg,border:"1px solid "+brd,borderRadius:8,padding:"0.6rem 0.7rem"}}><div style={{fontFamily:mono,fontSize:"var(--text-xs)",fontWeight:700,letterSpacing:"0.04em",color:col,marginBottom:"var(--sp-2)"}}>{title}</div>{Array.isArray(body)?smList(body.map(smL)):<p style={{fontSize:"var(--text-base)",color:"var(--text-secondary)",lineHeight:1.6,margin:0}}>{body}</p>}</div>;}
export function smZoneHeader(name,relevance,muscles,accent){return <div style={{margin:"0.2rem 0 0.7rem",paddingBottom:"var(--sp-3)",borderBottom:"var(--surface-border)"}}>
  <div style={{fontFamily:mono,fontSize:"var(--text-lg)",fontWeight:700,color:accent}}>{name}</div>
  {relevance&&<p style={{fontSize:"var(--text-base)",color:"var(--text-secondary)",lineHeight:1.6,margin:"0.35rem 0 0"}}>{relevance}</p>}
  {muscles&&muscles.length>0&&<div style={{display:"flex",flexWrap:"wrap",gap:"var(--sp-2)",marginTop:"0.45rem"}}>{muscles.map(function(m,i){return <span key={i} className="line-edge" style={{fontSize:"var(--text-xs)",fontFamily:mono,padding:"2px 8px",borderRadius:10,border:"1px solid #2a2a30",color:"var(--text-muted)"}}>{smL(m)}</span>;})}</div>}
</div>;}
