import React from 'react';
import { HISTORY_PAGES, HISTORY_PAGES_PT, HISTORY_C, HISTORY_C_PT } from '../content/index.js';
import { HISTORY_IMAGES } from '../pictures.js';
import { mono, monoLight } from '../parts/fonts.js';
import { LANG } from '../language.js';
import { ContentHero, SectionTile } from '../parts/cards.jsx';
import { PageShell } from '../parts/page.jsx';

export function HistoryDetailView({id,onMenu,onHome}){
  const page=(LANG==='pt'?HISTORY_PAGES_PT:HISTORY_PAGES).find(h=>h.id===id);
  if(!page) return <PageShell title="Not Found" onMenu={onMenu} onHome={onHome}><p style={{color:"var(--text-muted)"}}>Page not found.</p></PageShell>;
  const C=(LANG==='pt')?HISTORY_C_PT:HISTORY_C;
  return <PageShell accent="var(--accent-orange)" onMenu={onMenu} onHome={onHome}>
    <ContentHero title={page.name} subtitle={page.desc||""} stats={page.dates} accent="var(--accent-orange)"/>
    {(function(){
      var raw=C[id]||"Content not yet available.";
      var isChapter=id==="karate-origins"||id==="karate-schools-japan";
      if(!isChapter){
        return <SectionTile markdownBody={raw}/>;
      }
      var sections=raw.split("\n## ");
      var intro=sections[0];
      var rest=sections.slice(1);
      return <><div style={{marginTop:"0.4rem"}}>{intro && <SectionTile markdownBody={intro}/>}</div>
        <div className="lvgrid" style={{marginTop:"var(--sp-5)"}}>
          {rest.map(function(s,i){
            var nl=s.indexOf("\n");
            var heading=nl<0?s:s.slice(0,nl);
            var body=nl<0?"":s.slice(nl+1).trim();
            return <SectionTile key={i} heading={heading} markdownBody={body}/>;
          })}
        </div></>;
    })()}
    {(HISTORY_IMAGES[id])?<div className="content-card" style={{padding:"var(--sp-5)",marginTop:"0.8rem"}}><div style={{fontFamily:mono,fontWeight:500,fontSize:"var(--text-sm)",color:monoLight,letterSpacing:"0.05em",marginBottom:"var(--sp-4)",textAlign:"center"}}>PORTRAIT</div><img {...HISTORY_IMAGES[id]} alt={page.name+" portrait"} style={{width:"100%",maxWidth:300,borderRadius:14,display:"block",margin:"0 auto"}} /><div style={{fontFamily:mono,fontWeight:500,fontSize:"var(--text-xs)",color:monoLight,marginTop:"var(--sp-3)",textAlign:"center"}}>{id==="joaquim"?"AWIKP":"WIKF Belgium Handbook"}</div></div>:null}
  </PageShell>;
}
