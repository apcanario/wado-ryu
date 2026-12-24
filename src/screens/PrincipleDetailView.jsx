import React from 'react';
import { PRINCIPLES_PAGES, PRINCIPLES_PAGES_PT, PRINCIPLES_C, PRINCIPLES_C_PT } from '../content/index.js';
import { LANG } from '../language.js';
import { ContentHero, SectionTile } from '../parts/cards.jsx';
import { PageShell } from '../parts/page.jsx';

export function PrincipleDetailView({id,onMenu,onHome}){
  const page=(LANG==='pt'?PRINCIPLES_PAGES_PT:PRINCIPLES_PAGES).find(p=>p.id===id);
  if(!page) return <PageShell title="Not Found" onMenu={onMenu} onHome={onHome}><p style={{color:"var(--text-muted)"}}>Page not found.</p></PageShell>;
  const C=(LANG==='pt')?PRINCIPLES_C_PT:PRINCIPLES_C;
  return <PageShell accent="var(--accent-orange)" onMenu={onMenu} onHome={onHome}>
    <ContentHero title={page.name} subtitle={page.desc} accent="var(--accent-orange)"/>
    {(function(){
      var raw=C[id]||"Content not yet available.";
      if(id==="kihon-foundations"){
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
      }
      if(id==="what-is-karate"){
        var paras=raw.split("\n\n");
        var groups=(LANG==='pt')?[
          {heading:"PR\u00D3LOGO", from:0, to:2},
          {heading:"TAKUAN E A MENTE PURA", from:2, to:4},
          {heading:"A MENTE EM COMBATE", from:4, to:8},
          {heading:"SEM APEGO", from:8, to:paras.length}
        ]:[
          {heading:"PROLOGUE", from:0, to:2},
          {heading:"TAKUAN & THE PURE MIND", from:2, to:4},
          {heading:"MIND IN COMBAT", from:4, to:8},
          {heading:"NO ATTACHMENT", from:8, to:paras.length}
        ];
        return <div className="lvgrid" style={{marginTop:"0.4rem"}}>
          {groups.map(function(g,i){
            var body=paras.slice(g.from,g.to).join("\n\n");
            return <SectionTile key={i} heading={g.heading} markdownBody={body}/>;
          })}
        </div>;
      }
      return <div style={{marginTop:"0.4rem"}}><SectionTile markdownBody={raw}/></div>;
    })()}
  </PageShell>;
}
