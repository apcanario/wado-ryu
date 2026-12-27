import React from 'react';
import { KATA, KATA_VIDEOS } from '../content/index.js';
import { KATA_IMAGES } from '../pictures.js';
import { mono, monoLight } from '../parts/fonts.js';
import { glabel, LANG } from '../language.js';
import { PageShell } from '../parts/page.jsx';
import { gradeColor } from '../parts/grade.js';

export function KataDetailView({id,onMenu,onHome}){
  const k=KATA.find(x=>x.id===id);
  if(!k) return <PageShell title="Not Found" onMenu={onMenu} onHome={onHome}><p style={{color:"var(--text-muted)"}}>Kata not found.</p></PageShell>;
  const photoKey=k.id+"_photo";
  const diagramKey=k.id+"_diagram";
  const embusenKey=k.id+"_embusen";
  const hasImages=(KATA_IMAGES[photoKey]||KATA_IMAGES[diagramKey]);
  const imgStyle={width:"100%",display:"block"};
  const cardStyle={background:"var(--bg-code)",border:"var(--surface-border)",borderRadius:14,overflow:"hidden",marginTop:"0.8rem"};
  const labelStyle={fontFamily:mono,fontSize:"var(--text-xs)",color:monoLight,fontWeight:700,letterSpacing:"0.04em",padding:"0.6rem 0.8rem var(--sp-2)",background:"var(--bg-code)"};
  return <PageShell title={k.name} subtitle={k.jp+" — "+k.series+" kata"} accent={gradeColor(k.grade)} onMenu={onMenu} onHome={onHome}>
    {k.desc && <div className="content-card" style={{padding:"var(--sp-5)",marginTop:"var(--sp-3)"}}>{k.desc.split("\n\n").map((p,i)=>{if(p.startsWith("## ")) return <h3 key={i} style={{color:"var(--text-primary)",fontSize:"var(--text-lg)",fontWeight:700,marginTop:i===0?"0":"var(--sp-5)",marginBottom:"0.4rem"}}>{p.slice(3)}</h3>; return <p key={i} style={{color:"var(--text-secondary)",fontSize:"var(--text-md)",lineHeight:1.7,marginBottom:"0.6rem"}}>{p}</p>;})}</div>}
    <div className="content-card" style={{padding:"var(--sp-5)",marginTop:"var(--sp-3)"}}>
      <div style={{display:"flex",gap:"var(--sp-5)",flexWrap:"wrap"}}>
        <div><span style={{fontSize:"var(--text-sm)",color:monoLight,fontFamily:mono,fontWeight:500}}>EXAM GRADE</span><div style={{fontSize:"var(--text-md)",fontWeight:700,color:gradeColor(k.grade),marginTop:"var(--sp-1)"}}>{glabel(k.grade)}</div></div>
        <div><span style={{fontSize:"var(--text-sm)",color:monoLight,fontFamily:mono,fontWeight:500}}>SERIES</span><div style={{fontSize:"var(--text-md)",fontWeight:700,color:"var(--text-secondary)",marginTop:"var(--sp-1)"}}>{k.series}</div></div>
        <div><span style={{fontSize:"var(--text-sm)",color:monoLight,fontFamily:mono,fontWeight:500}}>NUMBER</span><div style={{fontSize:"var(--text-md)",fontWeight:700,color:"var(--text-secondary)",marginTop:"var(--sp-1)"}}>#{k.num}</div></div>
      </div>
    </div>
    {hasImages?<div>
      {KATA_IMAGES[photoKey]&&<div style={cardStyle}><div style={labelStyle}>PHOTO REFERENCE</div><img {...KATA_IMAGES[photoKey]} alt={k.name+" photo sequence"} style={imgStyle} /></div>}
      {KATA_IMAGES[diagramKey]&&<div style={cardStyle}><div style={labelStyle}>ILLUSTRATED SEQUENCE</div><img {...KATA_IMAGES[diagramKey]} alt={k.name+" illustrated diagram"} style={imgStyle} /></div>}
      {KATA_IMAGES[embusenKey]&&<div style={cardStyle}><div style={labelStyle}>EMBUSEN — FLOOR PATTERN</div><img {...KATA_IMAGES[embusenKey]} alt={k.name+" embusen diagram"} style={imgStyle} /></div>}
      <div className="content-card" style={{textAlign:"center",marginTop:"0.8rem",padding:"var(--sp-3)"}}>
        <p style={{fontSize:"var(--text-sm)",color:monoLight,fontFamily:mono,fontWeight:500}}>Photos: wadokarate.hu · Illustrations: WIKF Belgium Handbook (Stan Weckx, 2020)</p>
      </div>
    </div>:<div className="content-card" style={{padding:"var(--sp-6)",marginTop:"0.8rem",textAlign:"center"}}>
      <div style={{fontSize:"var(--text-3xl)",marginBottom:"var(--sp-4)"}}>{"\ud83d\udcf7"}</div>
      <p style={{color:"var(--text-muted)",fontSize:"var(--text-base)"}}>No photo sequence available for this kata yet.</p>
    </div>}
  {(KATA_VIDEOS[k.id]&&KATA_VIDEOS[k.id].length>0)?<div style={{marginTop:"0.8rem"}}><div style={{display:"flex",alignItems:"center",gap:"var(--sp-3)",marginBottom:"var(--sp-4)"}}><span style={{fontFamily:mono,fontSize:"var(--text-sm)",color:"var(--accent-red)",fontWeight:700,letterSpacing:"0.05em"}}>{LANG==='pt'?'VÍDEO':'VIDEO'}</span><div style={{flex:1,height:1,background:"var(--border)"}}></div></div>{KATA_VIDEOS[k.id].map(v=><div key={v.id} style={cardStyle}><div style={labelStyle}>{v.label}</div><iframe src={"https://www.youtube.com/embed/"+v.id} loading="lazy" allowFullScreen title={k.name+" — "+v.label} style={{width:"100%",aspectRatio:"16 / 9",border:0,display:"block"}}></iframe></div>)}</div>:null}
  </PageShell>
}
