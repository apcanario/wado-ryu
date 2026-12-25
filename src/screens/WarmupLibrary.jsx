import React, { useState } from 'react';
import { WARMUP_DATA } from '../content/index.js';
import { mono } from '../parts/fonts.js';
import { LANG } from '../language.js';
import { PageShell } from '../parts/page.jsx';
import { smL, smSec, smPara, smList, smNote } from '../parts/strength.jsx';

export function WarmupLibrary({onMenu,onHome}){
  const [open,setOpen]=useState(null);
  const accent="var(--accent-red)";
  const phases=WARMUP_DATA.phases;
  const meta=WARMUP_DATA.meta||{};
  return <PageShell title={LANG==='pt'?"Aquecimento":"Warm-Up"} subtitle={LANG==='pt'?"Aquecimento estruturado RAMP de 10–15 minutos":"Structured 10–15 minute RAMP warm-up"} accent={accent} onMenu={onMenu} onHome={onHome}>
    <div className="content-card" style={{padding:"0.85rem 0.9rem",marginBottom:"var(--sp-5)",boxShadow:"0 2px 12px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.02)"}}>
      <div style={{fontFamily:mono,fontSize:"var(--text-sm)",fontWeight:700,color:accent,marginBottom:"0.35rem"}}>{LANG==='pt'?"Estrutura RAMP":"RAMP Framework"}{meta.total_duration_minutes?" · "+meta.total_duration_minutes+" min":""}</div>
      {meta.description&&smPara(smL(meta.description))}
      {meta.source_note&&<p style={{fontSize:"var(--text-sm)",color:"var(--text-muted)",lineHeight:1.5,margin:"var(--sp-3) 0 0",fontStyle:"italic"}}>{smL(meta.source_note)}</p>}
    </div>
    {phases.map(function(P){
      var col=accent;
      return <div key={P.id} style={{marginBottom:"1.4rem"}}>
        <div style={{margin:"0.2rem 0 0.7rem",paddingBottom:"var(--sp-3)",borderBottom:"var(--surface-border)"}}>
          <div style={{display:"flex",alignItems:"baseline",gap:"var(--sp-3)"}}>
            <span style={{fontFamily:mono,fontSize:"var(--text-sm)",fontWeight:700,color:col}}>{P.order}</span>
            <span style={{fontFamily:mono,fontSize:"var(--text-lg)",fontWeight:700,color:col}}>{smL(P.name)}</span>
            {P.duration&&<span style={{fontFamily:mono,fontSize:"var(--text-sm)",color:"var(--text-muted)"}}>{smL(P.duration)}</span>}
          </div>
          {P.purpose&&<p style={{fontSize:"var(--text-base)",color:"var(--text-secondary)",lineHeight:1.6,margin:"0.35rem 0 0"}}>{smL(P.purpose)}</p>}
        </div>
        {(P.slots||[]).map(function(S){
          return <div key={S.slot_number} style={{marginBottom:"0.9rem"}}>
            <div style={{display:"flex",alignItems:"baseline",gap:"0.4rem",marginBottom:"0.45rem"}}>
              <span style={{fontFamily:mono,fontSize:"var(--text-sm)",fontWeight:700,color:"var(--accent-aqua)"}}>{smL(S.slot_name)}</span>
              {S.duration&&<span style={{fontFamily:mono,fontSize:"var(--text-xs)",color:"var(--text-muted)"}}>{smL(S.duration)}</span>}
            </div>
            <div className="lib-grid">{(S.options||[]).map(function(o){
              var isOpen=open===o.id;
              var cues=smL(o.coaching_cues)||[];
              var ageNote=smL(o.age_note);
              return <div key={o.id} className="content-card" style={{padding:"var(--sp-4) 0.85rem",boxShadow:"0 2px 12px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.02)"}}>
                <div onClick={function(){setOpen(isOpen?null:o.id);}} style={{cursor:"pointer",display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:"0.6rem"}}>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{fontWeight:700,fontSize:"var(--text-base)",color:"var(--text-primary)",lineHeight:1.3}}>{smL(o.name)}</div>
                    {S.duration&&<div style={{fontFamily:mono,fontSize:"var(--text-sm)",color:"var(--text-muted)",marginTop:"0.2rem"}}>{smL(S.duration)}</div>}
                  </div>
                  <span style={{fontSize:"var(--text-lg)",color:"var(--text-muted)",transform:isOpen?"rotate(180deg)":"none",transition:"transform .2s ease",flexShrink:0}}>⌄</span>
                </div>
                {isOpen&&<div className="line-in" style={{marginTop:"0.7rem",paddingTop:"0.7rem",borderTop:"1px solid #1e1e24"}}>
                  {o.description&&smSec(LANG==='pt'?"DESCRIÇÃO":"DESCRIPTION",col,smPara(smL(o.description)))}
                  {cues&&cues.length>0&&smSec(LANG==='pt'?"INDICAÇÕES TÉCNICAS":"COACHING CUES",col,smList(cues))}
                  {ageNote&&smNote(LANG==='pt'?"NOTA DE IDADE":"AGE NOTE","var(--accent-aqua)","rgba(0,212,232,0.06)","rgba(0,212,232,0.25)",ageNote)}
                </div>}
              </div>;
            })}</div>
          </div>;
        })}
      </div>;
    })}
  </PageShell>;
}
