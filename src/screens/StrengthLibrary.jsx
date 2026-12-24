import React, { useState } from 'react';
import { STRENGTH_MOBILITY } from '../content/index.js';
import { mono } from '../parts/fonts.js';
import { MI } from '../parts/icon.jsx';
import { PillRow } from '../parts/choice.jsx';
import { LANG } from '../language.js';
import { PageShell } from '../parts/page.jsx';
import { LevelBadge, MetaBadge, FilterLabel, FilterToggle, FilterSummaryPill, ClearAllBtn, ExpandableCard } from '../parts/library.jsx';
import { SM_LEVELS, smL, smPill, SM_ROW, smSec, smPara, smList, smNote, smZoneHeader } from '../parts/strength.jsx';

export function StrengthLibrary({onMenu,onHome}){
  const [lvl,setLvl]=useState('all');
  const [pat,setPat]=useState('all');
  const [open,setOpen]=useState(null);
  const [fOpen,setFOpen]=useState(false);
  const accent="var(--accent-red)";
  const allLbl=LANG==='pt'?"Todos":"All";
  const patterns=STRENGTH_MOBILITY.strength;
  const matchEx=function(e,l){return l==='all'||e.level===l;};
  const exCount=function(l,p){var n=0;patterns.forEach(function(P){if(p!=='all'&&P.pattern_id!==p)return;P.exercises.forEach(function(e){if(matchEx(e,l))n++;});});return n;};
  const shown=patterns.filter(function(P){return pat==='all'||P.pattern_id===pat;});
  const total=exCount(lvl,pat);
  const activeCount=(lvl!=='all'?1:0)+(pat!=='all'?1:0);
  const clearAll=function(){setLvl('all');setPat('all');};
  const patObj=patterns.filter(function(P){return P.pattern_id===pat;})[0]||{};
  const sumPill=function(key,label,color,onClear){return <FilterSummaryPill key={key} label={label} color={color} onClear={onClear}/>;};
  const fBtn=<FilterToggle activeCount={activeCount} isOpen={fOpen} accent={accent} onClick={function(){setFOpen(!fOpen);}}/>;
  return <PageShell title={LANG==='pt'?"Força":"Strength"} subtitle={LANG==='pt'?"13 padrões de movimento · 39 exercícios para karate":"13 movement patterns · 39 karate-specific exercises"} accent={accent} onMenu={onMenu} onHome={onHome}>
    <div style={{position:"sticky",top:48,zIndex:90,background:"var(--bg)",margin:"0 -1rem 0.8rem",padding:"0.6rem var(--sp-5) var(--sp-3)",borderBottom:"var(--surface-border)"}}>
      {fBtn}
      <div className={"lib-filter-panel"+(fOpen?" open":"")} inert={fOpen?undefined:""}>
        <div className="content-card" style={{padding:16,marginTop:"var(--sp-3)",boxShadow:"0 2px 12px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.02)"}}>
          <FilterLabel id="filter-1">{LANG==='pt'?"Nível":"Level"}</FilterLabel>
          <PillRow label="filter-1" style={SM_ROW}>
            {smPill('l-all',allLbl,exCount('all',pat),lvl==='all',accent,function(){setLvl('all');})}
            {Object.keys(SM_LEVELS).map(function(k){return smPill('l-'+k,smL(SM_LEVELS[k].l),exCount(k,pat),lvl===k,SM_LEVELS[k].c,function(){setLvl(lvl===k?'all':k);});})}
          </PillRow>
          <FilterLabel id="filter-2">{LANG==='pt'?"Padrão":"Pattern"}</FilterLabel>
          <PillRow label="filter-2" style={SM_ROW}>
            {smPill('p-all',allLbl,null,pat==='all',accent,function(){setPat('all');})}
            {patterns.map(function(P){return smPill('p-'+P.pattern_id,smL(P.pattern),null,pat===P.pattern_id,"var(--accent-aqua)",function(){setPat(pat===P.pattern_id?'all':P.pattern_id);});})}
          </PillRow>
          <ClearAllBtn onClick={clearAll} color={accent}/>
        </div>
      </div>
      {!fOpen&&activeCount>0&&<div style={{display:"flex",flexWrap:"wrap",gap:"0.4rem",marginTop:"var(--sp-3)"}}>
        {lvl!=='all'&&sumPill('s-lvl',smL(SM_LEVELS[lvl].l),SM_LEVELS[lvl].c,function(){setLvl('all');})}
        {pat!=='all'&&sumPill('s-pat',smL(patObj.pattern),"var(--accent-aqua)",function(){setPat('all');})}
      </div>}
    </div>
    <div style={{fontFamily:mono,fontSize:"var(--text-sm)",color:"var(--text-muted)",margin:"0 0 0.7rem"}}>{total} {LANG==='pt'?(total===1?"exercício":"exercícios"):(total===1?"exercise":"exercises")}</div>
    {total===0&&<div style={{textAlign:"center",padding:"2.5rem var(--sp-5)",color:"var(--text-muted)"}}>
      <div style={{fontSize:"var(--text-2xl)",marginBottom:"var(--sp-3)"}}>{MI({name:"fitness_center",size:60})}</div>
      <div style={{fontFamily:mono,fontSize:"var(--text-base)",fontWeight:700,color:"var(--text-secondary)"}}>{LANG==='pt'?"Nenhum exercício corresponde":"No exercises match"}</div>
    </div>}
    {shown.map(function(P){
      var exs=P.exercises.filter(function(e){return matchEx(e,lvl);});
      if(exs.length===0) return null;
      return <div key={P.pattern_id} style={{marginBottom:"1.2rem"}}>
        {smZoneHeader(smL(P.pattern),smL(P.karate_relevance),(P.muscles_primary||[]).concat(P.muscles_secondary||[]),accent)}
        <div className="lib-grid">{exs.map(function(e,i){
          var lm=SM_LEVELS[e.level]||{};var col=lm.c||accent;
          var key=P.pattern_id+'-'+e.level+'-'+i;var isOpen=open===key;
          var equip=(e.equipment||[]).map(function(q){return smL(q);}).filter(function(x){return x&&x!=='None'&&x!=='Nenhum';});
          var cues=(e.cues||[]).map(function(c){return smL(c);});
          return <ExpandableCard key={key} accentColor={col} isExpanded={isOpen} onToggle={function(){setOpen(isOpen?null:key);}} header={<>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:"0.6rem"}}>
                <div style={{flex:1,minWidth:0}}><div style={{fontWeight:700,fontSize:"var(--text-md)",letterSpacing:"-0.01em",color:"var(--text-primary)",lineHeight:1.3}}>{smL(e.name)}</div></div>
                <span style={{fontSize:"var(--text-lg)",color:"var(--text-muted)",transform:isOpen?"rotate(180deg)":"none",transition:"transform .2s ease",flexShrink:0}}>⌄</span>
              </div>
              <div style={{display:"flex",flexWrap:"wrap",gap:"0.35rem",marginTop:"var(--sp-3)",alignItems:"center"}}>
                {lm.l&&<LevelBadge label={smL(lm.l)} color={col}/>}
                {e.sets_reps&&<MetaBadge>{e.sets_reps}</MetaBadge>}
                {equip.length>0&&<MetaBadge>{equip.join(", ")}</MetaBadge>}
              </div>
</>}>
              {e.description&&smSec(LANG==='pt'?"DESCRIÇÃO":"DESCRIPTION",col,smPara(smL(e.description)))}
              {cues.length>0&&smSec(LANG==='pt'?"INDICAÇÕES":"CUES",col,smList(cues))}
              {e.tempo&&smSec(LANG==='pt'?"TEMPO":"TEMPO",col,smPara(e.tempo))}
              {e.sets_reps&&smSec(LANG==='pt'?"SÉRIES / REPETIÇÕES":"SETS / REPS",col,smPara(e.sets_reps))}
              {e.common_error&&smSec(LANG==='pt'?"ERRO COMUM":"COMMON ERROR",col,smPara(smL(e.common_error)))}
              {e.progression_note&&smSec(LANG==='pt'?"PROGRESSÃO":"PROGRESSION",col,smPara(smL(e.progression_note)))}
              {e.readiness_criteria&&smSec(LANG==='pt'?"CRITÉRIOS DE PRONTIDÃO":"READINESS CRITERIA",col,smPara(smL(e.readiness_criteria)))}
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
