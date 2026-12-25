// The filters and the cards that open, for the libraries of drills and exercises.
import React from 'react';
import { mono } from './fonts.js';
import { MI } from './icon.jsx';
import { LANG } from '../language.js';
import { pillState } from './choice.jsx';

/* ===== Shared library primitives (v55) ===== */

export function LevelBadge({label,color}){
  return <span style={{fontFamily:mono,fontSize:"var(--text-xs)",fontWeight:700,color:color,background:color+"15",border:"none",borderRadius:4,padding:"2px 6px"}}>{label}</span>;
}
export function MetaBadge({children}){
  return <span style={{fontFamily:mono,fontSize:"var(--text-xs)",fontWeight:700,color:"var(--text-secondary)",background:"rgba(255,255,255,0.04)",border:"none",borderRadius:4,padding:"2px 6px"}}>{children}</span>;
}
const LIB_FILTER_PILL_STYLE=function(active,color){return {height:44,padding:"0 14px",fontSize:"var(--text-sm)",borderRadius:18,border:"1px solid "+(active?color:"var(--text-floor)"),background:active?color:"var(--border)",color:active?"var(--bg)":"var(--text-secondary)",fontWeight:active?700:500,whiteSpace:"nowrap",cursor:"pointer",fontFamily:mono,flexShrink:0,display:"inline-flex",alignItems:"center",gap:6,lineHeight:1};};
export const LIB_FILTER_ROW_STYLE={display:"flex",gap:"0.4rem",overflowX:"auto",paddingBottom:"0.45rem",WebkitOverflowScrolling:"touch"};
export function FilterPill({pillKey,label,count,active,color,onClick}){
  return <button key={pillKey} {...pillState(active)} onClick={onClick} style={LIB_FILTER_PILL_STYLE(active,color)}><span>{label}</span>{count!=null&&<span style={{fontSize:"var(--text-sm)",opacity:0.85}}>{count}</span>}</button>;
}
export function FilterLabel({id,children}){
  return <div id={id} style={{fontSize:"var(--text-sm)",textTransform:"uppercase",letterSpacing:"0.05em",color:"var(--text-muted)",fontFamily:mono,fontWeight:700,margin:"0.55rem 0 var(--sp-2)"}}>{children}</div>;
}
export function FilterToggle({activeCount,isOpen,onClick,accent}){
  return <button className="line-edge" onClick={onClick} aria-expanded={!!isOpen} style={{height:44,padding:"0 16px",display:"inline-flex",alignItems:"center",gap:8,background:"var(--border)",border:"1px solid #2a2a32",borderRadius:20,color:"var(--text-primary)",fontFamily:mono,fontSize:"var(--text-base)",fontWeight:700,cursor:"pointer"}}><span style={{fontSize:"var(--text-base)"}}>{MI({name:"tune",size:20})}</span><span>{LANG==='pt'?"Filtros":"Filters"}</span>{activeCount>0&&<span style={{background:accent,color:"var(--bg)",borderRadius:10,minWidth:18,height:18,padding:"0 5px",fontSize:"var(--text-sm)",fontWeight:700,display:"inline-flex",alignItems:"center",justifyContent:"center"}}>{activeCount}</span>}<span style={{fontSize:"var(--text-base)",color:"var(--text-muted)",transform:isOpen?"rotate(180deg)":"none",transition:"transform .2s ease"}}>⌄</span></button>;
}
export function FilterSummaryPill({label,color,onClear}){
  return <span style={{minHeight:32,display:"inline-flex",alignItems:"center",gap:6,background:"var(--border)",borderRadius:6,padding:"0 6px",fontSize:"var(--text-sm)",fontFamily:mono,color:"var(--text-secondary)",whiteSpace:"nowrap"}}><span>{label}</span><button onClick={onClear} aria-label={(LANG==='pt'?"Retirar filtro: ":"Remove filter: ")+label} style={{background:"none",border:"none",color:"var(--text-muted)",cursor:"pointer",fontSize:"var(--text-sm)",lineHeight:1,padding:"0 2px"}}>✕</button></span>;
}
export function ClearAllBtn({onClick,color}){
  return <div style={{textAlign:"right",marginTop:"0.4rem"}}><button onClick={onClick} style={{background:"none",border:"none",color:color,fontFamily:mono,fontSize:"var(--text-sm)",cursor:"pointer",textDecoration:"underline",padding:0}}>{LANG==='pt'?"Limpar tudo":"Clear all"}</button></div>;
}
export function ExpandableCard({accentColor,isExpanded,onToggle,header,children}){
  return <div style={{background:"linear-gradient(160deg, rgba(255,25,67,0.03) 0%, #131316 40%, var(--code-bg) 100%)",borderRadius:14,border:"1px solid rgba(255,255,255,0.04)",boxShadow:"0 2px 12px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.02)",padding:"0.85rem 0.9rem"}}>
    <div onClick={onToggle} style={{cursor:"pointer"}}>{header}</div>
    {isExpanded&&<div className="line-open" style={{marginTop:"var(--sp-4)",paddingTop:"var(--sp-4)",borderTop:"1px solid transparent",borderImage:"linear-gradient(90deg, transparent, #2a2a32, transparent) 1"}}>{children}</div>}
  </div>;
}
