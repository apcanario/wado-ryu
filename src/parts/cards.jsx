import React from 'react';
import { mono } from './fonts.js';
import { Go } from './link.jsx';

export function ContentHero({title,subtitle,stats,accent}){
  var c=accent||"var(--accent-red)";
  return <div className="subpage-hero">
    <h1>{title}</h1>
    {subtitle&&<p className="subpage-hero-subtitle">{subtitle}</p>}
    {stats&&<div className="subpage-hero-stats">{stats}</div>}
    <div className="hero-divider" style={{height:"1px",background:"linear-gradient(90deg,transparent,"+c+",transparent)",margin:"var(--sp-6) auto 0",maxWidth:"60%"}}/>
  </div>;
}
export function ContentTile({icon,title,subtitle,body,color,to,onNav,gradClass,big,fullWidth}){
  var c=color||"var(--accent-red)";
  var inner=<div style={{position:"relative",zIndex:1,display:"flex",flexDirection:"column",gap:"var(--sp-3)",width:"100%"}}>
    {(icon||title)&&<div className="tile-header">
      {icon&&<span className={"tile-icon"+(big?" tile-icon-big":"")} style={{background:c+"15",color:c}}>{icon}</span>}
      <div style={{display:"flex",flexDirection:"column",flex:1,minWidth:0}}>
        {title&&<span style={{fontFamily:"'DM Sans',sans-serif",fontWeight:700,fontSize:big?"var(--text-lg)":"var(--text-md)",color:"var(--text-primary)",lineHeight:1.2}}>{title}</span>}
        {subtitle&&<span style={{fontFamily:mono,fontWeight:500,fontSize:"var(--text-sm)",color:c,marginTop:"var(--sp-1)"}}>{subtitle}</span>}
      </div>
    </div>}
    {body&&<div style={{fontSize:"var(--text-base)",color:"var(--text-secondary)",lineHeight:1.6}}>{body}</div>}
  </div>;
  var cls="nav-tile "+(big?"nav-tile-big ":"")+(gradClass||"tile-grad-red");
  var wrap=fullWidth?{width:"100%",maxWidth:"100%"}:null;
  return to
    ? <Go className={cls} to={to} onNav={onNav} style={wrap}>{inner}</Go>
    : <div className={cls} style={Object.assign({cursor:"default",textAlign:"left"},wrap||{})}>{inner}</div>;
}
export function SectionTile({heading,markdownBody,accent}){
  var c=accent||"var(--accent-orange)";
  return <div className="content-card" style={{padding:"var(--sp-5)"}}>
    {heading&&<div style={{fontFamily:mono,fontWeight:700,fontSize:"var(--text-sm)",color:c,letterSpacing:"0.04em",marginBottom:"0.6rem",textTransform:"uppercase"}}>{heading}</div>}
    {(markdownBody||"").split("\n\n").map(function(block,i){
      if(block.indexOf("## ")===0) return <h3 key={i} style={{color:"var(--text-primary)",fontSize:"var(--text-lg)",fontWeight:700,marginTop:i===0?"0":"1.2rem",marginBottom:"var(--sp-3)",letterSpacing:"-0.01em"}}>{block.slice(3)}</h3>;
      if(block.indexOf("### ")===0) return <h4 key={i} style={{color:"var(--text-primary)",fontSize:"var(--text-md)",fontWeight:600,marginTop:"0.8rem",marginBottom:"var(--sp-2)"}}>{block.slice(4)}</h4>;
      return <div key={i} style={{marginBottom:"0.6rem"}}>{block.split("\n").map(function(line,j){return <p key={j} style={{color:line.match(/^\d\./)?"var(--text-primary)":"var(--text-secondary)",fontSize:"var(--text-md)",lineHeight:1.7,fontWeight:line.match(/^\d\./)?"600":"400",marginBottom:"var(--sp-2)"}}>{line}</p>;})}</div>;
    })}
  </div>;
}
