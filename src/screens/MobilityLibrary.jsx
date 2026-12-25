import React, { useState } from 'react';
import { STRENGTH_MOBILITY } from '../content/index.js';
import { mono } from '../parts/fonts.js';
import { MI } from '../parts/icon.jsx';
import { PillRow } from '../parts/choice.jsx';
import { LANG } from '../language.js';
import { PageShell } from '../parts/page.jsx';
import { LevelBadge, MetaBadge, FilterLabel, FilterToggle, FilterSummaryPill, ClearAllBtn, ExpandableCard } from '../parts/library.jsx';
import { SM_LEVELS, smL, smPill, SM_ROW, smSec, smPara, smList, smNote, smZoneHeader } from '../parts/strength.jsx';

export function MobilityLibrary({onMenu,onHome}){
  const [lvl,setLvl]=useState('all');
  const [zone,setZone]=useState('all');
  const [open,setOpen]=useState(null);
  const [fOpen,setFOpen]=useState(false);
  const [hsOpen,setHsOpen]=useState(false);
  const accent="var(--accent-red)";
  const allLbl=LANG==='pt'?"Todos":"All";
  const zones=STRENGTH_MOBILITY.flexibility;
  const hotspots=STRENGTH_MOBILITY.injury_hotspots||[];
  const matchEx=function(e,l){return l==='all'||e.level===l;};
  const exCount=function(l,z){var n=0;zones.forEach(function(Z){if(z!=='all'&&Z.zone_id!==z)return;Z.exercises.forEach(function(e){if(matchEx(e,l))n++;});});return n;};
  const shown=zones.filter(function(Z){return zone==='all'||Z.zone_id===zone;});
  const total=exCount(lvl,zone);
  const activeCount=(lvl!=='all'?1:0)+(zone!=='all'?1:0);
  const clearAll=function(){setLvl('all');setZone('all');};
  const zoneObj=zones.filter(function(Z){return Z.zone_id===zone;})[0]||{};
  const sumPill=function(key,label,color,onClear){return <FilterSummaryPill key={key} label={label} color={color} onClear={onClear}/>;};
  const fBtn=<FilterToggle activeCount={activeCount} isOpen={fOpen} accent={accent} onClick={function(){setFOpen(!fOpen);}}/>;
  return <PageShell title={LANG==='pt'?"Mobilidade":"Mobility"} subtitle={LANG==='pt'?"10 zonas corporais · 30 exercícios de flexibilidade":"10 body zones · 30 flexibility exercises"} accent={accent} onMenu={onMenu} onHome={onHome}>
    <div style={{position:"sticky",top:48,zIndex:90,background:"var(--bg)",margin:"0 -1rem 0.8rem",padding:"0.6rem var(--sp-5) var(--sp-3)",borderBottom:"var(--surface-border)"}}>
      {fBtn}
      <div className={"lib-filter-panel"+(fOpen?" open":"")} inert={fOpen?undefined:""}>
        <div className="content-card" style={{padding:16,marginTop:"var(--sp-3)",boxShadow:"0 2px 12px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.02)"}}>
          <FilterLabel id="filter-1">{LANG==='pt'?"Nível":"Level"}</FilterLabel>
          <PillRow label="filter-1" style={SM_ROW}>
            {smPill('l-all',allLbl,exCount('all',zone),lvl==='all',accent,function(){setLvl('all');})}
            {Object.keys(SM_LEVELS).map(function(k){return smPill('l-'+k,smL(SM_LEVELS[k].l),exCount(k,zone),lvl===k,SM_LEVELS[k].c,function(){setLvl(lvl===k?'all':k);});})}
          </PillRow>
          <FilterLabel id="filter-2">{LANG==='pt'?"Zona":"Zone"}</FilterLabel>
          <PillRow label="filter-2" style={SM_ROW}>
            {smPill('z-all',allLbl,null,zone==='all',accent,function(){setZone('all');})}
            {zones.map(function(Z){return smPill('z-'+Z.zone_id,smL(Z.zone),null,zone===Z.zone_id,"var(--accent-aqua)",function(){setZone(zone===Z.zone_id?'all':Z.zone_id);});})}
          </PillRow>
          <ClearAllBtn onClick={clearAll} color={accent}/>
        </div>
      </div>
      {!fOpen&&activeCount>0&&<div style={{display:"flex",flexWrap:"wrap",gap:"0.4rem",marginTop:"var(--sp-3)"}}>
        {lvl!=='all'&&sumPill('s-lvl',smL(SM_LEVELS[lvl].l),SM_LEVELS[lvl].c,function(){setLvl('all');})}
        {zone!=='all'&&sumPill('s-zone',smL(zoneObj.zone),"var(--accent-aqua)",function(){setZone('all');})}
      </div>}
    </div>
    {hotspots.length>0&&<div className="content-card" style={{marginBottom:"var(--sp-5)"}}>
      <div onClick={function(){setHsOpen(!hsOpen);}} style={{cursor:"pointer",display:"flex",justifyContent:"space-between",alignItems:"center",padding:"var(--sp-4) 0.9rem"}}>
        <div style={{fontFamily:mono,fontSize:"var(--text-sm)",fontWeight:700,color:"var(--accent-gold)"}}>{MI({name:"warning",size:20})} {LANG==='pt'?"Zonas de Risco de Lesão":"Injury Hotspots"}</div>
        <span style={{fontSize:"var(--text-lg)",color:"var(--text-muted)",transform:hsOpen?"rotate(180deg)":"none",transition:"transform .2s ease"}}>⌄</span>
      </div>
      {hsOpen&&<div style={{padding:"0 0.9rem 0.85rem"}}>
        {hotspots.map(function(h,i){return <div key={i} className="line-in" style={{paddingTop:"0.7rem",marginTop:"0.7rem",borderTop:"1px solid #1e1e24"}}>
          <div style={{fontWeight:700,fontSize:"var(--text-base)",color:"var(--text-primary)",marginBottom:"0.25rem"}}>{smL(h.zone)}</div>
          {h.prevalence&&smSec(LANG==='pt'?"PREVALÊNCIA":"PREVALENCE","var(--accent-gold)",smPara(smL(h.prevalence)))}
          {h.mechanism&&smSec(LANG==='pt'?"MECANISMO":"MECHANISM","var(--accent-gold)",smPara(smL(h.mechanism)))}
        </div>;})}
      </div>}
    </div>}
    <div style={{fontFamily:mono,fontSize:"var(--text-sm)",color:"var(--text-muted)",margin:"0 0 0.7rem"}}>{total} {LANG==='pt'?(total===1?"exercício":"exercícios"):(total===1?"exercise":"exercises")}</div>
    {total===0&&<div style={{textAlign:"center",padding:"2.5rem var(--sp-5)",color:"var(--text-muted)"}}>
      <div style={{fontSize:"var(--text-2xl)",marginBottom:"var(--sp-3)"}}>{MI({name:"self_improvement",size:60})}</div>
      <div style={{fontFamily:mono,fontSize:"var(--text-base)",fontWeight:700,color:"var(--text-secondary)"}}>{LANG==='pt'?"Nenhum exercício corresponde":"No exercises match"}</div>
    </div>}
    {shown.map(function(Z){
      var exs=Z.exercises.filter(function(e){return matchEx(e,lvl);});
      if(exs.length===0) return null;
      return <div key={Z.zone_id} style={{marginBottom:"1.2rem"}}>
        {smZoneHeader(smL(Z.zone),smL(Z.karate_relevance),Z.muscles_target,accent)}
        {Z.pre_training_caution&&smNote(LANG==='pt'?"CAUTELA PRÉ-TREINO":"PRE-TRAINING CAUTION","var(--accent-aqua)","rgba(0,212,232,0.06)","rgba(0,212,232,0.25)",smL(Z.pre_training_caution))}
        <div className="lib-grid">{exs.map(function(e,i){
          var lm=SM_LEVELS[e.level]||{};var col=lm.c||accent;
          var key=Z.zone_id+'-'+e.level+'-'+i;var isOpen=open===key;
          var equip=(e.equipment||[]).map(function(q){return smL(q);}).filter(function(x){return x&&x!=='None'&&x!=='Nenhum';});
          var cues=(e.cues||[]).map(function(c){return smL(c);});
          return <ExpandableCard key={key} accentColor={col} isExpanded={isOpen} onToggle={function(){setOpen(isOpen?null:key);}} header={<>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:"0.6rem"}}>
                <div style={{flex:1,minWidth:0}}><div style={{fontWeight:700,fontSize:"var(--text-md)",letterSpacing:"-0.01em",color:"var(--text-primary)",lineHeight:1.3}}>{smL(e.name)}</div></div>
                <span style={{fontSize:"var(--text-lg)",color:"var(--text-muted)",transform:isOpen?"rotate(180deg)":"none",transition:"transform .2s ease",flexShrink:0}}>⌄</span>
              </div>
              <div style={{display:"flex",flexWrap:"wrap",gap:"0.35rem",marginTop:"var(--sp-3)",alignItems:"center"}}>
                {lm.l&&<LevelBadge label={smL(lm.l)} color={col}/>}
                {e.hold_or_reps&&<MetaBadge>{e.hold_or_reps}</MetaBadge>}
                {equip.length>0&&<MetaBadge>{equip.join(", ")}</MetaBadge>}
              </div>
</>}>
              {e.description&&smSec(LANG==='pt'?"DESCRIÇÃO":"DESCRIPTION",col,smPara(smL(e.description)))}
              {cues.length>0&&smSec(LANG==='pt'?"INDICAÇÕES":"CUES",col,smList(cues))}
              {e.hold_or_reps&&smSec(LANG==='pt'?"DURAÇÃO / REPETIÇÕES":"HOLD / REPS",col,smPara(e.hold_or_reps))}
              {e.common_error&&smSec(LANG==='pt'?"ERRO COMUM":"COMMON ERROR",col,smPara(smL(e.common_error)))}
              {e.no_bar_alternative&&smSec(LANG==='pt'?"ALTERNATIVA SEM BARRA":"NO-BAR ALTERNATIVE",col,smPara(smL(e.no_bar_alternative)))}
              {(e.min_age!=null)&&smSec(LANG==='pt'?"IDADE MÍNIMA":"MINIMUM AGE",col,smPara((LANG==='pt'?"A partir dos ":"From age ")+e.min_age))}
              {e.contraindications&&smNote(LANG==='pt'?"CONTRAINDICAÇÕES":"CONTRAINDICATIONS","var(--belt-red-ink)","rgba(255,25,67,0.06)","rgba(255,25,67,0.25)",smL(e.contraindications))}
              {e.masters_note&&smNote(LANG==='pt'?"NOTA PARA MASTERS":"MASTERS NOTE","var(--accent-gold)","rgba(212,175,55,0.06)","rgba(212,175,55,0.25)",smL(e.masters_note))}
          </ExpandableCard>;
        })}</div>
      </div>;
    })}
  </PageShell>;
}
