import React, { useState } from 'react';
import { KUMITE_DRILLS } from '../content/index.js';
import { ink } from '../parts/grade.js';
import { mono } from '../parts/fonts.js';
import { MI } from '../parts/icon.jsx';
import { FoldSign } from '../parts/fold.jsx';
import { PillRow } from '../parts/choice.jsx';
import { LANG } from '../language.js';
import { PageShell } from '../parts/page.jsx';
import { LIB_FILTER_ROW_STYLE, FilterPill, FilterLabel, FilterToggle, FilterSummaryPill, ClearAllBtn, ExpandableCard } from '../parts/library.jsx';

export function KumiteDrillsLibrary({onMenu,onHome}){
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
      <div className={"lib-filter-panel"+(fOpen?" open":"")} inert={fOpen?undefined:""}>
        <div className="content-card" style={{padding:16,marginTop:"var(--sp-3)",boxShadow:"0 2px 12px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.02)"}}>
          <FilterLabel id="filter-1">{LANG==='pt'?"Categoria":"Category"}</FilterLabel>
          <PillRow label="filter-1" style={rowStyle}>
            {pill('c-all',allLbl,cnt({cat:'all'}),cat==='all',accent,function(){setCat('all');})}
            {cats.map(function(c){return pill('c-'+c.id,L(c.name),cnt({cat:c.id}),cat===c.id,ink(c.color),function(){setCat(cat===c.id?'all':c.id);});})}
          </PillRow>
          <FilterLabel id="filter-2">{LANG==='pt'?"Nível":"Level"}</FilterLabel>
          <PillRow label="filter-2" style={rowStyle}>
            {pill('l-all',allLbl,cnt({lvl:'all'}),lvl==='all',accent,function(){setLvl('all');})}
            {Object.keys(levels).map(function(k){return pill('l-'+k,L(levels[k].label),cnt({lvl:k}),lvl===k,ink(levels[k].color),function(){setLvl(lvl===k?'all':k);});})}
          </PillRow>
          <FilterLabel id="filter-3">{LANG==='pt'?"Formato":"Format"}</FilterLabel>
          <PillRow label="filter-3" style={rowStyle}>
            {pill('f-all',allLbl,cnt({fmt:'all'}),fmt==='all',accent,function(){setFmt('all');})}
            {Object.keys(formats).map(function(k){return pill('f-'+k,L(formats[k].label),cnt({fmt:k}),fmt===k,"var(--accent-aqua)",function(){setFmt(fmt===k?'all':k);});})}
          </PillRow>
          <ClearAllBtn onClick={clearAll} color={accent}/>
        </div>
      </div>
      {!fOpen&&activeCount>0&&<div style={{display:"flex",flexWrap:"wrap",gap:"0.4rem",marginTop:"var(--sp-3)"}}>
        {cat!=='all'&&sumPill('s-cat',L((catMap[cat]||{}).name),ink((catMap[cat]||{}).color)||accent,function(){setCat('all');})}
        {lvl!=='all'&&sumPill('s-lvl',L(levels[lvl].label),ink(levels[lvl].color),function(){setLvl('all');})}
        {fmt!=='all'&&sumPill('s-fmt',L(formats[fmt].label),"var(--accent-aqua)",function(){setFmt('all');})}
      </div>}
      {tag&&<div style={{display:"flex",alignItems:"center",gap:"0.4rem",marginTop:"0.4rem"}}>
        <span style={{fontSize:"var(--text-sm)",color:"var(--text-muted)",fontFamily:mono}}>{LANG==='pt'?"Etiqueta:":"Tag:"}</span>
        <button onClick={function(){setTag(null);}} aria-label={(LANG==='pt'?"Retirar etiqueta: ":"Remove tag: ")+tag} style={{fontSize:"var(--text-sm)",fontFamily:mono,padding:"3px 9px",borderRadius:12,border:"1px solid var(--accent-red)",background:"var(--accent-red)",color:"var(--bg)",fontWeight:700,cursor:"pointer"}}>{tag} ✕</button>
      </div>}
    </div>
    <div style={{fontFamily:mono,fontSize:"var(--text-sm)",color:"var(--text-muted)",margin:"0 0 0.7rem"}}>{drills.length} {LANG==='pt'?(drills.length===1?"exercício":"exercícios"):(drills.length===1?"drill":"drills")}</div>
    {drills.length===0&&<div style={{textAlign:"center",padding:"2.5rem var(--sp-5)",color:"var(--text-muted)"}}>
      <div style={{fontSize:"var(--text-2xl)",marginBottom:"var(--sp-3)"}}>{MI({name:"dry_cleaning",size:60})}</div>
      <div style={{fontFamily:mono,fontSize:"var(--text-base)",fontWeight:700,color:"var(--text-secondary)"}}>{LANG==='pt'?"Nenhum exercício corresponde":"No drills match"}</div>
      <div style={{fontSize:"var(--text-sm)",marginTop:"var(--sp-2)"}}>{LANG==='pt'?"Ajusta ou limpa os filtros acima.":"Adjust or clear the filters above."}</div>
    </div>}
    <div className="lib-grid">{drills.map(function(d){
      var c=catMap[d.category]||{};var col=ink(c.color)||accent;
      var lev=levels[d.level]||{};var fm=formats[d.format]||{};
      var isOpen=open===d.id;
      var dtags=(d.tags&&(d.tags[LANG]||d.tags.en))||[];
      var equip=(d.equipment&&(d.equipment[LANG]||d.equipment.en))||[];
      var sec=function(title,body){return <div style={{marginBottom:"0.7rem"}}><div style={{fontFamily:mono,fontSize:"var(--text-xs)",fontWeight:700,letterSpacing:"0.04em",color:col,marginBottom:"var(--sp-2)"}}>{title}</div>{body}</div>;};
      return <ExpandableCard key={d.id} accentColor={col} isExpanded={isOpen} onToggle={function(){setOpen(isOpen?null:d.id);}} header={<>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:"0.6rem"}}>
            <div style={{flex:1,minWidth:0}}>
              <div id={"fold-"+d.id} style={{fontWeight:700,fontSize:"var(--text-md)",letterSpacing:"-0.01em",color:"var(--text-primary)",lineHeight:1.3}}>{L(d.name)}</div>
              {d.japanese_term&&<div style={{fontFamily:mono,fontSize:"var(--text-sm)",color:col,marginTop:"var(--sp-1)"}}>{d.japanese_term}</div>}
            </div>
            <FoldSign open={isOpen} title={"fold-"+d.id} style={{flexShrink:0}}/>
          </div>
          {dtags.length>0&&<div style={{display:"flex",flexWrap:"wrap",gap:"var(--sp-2)",marginTop:"0.45rem"}}>
            {dtags.map(function(t,i){return <button key={i} aria-pressed={tag===t} onClick={function(e){e.stopPropagation();setTag(tag===t?null:t);}} style={{fontSize:"var(--text-xs)",fontFamily:"'DM Sans',sans-serif",padding:"4px 10px",minHeight:28,borderRadius:4,border:"none",background:tag===t?col:"rgba(255,255,255,0.03)",color:tag===t?"var(--bg)":"var(--text-muted)",cursor:"pointer",fontWeight:tag===t?700:500}}>{t}</button>;})}
          </div>}
          <div style={{display:"flex",flexWrap:"wrap",gap:"0.35rem",marginTop:"var(--sp-3)",alignItems:"center"}}>
            {d.scoring_value&&<span style={{fontFamily:mono,fontSize:"var(--text-xs)",fontWeight:700,color:"var(--accent-gold)",background:"rgba(233,196,106,0.08)",border:"none",borderRadius:4,padding:"2px 6px"}}>{d.scoring_value}</span>}
            {lev.label&&<span style={{fontFamily:mono,fontSize:"var(--text-xs)",fontWeight:700,color:ink(lev.color),background:lev.color+"15",border:"none",borderRadius:4,padding:"2px 6px"}}>{L(lev.label)}</span>}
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
