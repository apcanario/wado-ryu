import React from 'react';
import {
  CREDITS_C, CREDITS_C_PT, CREDITS_INTRO, CREDITS_INTRO_PT, CREDITS_LINEAGE, CREDITS_LINEAGE_PT, ACK_INTRO, ACK_INTRO_PT,
} from '../content/index.js';
import { CORNERSTONES_IMAGE } from '../pictures.js';
import { mono } from '../parts/fonts.js';
import { LANG } from '../language.js';
import { PageShell } from '../parts/page.jsx';

export function CreditsView({onMenu,onHome}){
  const C=(LANG==='pt')?CREDITS_C_PT:CREDITS_C;
  const ackIntro=(LANG==='pt')?ACK_INTRO_PT:ACK_INTRO;
  const _isAck=(x)=>["Cornerstones","Pilares","Training Partners","Parceiros de Treino"].includes(x);
  const _pillarsRaw=C.find(c=>c.src==="Cornerstones"||c.src==="Pilares");
  const _pillars=_pillarsRaw?Object.assign({},_pillarsRaw,{image:CORNERSTONES_IMAGE}):null;
  const _partners=C.find(c=>c.src==="Training Partners"||c.src==="Parceiros de Treino");
  const _suzuki={src:"Tatsuo Suzuki (1928–2011)",meta:(LANG==='pt')?"8.º Dan Hanshi · Fundador e Instrutor-Chefe da WIKF":"8th Dan Hanshi · WIKF Founder & Chief Instructor",detail:(LANG==='pt')?"O nosso \"avô\" no karate. Espalhou a arte do Wado-Ryū pela Europa desde 1963 e fundou a WIKF em 1989 para proteger e manter vivos os ensinamentos do mestre Ōtsuka.\n\nO seu livro de 1967, *Karate-Do*, é a fonte dos capítulos **Origens do Karate** e **Karate no Japão**, do princípio **O Que é o Karate?** (Capítulo 1), do princípio **Fundamentos do Karate** (Capítulo 5) e da introdução aos kata.\n\nO DVD Budo Attitude forneceu as demonstrações de formas de kumite e de kata referenciadas ao longo do manual.":"Our grandfather in karate. He spread Wado-Ryū across Europe from 1963 onwards and founded WIKF in 1989 to protect Ōtsuka's authentic teachings.\n\nHis 1967 book *Karate-Do* is the source for the **Origins of Karate** and **Karate in Japan** chapters, the **What is Karate?** principle (Chapter 1), the **Foundations of Karate** principle (Chapter 5), and the kata introduction.\n\nHis Budo Attitude DVD provided the kumite-form and kata demonstrations referenced throughout."};
  const _ack=[_pillars,_partners,_suzuki].filter(Boolean);
  const _credits=C.filter(c=>!_isAck(c.src));
  const card=(c,i)=><div key={i} className="content-card" style={{padding:"var(--sp-5)",marginTop:"0.7rem"}}>
      {c.image&&<img {...c.image} alt={c.src} style={{width:"100%",maxWidth:"100%",display:"block",margin:"0 0 0.8rem"}}/>}
      <div style={{fontFamily:"'DM Sans',sans-serif",fontWeight:700,fontSize:"var(--text-md)",color:"var(--text-primary)"}}>{c.src}</div>
      {c.meta&&<div style={{fontFamily:mono,fontWeight:500,fontSize:"var(--text-sm)",color:"var(--accent-orange)",marginTop:"var(--sp-1)"}}>{c.meta}</div>}
      {(c.detail||"").split("\n\n").map(function(para,j){return <p key={j} style={{fontSize:"var(--text-base)",color:"var(--text-secondary)",lineHeight:1.6,marginTop:j===0?"0.4rem":"0.6rem"}}>{para}</p>;})}
    </div>;
  return <PageShell title={LANG==='pt'?"Créditos e Agradecimentos":"Credits & Acknowledgements"} subtitle={LANG==='pt'?"Fontes do conteúdo deste manual":"Sources for the content in this handbook"} accent="var(--accent-orange)" onMenu={onMenu} onHome={onHome}>
    <h2 style={{fontFamily:"'DM Sans',sans-serif",fontWeight:700,fontSize:"var(--text-xl)",color:"var(--text-primary)",marginTop:"0.8rem"}}>{LANG==='pt'?"Agradecimentos":"Acknowledgements"}</h2>
    <p style={{color:"var(--text-secondary)",fontSize:"var(--text-md)",lineHeight:1.6,marginTop:"var(--sp-3)"}}>{ackIntro}</p>
    {_ack.map(card)}
    <div style={{height:1,background:"var(--border)",margin:"2.4rem 0 0"}}/>
    <h2 style={{fontFamily:"'DM Sans',sans-serif",fontWeight:700,fontSize:"var(--text-xl)",color:"var(--text-primary)",marginTop:"1.6rem"}}>{LANG==='pt'?"Créditos":"Credits"}</h2>
    <p style={{color:"var(--text-secondary)",fontSize:"var(--text-base)",lineHeight:1.7,marginTop:"var(--sp-3)"}}>{LANG==='pt'?CREDITS_INTRO_PT:CREDITS_INTRO}</p>
    {_credits.map(card)}
    <div className="content-card" style={{padding:"var(--sp-5)",marginTop:"0.7rem"}}>
      <p style={{fontSize:"var(--text-base)",color:"var(--text-muted)",lineHeight:1.6}}>{LANG==='pt'?CREDITS_LINEAGE_PT:CREDITS_LINEAGE}</p>
    </div>
  </PageShell>
}
