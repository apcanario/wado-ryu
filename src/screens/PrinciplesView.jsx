import React from 'react';
import { PRINCIPLES_PAGES, PRINCIPLES_PAGES_PT } from '../content/index.js';
import { MI } from '../parts/icon.jsx';
import { LANG } from '../language.js';
import { ContentHero, ContentTile } from '../parts/cards.jsx';
import { PageShell, SecLabel } from '../parts/page.jsx';

export function PrinciplesView({onNav,onMenu,onHome}){
  var pages=(LANG==='pt'?PRINCIPLES_PAGES_PT:PRINCIPLES_PAGES);
  var find=function(id){return pages.find(function(p){return p.id===id;});};
  var to=function(id){return {type:"principleDetail",id:id};};
  var what=find("what-is-karate"), foundations=find("kihon-foundations");
  var rest=pages.filter(function(p){return p.id!=="what-is-karate" && p.id!=="kihon-foundations";});
  var suzukiLbl=LANG==='pt'?"DE SUZUKI \u00B7 KARATE-DO 1967":"FROM SUZUKI \u00B7 KARATE-DO 1967";
  var coreLbl=LANG==='pt'?"PRINC\u00CDPIOS WADO-RY\u016A":"WADO-RY\u016A PRINCIPLES";
  return <PageShell accent="var(--accent-orange)" onMenu={onMenu} onHome={onHome}>
    <ContentHero
      title={LANG==='pt'?"Princ\u00EDpios e Filosofia":"Principles & Philosophy"}
      subtitle={LANG==='pt'?"O fundamento filos\u00F3fico do Wado-Ryū":"The philosophical foundation of Wado-Ryū"}
      stats={LANG==='pt'?"11 princ\u00EDpios \u00B7 2 de Suzuki, 1967":"11 principles \u00B7 2 from Suzuki, 1967"}
      accent="var(--accent-orange)"
    />
    <SecLabel>{suzukiLbl}</SecLabel>
    <div className="home-2" style={{marginBottom:"var(--sp-6)"}}>
      <ContentTile icon={MI({name:what.icon,size:25})} title={what.name} body={what.desc} color="var(--accent-gold)" gradClass="tile-grad-gold-red" to={to("what-is-karate")} onNav={onNav} big/>
      <ContentTile icon={MI({name:foundations.icon,size:25})} title={foundations.name} body={foundations.desc} color="var(--accent-orange)" gradClass="tile-grad-red-gold" to={to("kihon-foundations")} onNav={onNav} big/>
    </div>
    <SecLabel>{coreLbl}</SecLabel>
    <div className="lvgrid">
      {rest.map(function(p){return <ContentTile key={p.id} icon={MI({name:p.icon,size:25})} title={p.name} body={p.desc} color="var(--accent-aqua)" gradClass="tile-grad-aqua" to={to(p.id)} onNav={onNav}/>;})}
    </div>
  </PageShell>;
}
