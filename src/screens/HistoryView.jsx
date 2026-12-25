import React from 'react';
import { HISTORY_PAGES, HISTORY_PAGES_PT } from '../content/index.js';
import { mono } from '../parts/fonts.js';
import { MI } from '../parts/icon.jsx';
import { LANG } from '../language.js';
import { ContentHero, ContentTile } from '../parts/cards.jsx';
import { PageShell, SecLabel } from '../parts/page.jsx';

function LineageConnector({color}){
  var c=color||"var(--accent-orange)";
  return <div style={{height:32,width:1,borderLeft:"1px solid "+c,opacity:0.55,margin:"0 auto"}}/>;
}
export function HistoryView({onNav,onMenu,onHome}){
  var pages=(LANG==='pt'?HISTORY_PAGES_PT:HISTORY_PAGES);
  var find=function(id){return pages.find(function(h){return h.id===id;});};
  var to=function(id){return {type:"historyDetail",id:id};};
  var origins=find("karate-origins"),japan=find("karate-schools-japan"),otsuka=find("otsuka"),suzuki=find("suzuki"),wikf=find("wikf"),joaquim=find("joaquim"),awikp=find("awikp");
  var storyLbl=LANG==='pt'?"AS DUAS HIST\u00d3RIAS":"THE TWO HISTORIES";
  var lineageLbl=LANG==='pt'?"LINHAGEM":"LINEAGE";
  var wicksNote=LANG==='pt'?"\u21B3 Jon Wicks foi nomeado Instrutor-Chefe Mundial em 2009.":"\u21B3 Appointed Jon Wicks as World Chief Instructor in 2009.";
  var tileLineage=function(p,color,grad){return <ContentTile icon={MI({name:p.icon,size:25})} title={p.name} subtitle={p.dates} body={p.desc} color={color} gradClass={grad} to={to(p.id)} onNav={onNav}/>;};
  return <PageShell accent="var(--accent-orange)" onMenu={onMenu} onHome={onHome}>
    <ContentHero
      title={LANG==='pt'?"Hist\u00f3ria e Linhagem":"History & Lineage"}
      subtitle={LANG==='pt'?"Do Pankration grego ao dojo em Braga \u2014 duas hist\u00f3rias e uma linhagem.":"From Greek Pankration to a dojo in Braga \u2014 two histories and one lineage."}
      stats={LANG==='pt'?"2 cap\u00edtulos \u00b7 5 marcos \u00b7 1 linhagem":"2 chapters \u00b7 5 tiles \u00b7 1 lineage"}
      accent="var(--accent-orange)"
    />
    <SecLabel>{storyLbl}</SecLabel>
    <div className="home-2" style={{marginBottom:"var(--sp-6)"}}>
      <ContentTile icon={MI({name:origins.icon,size:25})} title={origins.name} subtitle={origins.dates} body={origins.desc} color="var(--accent-gold)" gradClass="tile-grad-gold-red" to={to("karate-origins")} onNav={onNav} big/>
      <ContentTile icon={MI({name:japan.icon,size:25})} title={japan.name} subtitle={japan.dates} body={japan.desc} color="var(--accent-aqua)" gradClass="tile-grad-aqua-gold" to={to("karate-schools-japan")} onNav={onNav} big/>
    </div>
    <SecLabel>{lineageLbl}</SecLabel>
    <div style={{maxWidth:720,margin:"0 auto"}}>
      <div style={{maxWidth:480,margin:"0 auto"}}>{tileLineage(otsuka,"var(--accent-gold)","tile-grad-gold")}</div>
      <LineageConnector/>
      <div style={{maxWidth:480,margin:"0 auto"}}>
        <ContentTile
          icon={MI({name:suzuki.icon,size:25})}
          title={suzuki.name}
          subtitle={suzuki.dates}
          body={<><div>{suzuki.desc}</div><div style={{color:"var(--accent-teal)",fontFamily:mono,fontSize:"var(--text-sm)",fontWeight:500,marginTop:"0.4rem"}}>{wicksNote}</div></>}
          color="var(--accent-orange)"
          gradClass="tile-grad-gold-aqua"
          to={to("suzuki")} onNav={onNav}
        />
      </div>
      <LineageConnector/>
      {tileLineage(wikf,"var(--accent-aqua)","tile-grad-aqua")}
      <LineageConnector/>
      <div style={{maxWidth:480,margin:"0 auto"}}>{tileLineage(joaquim,"var(--accent-orange)","tile-grad-gold-red")}</div>
      <LineageConnector color="var(--accent-red)"/>
      <div style={{maxWidth:480,margin:"0 auto"}}>{tileLineage(awikp,"var(--accent-red)","tile-grad-red")}</div>
    </div>
  </PageShell>;
}
