// The screens, line for line as they were in the page (v75).
// Each name of data.js must be in this list: a name that is not there makes the page English in Portuguese, with no error (tests/names.test.mjs looks).
import React from 'react';
import ReactDOM from 'react-dom';
import { marked } from 'marked';
import {
  EX, EX_PT, KUMITE_DRILLS, STRENGTH_MOBILITY, WARMUP_DATA, T, SYL, SYL_PT,
  EXAMS, EXAMS_PT, KATA, KATA_INTRO_PT, KIHON_SECTIONS, KIHON_SECTIONS_PT,
  KUMITE_FORMS, KUMITE_FORMS_PT, WEAPONS_DATA, WEAPONS_DATA_PT,
  HISTORY_PAGES, HISTORY_PAGES_PT, PRINCIPLES_PAGES, PRINCIPLES_PAGES_PT, HISTORY_C_PT, PRINCIPLES_C_PT, CREDITS_C_PT, CREDITS_INTRO_PT,
  CREDITS_LINEAGE_PT,
} from './data.js';
import { KIHON_IMAGES, KATA_IMAGES, KUMITE_IMAGES, HISTORY_IMAGES, CORNERSTONES_IMAGE, WEAPONS_IMAGES, WKF_IMAGES } from './pictures.js';

const {useState,useMemo,useRef,useEffect,useCallback}=React;
const mono="'Space Mono',monospace";const monoLight="var(--text-primary)";function glabel(g){if(typeof LANG!=='undefined'&&LANG==='pt'&&typeof g==='string'){var m=g.match(/^(\d+)(st|nd|rd|th)\s+Kyu$/i);if(m)return m[1]+'.º Kyu';var d=g.match(/^(\d+)(st|nd|rd|th)\s+Dan$/i);if(d)return d[1]+'.º Dan';}return g;}

/* ─── Swipe-back hook ─── */
function useSwipeBack(onBack,enabled){
  const ref=useRef({startX:0,startY:0,tracking:false});
  useEffect(()=>{
    if(!enabled) return;
    const onStart=e=>{
      const t=e.touches[0];
      if(t.clientX<30){ref.current={startX:t.clientX,startY:t.clientY,tracking:true};}
      else{ref.current.tracking=false;}
    };
    const onMove=e=>{
      if(!ref.current.tracking) return;
      const t=e.touches[0];
      const dx=t.clientX-ref.current.startX;
      const dy=Math.abs(t.clientY-ref.current.startY);
      if(dx>10&&dy<dx){e.preventDefault();}
    };
    const onEnd=e=>{
      if(!ref.current.tracking) return;
      const t=e.changedTouches[0];
      const dx=t.clientX-ref.current.startX;
      const dy=Math.abs(t.clientY-ref.current.startY);
      if(dx>70&&dy<dx*1.5){onBack();}
      ref.current.tracking=false;
    };
    document.addEventListener("touchstart",onStart,{passive:true});
    document.addEventListener("touchmove",onMove,{passive:false});
    document.addEventListener("touchend",onEnd,{passive:true});
    return ()=>{
      document.removeEventListener("touchstart",onStart);
      document.removeEventListener("touchmove",onMove);
      document.removeEventListener("touchend",onEnd);
    };
  },[onBack,enabled]);
}

function MI({name, size, color, style}) {
  return React.createElement('span', {
    className: 'material-symbols-rounded' + (size === 18 ? ' icon-sm' : size === 24 ? ' icon-lg' : ' icon-md'),
    style: Object.assign({color: color || 'currentColor', flexShrink: 0}, style || {}),
  }, name);
}
function accentFaint(c) {
  return ({
    'var(--accent-red)':'var(--accent-red-faint)',
    'var(--accent-orange)':'var(--accent-orange-faint)',
    'var(--accent-teal)':'var(--accent-teal-faint)',
    'var(--accent-gold)':'var(--accent-gold-faint)',
    'var(--accent-blue)':'var(--accent-blue-faint)',
    'var(--accent-purple)':'var(--accent-purple-faint)',
    'var(--accent-aqua)':'var(--accent-aqua-faint)',
    'var(--text-dim)':'var(--accent-red-faint)',
  })[c] || 'var(--accent-red-faint)';
}
function accentGlow(c) {
  return ({
    'var(--accent-red)':'var(--accent-red-glow)',
    'var(--accent-orange)':'var(--accent-orange-glow)',
    'var(--accent-teal)':'var(--accent-teal-glow)',
    'var(--accent-gold)':'var(--accent-gold-glow)',
    'var(--accent-blue)':'var(--accent-blue-glow)',
    'var(--accent-purple)':'var(--accent-purple-glow)',
    'var(--accent-aqua)':'var(--accent-aqua-glow)',
    'var(--text-dim)':'var(--accent-red-glow)',
  })[c] || 'var(--accent-red-glow)';
}

/* ─── NavDrawer ─── */
function NavDrawer({open,onClose,onNav}){
  const go=(v)=>{onNav(v);onClose();};
  const [q,setQ]=useState("");
  if(!open) return null;
  return <div style={{position:"fixed",inset:0,zIndex:1000,display:"flex"}} onClick={onClose}>
    <div style={{position:"absolute",inset:0,background:"rgba(0,0,0,0.7)",backdropFilter:"blur(4px)"}} />
    <div onClick={e=>e.stopPropagation()} style={{
      position:"relative",width:"82%",maxWidth:320,height:"100%",background:"var(--bg-glass)",backdropFilter:"blur(16px)",WebkitBackdropFilter:"blur(16px)",
      borderRight:"var(--surface-border)",overflowY:"auto",WebkitOverflowScrolling:"touch",
      animation:"slideIn 0.2s ease-out"
    }}>
      <style>{`@keyframes slideIn{from{transform:translateX(-100%)}to{transform:translateX(0)}}`}</style>
      <div onClick={()=>go({type:"home"})} style={{padding:"var(--sp-6) var(--sp-5) var(--sp-5)",borderBottom:"var(--surface-border)",display:"flex",alignItems:"center",gap:"0.6rem",cursor:"pointer"}}>
        <Logo size={34}/>
        <div>
          <div style={{fontFamily:mono,fontSize:"var(--text-base)",fontWeight:700,color:"var(--accent-red)"}}>{LANG==="pt"?"MANUAL DE WADO-RYŪ":"WADO RYU HANDBOOK"}</div>
          <div style={{fontSize:"var(--text-sm)",color:"var(--text-muted)",lineHeight:1.4}}>{LANG==='pt'?"Manual interativo de Karate para atletas e treinadores de Wado-Ryū tradicional e Kumite WKF":"Interactive Karate Handbook for Athletes and Coaches of Traditional Wado-Ryū and WKF Kumite Karate"}</div>
        </div>
      </div>
      <div style={{padding:"0.8rem 0.6rem"}}>
        <input value={q} onChange={e=>setQ(e.target.value)} onKeyDown={e=>{if(e.key==="Enter"&&q.trim().length>=2)go({type:"search",query:q.trim()})}} placeholder={t('searchExercises')} style={{width:"100%",background:"linear-gradient(160deg, rgba(255,25,67,0.03) 0%, #131316 40%, var(--code-bg) 100%)",border:"1px solid var(--border-active)",borderRadius:14,padding:"0.6rem 0.8rem",color:"var(--text-primary)",fontSize:"var(--text-md)",fontFamily:"'DM Sans',sans-serif",outline:"none",marginBottom:"0.6rem"}}/>
        <div style={navSec("var(--accent-red)")}>{LANG==='pt'?'Navegar':'Navigate'}</div>
        <button onClick={()=>go({type:"home"})} style={navBtn()}>{MI({name:"home",size:22})}<span>{LANG==='pt'?'Início':'Home'}</span></button>
        <button onClick={()=>go({type:"sportKumite"})} style={navBtn()}>{MI({name:"sports_mma",size:22})}<span>{tL("Sport Kumite")}</span></button>
        <button onClick={()=>go({type:"strengthMobility"})} style={navBtn()}>{MI({name:"fitness_center",size:22})}<span>{tL("Strength & Mobility")}</span></button>
        <button onClick={()=>go({type:"syllabus"})} style={navBtn()}>{MI({name:"description",size:22})}<span>{tL('Full WIKF Syllabus')}</span></button>
        <button onClick={()=>go({type:"exams"})} style={navBtn()}>{MI({name:"school",size:22})}<span>{tL('Exam Syllabus')}</span></button>
      </div>
    </div>
  </div>
}
function navBtn(){return{width:"100%",background:"transparent",border:"none",borderRadius:14,padding:"0.55rem var(--sp-3)",cursor:"pointer",textAlign:"left",display:"flex",alignItems:"center",gap:"0.6rem",fontSize:"var(--text-md)",color:"var(--text-secondary)",fontFamily:"'DM Sans',sans-serif"}}
function navSec(c){return{fontFamily:mono,fontSize:"var(--text-xs)",color:c,fontWeight:700,textTransform:"uppercase",letterSpacing:"0.05em",padding:"0.8rem var(--sp-3) var(--sp-2)"}}

function Logo({size=28}){return (<svg width={size} height={size} viewBox="0 0 800 800" fill="none" xmlns="http://www.w3.org/2000/svg" style={{flexShrink:0,display:"block"}}><path fillRule="evenodd" clipRule="evenodd" d="M400.776 111.766C280.08 112.14 182.353 210.099 182.353 330.882C182.353 385.635 202.428 435.685 235.626 474.095C247.463 487.79 263.793 495.72 281.662 504.398L282.661 504.883C299.488 513.058 317.525 521.969 331.429 537.44C342.718 533.868 349.937 527.544 354.521 519.798C359.667 511.102 361.765 500.134 361.765 488.235C361.765 482.416 360.016 479.007 357.913 476.841C355.68 474.543 352.48 473.069 348.733 472.243C345.009 471.421 341.162 471.335 338.157 471.483C336.675 471.556 335.447 471.683 334.606 471.789C334.187 471.842 333.866 471.89 333.662 471.922C333.56 471.938 333.487 471.95 333.446 471.957L333.418 471.962L333.414 471.962L333.41 471.963L333.407 471.964C333.405 471.964 333.404 471.964 333.406 471.964L326.471 473.24V466.176C326.471 459.82 329.057 447.795 337.739 437.253C346.656 426.425 361.606 417.647 385.294 417.647C400.322 417.647 412.632 425.143 422.427 435.866C432.167 446.528 439.791 460.748 445.708 475.334C456.133 501.028 461.724 529.032 463.942 543.965C480.392 542.957 489.732 537.067 496.92 530.219C500.08 527.208 502.773 524.072 505.598 520.781C506.524 519.702 507.465 518.606 508.441 517.493C512.245 513.154 516.493 508.675 521.881 505.306C583.925 466.515 620.588 409.175 620.588 330.882C620.588 214.111 529.246 118.673 414.114 112.123C409.698 111.898 405.251 111.778 400.776 111.766ZM632.353 330.882C632.353 269.61 608.485 213.911 569.539 172.579C619.068 214.566 650 274.669 650 341.176C650 408.299 618.577 468.789 568.286 510.824L566.177 512.588V515.338C566.177 520.819 564.785 526.927 562.191 533.363C558.253 543.133 551.726 553.206 544.048 562.238C536.815 570.746 528.729 578.133 521.162 583.341C513.358 588.714 506.961 591.176 502.941 591.176H497.059V597.059C497.059 607.527 494.69 618.26 490.252 628.554C487.899 634.01 484.971 639.331 481.52 644.406C464.461 669.499 434.933 688.235 400 688.235C364.672 688.235 334.872 669.072 317.908 643.555C314.704 638.737 311.97 633.706 309.748 628.554C305.31 618.26 302.941 607.527 302.941 597.059C302.941 575.817 316.23 556.22 331.293 549.709C347.229 545.623 357.994 537.03 364.645 525.79C371.248 514.633 373.529 501.336 373.529 488.235C373.529 479.778 370.866 473.291 366.352 468.644C361.967 464.129 356.344 461.873 351.267 460.754C346.896 459.79 342.616 459.598 339.208 459.674C340.351 455.292 342.643 449.804 346.82 444.732C353.344 436.81 364.865 429.412 385.294 429.412C396.002 429.412 405.383 434.651 413.741 443.8C422.153 453.01 429.143 465.798 434.807 479.757C446.124 507.651 451.549 538.712 452.983 550.699L453.603 555.882H458.824C481.779 555.882 495.128 548.175 505.035 538.737C508.665 535.279 511.888 531.522 514.789 528.141L514.794 528.135C515.652 527.134 516.483 526.166 517.287 525.249C520.959 521.06 524.27 517.688 528.119 515.282C593.248 474.56 632.353 413.629 632.353 330.882ZM309.831 652.581C317.834 663.929 328.169 674.078 340.305 682.046C299.573 673.468 262.009 656.289 229.603 632.498C237.911 635.316 246.745 638.092 255.462 640.633C267.023 644.003 278.513 646.997 288.479 649.155C296.676 650.929 304.14 652.206 309.831 652.581ZM258.754 629.338C235.975 622.699 213.089 614.627 201.204 608.71C194.094 601.936 187.329 594.801 180.939 587.337C213.451 599.463 251.381 602.66 291.386 602.923C292.117 613.207 294.74 623.458 298.945 633.211C299.902 635.431 300.941 637.627 302.06 639.793C298.775 639.258 295.052 638.54 290.968 637.656C281.34 635.572 270.127 632.653 258.754 629.338ZM271.193 590.73C230.608 589.21 194.411 583.405 165.226 567.253C156.677 555.275 149.022 542.615 142.359 529.37C149.994 535.036 159.216 540.966 169.572 546.54C194.085 559.733 225.449 571.19 257.566 572.012C261.221 578.977 265.858 585.493 271.193 590.73ZM144.663 516.297C136.66 509.884 131.87 504.652 130.213 501.684C120.621 476.247 114.523 449.096 112.505 420.817C122.195 444.913 137.454 468.37 154.973 488.131C170.096 505.19 187.149 519.782 204.25 529.867C219.16 538.659 234.518 544.262 248.87 544.681C249.426 549.731 250.647 554.921 252.386 560C224.589 558.172 197.229 548.065 175.148 536.18C162.974 529.628 152.538 522.608 144.663 516.297ZM100 400C100 389.897 100.499 379.911 101.475 370.064C101.472 369.748 101.471 369.433 101.471 369.118H101.57C117.03 217.941 244.742 100 400 100C400.261 100 400.522 100 400.783 100.001C401.012 100 401.241 100 401.471 100C404.986 100 408.484 100.079 411.961 100.234C572.102 106.513 700 238.321 700 400C700 565.685 565.685 700 400 700C234.315 700 100 565.685 100 400ZM163.777 480.327C135.062 447.937 113.815 406.477 113.247 370.587C118.651 317.266 138.589 268.24 169.037 227.531C149.39 261.352 138.235 300.026 138.235 341.176C138.235 414.435 176.062 484.737 232.271 529.839C225.226 527.61 217.818 524.21 210.226 519.733C194.377 510.387 178.249 496.651 163.777 480.327ZM489.531 653.476C481.621 664.463 471.512 674.288 459.695 682.046C501.056 673.336 539.149 655.757 571.894 631.392C564.382 634.032 556.295 636.733 548.186 639.29C536.087 643.106 523.771 646.655 513.011 649.257C504.031 651.429 495.758 653.037 489.531 653.476ZM617.39 589.271C611.829 595.653 605.992 601.788 599.896 607.656L599.893 607.649C591.648 611.907 568.691 620.488 544.647 628.07C532.708 631.836 520.663 635.303 510.245 637.822C505.54 638.96 501.268 639.879 497.546 640.548C498.815 638.137 499.987 635.689 501.055 633.211C505.262 623.453 507.886 613.197 508.615 602.908C535.748 602.596 562.901 600.074 585.717 596.242C597.59 594.248 608.363 591.887 617.39 589.271ZM657.227 530.19C649.958 544.525 641.525 558.171 632.053 571.003C628.274 573.189 622.479 575.509 614.813 577.767C606.206 580.303 595.647 582.645 583.768 584.64C568.024 587.284 550.099 589.295 531.546 590.35C538.269 585.267 545.06 578.915 551.279 571.859C565.237 571.167 587.703 565.478 610.339 556.106C626.412 549.451 643.072 540.735 657.227 530.19ZM687.428 421.741C685.285 450.477 678.928 478.04 668.974 503.813C668.484 504.115 668.031 504.494 667.632 504.95C653.053 521.611 629.378 535.49 605.838 545.236C589.351 552.063 573.487 556.636 561.543 558.774C565.493 553.071 568.97 547.097 571.694 541.059C574.806 540.509 578.197 539.401 581.674 537.953C586.858 535.793 592.742 532.657 599.016 528.676C611.569 520.709 625.995 509.157 639.908 494.646C658.408 475.351 676.235 450.57 687.428 421.741ZM630.963 227.531C661.927 268.929 682.021 318.928 687.015 373.299C686.904 373.667 686.828 374.053 686.79 374.451C682.543 419.751 658.061 458.713 631.416 486.504C618.122 500.369 604.424 511.31 592.712 518.743C586.853 522.461 581.57 525.251 577.15 527.093C576.912 527.192 576.679 527.287 576.449 527.38C577.181 524.293 577.667 521.203 577.854 518.142C629.379 474.164 661.765 411.205 661.765 341.176C661.765 300.026 650.61 261.352 630.963 227.531ZM291.546 590.25C293.706 570.305 305.101 551.965 319.985 542.453C308.248 530.649 293.353 523.157 277.52 515.465L276.77 515.101L275.662 514.563L275.661 514.563C258.465 506.221 240.175 497.348 226.725 481.788C191.75 441.322 170.588 388.566 170.588 330.882C170.588 263.886 199.124 203.554 244.704 161.379C186.932 203.479 150 268.504 150 341.176C150 418.022 194.138 492.067 257.64 533.762L260.294 535.504V538.679C260.294 546.259 262.559 555.192 266.553 563.67C270.22 571.455 275.18 578.504 280.692 583.524C284.326 586.833 287.996 589.087 291.546 590.25ZM382.355 458.824C387.228 458.824 391.178 454.873 391.178 450C391.178 445.127 387.228 441.177 382.355 441.177C377.481 441.177 373.531 445.127 373.531 450C373.531 454.873 377.481 458.824 382.355 458.824Z" fill="var(--logo-body)"/><path d="M529.574 260.14C529.574 331.703 471.561 389.716 399.998 389.716C328.435 389.716 270.422 331.703 270.422 260.14C270.422 188.577 328.435 130.564 399.998 130.564C471.561 130.564 529.574 188.577 529.574 260.14Z" fill="var(--accent-red)"/></svg>);}

/* ===== i18n framework (Phase 8A) ===== */
let LANG=(function(){try{var l=localStorage.getItem('wrh-lang');return (l==='pt'||l==='en')?l:'pt';}catch(e){return 'pt';}})();
const LABELS_PT={
"Strength":"Força",
"Mobility":"Mobilidade",
"Karate Specific Exercises":"Exercícios Específicos de Karaté",
"Warm-Up":"Aquecimento",
"Kumite Drills Library":"Biblioteca de Exercícios de Kumite",
"39 exercises · 13 movement patterns · 3 levels":"39 exercícios · 13 padrões de movimento · 3 níveis",
"30 exercises · 10 body zones · 3 levels":"30 exercícios · 10 zonas corporais · 3 níveis",
"26 Wado-Ryū specific drills":"26 exercícios específicos de Wado-Ryū",
"RAMP framework · 10 slots · 30 options":"Estrutura RAMP · 10 estações · 30 opções",
"Strength · Mobility · Karate drills · Warm-up":"Força · Mobilidade · Exercícios de karaté · Aquecimento",
"Exam Syllabus":"Programa de Exames",
"Kyu & Dan grading requirements — AWIKP / WIKF":"Requisitos de graduação Kyu e Dan — AWIKP / WIKF",
"History":"História",
"History & Lineage":"História e Linhagem",
"Principles":"Princípios",
"Principles & Philosophy":"Princípios e Filosofia",
"Stances, strikes, kicks, blocks":"Posições, golpes, pontapés, defesas",
"All 15 kata of the syllabus":"Os 15 kata do programa",
"Kumite Forms":"Formas de Kumite",
"Sport Kumite":"Kumite Desportivo",
"SPORT KUMITE":"KUMITE DESPORTIVO",
"Sport Kumite Sessions":"Sessões de Kumite Desportivo",
"WKF competition training — drills, sessions & rules":"Treino de competição WKF — drills, sessões e regras",
"Weapons & Defence":"Armas e Defesa",
"Glossary":"Glossário",
"202 Japanese terms":"202 termos japoneses",
"Credits":"Créditos",
"Sources & acknowledgements":"Fontes e agradecimentos",
"Credits & Sources":"Créditos e Fontes",
"EXERCISE LIBRARY":"BIBLIOTECA DE EXERCÍCIOS",
" exercises · 11 categories":" exercícios · 11 categorias",
"Full WIKF Syllabus":"Programa WIKF Completo",
"Kihon Reference":"Referência Kihon",
"Kata Library":"Biblioteca de Kata",
"WKF Competition Rules":"Regras de Competição WKF",
"Referee Signals":"Sinais de Árbitro",
"All Exercises":"Todos os Exercícios",
"Main Training":"Treino Principal",
"Strength & Mobility":"Força e Mobilidade",
"Supporting Exercises":"Exercícios de Apoio",
"Wado-Ryū Drills":"Drills de Wado-Ryū",
"Kumite — Version 2026.01":"Kumite — Versão 2026.01",
"Athlete-friendly summaries of the WKF kumite rules that govern sport-kumite competition: bout duration, scoring, prohibited behaviour, penalties, injuries and how winners are decided. Tap an article for the detail.":"Resumos acessíveis das regras de kumite da WKF que regem a competição de kumite desportivo: duração do combate, pontuação, comportamento proibido, penalizações, lesões e como se decidem os vencedores. Toca num artigo para ver o detalhe.",
"Referee Terminology":"Terminologia de Arbitragem",
"Appendix 1 — the referee commands and what each means":"Apêndice 1 — as ordens do árbitro e o que cada uma significa",
"Appendix 1 — the language of the tatami":"Apêndice 1 — a linguagem do tatami",
"Categories & Weight Divisions":"Categorias e Divisões de Peso",
"Appendix 3 — age groups and weight classes":"Apêndice 3 — escalões etários e classes de peso",
"Appendix 2 — 64 gesture & flag-signal illustrations":"Apêndice 2 — 64 ilustrações de gestos e sinais de bandeira",
"Appendix 2 — gestures & flag signals (2026.01)":"Apêndice 2 — gestos e sinais de bandeira (2026.01)",
"The hand gestures and flag signals a referee uses on the tatami, as illustrated in the WKF rule book. Multi-part signals are shown as numbered steps.":"Os gestos de mão e os sinais de bandeira que um árbitro utiliza no tatami, conforme ilustrado no livro de regras da WKF. Os sinais com várias partes são apresentados como passos numerados.",
"Note: the source rule book lists FEIGNING INJURY and JOGAI as gestures but prints no illustration for them.":"Nota: o livro de regras de origem lista SIMULAÇÃO DE LESÃO e JOGAI como gestos, mas não apresenta ilustração para eles.",
"MALE":"MASCULINO",
"FEMALE":"FEMININO",
"Rule not found.":"Regra não encontrada.",
"Not Found":"Não Encontrado",
"WIKF Syllabus":"Programa WIKF",
"Complete reference text. For structured content, use the dedicated sections below.":"Texto de referência completo. Para conteúdo estruturado, usa as secções dedicadas abaixo.",
"Weapons":"Armas"
,"filters":"Filtros","clear_all":"Limpar tudo","no_drills_match":"Nenhum exercício corresponde","key_points":"Pontos-Chave","common_error":"Erro Comum","variations":"Variações","equipment":"Equipamento","duration":"Duração","foundation":"Base","performance":"Desempenho","solo_drill":"Exercício Individual","partnered_drill":"Exercício a Pares","all_filter":"Todos","drills":"exercícios","exercises_label":"exercícios","patterns":"padrões","zones":"zonas","levels":"níveis","phases":"fases","slots":"estações","options_label":"opções"};
function tL(s){return (LANG==='pt'&&LABELS_PT&&LABELS_PT[s])?LABELS_PT[s]:s;}
const UI={
  en:{back:"Back",search:"Search",searchPlaceholder:"Search…",searchExercises:"Search exercises…",
      reference:"Reference",technique:"Technique",competition:"Competition",exerciseLibrary:"Exercise Library",supporting:"Supporting"},
  pt:{back:"Voltar",search:"Pesquisar",searchPlaceholder:"Pesquisar…",searchExercises:"Pesquisar exercícios…",
      reference:"Referência",technique:"Técnica",competition:"Competição",exerciseLibrary:"Biblioteca de Exercícios",supporting:"Apoio"}
};
function t(k){var d=UI[LANG]||UI.en;return (d&&Object.prototype.hasOwnProperty.call(d,k))?d[k]:(UI.en[k]!==undefined?UI.en[k]:k);}
function setLang(l){LANG=l;try{localStorage.setItem('wrh-lang',l);}catch(e){}try{window.dispatchEvent(new Event('langchange'));}catch(e){}}
function LanguageToggle(){return <button onClick={()=>setLang(LANG==='en'?'pt':'en')} aria-label="Switch language / Mudar idioma" title={LANG==='en'?'English (tap for Português)':'Português (toque para English)'} style={{background:"none",border:"none",fontFamily:mono,fontSize:"var(--text-sm)",fontWeight:700,letterSpacing:"0.05em",cursor:"pointer",padding:"var(--sp-1) 0.4rem",minWidth:44,minHeight:44,display:"flex",alignItems:"center",justifyContent:"center",lineHeight:1,color:"var(--text-primary)"}}>{LANG==='en'?'EN':'PT'}</button>;}
function ThemeToggle(){const [t,setT]=useState(()=>{try{return document.documentElement.getAttribute('data-theme')||'dark';}catch(e){return 'dark';}});const toggle=()=>{const n=t==='light'?'dark':'light';try{document.documentElement.setAttribute('data-theme',n);localStorage.setItem('wrh-theme',n);}catch(e){}setT(n);};return <button onClick={toggle} aria-label="Toggle light or dark theme" style={{background:"none",border:"none",color:"var(--text-secondary)",fontSize:"var(--text-lg)",cursor:"pointer",padding:"var(--sp-1) 0.4rem",minWidth:44,minHeight:44,display:"flex",alignItems:"center",justifyContent:"center"}}>{t==='light'?MI({name:'dark_mode',size:18}):MI({name:'light_mode',size:18})}</button>;}
function TopBar({onMenu,onHome,right}){
  const brand=<><Logo size={26}/><span style={{fontFamily:mono,fontSize:"var(--text-base)",fontWeight:700,marginLeft:"0.45rem",color:"var(--accent-red)",letterSpacing:"0.03em",lineHeight:1}}>{LANG==="pt"?"MANUAL DE WADO-RYŪ":"WADO RYU HANDBOOK"}</span></>;
  return <div style={{position:"sticky",top:0,zIndex:100,background:"var(--bg-glass)",backdropFilter:"blur(12px)",WebkitBackdropFilter:"blur(12px)",borderBottom:"var(--surface-border)",padding:"0.6rem var(--sp-3) 0.6rem 0.6rem",display:"flex",alignItems:"center",gap:"0.2rem"}}>
    <button onClick={onMenu} aria-label="Menu" style={{background:"none",border:"none",color:"var(--text-secondary)",fontSize:"var(--text-xl)",cursor:"pointer",padding:"var(--sp-1) 0.4rem",minWidth:44,minHeight:44,display:"flex",alignItems:"center",justifyContent:"center"}}>{MI({name:"menu",size:25})}</button>
    {onHome
      ? <button onClick={onHome} aria-label="Home" style={{background:"none",border:"none",cursor:"pointer",padding:"var(--sp-1) 0.2rem",minHeight:44,display:"flex",alignItems:"center",flex:1,textAlign:"left"}}>{brand}</button>
      : <div style={{display:"flex",alignItems:"center",flex:1,padding:"0 0.2rem"}}>{brand}</div>}
    <LanguageToggle/><ThemeToggle/>
    {right}
  </div>
}

function PlaceholderBadge(){return <span style={{display:"inline-block",background:"var(--accent-orange)22",color:"var(--accent-orange)",fontFamily:mono,fontSize:"var(--text-xs)",fontWeight:700,padding:"var(--sp-1) var(--sp-3)",borderRadius:14,marginLeft:"0.4rem"}}>COMING SOON</span>}

function ContentHero({title,subtitle,stats,accent}){
  var c=accent||"var(--accent-red)";
  return <div className="subpage-hero">
    <h1>{title}</h1>
    {subtitle&&<p className="subpage-hero-subtitle">{subtitle}</p>}
    {stats&&<div className="subpage-hero-stats">{stats}</div>}
    <div className="hero-divider" style={{height:"1px",background:"linear-gradient(90deg,transparent,"+c+",transparent)",margin:"var(--sp-6) auto 0",maxWidth:"60%"}}/>
  </div>;
}

function ContentTile({icon,title,subtitle,body,color,onClick,gradClass,big,fullWidth}){
  var c=color||"var(--accent-red)";
  var inner=<div style={{position:"relative",zIndex:1,display:"flex",flexDirection:"column",gap:"var(--sp-3)",width:"100%"}}>
    {(icon||title)&&<div className="tile-header">
      {icon&&<span className={"tile-icon"+(big?" tile-icon-big":"")} style={{background:c+"15",color:c}}>{icon}</span>}
      <div style={{display:"flex",flexDirection:"column",flex:1,minWidth:0}}>
        {title&&<span style={{fontFamily:"'DM Sans',sans-serif",fontWeight:700,fontSize:big?"var(--text-lg)":"var(--text-md)",color:"var(--text-primary)",lineHeight:1.2}}>{title}</span>}
        {subtitle&&<span style={{fontFamily:mono,fontWeight:500,fontSize:"var(--text-sm)",color:c,marginTop:"var(--sp-1)"}}>{subtitle}</span>}
      </div>
    </div>}
    {body&&<div style={{fontSize:"var(--text-base)",color:"var(--text-secondary)",lineHeight:1.6}}>{body}</div>}
  </div>;
  var cls="nav-tile "+(big?"nav-tile-big ":"")+(gradClass||"tile-grad-red");
  var wrap=fullWidth?{width:"100%",maxWidth:"100%"}:null;
  return onClick
    ? <button className={cls} onClick={onClick} style={wrap}>{inner}</button>
    : <div className={cls} style={Object.assign({cursor:"default",textAlign:"left"},wrap||{})}>{inner}</div>;
}

function SectionTile({heading,markdownBody,accent}){
  var c=accent||"var(--accent-orange)";
  return <div className="content-card" style={{padding:"var(--sp-5)"}}>
    {heading&&<div style={{fontFamily:mono,fontWeight:700,fontSize:"var(--text-sm)",color:c,letterSpacing:"0.04em",marginBottom:"0.6rem",textTransform:"uppercase"}}>{heading}</div>}
    {(markdownBody||"").split("\n\n").map(function(block,i){
      if(block.indexOf("## ")===0) return <h3 key={i} style={{color:"var(--text-primary)",fontSize:"var(--text-lg)",fontWeight:700,marginTop:i===0?"0":"1.2rem",marginBottom:"var(--sp-3)",letterSpacing:"-0.01em"}}>{block.slice(3)}</h3>;
      if(block.indexOf("### ")===0) return <h4 key={i} style={{color:"var(--text-primary)",fontSize:"var(--text-md)",fontWeight:600,marginTop:"0.8rem",marginBottom:"var(--sp-2)"}}>{block.slice(4)}</h4>;
      return <div key={i} style={{marginBottom:"0.6rem"}}>{block.split("\n").map(function(line,j){return <p key={j} style={{color:line.match(/^\d\./)?"var(--text-primary)":"var(--text-secondary)",fontSize:"var(--text-md)",lineHeight:1.7,fontWeight:line.match(/^\d\./)?"600":"400",marginBottom:"var(--sp-2)"}}>{line}</p>;})}</div>;
    })}
  </div>;
}

function LineageConnector({color}){
  var c=color||"var(--accent-orange)";
  return <div style={{height:32,width:1,borderLeft:"1px solid "+c,opacity:0.55,margin:"0 auto"}}/>;
}

function PageShell({title,subtitle,accent,onMenu,onHome,children}){
  return <div>
    <TopBar onMenu={onMenu} onHome={onHome} />
    <div className="responsive-container" style={{paddingTop:0,paddingBottom:"var(--sp-7)"}}>
      <div style={{padding:"1.2rem 0 0.6rem"}}>
        <h1 style={{fontSize:"clamp(2.5rem, 5vw, 3.5rem)",fontWeight:800,letterSpacing:"-0.02em",fontFamily:"'DM Sans',sans-serif",background:"linear-gradient(135deg, #f0eeeb, #c0bfbb)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>{title}</h1>
        {subtitle&&<p style={{fontSize:"var(--text-base)",color:"var(--text-muted)",lineHeight:1.6,marginTop:"var(--sp-2)",fontWeight:400}}>{subtitle}</p>}
      </div>
      <BackLink/>
      {children}
      <div style={{textAlign:"center",padding:"var(--sp-6) 0 var(--sp-3)",color:"var(--text-dim)",fontSize:"var(--text-xs)",fontFamily:mono}}>Wado-Ryū Handbook v75 · AWIKP (EN+PT)<br/><span style={{color:"var(--text-ghost)"}}>{LANG==='pt'?"Projeto criado e desenvolvido por Pedro Canário":"Project created and curated by Pedro Canário"}</span></div>
    </div>
  </div>
}

function HeroHeader(){
  return <div className="hero" style={{borderRadius:16,padding:"var(--sp-7) 1.2rem 1.8rem",textAlign:"center",paddingTop:"5rem",paddingBottom:"4rem"}}>
    <div className="bgfx-topo hero-topo" style={{zIndex:0}} dangerouslySetInnerHTML={{__html:TOPO_SVG}}/>
    <div style={{position:"relative",zIndex:1,display:"flex",justifyContent:"center",marginBottom:"0.6rem"}}><div className="hero-glow" style={{position:"absolute",width:400,height:400,top:"50%",left:"50%",transform:"translate(-50%,-50%)",background:"radial-gradient(ellipse, rgba(255,25,67,0.035) 0%, transparent 55%)",pointerEvents:"none"}}/><div style={{animation:"pulse-glow 3s ease-in-out infinite",display:"inline-block"}}><Logo size={180}/></div></div>
    <h1 style={{position:"relative",zIndex:1,fontFamily:"'DM Sans',sans-serif",fontWeight:800,fontSize:"clamp(2.5rem, 5vw, 3.5rem)",letterSpacing:"0.08em",background:"linear-gradient(135deg, #f0eeeb, #c0bfbb)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",lineHeight:1.2}}>{LANG==="pt"?"MANUAL DE WADO-RYŪ":"WADO-RYŪ HANDBOOK"}</h1>
    <p style={{position:"relative",zIndex:1,fontSize:"var(--text-base)",fontWeight:700,letterSpacing:"0.15em",textTransform:"uppercase",color:"var(--text-secondary)",marginTop:"0.7rem",maxWidth:560,marginLeft:"auto",marginRight:"auto",lineHeight:1.6,fontFamily:"'DM Sans',system-ui,sans-serif"}}>{LANG==='pt'?"Manual interativo de Karate para atletas e treinadores de Wado-Ryū tradicional e Kumite WKF":"Interactive Karate Handbook for Athletes and Coaches of Traditional Wado-Ryū and WKF Kumite Karate"}</p>
  </div>;
}

function NavTile({icon,name,desc,color,onClick,big,className,gradClass,badge,row}){
  var c=color||"var(--accent-red)";
  return <button className={"nav-tile "+(big?"nav-tile-big ":"")+(row?"nav-tile-row ":"")+(gradClass||"tile-grad-red")+" "+(className||"")} onClick={onClick}>
    {big&&<div className="bgfx-topo tile-topo" style={{zIndex:0}} dangerouslySetInnerHTML={{__html:TOPO_SVG}}/>}
    <div style={{position:"relative",zIndex:1,display:"flex",flexDirection:row?"row":"column",gap:row?"0.8rem":"0.4rem"}}>
      <div className="tile-header">
        <span className={"tile-icon"+(big?" tile-icon-big":"")} style={{background:c+"15",color:c}}>{icon}</span>
        <span style={{fontFamily:"'DM Sans',sans-serif",fontWeight:700,fontSize:big?"var(--text-lg)":"var(--text-md)",color:"var(--text-primary)",lineHeight:1.2}}>{tL(name)}</span>
        {badge}
      </div>
      {desc&&<span style={{fontSize:"var(--text-base)",color:"var(--text-secondary)",lineHeight:1.5}}>{tL(desc)}</span>}
    </div>
  </button>;
}

function SecLabel({children}){
  return <div className="home-seclabel" style={{fontFamily:mono,fontSize:"var(--text-xs)",color:monoLight,fontWeight:700,letterSpacing:"0.08em",textTransform:"uppercase",alignItems:"center",gap:"var(--sp-3)",margin:"2.5rem 0 var(--sp-5)"}}><span>{children}</span><span style={{flex:1,height:1,background:"linear-gradient(90deg, #2a2a32, transparent)"}}/></div>;
}

function Home({onNav,onMenu}){
  return <div className="home-fade">
    <TopBar onMenu={onMenu} />
    <div className="responsive-container" style={{paddingTop:0,paddingBottom:"var(--sp-7)"}}>
      <div style={{paddingTop:"var(--sp-5)",marginBottom:"var(--sp-5)"}}><HeroHeader/></div>
      <div className="hero-divider" style={{height:"1px",background:"linear-gradient(90deg,transparent,var(--accent-red),transparent)",margin:"0 auto",maxWidth:"60%",marginBottom:"var(--sp-6)"}}/>

      <SecLabel>{t('reference')}</SecLabel>
      <div style={{marginBottom:"var(--sp-5)"}}><NavTile icon={MI({name:"school",size:30})} name="Exam Syllabus" desc="Kyu & Dan grading requirements — AWIKP / WIKF" color="var(--accent-gold)" onClick={()=>onNav({type:"exams"})} big gradClass="tile-grad-gold"/></div>
      <div className="home-2" style={{marginBottom:"var(--sp-5)"}}>
        <NavTile icon={MI({name:"account_balance",size:25})} name="History" desc="Ōtsuka · Suzuki · WIKF · AWIKP" color="var(--accent-gold)" onClick={()=>onNav({type:"history"})} gradClass="tile-grad-gold-aqua"/>
        <NavTile icon={MI({name:"contrast",size:25})} name="Principles" desc="Dojo Kun · San Mi-Ittai · Shu Ha Ri" color="var(--accent-gold)" onClick={()=>onNav({type:"principles"})} gradClass="tile-grad-aqua-gold"/>
      </div>

      <SecLabel>{LANG==='pt'?'SYLLABUS WADO-RY\u016a':'WADO-RY\u016a SYLLABUS'}</SecLabel>
      <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:"var(--sp-4)",marginBottom:"var(--sp-5)"}}>
        <NavTile icon={MI({name:"sports_martial_arts",size:25})} name="Kihon" desc={LANG==='pt'?"Posições, golpes, pontapés, defesas":"Stances, strikes, kicks, blocks"} color="var(--accent-orange)" onClick={()=>onNav({type:"kihon"})} gradClass="tile-grad-gold-red"/>
        <NavTile icon={MI({name:"dry_cleaning",size:25})} name="Kata" desc={LANG==='pt'?"Os 15 kata do programa":"All 15 kata of the syllabus"} color="var(--accent-orange)" onClick={()=>onNav({type:"kata"})} gradClass="tile-grad-red-gold"/>
        <NavTile icon={MI({name:"sports_martial_arts",size:25})} name={LANG==='pt'?"Formas de Kumite":"Kumite Forms"} desc="Sanbon · Ohyo 1–8 · Kihon Kumite 1–10" color="var(--accent-orange)" onClick={()=>onNav({type:"kumiteForms"})} gradClass="tile-grad-gold"/>
        <NavTile icon={MI({name:"swords",size:25})} name={LANG==='pt'?"Armas e Defesa":"Weapons & Defence"} desc="Tanto Dori · Idori · Tachi Dori · Nage-Waza" color="var(--accent-purple)" onClick={()=>onNav({type:"weapons"})} gradClass="tile-grad-aqua-red"/>
      </div>

      <div className="home-2" style={{marginBottom:"var(--sp-5)"}}>
        <div style={{display:"flex",flexDirection:"column"}}>
          <SecLabel>{t('competition')}</SecLabel>
          <NavTile icon={MI({name:"sports_mma",size:30})} name={LANG==='pt'?"KUMITE DESPORTIVO":"SPORT KUMITE"} desc={LANG==='pt'?"Treino de competição WKF · exercícios, sessões e regras":"WKF competition training · drills, sessions & rules"} color="var(--accent-red)" onClick={()=>onNav({type:"sportKumite"})} gradClass="tile-grad-red-aqua"/>
        </div>
        <div style={{display:"flex",flexDirection:"column"}}>
          <SecLabel style={{color:"var(--accent-teal)"}}>{LANG==='pt'?'CONDICIONAMENTO F\u00cdSICO':'PHYSICAL CONDITIONING'}</SecLabel>
          <NavTile icon={MI({name:"fitness_center",size:30})} name={LANG==='pt'?"Força & Mobilidade":"Strength & Mobility"} desc={LANG==='pt'?"Força · Mobilidade · Exercícios específicos · Aquecimento":"Strength · Mobility · Karate drills · Warm-up"} color="var(--accent-teal)" onClick={()=>onNav({type:"strengthMobility"})} gradClass="tile-grad-aqua-gold"/>
        </div>
      </div>

      <SecLabel>{t('supporting')}</SecLabel>
      <div className="home-2" style={{marginBottom:"var(--sp-5)"}}>
        <NavTile icon={MI({name:"translate",size:25})} name="Glossary" desc="202 Japanese terms" color="var(--accent-teal)" onClick={()=>onNav({type:"glossary"})} gradClass="tile-grad-aqua"/>
        <NavTile icon={MI({name:"library_books",size:25})} name="Credits" desc="Sources & acknowledgements" color="var(--text-dim)" onClick={()=>onNav({type:"credits"})} gradClass="tile-grad-red"/>
      </div>
      

      <div style={{textAlign:"center",padding:"var(--sp-5) 0 0.4rem",color:"var(--text-dim)",fontSize:"var(--text-xs)",fontFamily:mono}}>Wado-Ryū Handbook v75 · AWIKP (EN+PT)<br/><span style={{color:"var(--text-ghost)"}}>{LANG==='pt'?"Projeto criado e desenvolvido por Pedro Canário":"Project created and curated by Pedro Canário"}</span></div>
    </div>
  </div>;
}

function StrengthMobilityPage({onNav,onMenu,onHome}){
  return <PageShell accent="var(--accent-teal)" onMenu={onMenu} onHome={onHome}>
    <div className="subpage-hero">
      <h1>{LANG==='pt'?"Força & Mobilidade":"Strength & Mobility"}</h1>
      <p className="subpage-hero-subtitle">{LANG==='pt'?"Treino estruturado para prevenir lesões, desenvolver capacidade atlética e melhorar o desempenho no karate. Exercícios de força, mobilidade, movimento específico e preparação de aquecimento.":"Structured training to prevent injuries, build athletic capacity, and improve karate performance. Exercises for strength, mobility, sport-specific movement, and warm-up preparation."}</p>
      <div className="subpage-hero-stats">{LANG==='pt'?"69 exercícios · 23 padrões · 10 zonas corporais · 3 níveis":"69 exercises · 23 patterns · 10 body zones · 3 levels"}</div>
      <div className="hero-divider" style={{height:"1px",background:"linear-gradient(90deg,transparent,var(--accent-teal),transparent)",margin:"var(--sp-6) auto 0",maxWidth:"60%"}}/>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:"var(--sp-4)",marginTop:"var(--sp-5)"}}>
      <NavTile icon={MI({name:"fitness_center",size:25})} name="Strength" desc={LANG==='pt'?"39 exercícios · 13 padrões · 3 níveis":"39 exercises · 13 patterns · 3 levels"} color="var(--accent-red)" onClick={()=>onNav({type:"strengthLibrary"})} gradClass="tile-grad-red"/>
      <NavTile icon={MI({name:"self_improvement",size:25})} name={LANG==='pt'?"Mobilidade":"Mobility"} desc={LANG==='pt'?"30 exercícios · 10 zonas corporais · 3 níveis":"30 exercises · 10 body zones · 3 levels"} color="var(--accent-gold)" onClick={()=>onNav({type:"mobilityLibrary"})} gradClass="tile-grad-gold"/>
      <NavTile icon={MI({name:"exercise",size:25})} name={LANG==='pt'?"Exercícios Específicos":"Karate Specific"} desc={LANG==='pt'?"26 exercícios específicos Wado-Ryū":"26 Wado-Ryū specific drills"} color="var(--accent-blue)" onClick={()=>onNav({type:"category",name:"Wado-Ryū Drills"})} gradClass="tile-grad-red-gold"/>
      <NavTile icon={MI({name:"local_fire_department",size:25})} name={LANG==='pt'?"Aquecimento":"Warm-Up"} desc={LANG==='pt'?"Protocolo RAMP · 10 slots · 30 opções":"RAMP framework · 10 slots · 30 options"} color="var(--accent-teal)" onClick={()=>onNav({type:"warmupLibrary"})} gradClass="tile-grad-aqua"/>
    </div>
  </PageShell>;
}

const SK_RI={
  "light":{label:"Light",range:"30–50%",color:"var(--accent-teal)",desc:"Feeding, cooperating. Predictable, controlled output so the active athlete can build."},
  "controlled":{label:"Controlled",range:"50–70%",color:"var(--accent-orange)",desc:"Realistic but measured. Enough pressure to be honest, not enough to disrupt learning."},
  "match":{label:"Match",range:"80–100%",color:"var(--accent-red)",desc:"Competition speed and intent. Full commitment within WKF rules."},
  "max":{label:"Max",range:"100%+",color:"var(--accent-purple)",desc:"Supramaximal bursts. Short duration, explosive, beyond normal competition output."}
};
const SK_RI_PT={
  "light":{label:"Leve",range:"30–50%",color:"var(--accent-teal)",desc:"Alimentar, cooperar. Resposta previsível e controlada para o atleta ativo poder construir."},
  "controlled":{label:"Controlado",range:"50–70%",color:"var(--accent-orange)",desc:"Realista mas comedido. Pressão suficiente para ser honesto, sem perturbar a aprendizagem."},
  "match":{label:"Combate",range:"80–100%",color:"var(--accent-red)",desc:"Velocidade e intenção de competição. Compromisso total dentro das regras WKF."},
  "max":{label:"Máximo",range:"100%+",color:"var(--accent-purple)",desc:"Picos supramáximos. Curta duração, explosivos, além do rendimento normal de competição."}
};
const SK_DRILLS=[
{id:"001",name:"Kizami-tsuki Slide Entry",type:"OFF",level:["intermediate","advanced"],season:"any",intensity:"moderate",focus:["technical","speed"],format:"pairs",slot:"main",duration:"8–10 min",equipment:"Focus mitts",score:"Kizami-tsuki = ~44% of all scored hand techniques in WKF. Primary YUKO weapon.",desc:"From free kamae at long maai, pull rear foot behind lead foot (gaining distance without telegraphing) and fire kizami-tsuki jodan in a single action. The slide 'buys a pace' — the punch arrives before the opponent registers forward movement. Shoulder-driven snap, not full hip rotation. Partner holds focus mitt at jodan and moves backward unpredictably.",sets:"5 × 10 reps/side, 30s rest",
roles:[{role:"Athlete",int:"match",cue:"Full speed slide + snap. Sell the distance steal."},{role:"Pad holder",int:"controlled",cue:"Move backward unpredictably. Give a live target, not a stationary one."}]},

{id:"002",name:"Gyaku-tsuki Power Line",type:"OFF",level:["beginner","intermediate"],season:"pre-season / any",intensity:"moderate",focus:["technical","physical"],format:"pairs",slot:"main",duration:"10 min",equipment:"Body shield",score:"Gyaku-tsuki = ~58% of WAZA-ARI in competition. Clean power mechanics non-negotiable.",desc:"Drive off rear leg, rotate hip fully, deliver gyaku-tsuki chudan to body shield. Full kinetic chain: rear heel push → hip rotation → shoulder extension → fist. Must show zanshin for 1 full second after impact before resetting.",sets:"4 × 8 reps/side, 45s rest",
roles:[{role:"Athlete",int:"match",cue:"Full kinetic chain. Land with authority."},{role:"Shield holder",int:"light",cue:"Brace shield at chudan. Absorb, don't resist."}]},

{id:"003",name:"Kizami → Gyaku Double-Punch",type:"OFF",level:["intermediate","advanced"],season:"any",intensity:"high",focus:["speed","tactical"],format:"pairs",slot:"main",duration:"8 min",equipment:"Focus mitts × 2",score:"Highest-percentage scoring combination in WKF. Second punch scores because the first disrupts guard.",desc:"Kizami-tsuki jodan draws guard up → immediately gyaku-tsuki chudan as hands rise. One continuous action — kizami is the door opener, gyaku is the score. Must cover distance during kizami so gyaku lands without a second step. Progression: partner adds random lateral movement.",sets:"5 × 8 reps, 30s rest",
roles:[{role:"Athlete",int:"match",cue:"One continuous action. Cover distance on kizami."},{role:"Pad holder",int:"controlled",cue:"Present targets jodan + chudan. Add lateral movement in progression."}]},

{id:"004",name:"Gyaku-tsuki → Chudan Mawashi-geri",type:"OFF",level:["intermediate","advanced","elite"],season:"mid-season / peak",intensity:"high",focus:["speed","tactical"],format:"pairs",slot:"main",duration:"10 min",equipment:"Body shield + mitt",score:"YUKO setup into WAZA-ARI finisher. Hand-to-leg transition is where most athletes telegraph.",desc:"Gyaku-tsuki chudan draws guard low → immediately chudan mawashi-geri off rear leg. Punch and kick in one exhale — not two counts. Coach holds shield for punch, pivots to present open side for kick. Hands stay up between techniques.",sets:"4 × 6 reps/side, 45s rest",
roles:[{role:"Athlete",int:"match",cue:"One exhale. Punch-kick, not punch… kick."},{role:"Pad holder",int:"controlled",cue:"Shield for punch, pivot to present open side for kick. Smooth transition."}]},

{id:"005",name:"Kizami → Front-leg Jodan Mawashi-geri",type:"OFF",level:["advanced","elite"],season:"mid-season / peak",intensity:"high",focus:["speed","tactical"],format:"pairs",slot:"main",duration:"10 min",equipment:"Focus mitts",score:"YUKO setup into IPPON finish. Front-leg jodan mawashi = highest-value technique in WKF (3 points).",desc:"Lead-hand kizami-tsuki draws guard up → immediately front-leg mawashi-geri jodan to exposed side of head. Kick comes off same side as punch — arm pulls back as leg fires, using hip rotation to chain. Kick must arrive before opponent resets guard.",sets:"4 × 6 reps/side, 45s rest",
roles:[{role:"Athlete",int:"match",cue:"Kizami must be convincing — sell the jab or the kick never lands."},{role:"Pad holder",int:"controlled",cue:"Hold mitt at jodan. React to kizami as if in fight."}]},

{id:"006",name:"Feint Mae-geri → Jodan Mawashi-geri",type:"OFF",level:["advanced","elite"],season:"mid-season / peak",intensity:"moderate–high",focus:["tactical"],format:"pairs",slot:"main",duration:"10 min",equipment:"None",score:"Converts a WAZA-ARI threat into an IPPON score. Without the feint, jodan mawashi has low hit rate.",desc:"Show clear mae-geri chamber (knee lift, hip drive) to provoke low guard shift, then convert same lift into jodan mawashi-geri without putting foot down. Decision point is at knee height. Progression: partner learns to read the feint, athlete must make chamber more convincing.",sets:"3 × 8 reps/side, 60s rest",
roles:[{role:"Athlete",int:"match",cue:"Chamber must be indistinguishable from real mae-geri."},{role:"Partner",int:"controlled",cue:"React honestly to the feint. If you can read it, say so — that's the feedback loop."}]},

{id:"007",name:"Long Gyaku-tsuki Lunge",type:"OFF",level:["advanced","elite"],season:"pre-season / early-comp",intensity:"high–max",focus:["speed","physical"],format:"pairs",slot:"main",duration:"10 min",equipment:"Head guards",score:"The 'hail mary' YUKO — scores senshu in the first exchange if timed correctly.",desc:"Maximum-reach lunging gyaku-tsuki jodan. Rear leg drives, hip rotates fully, lead shoulder reaches forward for extra centimetres. Drilled against partner retreating at random speed. Must commit through the target line. Sun-dome control: arrive at WKF distance (2cm seniors, 5cm cadets).",sets:"3 × 10 reps, 60s rest",
roles:[{role:"Athlete",int:"max",cue:"Full commitment through the line. Maximum reach."},{role:"Partner",int:"controlled",cue:"Retreat at random speed. Be a moving target, not a punching bag."}]},

{id:"008",name:"Switch-step Mae-geri → Kizami-tsuki",type:"OFF",level:["intermediate","advanced"],season:"any",intensity:"moderate",focus:["technical","tactical"],format:"pairs",slot:"main",duration:"8 min",equipment:"Body shield",score:"Stance-switching disrupts pattern reading. Mae-geri = WAZA-ARI, follow-up kizami = YUKO.",desc:"From mirrored kamae, switch lead leg (rear comes forward, lead goes back), immediately mae-geri chudan off new lead leg, follow with kizami-tsuki on same line. Progression: add gyaku-tsuki chudan for 3-hit chain.",sets:"4 × 6 reps/side, 30s rest",
roles:[{role:"Athlete",int:"match",cue:"Switch + kick is one action. No pause between stance change and technique."},{role:"Shield holder",int:"light",cue:"Hold shield at chudan. Stable base."}]},

{id:"009",name:"Slide Gyaku → Mawashi-geri Jodan Exit",type:"OFF",level:["intermediate","advanced"],season:"mid-season / peak",intensity:"high",focus:["speed","technical"],format:"pairs",slot:"main",duration:"8 min",equipment:"Body shield + mitt",score:"YUKO body punch into IPPON head kick. Exit discipline prevents opponent equalizing.",desc:"Slide into range with gyaku-tsuki chudan to body → immediately front-leg mawashi-geri jodan as gyaku arm pulls back (waist rotation loads the kick). Punch and kick in one exhale. After kick, step back out to safe maai.",sets:"3 × 6 reps/side, 60s rest",
roles:[{role:"Athlete",int:"match",cue:"Punch-kick-EXIT. Score and leave. Lingering gets equalized."},{role:"Pad holder",int:"controlled",cue:"Shield for body, mitt at jodan. Present both targets in sequence."}]},

{id:"010",name:"Push-off Retreat Mawashi-geri",type:"TRN",level:["intermediate","advanced"],season:"any",intensity:"moderate",focus:["technical","tactical"],format:"pairs",slot:"main",duration:"8 min",equipment:"None",score:"Converts dead-range stalls into IPPON from an unexpected angle.",desc:"After a stalled close-range exchange, push off opponent's body/shoulder with lead hand, create one step of distance, fire mawashi-geri jodan off the retreating lead leg. Both legs, both sides. Addresses the WKF-specific problem of chest-range dead zones.",sets:"4 × 5 reps/side, 30s rest",
roles:[{role:"Athlete",int:"match",cue:"Push creates distance. Kick fills it. One rhythm."},{role:"Partner",int:"controlled",cue:"Provide realistic chest-range pressure. Don't collapse or assist the push-off."}]},

{id:"011",name:"Nagashi-uke → Gyaku-tsuki Counter",type:"CTR",level:["intermediate","advanced"],season:"any",intensity:"moderate",focus:["tactical","technical"],format:"pairs",slot:"main",duration:"12 min",equipment:"None (light contact)",score:"Go-no-sen counter. First clean technique of an exchange scores — counter must arrive before attacker resets.",desc:"Partner attacks kizami-tsuki jodan. Defender uses nagashi-uke (deflecting parry) with lead hand to redirect punch past centreline, simultaneously shifting weight to rear leg. As punch passes, fire gyaku-tsuki chudan to open body. Parry and counter are one action. Hold zanshin 1 full second.",sets:"5 × 8 reps/side, 30s rest",
roles:[{role:"Attacker (feeder)",int:"controlled",cue:"Committed, honest kizami-tsuki. Not slow enough to be fake, not fast enough to overwhelm the learning."},{role:"Defender (active)",int:"match",cue:"Parry and counter are ONE action. Full speed on the counter."}]},

{id:"012",name:"Tai-sabaki Interception vs Jodan Mawashi",type:"CTR",level:["advanced","elite"],season:"mid-season / peak",intensity:"high",focus:["speed","tactical"],format:"pairs",slot:"main",duration:"10 min",equipment:"Head guards",score:"Converts opponent's IPPON attempt into your YUKO. If interception arrives first, their kick is nullified.",desc:"Attacker chambers jodan mawashi-geri. Defender reads knee lift, shifts diagonally forward-inside (tai-sabaki), fires kizami-tsuki to head as kick is still travelling. Sen-no-sen — simultaneous with attack. Diagonal step goes inside kick's arc where it has no power.",sets:"3 × 6 reps/side, 60s rest",
roles:[{role:"Attacker",int:"match",cue:"Real jodan mawashi chamber. If you telegraph less, the defender learns more."},{role:"Defender (active)",int:"match",cue:"Read the knee. Move INTO the kick arc. Courage drill."}]},

{id:"013",name:"Step-back Counter Mawashi-geri",type:"CTR",level:["intermediate","advanced"],season:"any",intensity:"moderate–high",focus:["tactical","speed"],format:"pairs",slot:"main",duration:"10 min",equipment:"Head guards",score:"Converts YUKO attack into IPPON counter. Head kick off retreat = high-percentage because attacker's momentum prevents recovery.",desc:"Attacker enters with gyaku-tsuki chudan. Defender steps back, deflects with rear-hand nagashi-uke, immediately fires front-leg mawashi-geri jodan on the swivel — no reset, no pause. Step back creates kicking distance; swivel uses backward momentum to load hip.",sets:"4 × 6 reps/side, 45s rest",
roles:[{role:"Attacker (feeder)",int:"controlled",cue:"Enter with committed gyaku-tsuki. Enough intent to be real, enough control to let the counter develop."},{role:"Defender (active)",int:"match",cue:"Step back, deflect, kick — no pause. Use the backward momentum."}]},

{id:"014",name:"Triangle Block → Angled Gyaku-tsuki",type:"CTR",level:["advanced","elite"],season:"mid-season / peak",intensity:"high",focus:["tactical","mental"],format:"pairs",slot:"main",duration:"10 min",equipment:"Head guards + body shield",score:"Nullifies opponent's IPPON attempt and creates YUKO from an undefendable angle.",desc:"Attacker throws jodan mawashi-geri. Defender steps inside the kick's arc (toward kicking leg), covers head with both forearms forming triangle on kicking side. From inside, pivot to angle and fire gyaku-tsuki chudan to open body. Requires courage.",sets:"3 × 6 reps/side, 60s rest",
roles:[{role:"Attacker",int:"match",cue:"Real jodan mawashi. Controlled power — this is head-height contact."},{role:"Defender (active)",int:"match",cue:"Step INTO the arc. Triangle first, counter second. Courage is the training variable."}]},

{id:"015",name:"Uraken-uchi Slip Counter",type:"CTR",level:["intermediate","advanced"],season:"any",intensity:"moderate–high",focus:["tactical","speed"],format:"pairs",slot:"main",duration:"10 min",equipment:"Head guards",score:"Uraken-uchi scores as YUKO (uchi category). Arrives from blind angle — high success rate vs committed attackers.",desc:"Attacker commits gyaku-tsuki chudan. Defender slips off centreline (lead shoulder drops, weight shifts laterally), lets punch pass, fires uraken-uchi jodan to temple during attacker's committed rotation. Must arrive during recovery phase, not after reset.",sets:"4 × 8 reps/side, 30s rest",
roles:[{role:"Attacker (feeder)",int:"controlled",cue:"Committed gyaku-tsuki. Don't pull it — the defender needs to learn to read commitment."},{role:"Defender (active)",int:"match",cue:"Slip is the setup. Uraken arrives during their recovery, not after."}]},

{id:"016",name:"Counter-Counter Flow (Kaeshi)",type:"CTR",level:["advanced","elite"],season:"mid-season / peak",intensity:"high",focus:["tactical","mental"],format:"pairs",slot:"main",duration:"12 min",equipment:"Full WKF gear",score:"Elite bouts are decided in the counter-counter layer. Only the first clean technique of an exchange scores.",desc:"From free maai: (A) attacks with committed kizami-tsuki → (B) parries and counters with gyaku-tsuki → (A) defends the counter and delivers second-wave counter. Three-link chain. Both commit fully. Rotate roles every 5 exchanges. Progression: open technique choice.",sets:"5 exchanges × 5 rounds/role, 60s rest",
roles:[{role:"Both athletes",int:"match",cue:"Both commit fully. Three-link chain requires honest intent at every link."}]},

{id:"017",name:"Gyaku-tsuki Pad Reaction",type:"REA",level:["intermediate","advanced","elite"],season:"any",intensity:"high",focus:["speed","mental"],format:"pairs",slot:"main",duration:"16 min",equipment:"Focus mitts",score:"Decreased response time → senshu advantage in the opening exchange.",desc:"Coach holds focus mitt at random positions/intervals. Athlete maintains kamae with pulse footwork. When pad appears, fire gyaku-tsuki with minimum reaction delay. Coach varies height (chudan/jodan), angle, timing (regular → irregular → with feints).",sets:"4 × 3-min rounds, 1-min rest",
roles:[{role:"Athlete",int:"match",cue:"Fire on sight. Minimum reaction delay."},{role:"Coach / pad holder",int:"controlled",cue:"Vary height, angle, timing. Add feints in later rounds. YOU control the difficulty."}]},

{id:"018",name:"Multi-Pad Decision Drill",type:"REA",level:["intermediate","advanced","elite"],season:"mid-season / peak",intensity:"high–max",focus:["speed","mental"],format:"pairs",slot:"finisher",duration:"10 min",equipment:"Multiple pads",score:"WKF bouts require choosing the right weapon. Builds weapon selection under time pressure.",desc:"Coach holds multiple pads at varied heights/angles. Pads appear unpredictably — athlete selects correct weapon: kizami for jodan, gyaku for chudan, mawashi for lateral, uraken for angled. Decision-speed, not just reaction-speed.",sets:"4 × 90s rounds, 60s rest",
roles:[{role:"Athlete",int:"max",cue:"Decision AND execution at maximum speed. This is the ceiling drill."},{role:"Coach / pad holder",int:"controlled",cue:"Vary pad position, timing, and angle. Create real decision pressure."}]},

{id:"019",name:"Ball-Drop Reaction Drill",type:"REA",level:["kids","cadet","beginner"],season:"any",intensity:"low–moderate",focus:["speed","mental"],format:"pairs",slot:"warm-up",duration:"8 min",equipment:"Tennis ball",score:"Builds the reaction base all WKF scoring depends on. Fun for kids, developmental for cadets.",desc:"Partner holds tennis ball at shoulder height, drops without warning. Athlete executes kizami-tsuki to intercept before it hits floor. Progression: lower drop height; two balls, only one drops — must read which.",sets:"3 × 15 drops, 30s rest",
roles:[{role:"Athlete",int:"match",cue:"React to the drop. Intercept before it hits the floor."},{role:"Partner (dropper)",int:"light",cue:"Hold at shoulder height. Drop without warning — no tells."}]},

{id:"020",name:"Mirror Footwork Drill",type:"DEF",level:["beginner","intermediate","advanced"],season:"any",intensity:"low–moderate",focus:["tactical"],format:"pairs",slot:"warm-up",duration:"9 min",equipment:"None",score:"Maai control is prerequisite to every score in WKF. Can't land at sun-dome range without it.",desc:"Two athletes in kamae. One leads with footwork (slide in/out, lateral cut, diagonal pivot, feints). Other mirrors in real time with zero lag. Roles switch every 60s. Progression: leader adds kizami-tsuki at random — follower must parry without breaking rhythm.",sets:"6 × 60s rounds, 30s rest",
roles:[{role:"Leader",int:"controlled",cue:"Set the pace. Footwork variety — forward, back, lateral, diagonal. Add kizami in progression."},{role:"Follower (active)",int:"match",cue:"Zero lag. Mirror instantly. Parry without breaking rhythm in progression."}]},

{id:"021",name:"Called-Technique Rapid Fire",type:"REA",level:["beginner","intermediate","advanced"],season:"any",intensity:"moderate–high",focus:["speed","mental"],format:"full-class",slot:"main",duration:"10 min",equipment:"None / mitts optional",score:"Builds technique-selection speed. 'Jogai!' addition trains impulse control under pressure.",desc:"Coach calls technique names randomly ('kizami!', 'mawashi!', 'ura-mawashi!', 'uraken!'). Athlete executes from kamae as fast as possible. Progression: add 'jogai!' calls where athlete steps laterally instead of striking.",sets:"4 × 90s rounds, 60s rest",
roles:[{role:"All athletes",int:"match",cue:"Execute from kamae as fast as possible. No telegraphing, no wind-up."}]},

{id:"022",name:"Moving Focus-Mitt Accuracy",type:"OFF",level:["intermediate","advanced","elite"],season:"mid-season / peak",intensity:"moderate–high",focus:["speed","technical"],format:"pairs",slot:"main",duration:"12 min",equipment:"Focus mitts",score:"WKF scoring requires correct distance on a moving target. Builds live-tracking accuracy.",desc:"Coach holds mitts and moves constantly — forward, backward, laterally, pivoting. Small targets. Athlete tracks, closes distance, lands clean kizami or gyaku on moving mitt. Coach varies speed and applies light pressure between presentations.",sets:"3 × 3-min rounds, 1-min rest",
roles:[{role:"Athlete",int:"match",cue:"Track, close, land. Accuracy on a moving target."},{role:"Coach / pad holder",int:"controlled",cue:"Move unpredictably. Small targets. Apply shoulder checks between presentations."}]},

{id:"023",name:"Kabe Kumite (Wall Sparring)",type:"DEF",level:["advanced","elite"],season:"mid-season / peak",intensity:"high–max",focus:["mental","tactical"],format:"pairs",slot:"finisher",duration:"12 min",equipment:"Full WKF gear",score:"WKF's 8m tatami means the edge is always close. Fighting off the wall avoids jogai and creates counter-scoring.",desc:"Defender stands heels against wall/tatami edge. Attacker free-attacks. Defender cannot retreat — must use tai-sabaki, nagashi-uke, or sen-no-sen counters. Builds skill of fighting with nowhere to go.",sets:"6 × 60s rounds (3/role), 60s rest",
roles:[{role:"Attacker",int:"match",cue:"Full offensive pressure. Pin and score."},{role:"Defender (active)",int:"match",cue:"No retreat. Tai-sabaki, counter, or eat it. Pressure is the teacher."}]},

{id:"024",name:"U-Drill (Angle-Cutting Pressure)",type:"POS",level:["intermediate","advanced","elite"],season:"mid-season / peak",intensity:"moderate",focus:["tactical"],format:"pairs",slot:"main",duration:"8 min",equipment:"None",score:"Ring-cutting forces opponent toward tatami edge (jogai). Positional dominance creates scoring without raw speed.",desc:"Athlete follows U-shaped path: forward pressure → lateral cut → forward pressure on new line. Partner retreats straight — the U cuts off their angle. First footwork only, then kizami at each direction change, then free technique choice.",sets:"4 × 4 U-patterns/dir, 30s rest",
roles:[{role:"Athlete (presser)",int:"match",cue:"Own the angles. Cut off retreat lines."},{role:"Partner (retreater)",int:"light",cue:"Retreat in straight lines. Be the training dummy for angle-cutting — don't fight it."}]},

{id:"025",name:"Pulse Footwork Drill",type:"POS",level:["beginner","intermediate","advanced"],season:"any",intensity:"low–moderate",focus:["technical","physical"],format:"solo / full-class",slot:"warm-up",duration:"8 min",equipment:"None",score:"The pulse is the foundation of all WKF movement. Without it, every technique starts from a dead stop.",desc:"Maintain on-the-balls-of-the-feet pulse rhythm in kamae — constant micro-bounce keeping body loaded for any direction. Phase 1: pulse only (2 min). Phase 2: add kizami at random (2 min). Phase 3: add mawashi at random (2 min).",sets:"3 × 2-min phases, 30s rest",
roles:[{role:"All athletes",int:"controlled",cue:"Rhythm first, speed second. Stay on the balls of the feet."}]},

{id:"026",name:"Circle Belt Drill",type:"POS",level:["intermediate","advanced","elite"],season:"mid-season / peak",intensity:"moderate–high",focus:["tactical","mental"],format:"small-group",slot:"main",duration:"12 min",equipment:"Belt + WKF gear",score:"Trains 360-degree spatial awareness inside the WKF ring boundary.",desc:"Belt laid in circle on tatami. 3–4 athletes work footwork around circle maintaining kamae and pulse. At coach's signal, any athlete can attack any other. Must maintain 360° awareness.",sets:"4 × 2-min rounds, 1-min rest",
roles:[{role:"All athletes",int:"match",cue:"360° awareness. Attack on signal, defend on instinct."}]},

{id:"027",name:"Happo Kumite (8-Direction)",type:"REA",level:["advanced","elite"],season:"mid-season / peak",intensity:"high–max",focus:["tactical","mental","physical"],format:"small-group",slot:"finisher",duration:"15 min",equipment:"Full WKF gear",score:"Replicates multi-threat cognitive load of WKF competition.",desc:"Defender in centre. 4–8 attackers at compass points. Each attacks with single committed technique at random intervals. Defender responds with appropriate counter (varying each time). 30s for cadets, up to 2 min for elite.",sets:"3–4 rounds/defender, 90s rest",
roles:[{role:"Defender (centre)",int:"max",cue:"Every direction is live. Respond with the right counter every time."},{role:"Attackers (ring)",int:"controlled",cue:"Single committed technique. Honest intent but not trying to overwhelm — one at a time."}]},

{id:"028",name:"Corner Escape Drill",type:"POS",level:["advanced","elite"],season:"mid-season / peak",intensity:"high",focus:["tactical","mental"],format:"pairs",slot:"main",duration:"12 min",equipment:"Full WKF gear",score:"Cornered athlete who escapes and scores wins. Presser who seals forces jogai.",desc:"Two athletes free-spar, one driven into tatami corner. Cornered athlete practises: pivot off back foot, diagonal slide off corner, sen-no-sen counter on incoming pressure. Reverse roles every 60s.",sets:"6 × 60s rounds (3/role), 60s rest",
roles:[{role:"Presser",int:"match",cue:"Seal the corner. Force jogai or score."},{role:"Cornered (active)",int:"match",cue:"Escape and score. Pivot, slide, or counter — but get out."}]},

{id:"029",name:"Jiyu Kumite Line Drill",type:"TRN",level:["intermediate","advanced","elite"],season:"mid-season / peak",intensity:"moderate–high",focus:["tactical","mental"],format:"full-class",slot:"main",duration:"15 min",equipment:"Full WKF gear",score:"Senshu (first score) wins draws. Trains winning the opening exchange — most valuable tactical asset.",desc:"Two lines face off. Athletes step to maai, take kamae. One exchange only — first clean technique scores. Rotate to end of opposite line. Coach calls YAME after each exchange, identifies scoring technique.",sets:"15–20 exchanges/athlete, continuous",
roles:[{role:"Both athletes",int:"match",cue:"One exchange, first clean technique wins. Full commitment from the first step."}]},

{id:"030",name:"Resistance-Band Dynamic Warm-Up",type:"WU",level:["intermediate","advanced","elite"],season:"any",intensity:"moderate",focus:["physical","speed"],format:"solo / full-class",slot:"warm-up",duration:"12 min",equipment:"Resistance band (~10% BW)",score:"Peer-reviewed: ~7.3% faster punch reaction time vs body-weight-only warm-up.",desc:"12-minute protocol with wearable resistance band at ~10% body-mass tension. Dynamic stretching, kumite-specific movement patterns (slides, pivots, level changes), technique shadows under resistance.",sets:"Continuous 12-min protocol",
roles:[{role:"All athletes",int:"controlled",cue:"Focus on movement quality under resistance. Not a conditioning drill — it's a primer."}]}
];
const SK_DRILLS_PT=[
{id:"001",name:"Kizami-tsuki — Entrada Deslizante",type:"OFF",level:["intermédio","avançado"],season:"qualquer",intensity:"moderada",focus:["técnico","velocidade"],format:"a pares",slot:"principal",duration:"8–10 min",equipment:"Luvas de foco",score:"Kizami-tsuki = ~44% de todas as técnicas de mão pontuadas na WKF. Arma YUKO principal.",desc:"A partir de kamae livre a maai longo, puxa o pé de trás para junto do pé da frente (ganhando distância sem telegrafar) e dispara kizami-tsuki jodan numa única ação. O deslize 'compra um tempo' — o soco chega antes de o adversário registar o avanço. Estalo conduzido pelo ombro, não rotação total da anca. O parceiro segura a luva de foco a jodan e recua de forma imprevisível.",sets:"5 × 10 reps/lado, 30s descanso",
roles:[{role:"Atleta",int:"match",cue:"Deslize + estalo à velocidade máxima. Vende o roubo de distância."},{role:"Quem segura a luva",int:"controlled",cue:"Recua de forma imprevisível. Dá um alvo vivo, não parado."}]},

{id:"002",name:"Gyaku-tsuki — Linha de Potência",type:"OFF",level:["iniciante","intermédio"],season:"pré-época / qualquer",intensity:"moderada",focus:["técnico","físico"],format:"a pares",slot:"principal",duration:"10 min",equipment:"Escudo de corpo",score:"Gyaku-tsuki = ~58% dos WAZA-ARI em competição. Mecânica de potência limpa é inegociável.",desc:"Impulsiona-te na perna de trás, roda a anca por completo, entrega gyaku-tsuki chudan ao escudo de corpo. Cadeia cinética completa: empurrão do calcanhar de trás → rotação da anca → extensão do ombro → punho. Tem de mostrar zanshin durante 1 segundo após o impacto antes de recompor.",sets:"4 × 8 reps/lado, 45s descanso",
roles:[{role:"Atleta",int:"match",cue:"Cadeia cinética completa. Aterra com autoridade."},{role:"Quem segura o escudo",int:"light",cue:"Firma o escudo a chudan. Absorve, não resistas."}]},

{id:"003",name:"Kizami → Gyaku — Soco Duplo",type:"OFF",level:["intermédio","avançado"],season:"qualquer",intensity:"alta",focus:["velocidade","tático"],format:"a pares",slot:"principal",duration:"8 min",equipment:"Luvas de foco × 2",score:"Combinação de maior percentagem de pontuação na WKF. O segundo soco pontua porque o primeiro perturba a guarda.",desc:"Kizami-tsuki jodan puxa a guarda para cima → imediatamente gyaku-tsuki chudan à medida que as mãos sobem. Uma ação contínua — o kizami abre a porta, o gyaku pontua. Tem de cobrir a distância durante o kizami para o gyaku entrar sem um segundo passo. Progressão: o parceiro acrescenta movimento lateral aleatório.",sets:"5 × 8 reps, 30s descanso",
roles:[{role:"Atleta",int:"match",cue:"Uma ação contínua. Cobre a distância no kizami."},{role:"Quem segura a luva",int:"controlled",cue:"Apresenta alvos a jodan + chudan. Acrescenta movimento lateral na progressão."}]},

{id:"004",name:"Gyaku-tsuki → Mawashi-geri Chudan",type:"OFF",level:["intermédio","avançado","elite"],season:"meio da época / pico",intensity:"alta",focus:["velocidade","tático"],format:"a pares",slot:"principal",duration:"10 min",equipment:"Escudo de corpo + luva",score:"Preparação YUKO para finalização WAZA-ARI. A transição mão-perna é onde a maioria dos atletas telegrafa.",desc:"Gyaku-tsuki chudan puxa a guarda para baixo → imediatamente mawashi-geri chudan da perna de trás. Soco e pontapé numa só expiração — não dois tempos. O treinador segura o escudo para o soco e pivota para apresentar o lado aberto para o pontapé. As mãos ficam em cima entre técnicas.",sets:"4 × 6 reps/lado, 45s descanso",
roles:[{role:"Atleta",int:"match",cue:"Uma expiração. Soco-pontapé, não soco… pontapé."},{role:"Quem segura a luva",int:"controlled",cue:"Escudo para o soco, pivota para apresentar o lado aberto ao pontapé. Transição suave."}]},

{id:"005",name:"Kizami → Mawashi-geri Jodan da Perna da Frente",type:"OFF",level:["avançado","elite"],season:"meio da época / pico",intensity:"alta",focus:["velocidade","tático"],format:"a pares",slot:"principal",duration:"10 min",equipment:"Luvas de foco",score:"Preparação YUKO para finalização IPPON. Mawashi jodan da perna da frente = técnica de maior valor na WKF (3 pontos).",desc:"Kizami-tsuki da mão da frente puxa a guarda para cima → imediatamente mawashi-geri jodan da perna da frente para o lado exposto da cabeça. O pontapé sai do mesmo lado do soco — o braço recolhe enquanto a perna dispara, usando a rotação da anca para encadear. O pontapé tem de chegar antes de o adversário recompor a guarda.",sets:"4 × 6 reps/lado, 45s descanso",
roles:[{role:"Atleta",int:"match",cue:"O kizami tem de ser convincente — vende o jab ou o pontapé nunca entra."},{role:"Quem segura a luva",int:"controlled",cue:"Segura a luva a jodan. Reage ao kizami como se estivesses em combate."}]},

{id:"006",name:"Finta Mae-geri → Mawashi-geri Jodan",type:"OFF",level:["avançado","elite"],season:"meio da época / pico",intensity:"moderada–alta",focus:["tático"],format:"a pares",slot:"principal",duration:"10 min",equipment:"Nenhum",score:"Converte uma ameaça de WAZA-ARI numa pontuação IPPON. Sem a finta, o mawashi jodan tem baixa taxa de acerto.",desc:"Mostra um chamamento claro de mae-geri (joelho a subir, anca a impulsionar) para provocar a descida da guarda, depois converte a mesma subida em mawashi-geri jodan sem pousar o pé. O ponto de decisão é à altura do joelho. Progressão: o parceiro aprende a ler a finta e o atleta tem de tornar o chamamento mais convincente.",sets:"3 × 8 reps/lado, 60s descanso",
roles:[{role:"Atleta",int:"match",cue:"O chamamento tem de ser indistinguível de um mae-geri real."},{role:"Parceiro",int:"controlled",cue:"Reage honestamente à finta. Se a conseguires ler, di-lo — é esse o ciclo de feedback."}]},

{id:"007",name:"Gyaku-tsuki em Avanço Longo",type:"OFF",level:["avançado","elite"],season:"pré-época / início de competição",intensity:"alta–máxima",focus:["velocidade","físico"],format:"a pares",slot:"principal",duration:"10 min",equipment:"Protetores de cabeça",score:"O YUKO 'tudo ou nada' — pontua o senshu na primeira troca se for cronometrado corretamente.",desc:"Gyaku-tsuki jodan em avanço de alcance máximo. A perna de trás impulsiona, a anca roda por completo, o ombro da frente estende-se para ganhar centímetros extra. Treinado contra um parceiro que recua a velocidade aleatória. Tem de comprometer através da linha do alvo. Controlo sun-dome: chega à distância WKF (2cm seniores, 5cm cadetes).",sets:"3 × 10 reps, 60s descanso",
roles:[{role:"Atleta",int:"match",cue:"Compromisso total através da linha. Alcance máximo."},{role:"Parceiro",int:"controlled",cue:"Recua a velocidade aleatória. Sê um alvo móvel, não um saco de pancada."}]},

{id:"008",name:"Troca de Passo Mae-geri → Kizami-tsuki",type:"OFF",level:["intermédio","avançado"],season:"qualquer",intensity:"moderada",focus:["técnico","tático"],format:"a pares",slot:"principal",duration:"8 min",equipment:"Escudo de corpo",score:"A troca de guarda perturba a leitura de padrões. Mae-geri = WAZA-ARI, kizami de seguimento = YUKO.",desc:"A partir de kamae espelhado, troca a perna da frente (a de trás vem à frente, a da frente vai para trás), imediatamente mae-geri chudan da nova perna da frente, segue com kizami-tsuki na mesma linha. Progressão: acrescenta gyaku-tsuki chudan para uma cadeia de 3 golpes.",sets:"4 × 6 reps/lado, 30s descanso",
roles:[{role:"Atleta",int:"match",cue:"Troca + pontapé é uma só ação. Sem pausa entre a mudança de guarda e a técnica."},{role:"Quem segura o escudo",int:"light",cue:"Segura o escudo a chudan. Base estável."}]},

{id:"009",name:"Deslize Gyaku → Saída Mawashi-geri Jodan",type:"OFF",level:["intermédio","avançado"],season:"meio da época / pico",intensity:"alta",focus:["velocidade","técnico"],format:"a pares",slot:"principal",duration:"8 min",equipment:"Escudo de corpo + luva",score:"Soco YUKO ao tronco para pontapé IPPON à cabeça. A disciplina de saída evita que o adversário empate.",desc:"Desliza para a distância com gyaku-tsuki chudan ao tronco → imediatamente mawashi-geri jodan da perna da frente enquanto o braço do gyaku recolhe (a rotação da cintura carrega o pontapé). Soco e pontapé numa só expiração. Após o pontapé, sai para maai seguro.",sets:"3 × 6 reps/lado, 60s descanso",
roles:[{role:"Atleta",int:"match",cue:"Soco-pontapé-SAÍDA. Pontua e sai. Quem fica é empatado."},{role:"Quem segura a luva",int:"controlled",cue:"Escudo para o tronco, luva a jodan. Apresenta ambos os alvos em sequência."}]},

{id:"010",name:"Mawashi-geri de Recuo com Empurrão",type:"TRN",level:["intermédio","avançado"],season:"qualquer",intensity:"moderada",focus:["técnico","tático"],format:"a pares",slot:"principal",duration:"8 min",equipment:"Nenhum",score:"Converte impasses de distância morta em IPPON a partir de um ângulo inesperado.",desc:"Após uma troca encravada a curta distância, empurra o corpo/ombro do adversário com a mão da frente, cria um passo de distância, dispara mawashi-geri jodan da perna da frente em recuo. Ambas as pernas, ambos os lados. Resolve o problema específico da WKF das zonas mortas à distância do peito.",sets:"4 × 5 reps/lado, 30s descanso",
roles:[{role:"Atleta",int:"match",cue:"O empurrão cria distância. O pontapé preenche-a. Um só ritmo."},{role:"Parceiro",int:"controlled",cue:"Dá pressão realista à distância do peito. Não colapses nem ajudes o empurrão."}]},

{id:"011",name:"Contra-ataque Nagashi-uke → Gyaku-tsuki",type:"CTR",level:["intermédio","avançado"],season:"qualquer",intensity:"moderada",focus:["tático","técnico"],format:"a pares",slot:"principal",duration:"12 min",equipment:"Nenhum (contacto leve)",score:"Contra-ataque go-no-sen. A primeira técnica limpa de uma troca pontua — o contra tem de chegar antes de o atacante recompor.",desc:"O parceiro ataca kizami-tsuki jodan. O defensor usa nagashi-uke (parada de desvio) com a mão da frente para redirecionar o soco para fora da linha central, transferindo simultaneamente o peso para a perna de trás. Quando o soco passa, dispara gyaku-tsuki chudan ao tronco aberto. Parada e contra são uma só ação. Mantém zanshin 1 segundo.",sets:"5 × 8 reps/lado, 30s descanso",
roles:[{role:"Atacante (alimentador)",int:"controlled",cue:"Kizami-tsuki comprometido e honesto. Nem tão lento que seja falso, nem tão rápido que sufoque a aprendizagem."},{role:"Defensor (ativo)",int:"match",cue:"Parada e contra são UMA ação. Velocidade máxima no contra."}]},

{id:"012",name:"Interceção Tai-sabaki vs Mawashi Jodan",type:"CTR",level:["avançado","elite"],season:"meio da época / pico",intensity:"alta",focus:["velocidade","tático"],format:"a pares",slot:"principal",duration:"10 min",equipment:"Protetores de cabeça",score:"Converte a tentativa de IPPON do adversário no teu YUKO. Se a interceção chegar primeiro, o pontapé dele é anulado.",desc:"O atacante chama mawashi-geri jodan. O defensor lê a subida do joelho, desloca-se na diagonal para a frente e para dentro (tai-sabaki) e dispara kizami-tsuki à cabeça enquanto o pontapé ainda viaja. Sen-no-sen — simultâneo com o ataque. O passo diagonal entra no interior do arco do pontapé, onde este não tem potência.",sets:"3 × 6 reps/lado, 60s descanso",
roles:[{role:"Atacante",int:"match",cue:"Chamamento real de mawashi jodan. Quanto menos telegrafares, mais o defensor aprende."},{role:"Defensor (ativo)",int:"match",cue:"Lê o joelho. Entra PARA DENTRO do arco do pontapé. Exercício de coragem."}]},

{id:"013",name:"Contra-ataque Mawashi-geri com Recuo",type:"CTR",level:["intermédio","avançado"],season:"qualquer",intensity:"moderada–alta",focus:["tático","velocidade"],format:"a pares",slot:"principal",duration:"10 min",equipment:"Protetores de cabeça",score:"Converte ataque YUKO em contra IPPON. Pontapé à cabeça em recuo = alta percentagem porque o impulso do atacante impede a recuperação.",desc:"O atacante entra com gyaku-tsuki chudan. O defensor recua, desvia com nagashi-uke da mão de trás, imediatamente dispara mawashi-geri jodan da perna da frente na rotação — sem recompor, sem pausa. O recuo cria distância de pontapé; a rotação usa o impulso para trás para carregar a anca.",sets:"4 × 6 reps/lado, 45s descanso",
roles:[{role:"Atacante (alimentador)",int:"controlled",cue:"Entra com gyaku-tsuki comprometido. Intenção suficiente para ser real, controlo suficiente para o contra se desenvolver."},{role:"Defensor (ativo)",int:"match",cue:"Recua, desvia, pontapeia — sem pausa. Usa o impulso para trás."}]},

{id:"014",name:"Bloqueio em Triângulo → Gyaku-tsuki Angulado",type:"CTR",level:["avançado","elite"],season:"meio da época / pico",intensity:"alta",focus:["tático","mental"],format:"a pares",slot:"principal",duration:"10 min",equipment:"Protetores de cabeça + escudo de corpo",score:"Anula a tentativa de IPPON do adversário e cria YUKO a partir de um ângulo indefensável.",desc:"O atacante lança mawashi-geri jodan. O defensor entra para o interior do arco do pontapé (em direção à perna que pontapeia), cobre a cabeça com ambos os antebraços formando um triângulo do lado do pontapé. De dentro, pivota para o ângulo e dispara gyaku-tsuki chudan ao tronco aberto. Exige coragem.",sets:"3 × 6 reps/lado, 60s descanso",
roles:[{role:"Atacante",int:"match",cue:"Mawashi jodan real. Potência controlada — isto é contacto à altura da cabeça."},{role:"Defensor (ativo)",int:"match",cue:"Entra PARA DENTRO do arco. Triângulo primeiro, contra depois. A coragem é a variável de treino."}]},

{id:"015",name:"Contra-ataque Uraken-uchi com Esquiva",type:"CTR",level:["intermédio","avançado"],season:"qualquer",intensity:"moderada–alta",focus:["tático","velocidade"],format:"a pares",slot:"principal",duration:"10 min",equipment:"Protetores de cabeça",score:"Uraken-uchi pontua como YUKO (categoria uchi). Chega de um ângulo cego — alta taxa de sucesso contra atacantes comprometidos.",desc:"O atacante compromete gyaku-tsuki chudan. O defensor esquiva para fora da linha central (ombro da frente desce, peso desloca-se lateralmente), deixa o soco passar, dispara uraken-uchi jodan à têmpora durante a rotação comprometida do atacante. Tem de chegar durante a fase de recuperação, não após recompor.",sets:"4 × 8 reps/lado, 30s descanso",
roles:[{role:"Atacante (alimentador)",int:"controlled",cue:"Gyaku-tsuki comprometido. Não o puxes — o defensor precisa de aprender a ler o compromisso."},{role:"Defensor (ativo)",int:"match",cue:"A esquiva é a preparação. O uraken chega durante a recuperação dele, não depois."}]},

{id:"016",name:"Fluxo Contra-Contra (Kaeshi)",type:"CTR",level:["avançado","elite"],season:"meio da época / pico",intensity:"alta",focus:["tático","mental"],format:"a pares",slot:"principal",duration:"12 min",equipment:"Equipamento WKF completo",score:"Os combates de elite decidem-se na camada contra-contra. Só a primeira técnica limpa de uma troca pontua.",desc:"A partir de maai livre: (A) ataca com kizami-tsuki comprometido → (B) para e contra-ataca com gyaku-tsuki → (A) defende o contra e entrega um contra de segunda vaga. Cadeia de três elos. Ambos se comprometem por completo. Rodam de papel a cada 5 trocas. Progressão: escolha livre de técnica.",sets:"5 trocas × 5 rondas/papel, 60s descanso",
roles:[{role:"Ambos os atletas",int:"match",cue:"Ambos se comprometem por completo. Uma cadeia de três elos exige intenção honesta em cada elo."}]},

{id:"017",name:"Reação de Gyaku-tsuki à Luva",type:"REA",level:["intermédio","avançado","elite"],season:"qualquer",intensity:"alta",focus:["velocidade","mental"],format:"a pares",slot:"principal",duration:"16 min",equipment:"Luvas de foco",score:"Tempo de resposta reduzido → vantagem senshu na troca de abertura.",desc:"O treinador segura a luva de foco em posições/intervalos aleatórios. O atleta mantém kamae com footwork em pulsação. Quando a luva aparece, dispara gyaku-tsuki com atraso de reação mínimo. O treinador varia a altura (chudan/jodan), o ângulo e o tempo (regular → irregular → com fintas).",sets:"4 × rondas de 3 min, 1 min descanso",
roles:[{role:"Atleta",int:"match",cue:"Dispara à vista. Atraso de reação mínimo."},{role:"Treinador / quem segura a luva",int:"controlled",cue:"Varia altura, ângulo, tempo. Acrescenta fintas nas rondas seguintes. ÉS TU que controlas a dificuldade."}]},

{id:"018",name:"Exercício de Decisão Multi-Luva",type:"REA",level:["intermédio","avançado","elite"],season:"meio da época / pico",intensity:"alta–máxima",focus:["velocidade","mental"],format:"a pares",slot:"final",duration:"10 min",equipment:"Várias luvas",score:"Os combates WKF exigem escolher a arma certa. Desenvolve a seleção de arma sob pressão de tempo.",desc:"O treinador segura várias luvas a alturas/ângulos variados. As luvas aparecem de forma imprevisível — o atleta seleciona a arma correta: kizami para jodan, gyaku para chudan, mawashi para lateral, uraken para angulado. Velocidade de decisão, não só de reação.",sets:"4 × rondas de 90s, 60s descanso",
roles:[{role:"Atleta",int:"max",cue:"Decisão E execução à velocidade máxima. É o exercício-teto."},{role:"Treinador / quem segura a luva",int:"controlled",cue:"Varia posição, tempo e ângulo da luva. Cria pressão de decisão real."}]},

{id:"019",name:"Exercício de Reação à Queda da Bola",type:"REA",level:["crianças","cadete","iniciante"],season:"qualquer",intensity:"baixa–moderada",focus:["velocidade","mental"],format:"a pares",slot:"aquecimento",duration:"8 min",equipment:"Bola de ténis",score:"Constrói a base de reação de que depende toda a pontuação WKF. Divertido para crianças, desenvolvimental para cadetes.",desc:"O parceiro segura a bola de ténis à altura do ombro e larga-a sem aviso. O atleta executa kizami-tsuki para intercetar antes de tocar no chão. Progressão: baixar a altura de queda; duas bolas, só uma cai — tem de ler qual.",sets:"3 × 15 quedas, 30s descanso",
roles:[{role:"Atleta",int:"match",cue:"Reage à queda. Interceta antes de tocar no chão."},{role:"Parceiro (lançador)",int:"light",cue:"Segura à altura do ombro. Larga sem aviso — sem pistas."}]},

{id:"020",name:"Exercício de Footwork em Espelho",type:"DEF",level:["iniciante","intermédio","avançado"],season:"qualquer",intensity:"baixa–moderada",focus:["tático"],format:"a pares",slot:"aquecimento",duration:"9 min",equipment:"Nenhum",score:"O controlo de maai é pré-requisito de toda a pontuação na WKF. Sem ele, não se entra à distância sun-dome.",desc:"Dois atletas em kamae. Um lidera com footwork (deslizes para dentro/fora, corte lateral, pivô diagonal, fintas). O outro espelha em tempo real com zero atraso. Os papéis trocam a cada 60s. Progressão: o líder acrescenta kizami-tsuki aleatório — o seguidor tem de parar sem quebrar o ritmo.",sets:"6 × rondas de 60s, 30s descanso",
roles:[{role:"Líder",int:"controlled",cue:"Define o ritmo. Variedade de footwork — frente, trás, lateral, diagonal. Acrescenta kizami na progressão."},{role:"Seguidor (ativo)",int:"match",cue:"Zero atraso. Espelha instantaneamente. Para sem quebrar o ritmo na progressão."}]},

{id:"021",name:"Técnica Chamada — Fogo Rápido",type:"REA",level:["iniciante","intermédio","avançado"],season:"qualquer",intensity:"moderada–alta",focus:["velocidade","mental"],format:"turma",slot:"principal",duration:"10 min",equipment:"Nenhum / luvas opcional",score:"Desenvolve a velocidade de seleção de técnica. A adição de 'jogai!' treina o controlo de impulso sob pressão.",desc:"O treinador chama nomes de técnicas ao acaso ('kizami!', 'mawashi!', 'ura-mawashi!', 'uraken!'). O atleta executa a partir de kamae o mais rápido possível. Progressão: acrescenta chamadas 'jogai!' em que o atleta dá um passo lateral em vez de golpear.",sets:"4 × rondas de 90s, 60s descanso",
roles:[{role:"Todos os atletas",int:"match",cue:"Executa a partir de kamae o mais rápido possível. Sem telegrafar, sem balanço."}]},

{id:"022",name:"Precisão em Luva de Foco em Movimento",type:"OFF",level:["intermédio","avançado","elite"],season:"meio da época / pico",intensity:"moderada–alta",focus:["velocidade","técnico"],format:"a pares",slot:"principal",duration:"12 min",equipment:"Luvas de foco",score:"A pontuação WKF exige distância correta sobre um alvo móvel. Desenvolve a precisão de acompanhamento ao vivo.",desc:"O treinador segura as luvas e move-se constantemente — frente, trás, lateralmente, em pivô. Alvos pequenos. O atleta acompanha, fecha a distância e acerta kizami ou gyaku limpo na luva em movimento. O treinador varia a velocidade e aplica pressão leve entre apresentações.",sets:"3 × rondas de 3 min, 1 min descanso",
roles:[{role:"Atleta",int:"match",cue:"Acompanha, fecha, acerta. Precisão sobre um alvo móvel."},{role:"Treinador / quem segura a luva",int:"controlled",cue:"Move-te de forma imprevisível. Alvos pequenos. Aplica encontrões de ombro entre apresentações."}]},

{id:"023",name:"Kabe Kumite (Combate à Parede)",type:"DEF",level:["avançado","elite"],season:"meio da época / pico",intensity:"alta–máxima",focus:["mental","tático"],format:"a pares",slot:"final",duration:"12 min",equipment:"Equipamento WKF completo",score:"O tatami de 8m da WKF significa que o limite está sempre perto. Combater junto à parede evita jogai e cria pontuação de contra.",desc:"O defensor fica com os calcanhares contra a parede/limite do tatami. O atacante ataca livremente. O defensor não pode recuar — tem de usar tai-sabaki, nagashi-uke ou contras sen-no-sen. Desenvolve a competência de combater sem ter para onde ir.",sets:"6 × rondas de 60s (3/papel), 60s descanso",
roles:[{role:"Atacante",int:"match",cue:"Pressão ofensiva total. Encurrala e pontua."},{role:"Defensor (ativo)",int:"match",cue:"Sem recuo. Tai-sabaki, contra, ou aguenta. A pressão é o professor."}]},

{id:"024",name:"Exercício em U (Pressão de Corte de Ângulo)",type:"POS",level:["intermédio","avançado","elite"],season:"meio da época / pico",intensity:"moderada",focus:["tático"],format:"a pares",slot:"principal",duration:"8 min",equipment:"Nenhum",score:"O corte de ringue força o adversário para o limite do tatami (jogai). O domínio posicional cria pontuação sem velocidade pura.",desc:"O atleta segue um percurso em U: pressão em frente → corte lateral → pressão em frente na nova linha. O parceiro recua a direito — o U corta-lhe o ângulo. Primeiro só footwork, depois kizami a cada mudança de direção, depois escolha livre de técnica.",sets:"4 × 4 padrões em U/dir, 30s descanso",
roles:[{role:"Atleta (pressionador)",int:"match",cue:"Domina os ângulos. Corta as linhas de recuo."},{role:"Parceiro (recuado)",int:"light",cue:"Recua em linha reta. Sê o boneco de treino para o corte de ângulo — não lutes contra."}]},

{id:"025",name:"Exercício de Footwork em Pulsação",type:"POS",level:["iniciante","intermédio","avançado"],season:"qualquer",intensity:"baixa–moderada",focus:["técnico","físico"],format:"individual / turma",slot:"aquecimento",duration:"8 min",equipment:"Nenhum",score:"A pulsação é a base de todo o movimento WKF. Sem ela, cada técnica começa de paragem total.",desc:"Mantém o ritmo de pulsação na ponta dos pés em kamae — micro-saltos constantes que mantêm o corpo carregado para qualquer direção. Fase 1: só pulsação (2 min). Fase 2: acrescenta kizami aleatório (2 min). Fase 3: acrescenta mawashi aleatório (2 min).",sets:"3 × fases de 2 min, 30s descanso",
roles:[{role:"Todos os atletas",int:"controlled",cue:"Ritmo primeiro, velocidade depois. Mantém-te na ponta dos pés."}]},

{id:"026",name:"Exercício do Cinto em Círculo",type:"POS",level:["intermédio","avançado","elite"],season:"meio da época / pico",intensity:"moderada–alta",focus:["tático","mental"],format:"grupo pequeno",slot:"principal",duration:"12 min",equipment:"Cinto + equipamento WKF",score:"Treina a consciência espacial de 360 graus dentro do limite do ringue WKF.",desc:"Cinto disposto em círculo no tatami. 3–4 atletas trabalham footwork à volta do círculo mantendo kamae e pulsação. Ao sinal do treinador, qualquer atleta pode atacar qualquer outro. Tem de manter consciência de 360°.",sets:"4 × rondas de 2 min, 1 min descanso",
roles:[{role:"Todos os atletas",int:"match",cue:"Consciência de 360°. Ataca ao sinal, defende por instinto."}]},

{id:"027",name:"Happo Kumite (8 Direções)",type:"REA",level:["avançado","elite"],season:"meio da época / pico",intensity:"alta–máxima",focus:["tático","mental","físico"],format:"grupo pequeno",slot:"final",duration:"15 min",equipment:"Equipamento WKF completo",score:"Replica a carga cognitiva de múltiplas ameaças da competição WKF.",desc:"Defensor ao centro. 4–8 atacantes nos pontos cardeais. Cada um ataca com uma única técnica comprometida a intervalos aleatórios. O defensor responde com o contra apropriado (variando de cada vez). 30s para cadetes, até 2 min para elite.",sets:"3–4 rondas/defensor, 90s descanso",
roles:[{role:"Defensor (centro)",int:"max",cue:"Todas as direções estão vivas. Responde com o contra certo de cada vez."},{role:"Atacantes (anel)",int:"controlled",cue:"Uma única técnica comprometida. Intenção honesta mas sem tentar sufocar — um de cada vez."}]},

{id:"028",name:"Exercício de Fuga do Canto",type:"POS",level:["avançado","elite"],season:"meio da época / pico",intensity:"alta",focus:["tático","mental"],format:"a pares",slot:"principal",duration:"12 min",equipment:"Equipamento WKF completo",score:"O atleta encurralado que foge e pontua vence. O pressionador que sela força jogai.",desc:"Dois atletas em combate livre, um empurrado para o canto do tatami. O atleta encurralado pratica: pivô no pé de trás, deslize diagonal para fora do canto, contra sen-no-sen à pressão que entra. Inverte papéis a cada 60s.",sets:"6 × rondas de 60s (3/papel), 60s descanso",
roles:[{role:"Pressionador",int:"match",cue:"Sela o canto. Força jogai ou pontua."},{role:"Encurralado (ativo)",int:"match",cue:"Foge e pontua. Pivô, deslize ou contra — mas sai."}]},

{id:"029",name:"Exercício em Linha de Jiyu Kumite",type:"TRN",level:["intermédio","avançado","elite"],season:"meio da época / pico",intensity:"moderada–alta",focus:["tático","mental"],format:"turma",slot:"principal",duration:"15 min",equipment:"Equipamento WKF completo",score:"O senshu (primeira pontuação) vence empates. Treina vencer a troca de abertura — o ativo tático mais valioso.",desc:"Duas linhas frente a frente. Os atletas dão um passo até maai e tomam kamae. Uma única troca — a primeira técnica limpa pontua. Roda para o fim da linha oposta. O treinador chama YAME após cada troca e identifica a técnica que pontuou.",sets:"15–20 trocas/atleta, contínuo",
roles:[{role:"Ambos os atletas",int:"match",cue:"Uma troca, a primeira técnica limpa vence. Compromisso total desde o primeiro passo."}]},

{id:"030",name:"Aquecimento Dinâmico com Banda Elástica",type:"WU",level:["intermédio","avançado","elite"],season:"qualquer",intensity:"moderada",focus:["físico","velocidade"],format:"individual / turma",slot:"aquecimento",duration:"12 min",equipment:"Banda elástica (~10% PC)",score:"Revisto por pares: ~7,3% mais rápido no tempo de reação do soco face a aquecimento só com peso corporal.",desc:"Protocolo de 12 minutos com banda elástica vestível a ~10% da massa corporal. Alongamento dinâmico, padrões de movimento específicos de kumite (deslizes, pivôs, mudanças de nível), sombras de técnica sob resistência.",sets:"Protocolo contínuo de 12 min",
roles:[{role:"Todos os atletas",int:"controlled",cue:"Foca-te na qualidade do movimento sob resistência. Não é um exercício de condição física — é um primer."}]}
];
const KUMITE_SESSIONS={en:[
{"id":"S1","title":"Mid-Season Cadets — Counter-Attack & Reaction","params":{"Duration":"60 min","Level":"Cadet (12–17)","Type":"Counter + Reactive","Season":"Mid-season","Focus":"Tactical + Speed","Size":"12–16 athletes"},"color":"var(--accent-orange)","blocks":[{"slot":"WARM-UP","time":"0:00–0:12","mins":12,"drills":[{"ref":"025","name":"Pulse Footwork Drill","mins":5,"notes":"Two lines. Pure pulse rhythm in kamae — no techniques yet. Coach walks lines correcting flat feet.","ri":"All athletes → CONTROLLED. Rhythm, not speed."},{"ref":"019","name":"Ball-Drop Reaction Drill","mins":5,"notes":"Pair up. Tennis ball drops from shoulder height. Intercept with kizami-tsuki. Make it competitive — who gets the most catches in 15 drops?","ri":"Athlete → MATCH (react fully). Dropper → LIGHT (hold and release, no tells)."},{"ref":"—","name":"Dynamic stretching","mins":2,"notes":"Hip circles, leg swings, arm rotations. Keep moving, no static holds.","ri":"All → LIGHT."}]},{"slot":"MAIN — Reading & Mirroring","time":"0:12–0:22","mins":10,"drills":[{"ref":"020","name":"Mirror Footwork Drill","mins":5,"notes":"Pairs. Leader moves, follower mirrors. Zero lag. Switch roles at 60s. 3 rounds.","ri":"Leader → CONTROLLED (set the pace). Follower → MATCH (zero lag mirror)."},{"ref":"020","name":"Mirror Footwork + Attack","mins":5,"notes":"Same drill — leader adds kizami-tsuki at random. Follower must parry without breaking mirror rhythm. Bridge from reading to reacting.","ri":"Leader → CONTROLLED (footwork + occasional kizami). Follower → MATCH (mirror + parry)."}]},{"slot":"MAIN — Counter Mechanics","time":"0:22–0:36","mins":14,"drills":[{"ref":"011","name":"Nagashi-uke → Gyaku-tsuki Counter","mins":7,"notes":"Cadet adaptation: attacker throws committed but readable kizami-tsuki. Deflect with nagashi-uke, counter gyaku-tsuki. 5 reps then switch. Coach: parry and punch are ONE action, not two.","ri":"Attacker → CONTROLLED (honest attack, not overwhelming). Defender → MATCH (full speed counter)."},{"ref":"013","name":"Step-back Counter Mawashi-geri","mins":7,"notes":"Cadet adaptation: attacker enters gyaku-tsuki at controlled pace. Step back, deflect, swivel into front-leg mawashi-geri chudan (not jodan — control first). Build speed only once form is clean.","ri":"Attacker → CONTROLLED (enters with intent, 60-70% speed). Defender → MATCH on the counter, but CHUDAN only for cadets."}]},{"slot":"MAIN — Reaction Under Pressure","time":"0:36–0:46","mins":10,"drills":[{"ref":"021","name":"Called-Technique Rapid Fire","mins":5,"notes":"Full class in lines. Coach calls 'kizami!', 'mawashi!', 'gyaku!'. Execute from kamae instantly. Add 'jogai!' — step laterally instead of striking. Builds impulse control.","ri":"All athletes → MATCH. Full speed execution."},{"ref":"017","name":"Gyaku-tsuki Pad Reaction (simplified)","mins":5,"notes":"One mitt, presented at random. Fire gyaku-tsuki on sight. 3 × 90s rounds. One weapon, one target, build speed.","ri":"Athlete → MATCH (fire on sight). Pad holder → CONTROLLED (vary timing, not trying to trick)."}]},{"slot":"FINISHER — Counter-Only Sparring","time":"0:46–0:55","mins":9,"drills":[{"ref":"—","name":"Counter-only jiyu kumite","mins":9,"notes":"Attacker initiates freely, defender can ONLY score with counters. No first-strike scoring for defender. 3 × 2-min rounds, switch roles. Coach watches for constraint-cheating — the discipline IS the drill.","ri":"Attacker → MATCH (free initiative, real attacks). Defender → MATCH (counter only — the constraint is the difficulty, not the effort)."}]},{"slot":"COOL-DOWN","time":"0:55–1:00","mins":5,"drills":[{"ref":"—","name":"Technical review + stretching","mins":5,"notes":"Gather in. Coach demos one counter that worked well and one common mistake. 2 min static stretching. Bow out.","ri":"All → LIGHT."}]}]},
{"id":"S2","title":"Elite Peak — Offensive Pressure","params":{"Duration":"60 min","Level":"Elite","Type":"Offensive","Season":"Peak (1–2 wks to comp)","Focus":"Speed + Tactical","Size":"6–8 athletes"},"color":"var(--accent-red)","blocks":[{"slot":"WARM-UP","time":"0:00–0:12","mins":12,"drills":[{"ref":"030","name":"Resistance-Band Dynamic Warm-Up","mins":12,"notes":"Full 12-min protocol. Resistance band at ~10% bodyweight. Dynamic stretching → kumite patterns under resistance → technique shadows. 7.3% faster punch reaction time. Non-negotiable before peak sessions.","ri":"All → CONTROLLED. Primer, not conditioning. Quality under resistance."}]},{"slot":"MAIN — Primary Combination","time":"0:12–0:22","mins":10,"drills":[{"ref":"003","name":"Kizami → Gyaku Double-Punch","mins":10,"notes":"Competition speed from rep 1. Two mitts — jodan + chudan. Cover distance on kizami so gyaku lands without second step. After 3 sets, partner adds lateral movement. Bread-and-butter YUKO chain — sharpen, don't build.","ri":"Athlete → MATCH (competition speed from rep 1). Pad holder → CONTROLLED (present targets, add lateral movement in progression)."}]},{"slot":"MAIN — IPPON Hunting","time":"0:22–0:32","mins":10,"drills":[{"ref":"005","name":"Kizami → Front-leg Jodan Mawashi-geri","mins":10,"notes":"The money technique. Kizami draws guard, front-leg jodan mawashi arrives before guard resets. 4 × 6 reps. If the kizami isn't convincing, the mawashi won't land in competition. Make them sell the jab.","ri":"Athlete → MATCH (the kizami must be convincing at competition speed). Pad holder → CONTROLLED (react to kizami as if in fight, present jodan mitt)."}]},{"slot":"MAIN — Exit Discipline","time":"0:32–0:40","mins":8,"drills":[{"ref":"009","name":"Slide Gyaku → Mawashi-geri Jodan Exit","mins":8,"notes":"Score and leave. Gyaku to body, immediate front-leg mawashi jodan, step OUT to safe maai. Elite athletes who linger at close range get equalized. One exhale: punch-kick-exit.","ri":"Athlete → MATCH (punch-kick-EXIT in one exhale). Pad holder → CONTROLLED (shield for body, mitt at jodan)."}]},{"slot":"MAIN — Live Tracking","time":"0:40–0:48","mins":8,"drills":[{"ref":"022","name":"Moving Focus-Mitt Accuracy","mins":8,"notes":"Coach moves unpredictably. Small targets. Track and land kizami/gyaku on moving mitts. Coach applies shoulder checks between presentations. Accuracy under chaos.","ri":"Athlete → MATCH (track and land). Coach → CONTROLLED (move unpredictably, apply pressure between presentations)."}]},{"slot":"FINISHER — Kabe Kumite (Offensive)","time":"0:48–0:56","mins":8,"drills":[{"ref":"023","name":"Kabe Kumite — Attacker Focus","mins":8,"notes":"Inverted: ATTACKER is focus. Pin defender to wall and score within 15s. If no score, reset. 4 × 60s rounds per attacker. Builds offensive closing pressure.","ri":"Attacker (focus) → MATCH (pin and score within 15s). Defender → MATCH (fight back — don't be a volunteer)."}]},{"slot":"COOL-DOWN","time":"0:56–1:00","mins":4,"drills":[{"ref":"—","name":"Light shadow + stretching","mins":4,"notes":"2 min free shadow at 30% — let the nervous system unwind. 2 min static stretching. No coaching — just recover.","ri":"All → LIGHT (30% shadow). Nervous system unwind."}]}]},
{"id":"S3","title":"Beginners — All-Purpose Foundation","params":{"Duration":"60 min","Level":"Beginner (adult novice)","Type":"All-purpose","Season":"Any / Pre-season","Focus":"Technical","Size":"12–20 athletes"},"color":"var(--accent-teal)","blocks":[{"slot":"WARM-UP","time":"0:00–0:10","mins":10,"drills":[{"ref":"025","name":"Pulse Footwork Drill","mins":5,"notes":"Whole class in lines. Pulse rhythm in kamae — on the balls of the feet, constant micro-bounce. Coach demos first, then walks lines.","ri":"All → CONTROLLED. Rhythm and form, not speed."},{"ref":"020","name":"Mirror Footwork Drill","mins":5,"notes":"Pair up. Leader moves (simple: in, out, lateral). Follower mirrors. Switch every 60s. 3 rounds. Learn maai through imitation before theory.","ri":"Leader → CONTROLLED (simple patterns). Follower → CONTROLLED (mirror — learning, not testing)."}]},{"slot":"MAIN — Building the Gyaku-tsuki","time":"0:10–0:22","mins":12,"drills":[{"ref":"002","name":"Gyaku-tsuki Power Line","mins":12,"notes":"The single most important technique in WKF. Full kinetic chain: rear heel → hip → shoulder → fist. Body shield absorbs impact — beginners need to feel the technique connect. 4 × 8 reps/side. Check hip recoil, don't let them arm-punch.","ri":"Athlete → CONTROLLED (build the chain correctly before adding speed). Shield holder → LIGHT (hold stable, absorb)."}]},{"slot":"MAIN — Building the Kizami-tsuki","time":"0:22–0:32","mins":10,"drills":[{"ref":"001","name":"Kizami-tsuki Slide Entry","mins":10,"notes":"Beginner adaptation: start stationary (no slide). Punch from kamae to jodan mitt. Once form is clean, add the rear-foot slide. Snapping shoulder-driven action, not full hip rotation. 5 × 8 reps/side.","ri":"Athlete → CONTROLLED (form first, then add slide). Pad holder → LIGHT (stationary mitt at jodan)."}]},{"slot":"MAIN — First Combination","time":"0:32–0:42","mins":10,"drills":[{"ref":"003","name":"Kizami → Gyaku Double-Punch","mins":10,"notes":"Slow tempo. Kizami to jodan mitt, pause, gyaku to chudan mitt. Once two-count is clean, remove the pause — make it one continuous action. The kizami opens the door, the gyaku walks through it.","ri":"Athlete → CONTROLLED (slow tempo, build to flow). Pad holder → LIGHT (stationary targets at jodan + chudan)."}]},{"slot":"MAIN — First Counter","time":"0:42–0:50","mins":8,"drills":[{"ref":"011","name":"Nagashi-uke → Gyaku-tsuki Counter","mins":8,"notes":"Attacker throws very slow, telegraphed kizami-tsuki. Defender practises nagashi-uke deflection and gyaku-tsuki as separate steps first, then connects them. 4 × 6 reps/side. First counter — keep it simple, make it work.","ri":"Attacker → LIGHT (slow, telegraphed. Beginners need to see it coming). Defender → CONTROLLED (learn the mechanics before adding speed)."}]},{"slot":"FINISHER","time":"0:50–0:56","mins":6,"drills":[{"ref":"021","name":"Called-Technique Rapid Fire","mins":6,"notes":"Full class. Only 3 techniques: 'kizami!', 'gyaku!', 'mawashi!'. 3 × 90s rounds. Small technique pool — beginners need repetition, not variety. Energy up, pressure down.","ri":"All athletes → CONTROLLED. Clean technique under moderate pressure — not match speed yet."}]},{"slot":"COOL-DOWN","time":"0:56–1:00","mins":4,"drills":[{"ref":"—","name":"Technique review + stretching","mins":4,"notes":"Gather in. 'What did we learn today?' (kizami, gyaku, the combination, the counter). 2 min static stretching. Bow out.","ri":"All → LIGHT."}]}]},
{"id":"S4","title":"Anaerobic Conditioning — Technique Under Fatigue","params":{"Duration":"60 min","Level":"All levels","Type":"Conditioning / Anaerobic","Season":"Pre-season","Focus":"Physical — VO2 Max","Size":"Any size (pairs)"},"color":"var(--accent-red)","blocks":[{"slot":"BLOCK 1 — Technique Rounds (Left & Right)","time":"0:00–0:20","mins":20,"drills":[{"ref":"—","name":"Kizami-Zuki Rounds","mins":5,"notes":"Pairs. Rounds of 45 seconds each at maximum intensity. Both left and right side. The Supporting Athlete holds pads or receives with guard. Full reset between rounds.","ri":"Active Athlete → MAXIMUM. Supporting Athlete → CONTROLLED (absorb and reset)."},{"ref":"—","name":"Gyaku-Zuki Rounds","mins":5,"notes":"Same format. 45-second rounds at maximum intensity, both sides. Focus on hip rotation and full commitment despite accumulating fatigue.","ri":"Active Athlete → MAXIMUM. Supporting Athlete → CONTROLLED."},{"ref":"—","name":"Mawashi-Geri Chudan Rounds","mins":5,"notes":"Same format. 45-second rounds, both sides. Supporting Athlete can hold body shield or absorb with guard. Maintain kick height and snap under fatigue.","ri":"Active Athlete → MAXIMUM. Supporting Athlete → CONTROLLED."},{"ref":"—","name":"Ura-Mawashi Rounds","mins":5,"notes":"Same format. 45-second rounds, both sides. Technique quality will degrade under fatigue — coach monitors for dangerous form breakdown and calls rest if needed.","ri":"Active Athlete → MAXIMUM. Supporting Athlete → CONTROLLED."}]},{"slot":"REST","time":"0:20–0:25","mins":5,"drills":[{"ref":"—","name":"Active recovery","mins":5,"notes":"Walk, hydrate, light stretching. No sitting down — keep blood flowing.","ri":"All → LIGHT."}]},{"slot":"BLOCK 2 — Technique Rounds (Left & Right)","time":"0:25–0:40","mins":15,"drills":[{"ref":"—","name":"Mawashi-Geri Jodan Rounds","mins":5,"notes":"Same 45-second round format, both sides. Maximum intensity. Height must stay jodan — if kicks drop to chudan, coach resets the round.","ri":"Active Athlete → MAXIMUM. Supporting Athlete → CONTROLLED."},{"ref":"—","name":"Yoko-Geri Rounds","mins":5,"notes":"Same format. 45-second rounds, both sides. Focus on maintaining hip thrust and penetration despite leg fatigue from previous blocks.","ri":"Active Athlete → MAXIMUM. Supporting Athlete → CONTROLLED."},{"ref":"—","name":"Kizami–Gyaku Combination Rounds","mins":5,"notes":"Same format. 45-second rounds, both sides. The combination must remain sharp — two distinct impacts, not a sloppy double. Quality under fatigue is the test.","ri":"Active Athlete → MAXIMUM. Supporting Athlete → CONTROLLED."}]},{"slot":"FINISHER — Quick Bouts","time":"0:40–1:00","mins":20,"drills":[{"ref":"—","name":"1-Minute Bouts — Coach Referees","mins":20,"notes":"One pair fights at a time. 1-minute bouts. Coach referees with full WKF calls. Remaining athletes recover and observe. Rotate through all pairs. The point is to apply technique under genuine fatigue — this is where conditioning meets competition.","ri":"Fighting pair → MATCH. Resting athletes → LIGHT (active observation)."}]}]},
{"id":"S5","title":"Anticipation & Destruction — Reaction Progression","params":{"Duration":"60 min","Level":"All levels","Type":"Reaction / Anticipation","Season":"Mid-season","Focus":"Tactical + Reaction","Size":"Any size (pairs)"},"color":"var(--accent-purple)","blocks":[{"slot":"WARM-UP — Target Activation","time":"0:00–0:15","mins":15,"drills":[{"ref":"—","name":"Target-Hand Attack Warm-Up","mins":15,"notes":"The Supporting Athlete places hand as target. The Active Athlete attacks: first with hand techniques, then with kicks. Build intensity gradually — this is neural activation, not conditioning. Include dynamic stretching and footwork between target rounds.","ri":"Active Athlete → CONTROLLED building to MATCH. Supporting Athlete → LIGHT (present targets cleanly)."}]},{"slot":"MAIN — Anticipation Progression","time":"0:15–0:29","mins":14,"drills":[{"ref":"—","name":"Anticipation Level 1 — Entry Without Attack","mins":7,"notes":"The Supporting Athlete enters without attacking. The Active Athlete reads the entry and anticipates with gyaku-zuki. Focus on reading the weight shift, not guessing.","ri":"Active Athlete → MATCH (anticipate on the read). Supporting Athlete → CONTROLLED (genuine entries, not telegraphed)."},{"ref":"—","name":"Anticipation Level 2 — Entry with Gyaku","mins":7,"notes":"The Supporting Athlete enters with gyaku-zuki. The Active Athlete anticipates with gyaku-zuki, firing before the Supporting Athlete's technique completes. Timing is everything — too early is a guess, too late is a counter.","ri":"Active Athlete → MATCH (fire on commitment, not on guess). Supporting Athlete → CONTROLLED (committed entries at 70–80%)."}]},{"slot":"RECOVERY","time":"0:29–0:31","mins":2,"drills":[{"ref":"—","name":"Active recovery","mins":2,"notes":"Walk, hydrate, shake out legs. Stay on your feet.","ri":"All → LIGHT."}]},{"slot":"MAIN — Destruction Progression","time":"0:31–0:45","mins":14,"drills":[{"ref":"—","name":"Destruction Level 1 — Kizami Entry, Yoko Destroy","mins":7,"notes":"The Supporting Athlete enters with kizami-zuki. The Active Athlete destroys the entry with yoko geri — stopping the attack before it develops. The yoko must arrive as the Supporting Athlete commits, not after.","ri":"Active Athlete → MATCH (explosive yoko on commitment). Supporting Athlete → CONTROLLED (genuine kizami entries)."},{"ref":"—","name":"Anticipation Level 3 — Kizami Entry, Ura Mawashi Anticipation","mins":7,"notes":"The Supporting Athlete enters with kizami-zuki. The Active Athlete anticipates with ura mawashi geri. Higher risk, higher reward — the ura mawashi must be committed but controlled.","ri":"Active Athlete → MATCH (committed ura mawashi on read). Supporting Athlete → CONTROLLED (genuine kizami entries)."}]},{"slot":"RECOVERY","time":"0:45–0:47","mins":2,"drills":[{"ref":"—","name":"Active recovery","mins":2,"notes":"Walk, hydrate, shake out legs. Stay on your feet.","ri":"All → LIGHT."}]},{"slot":"MAIN — Combined Destruction","time":"0:47–0:54","mins":7,"drills":[{"ref":"—","name":"Destruction Level 2 — Mawashi Defence to Hand Counter","mins":7,"notes":"The Supporting Athlete attacks with mawashi-geri chudan. The Active Athlete defends, deflects, or destroys the kick and immediately attacks with a hand technique. The counter must arrive while the Supporting Athlete is still recovering from the kick.","ri":"Active Athlete → MATCH (defend + counter in one action). Supporting Athlete → CONTROLLED (committed mawashi at 70–80%)."}]},{"slot":"FINISHER — Swimming Pools with Technique","time":"0:54–1:00","mins":6,"drills":[{"ref":"—","name":"Shuttle Runs with Technique","mins":6,"notes":"High-intensity cardio closer. Athletes sprint the length of the training area, execute an assigned technique at the far end, then sprint back. Continuous until coach stops. No walking, no half-speed — the point is technique execution under cardiovascular stress.","ri":"All → MAXIMUM. Sprint-technique-sprint. No pacing."}]}]}
],pt:[
{"id":"S1","title":"Cadetes em Meio da Época — Contra-Ataque e Reação","params":{"Duração":"60 min","Nível":"Cadete (12–17)","Tipo":"Contra-ataque + Reativo","Época":"Meio da época","Foco":"Tático + Velocidade","Tamanho":"12–16 atletas"},"color":"var(--accent-orange)","blocks":[{"slot":"AQUECIMENTO","time":"0:00–0:12","mins":12,"drills":[{"ref":"025","name":"Exercício de Footwork em Pulsação","mins":5,"notes":"Duas linhas. Ritmo de pulsação puro em kamae — ainda sem técnicas. O treinador percorre as linhas a corrigir pés chapados.","ri":"Todos os atletas → CONTROLADO. Ritmo, não velocidade."},{"ref":"019","name":"Exercício de Reação à Queda da Bola","mins":5,"notes":"A pares. A bola de ténis cai da altura do ombro. Interceta com kizami-tsuki. Torna-o competitivo — quem apanha mais em 15 quedas?","ri":"Atleta → COMBATE (reage por completo). Lançador → LEVE (segura e larga, sem pistas)."},{"ref":"—","name":"Alongamento dinâmico","mins":2,"notes":"Círculos de anca, balanços de perna, rotações de braços. Mantém o movimento, sem posições estáticas.","ri":"Todos → LEVE."}]},{"slot":"PRINCIPAL — Leitura e Espelhamento","time":"0:12–0:22","mins":10,"drills":[{"ref":"020","name":"Exercício de Footwork em Espelho","mins":5,"notes":"A pares. O líder move-se, o seguidor espelha. Zero atraso. Trocam papéis aos 60s. 3 rondas.","ri":"Líder → CONTROLADO (define o ritmo). Seguidor → COMBATE (espelho com zero atraso)."},{"ref":"020","name":"Footwork em Espelho + Ataque","mins":5,"notes":"Mesmo exercício — o líder acrescenta kizami-tsuki ao acaso. O seguidor tem de parar sem quebrar o ritmo de espelho. Ponte da leitura para a reação.","ri":"Líder → CONTROLADO (footwork + kizami ocasional). Seguidor → COMBATE (espelho + parada)."}]},{"slot":"PRINCIPAL — Mecânica de Contra-Ataque","time":"0:22–0:36","mins":14,"drills":[{"ref":"011","name":"Contra-ataque Nagashi-uke → Gyaku-tsuki","mins":7,"notes":"Adaptação para cadetes: o atacante lança kizami-tsuki comprometido mas legível. Desvia com nagashi-uke, contra-ataca gyaku-tsuki. 5 reps e troca. Treinador: parada e soco são UMA ação, não duas.","ri":"Atacante → CONTROLADO (ataque honesto, não esmagador). Defensor → COMBATE (contra à velocidade máxima)."},{"ref":"013","name":"Contra-ataque Mawashi-geri com Recuo","mins":7,"notes":"Adaptação para cadetes: o atacante entra gyaku-tsuki a ritmo controlado. Recua, desvia, roda para mawashi-geri chudan da perna da frente (não jodan — controlo primeiro). Aumenta a velocidade só com a forma limpa.","ri":"Atacante → CONTROLADO (entra com intenção, 60-70% de velocidade). Defensor → COMBATE no contra, mas só CHUDAN para cadetes."}]},{"slot":"PRINCIPAL — Reação Sob Pressão","time":"0:36–0:46","mins":10,"drills":[{"ref":"021","name":"Técnica Chamada — Fogo Rápido","mins":5,"notes":"Turma toda em linhas. O treinador chama 'kizami!', 'mawashi!', 'gyaku!'. Executa a partir de kamae instantaneamente. Acrescenta 'jogai!' — passo lateral em vez de golpear. Desenvolve o controlo de impulso.","ri":"Todos os atletas → COMBATE. Execução à velocidade máxima."},{"ref":"017","name":"Reação de Gyaku-tsuki à Luva (simplificado)","mins":5,"notes":"Uma luva, apresentada ao acaso. Dispara gyaku-tsuki à vista. 3 × rondas de 90s. Uma arma, um alvo, ganha velocidade.","ri":"Atleta → COMBATE (dispara à vista). Quem segura a luva → CONTROLADO (varia o tempo, sem tentar enganar)."}]},{"slot":"FINAL — Combate Só de Contra-Ataque","time":"0:46–0:55","mins":9,"drills":[{"ref":"—","name":"Jiyu kumite só de contra-ataque","mins":9,"notes":"O atacante inicia livremente, o defensor SÓ pode pontuar com contras. Sem pontuação de primeiro golpe para o defensor. 3 × rondas de 2 min, troca de papéis. O treinador vigia o batota da restrição — a disciplina É o exercício.","ri":"Atacante → COMBATE (iniciativa livre, ataques reais). Defensor → COMBATE (só contra — a restrição é a dificuldade, não o esforço)."}]},{"slot":"RETORNO À CALMA","time":"0:55–1:00","mins":5,"drills":[{"ref":"—","name":"Revisão técnica + alongamento","mins":5,"notes":"Reúne. O treinador demonstra um contra que correu bem e um erro comum. 2 min de alongamento estático. Saudação de saída.","ri":"Todos → LEVE."}]}]},
{"id":"S2","title":"Pico Elite — Pressão Ofensiva","params":{"Duração":"60 min","Nível":"Elite","Tipo":"Ofensivo","Época":"Pico (1–2 sem. p/ comp.)","Foco":"Velocidade + Tático","Tamanho":"6–8 atletas"},"color":"var(--accent-red)","blocks":[{"slot":"AQUECIMENTO","time":"0:00–0:12","mins":12,"drills":[{"ref":"030","name":"Aquecimento Dinâmico com Banda Elástica","mins":12,"notes":"Protocolo completo de 12 min. Banda elástica a ~10% do peso corporal. Alongamento dinâmico → padrões de kumite sob resistência → sombras de técnica. Tempo de reação do soco 7,3% mais rápido. Inegociável antes de sessões de pico.","ri":"Todos → CONTROLADO. Primer, não condição física. Qualidade sob resistência."}]},{"slot":"PRINCIPAL — Combinação Principal","time":"0:12–0:22","mins":10,"drills":[{"ref":"003","name":"Kizami → Gyaku — Soco Duplo","mins":10,"notes":"Velocidade de competição desde a 1.ª rep. Duas luvas — jodan + chudan. Cobre a distância no kizami para o gyaku entrar sem segundo passo. Após 3 séries, o parceiro acrescenta movimento lateral. Cadeia YUKO de base — afia, não construas.","ri":"Atleta → COMBATE (velocidade de competição desde a 1.ª rep). Quem segura a luva → CONTROLADO (apresenta alvos, acrescenta movimento lateral na progressão)."}]},{"slot":"PRINCIPAL — Caça ao IPPON","time":"0:22–0:32","mins":10,"drills":[{"ref":"005","name":"Kizami → Mawashi-geri Jodan da Perna da Frente","mins":10,"notes":"A técnica do dinheiro. O kizami puxa a guarda, o mawashi jodan da perna da frente chega antes de a guarda recompor. 4 × 6 reps. Se o kizami não for convincente, o mawashi não entra em competição. Fá-los vender o jab.","ri":"Atleta → COMBATE (o kizami tem de ser convincente a velocidade de competição). Quem segura a luva → CONTROLADO (reage ao kizami como em combate, apresenta a luva a jodan)."}]},{"slot":"PRINCIPAL — Disciplina de Saída","time":"0:32–0:40","mins":8,"drills":[{"ref":"009","name":"Deslize Gyaku → Saída Mawashi-geri Jodan","mins":8,"notes":"Pontua e sai. Gyaku ao tronco, mawashi jodan da perna da frente imediato, SAI para maai seguro. Atletas de elite que ficam à curta distância são empatados. Uma expiração: soco-pontapé-saída.","ri":"Atleta → COMBATE (soco-pontapé-SAÍDA numa só expiração). Quem segura a luva → CONTROLADO (escudo para o tronco, luva a jodan)."}]},{"slot":"PRINCIPAL — Acompanhamento ao Vivo","time":"0:40–0:48","mins":8,"drills":[{"ref":"022","name":"Precisão em Luva de Foco em Movimento","mins":8,"notes":"O treinador move-se de forma imprevisível. Alvos pequenos. Acompanha e acerta kizami/gyaku nas luvas em movimento. O treinador aplica encontrões de ombro entre apresentações. Precisão no caos.","ri":"Atleta → COMBATE (acompanha e acerta). Treinador → CONTROLADO (move-te de forma imprevisível, aplica pressão entre apresentações)."}]},{"slot":"FINAL — Kabe Kumite (Ofensivo)","time":"0:48–0:56","mins":8,"drills":[{"ref":"023","name":"Kabe Kumite — Foco no Atacante","mins":8,"notes":"Invertido: o ATACANTE é o foco. Encurrala o defensor à parede e pontua em 15s. Se não pontuar, recomeça. 4 × rondas de 60s por atacante. Desenvolve a pressão ofensiva de fecho.","ri":"Atacante (foco) → COMBATE (encurrala e pontua em 15s). Defensor → COMBATE (responde — não sejas voluntário)."}]},{"slot":"RETORNO À CALMA","time":"0:56–1:00","mins":4,"drills":[{"ref":"—","name":"Sombra leve + alongamento","mins":4,"notes":"2 min de sombra livre a 30% — deixa o sistema nervoso relaxar. 2 min de alongamento estático. Sem coaching — só recupera.","ri":"Todos → LEVE (sombra a 30%). Relaxamento do sistema nervoso."}]}]},
{"id":"S3","title":"Iniciantes — Base Polivalente","params":{"Duração":"60 min","Nível":"Iniciante (adulto principiante)","Tipo":"Polivalente","Época":"Qualquer / Pré-época","Foco":"Técnico","Tamanho":"12–20 atletas"},"color":"var(--accent-teal)","blocks":[{"slot":"AQUECIMENTO","time":"0:00–0:10","mins":10,"drills":[{"ref":"025","name":"Exercício de Footwork em Pulsação","mins":5,"notes":"Turma toda em linhas. Ritmo de pulsação em kamae — na ponta dos pés, micro-salto constante. O treinador demonstra primeiro, depois percorre as linhas.","ri":"Todos → CONTROLADO. Ritmo e forma, não velocidade."},{"ref":"020","name":"Exercício de Footwork em Espelho","mins":5,"notes":"A pares. O líder move-se (simples: dentro, fora, lateral). O seguidor espelha. Troca a cada 60s. 3 rondas. Aprende maai pela imitação antes da teoria.","ri":"Líder → CONTROLADO (padrões simples). Seguidor → CONTROLADO (espelho — a aprender, não a testar)."}]},{"slot":"PRINCIPAL — Construir o Gyaku-tsuki","time":"0:10–0:22","mins":12,"drills":[{"ref":"002","name":"Gyaku-tsuki — Linha de Potência","mins":12,"notes":"A técnica mais importante da WKF. Cadeia cinética completa: calcanhar de trás → anca → ombro → punho. O escudo de corpo absorve o impacto — os iniciantes precisam de sentir a técnica conectar. 4 × 8 reps/lado. Verifica o recuo da anca, não os deixes socar só com o braço.","ri":"Atleta → CONTROLADO (constrói a cadeia corretamente antes de adicionar velocidade). Quem segura o escudo → LEVE (segura estável, absorve)."}]},{"slot":"PRINCIPAL — Construir o Kizami-tsuki","time":"0:22–0:32","mins":10,"drills":[{"ref":"001","name":"Kizami-tsuki — Entrada Deslizante","mins":10,"notes":"Adaptação para iniciantes: começa parado (sem deslize). Soco de kamae para a luva a jodan. Com a forma limpa, acrescenta o deslize do pé de trás. Ação de estalo conduzida pelo ombro, não rotação total da anca. 5 × 8 reps/lado.","ri":"Atleta → CONTROLADO (forma primeiro, depois acrescenta o deslize). Quem segura a luva → LEVE (luva parada a jodan)."}]},{"slot":"PRINCIPAL — Primeira Combinação","time":"0:32–0:42","mins":10,"drills":[{"ref":"003","name":"Kizami → Gyaku — Soco Duplo","mins":10,"notes":"Ritmo lento. Kizami à luva a jodan, pausa, gyaku à luva a chudan. Com os dois tempos limpos, tira a pausa — faz disso uma ação contínua. O kizami abre a porta, o gyaku atravessa-a.","ri":"Atleta → CONTROLADO (ritmo lento, constrói até ao fluxo). Quem segura a luva → LEVE (alvos parados a jodan + chudan)."}]},{"slot":"PRINCIPAL — Primeiro Contra-Ataque","time":"0:42–0:50","mins":8,"drills":[{"ref":"011","name":"Contra-ataque Nagashi-uke → Gyaku-tsuki","mins":8,"notes":"O atacante lança kizami-tsuki muito lento e telegrafado. O defensor pratica o desvio nagashi-uke e o gyaku-tsuki como passos separados primeiro, depois liga-os. 4 × 6 reps/lado. Primeiro contra — mantém-no simples, fá-lo funcionar.","ri":"Atacante → LEVE (lento, telegrafado. Os iniciantes precisam de o ver chegar). Defensor → CONTROLADO (aprende a mecânica antes de adicionar velocidade)."}]},{"slot":"FINAL","time":"0:50–0:56","mins":6,"drills":[{"ref":"021","name":"Técnica Chamada — Fogo Rápido","mins":6,"notes":"Turma toda. Só 3 técnicas: 'kizami!', 'gyaku!', 'mawashi!'. 3 × rondas de 90s. Conjunto pequeno de técnicas — os iniciantes precisam de repetição, não de variedade. Energia em cima, pressão em baixo.","ri":"Todos os atletas → CONTROLADO. Técnica limpa sob pressão moderada — ainda não a velocidade de combate."}]},{"slot":"RETORNO À CALMA","time":"0:56–1:00","mins":4,"drills":[{"ref":"—","name":"Revisão de técnica + alongamento","mins":4,"notes":"Reúne. 'O que aprendemos hoje?' (kizami, gyaku, a combinação, o contra). 2 min de alongamento estático. Saudação de saída.","ri":"Todos → LEVE."}]}]},
{"id":"S4","title":"Condicionamento Anaeróbico — Técnica Sob Fadiga","params":{"Duração":"60 min","Nível":"Todos os níveis","Tipo":"Condicionamento / Anaeróbico","Época":"Pré-época","Foco":"Físico — VO2 Max","Tamanho":"Qualquer tamanho (pares)"},"color":"var(--accent-red)","blocks":[{"slot":"BLOCO 1 — Rondas de Técnica (Esquerda e Direita)","time":"0:00–0:20","mins":20,"drills":[{"ref":"—","name":"Rondas de Kizami-Zuki","mins":5,"notes":"Pares. Rondas de 45 segundos cada à intensidade máxima. Ambos os lados, esquerdo e direito. O Atleta Cooperante segura patas ou recebe com guarda. Reposição completa entre rondas.","ri":"Atleta Ativo → MÁXIMO. Atleta Cooperante → CONTROLADO (absorver e reposicionar)."},{"ref":"—","name":"Rondas de Gyaku-Zuki","mins":5,"notes":"Mesmo formato. Rondas de 45 segundos à intensidade máxima, ambos os lados. Foco na rotação da anca e comprometimento total apesar da fadiga acumulada.","ri":"Atleta Ativo → MÁXIMO. Atleta Cooperante → CONTROLADO."},{"ref":"—","name":"Rondas de Mawashi-Geri Chudan","mins":5,"notes":"Mesmo formato. Rondas de 45 segundos, ambos os lados. O Atleta Cooperante pode segurar escudo corporal ou absorver com guarda. Manter altura e snap do chuto sob fadiga.","ri":"Atleta Ativo → MÁXIMO. Atleta Cooperante → CONTROLADO."},{"ref":"—","name":"Rondas de Ura-Mawashi","mins":5,"notes":"Mesmo formato. Rondas de 45 segundos, ambos os lados. A qualidade técnica vai degradar sob fadiga — o treinador monitoriza para quebra de forma perigosa e manda descansar se necessário.","ri":"Atleta Ativo → MÁXIMO. Atleta Cooperante → CONTROLADO."}]},{"slot":"DESCANSO","time":"0:20–0:25","mins":5,"drills":[{"ref":"—","name":"Recuperação ativa","mins":5,"notes":"Caminhar, hidratar, alongamento ligeiro. Não sentar — manter o sangue a circular.","ri":"Todos → LIGEIRO."}]},{"slot":"BLOCO 2 — Rondas de Técnica (Esquerda e Direita)","time":"0:25–0:40","mins":15,"drills":[{"ref":"—","name":"Rondas de Mawashi-Geri Jodan","mins":5,"notes":"Mesmo formato de rondas de 45 segundos, ambos os lados. Intensidade máxima. A altura deve manter-se jodan — se os chutos caírem para chudan, o treinador reinicia a ronda.","ri":"Atleta Ativo → MÁXIMO. Atleta Cooperante → CONTROLADO."},{"ref":"—","name":"Rondas de Yoko-Geri","mins":5,"notes":"Mesmo formato. Rondas de 45 segundos, ambos os lados. Foco em manter o impulso da anca e penetração apesar da fadiga nas pernas dos blocos anteriores.","ri":"Atleta Ativo → MÁXIMO. Atleta Cooperante → CONTROLADO."},{"ref":"—","name":"Rondas de Combinação Kizami–Gyaku","mins":5,"notes":"Mesmo formato. Rondas de 45 segundos, ambos os lados. A combinação deve manter-se nítida — dois impactos distintos, não um duplo desleixado. Qualidade sob fadiga é o teste.","ri":"Atleta Ativo → MÁXIMO. Atleta Cooperante → CONTROLADO."}]},{"slot":"FINALIZAÇÃO — Combates Rápidos","time":"0:40–1:00","mins":20,"drills":[{"ref":"—","name":"Combates de 1 Minuto — Treinador Arbitra","mins":20,"notes":"Um par combate de cada vez. Combates de 1 minuto. O treinador arbitra com chamadas WKF completas. Os restantes atletas recuperam e observam. Rodar por todos os pares. O objetivo é aplicar técnica sob fadiga genuína — é aqui que o condicionamento encontra a competição.","ri":"Par em combate → COMBATE. Atletas a descansar → LIGEIRO (observação ativa)."}]}]},
{"id":"S5","title":"Antecipação e Destruição — Progressão Reativa","params":{"Duração":"60 min","Nível":"Todos os níveis","Tipo":"Reação / Antecipação","Época":"Meio da época","Foco":"Tático + Reação","Tamanho":"Qualquer tamanho (pares)"},"color":"var(--accent-purple)","blocks":[{"slot":"AQUECIMENTO — Ativação com Alvo","time":"0:00–0:15","mins":15,"drills":[{"ref":"—","name":"Aquecimento com Ataque a Alvo","mins":15,"notes":"O Atleta Cooperante coloca a mão como alvo. O Atleta Ativo ataca: primeiro com técnicas de braço, depois com chutos. Aumentar intensidade gradualmente — isto é ativação neural, não condicionamento. Incluir alongamento dinâmico e deslocamento entre rondas de alvo.","ri":"Atleta Ativo → CONTROLADO subindo para COMBATE. Atleta Cooperante → LIGEIRO (apresentar alvos limpos)."}]},{"slot":"PRINCIPAL — Progressão de Antecipação","time":"0:15–0:29","mins":14,"drills":[{"ref":"—","name":"Antecipação Nível 1 — Entrada Sem Ataque","mins":7,"notes":"O Atleta Cooperante entra sem atacar. O Atleta Ativo lê a entrada e antecipa com gyaku-zuki. Foco em ler a transferência de peso, não adivinhar.","ri":"Atleta Ativo → COMBATE (antecipar na leitura). Atleta Cooperante → CONTROLADO (entradas genuínas, não telegrafadas)."},{"ref":"—","name":"Antecipação Nível 2 — Entrada com Gyaku","mins":7,"notes":"O Atleta Cooperante entra com gyaku-zuki. O Atleta Ativo antecipa com gyaku-zuki, disparando antes da técnica do Atleta Cooperante se completar. Timing é tudo — demasiado cedo é adivinhar, demasiado tarde é contra-ataque.","ri":"Atleta Ativo → COMBATE (disparar no comprometimento, não no palpite). Atleta Cooperante → CONTROLADO (entradas comprometidas a 70–80%)."}]},{"slot":"RECUPERAÇÃO","time":"0:29–0:31","mins":2,"drills":[{"ref":"—","name":"Recuperação ativa","mins":2,"notes":"Caminhar, hidratar, soltar as pernas. Manter-se de pé.","ri":"Todos → LIGEIRO."}]},{"slot":"PRINCIPAL — Progressão de Destruição","time":"0:31–0:45","mins":14,"drills":[{"ref":"—","name":"Destruição Nível 1 — Entrada Kizami, Destruir com Yoko","mins":7,"notes":"O Atleta Cooperante entra com kizami-zuki. O Atleta Ativo destrói a entrada com yoko geri — parando o ataque antes de se desenvolver. O yoko deve chegar quando o Atleta Cooperante se compromete, não depois.","ri":"Atleta Ativo → COMBATE (yoko explosivo no comprometimento). Atleta Cooperante → CONTROLADO (entradas genuínas de kizami)."},{"ref":"—","name":"Antecipação Nível 3 — Entrada Kizami, Antecipação com Ura Mawashi","mins":7,"notes":"O Atleta Cooperante entra com kizami-zuki. O Atleta Ativo antecipa com ura mawashi geri. Maior risco, maior recompensa — o ura mawashi deve ser comprometido mas controlado.","ri":"Atleta Ativo → COMBATE (ura mawashi comprometido na leitura). Atleta Cooperante → CONTROLADO (entradas genuínas de kizami)."}]},{"slot":"RECUPERAÇÃO","time":"0:45–0:47","mins":2,"drills":[{"ref":"—","name":"Recuperação ativa","mins":2,"notes":"Caminhar, hidratar, soltar as pernas. Manter-se de pé.","ri":"Todos → LIGEIRO."}]},{"slot":"PRINCIPAL — Destruição Combinada","time":"0:47–0:54","mins":7,"drills":[{"ref":"—","name":"Destruição Nível 2 — Defesa de Mawashi para Contra de Braço","mins":7,"notes":"O Atleta Cooperante ataca com mawashi-geri chudan. O Atleta Ativo defende, deriva ou destrói o chuto e imediatamente ataca com técnica de braço. O contra deve chegar enquanto o Atleta Cooperante ainda está a recuperar do chuto.","ri":"Atleta Ativo → COMBATE (defender + contra numa ação). Atleta Cooperante → CONTROLADO (mawashi comprometido a 70–80%)."}]},{"slot":"FINALIZAÇÃO — Piscinas com Técnica","time":"0:54–1:00","mins":6,"drills":[{"ref":"—","name":"Corridas com Técnica","mins":6,"notes":"Fecho cardio de alta intensidade. Os atletas correm o comprimento da área de treino, executam uma técnica atribuída no final, depois correm de volta. Contínuo até o treinador parar. Sem andar, sem meia velocidade — o objetivo é execução técnica sob stress cardiovascular.","ri":"Todos → MÁXIMO. Sprint-técnica-sprint. Sem gestão de esforço."}]}]}
]};
const SK_TC={OFF:"var(--accent-red)",DEF:"var(--belt-blue)",CTR:"var(--accent-orange)",REA:"var(--accent-purple)",TRN:"var(--accent-teal)",POS:"var(--accent-gold)",WU:"var(--neutral-gray)","—":"var(--neutral-gray)"};
const SK_TL={OFF:"Offensive",DEF:"Defensive",CTR:"Counter",REA:"Reactive",TRN:"Transition",POS:"Positional",WU:"Warm-up","—":"Warm-up"};
const SK_TL_PT={OFF:"Ofensivo",DEF:"Defensivo",CTR:"Contra-ataque",REA:"Reativo",TRN:"Transição",POS:"Posicional",WU:"Aquecimento","—":"Aquecimento"};

function SKTag({children,color}){return <span style={{fontFamily:mono,fontWeight:500,fontSize:"var(--text-xs)",padding:"0.12rem 0.38rem",borderRadius:14,background:color+"22",color,display:"inline-block",margin:"0.08rem 0.12rem"}}>{children}</span>}

function SKRoleRow({r}){
  const RIM=(LANG==='pt'?SK_RI_PT:SK_RI);const ri=RIM[r.int]||RIM.controlled;
  return <div style={{display:"flex",alignItems:"flex-start",gap:"var(--sp-3)",padding:"0.35rem 0",borderBottom:"var(--surface-border)"}}>
    <span style={{fontFamily:mono,fontSize:"var(--text-xs)",fontWeight:700,color:ri.color,minWidth:62,flexShrink:0,padding:"0.12rem 0.38rem",borderRadius:14,background:ri.color+"22",textAlign:"center"}}>{ri.label.toUpperCase()}</span>
    <span style={{fontSize:"var(--text-sm)",color:"var(--text-secondary)",fontWeight:700,minWidth:96,flexShrink:0}}>{r.role}</span>
    <span style={{fontSize:"var(--text-sm)",color:"var(--text-muted)"}}>{r.cue}</span>
  </div>;
}

function SKDrillCard({d,open,toggle}){
  const c=SK_TC[d.type]||"var(--neutral-gray)";
  return <div onClick={toggle} style={{background:"linear-gradient(160deg, rgba(255,25,67,0.03) 0%, #131316 40%, var(--code-bg) 100%)",border:"1px solid rgba(255,255,255,0.04)",borderRadius:14,padding:"var(--sp-5)",marginBottom:"0.6rem",cursor:"pointer"}}>
    <div style={{display:"flex",alignItems:"center",gap:"var(--sp-3)",flexWrap:"wrap"}}>
      <span style={{fontFamily:mono,fontSize:"var(--text-xs)",fontWeight:700,color:c}}>{d.id}</span>
      <span style={{fontWeight:700,fontSize:"var(--text-base)",color:"var(--text-primary)"}}>{d.name}</span>
      <SKTag color={c}>{(LANG==='pt'?SK_TL_PT:SK_TL)[d.type]}</SKTag>
      <span style={{marginLeft:"auto",fontFamily:mono,fontWeight:500,fontSize:"var(--text-xs)",color:monoLight}}>{d.duration}</span>
      <span style={{fontSize:"var(--text-xs)",color:"var(--text-muted)",transform:open?"rotate(180deg)":"rotate(0)",transition:"transform 0.2s"}}>{"▼"}</span>
    </div>
    {open&&<div style={{marginTop:"0.7rem",paddingTop:"0.7rem",borderTop:"var(--surface-border)"}}>
      <p style={{fontSize:"var(--text-base)",lineHeight:1.6,marginBottom:"0.7rem",color:"var(--text-secondary)"}}>{d.desc}</p>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(150px,1fr))",gap:"0.4rem",marginBottom:"0.6rem"}}>
        {[[(LANG==='pt'?"Nível":"Level"),d.level,"var(--accent-red)"],[(LANG==='pt'?"Época":"Season"),d.season,"var(--accent-orange)"],[(LANG==='pt'?"Intensidade":"Intensity"),d.intensity,"var(--accent-teal)"],[(LANG==='pt'?"Foco":"Focus"),d.focus,"var(--accent-purple)"],[(LANG==='pt'?"Formato":"Format"),d.format,"var(--belt-blue)"],[(LANG==='pt'?"Bloco":"Slot"),d.slot,"var(--accent-gold)"]].map(([l,v,cl])=>
          <div key={l}><span style={{fontFamily:mono,fontWeight:500,fontSize:"var(--text-xs)",color:monoLight,textTransform:"uppercase",letterSpacing:"0.05em"}}>{l}</span><br/>{Array.isArray(v)?v.map(x=><SKTag key={x} color={cl}>{x}</SKTag>):<SKTag color={cl}>{v}</SKTag>}</div>
        )}
      </div>
      <div style={{display:"flex",gap:"0.8rem",flexWrap:"wrap",fontSize:"var(--text-sm)",marginBottom:"var(--sp-4)",color:"var(--text-secondary)"}}>
        <div><strong style={{color:monoLight,fontSize:"var(--text-xs)",fontFamily:mono,fontWeight:500}}>{LANG==='pt'?"SÉRIES:":"SETS:"}</strong> {d.sets}</div>
        <div><strong style={{color:monoLight,fontSize:"var(--text-xs)",fontFamily:mono,fontWeight:500}}>{LANG==='pt'?"EQUIP.:":"EQUIP:"}</strong> {d.equipment}</div>
      </div>
      {d.roles&&d.roles.length>0&&<div style={{background:"var(--bg-code)",border:"var(--surface-border)",borderRadius:14,padding:"0.6rem 0.8rem",marginBottom:"var(--sp-4)"}}>
        <div style={{fontFamily:mono,fontWeight:500,fontSize:"var(--text-xs)",color:monoLight,textTransform:"uppercase",letterSpacing:"0.08em",marginBottom:"0.35rem"}}>{LANG==='pt'?"Intensidade de Papel":"Role Intensity"}</div>
        {d.roles.map((r,i)=><SKRoleRow key={i} r={r}/>)}
      </div>}
      <div style={{padding:"var(--sp-3) 0.7rem",background:"var(--accent-teal-faint)",borderRadius:14,fontSize:"var(--text-sm)",color:"var(--accent-teal)"}}>
        <strong style={{fontSize:"var(--text-xs)",fontFamily:mono,fontWeight:500,letterSpacing:"0.05em"}}>{LANG==='pt'?"PONTUAÇÃO WKF: ":"WKF SCORING: "}</strong>{d.score}
      </div>
    </div>}
  </div>;
}

function SKBlock({b}){
  const sc=(b.slot.includes("WARM")||b.slot.includes("AQUEC"))?"var(--accent-teal)":(b.slot.includes("COOL")||b.slot.includes("CALMA"))?"var(--neutral-gray)":(b.slot.includes("FINISH")||b.slot.includes("FINAL"))?"var(--accent-red)":"var(--belt-blue)";
  return <div className="content-card" style={{padding:"var(--sp-5)",marginBottom:"0.6rem"}}>
    <div style={{display:"flex",alignItems:"center",gap:"var(--sp-3)",marginBottom:"var(--sp-4)",flexWrap:"wrap"}}>
      <span style={{fontFamily:mono,fontSize:"var(--text-xs)",fontWeight:700,padding:"0.12rem 0.4rem",borderRadius:14,background:sc+"22",color:sc}}>{b.slot}</span>
      <span style={{fontFamily:mono,fontWeight:500,fontSize:"var(--text-xs)",color:monoLight}}>{b.time}</span>
      <span style={{marginLeft:"auto",fontFamily:mono,fontWeight:500,fontSize:"var(--text-xs)",color:monoLight}}>{b.mins} min</span>
    </div>
    {b.drills.map((dr,j)=><div key={j} style={{padding:"var(--sp-3) 0",borderTop:j>0?"var(--surface-border)":"none"}}>
      <div style={{display:"flex",alignItems:"baseline",gap:"0.45rem",flexWrap:"wrap"}}>
        <span style={{fontFamily:mono,fontSize:"var(--text-xs)",fontWeight:700,color:dr.ref==="—"?"var(--text-dim)":"var(--accent-red)"}}>{dr.ref}</span>
        <span style={{fontWeight:700,fontSize:"var(--text-base)",color:"var(--text-primary)"}}>{dr.name}</span>
        <span style={{marginLeft:"auto",fontFamily:mono,fontWeight:500,fontSize:"var(--text-xs)",color:monoLight}}>{dr.mins} min</span>
      </div>
      <p style={{fontSize:"var(--text-sm)",color:"var(--text-muted)",lineHeight:1.5,margin:"0.25rem 0 0"}}>{dr.notes}</p>
      {dr.ri&&<div style={{fontSize:"var(--text-sm)",color:"var(--accent-orange)",fontFamily:mono,fontWeight:500,marginTop:"0.25rem"}}>{dr.ri}</div>}
    </div>)}
  </div>;
}

function SKSessionCard({s}){
  return <div style={{marginBottom:"1.6rem"}}>
    <div style={{paddingLeft:"0.8rem",marginBottom:"0.8rem"}}>
      <h3 style={{color:s.color,margin:"0 0 var(--sp-2)",fontSize:"var(--text-lg)",fontWeight:700}}>{s.title}</h3>
      <div style={{display:"flex",gap:"var(--sp-3)",flexWrap:"wrap"}}>
        {Object.entries(s.params).map(([k,v])=><span key={k} style={{fontSize:"var(--text-sm)",color:"var(--text-muted)"}}><span style={{fontFamily:mono,fontWeight:500,fontSize:"var(--text-xs)",textTransform:"uppercase",letterSpacing:"0.05em",color:monoLight}}>{k}: </span>{v}</span>)}
      </div>
    </div>
    {s.blocks.map((b,i)=><SKBlock key={i} b={b}/>)}
  </div>;
}

function RIScaleLegend(){
  return <div className="content-card" style={{padding:"var(--sp-5)",marginBottom:"1.2rem"}}>
    <div style={{fontFamily:mono,fontWeight:500,fontSize:"var(--text-xs)",color:monoLight,textTransform:"uppercase",letterSpacing:"0.06em",marginBottom:"var(--sp-4)"}}>{LANG==='pt'?"Escala de Intensidade de Papel":"Role Intensity Scale"}</div>
    {Object.values(LANG==='pt'?SK_RI_PT:SK_RI).map((ri,i)=><div key={i} style={{display:"flex",alignItems:"flex-start",gap:"var(--sp-3)",padding:"var(--sp-2) 0",borderTop:i>0?"var(--surface-border)":"none"}}>
      <span style={{fontFamily:mono,fontSize:"var(--text-xs)",fontWeight:700,color:ri.color,minWidth:80,flexShrink:0,padding:"0.12rem 0.4rem",borderRadius:14,background:ri.color+"22",textAlign:"center"}}>{ri.label.toUpperCase()}</span>
      <span style={{fontSize:"var(--text-sm)",color:"var(--text-muted)"}}><strong style={{color:"var(--text-secondary)"}}>{ri.range}</strong> {"—"} {ri.desc}</span>
    </div>)}
  </div>;
}

/* ===== Shared library primitives (v55) ===== */

function LevelBadge({label,color}){
  return <span style={{fontFamily:mono,fontSize:"var(--text-xs)",fontWeight:700,color:color,background:color+"15",border:"none",borderRadius:4,padding:"2px 6px"}}>{label}</span>;
}

function MetaBadge({children}){
  return <span style={{fontFamily:mono,fontSize:"var(--text-xs)",fontWeight:700,color:"var(--text-secondary)",background:"rgba(255,255,255,0.04)",border:"none",borderRadius:4,padding:"2px 6px"}}>{children}</span>;
}

const LIB_FILTER_PILL_STYLE=function(active,color){return {height:44,padding:"0 14px",fontSize:"var(--text-sm)",borderRadius:18,border:"1px solid "+(active?color:"var(--text-floor)"),background:active?color:"var(--border)",color:active?"var(--bg)":"var(--text-secondary)",fontWeight:active?700:500,whiteSpace:"nowrap",cursor:"pointer",fontFamily:mono,flexShrink:0,display:"inline-flex",alignItems:"center",gap:6,lineHeight:1};};

const LIB_FILTER_ROW_STYLE={display:"flex",gap:"0.4rem",overflowX:"auto",paddingBottom:"0.45rem",WebkitOverflowScrolling:"touch"};

function FilterPill({pillKey,label,count,active,color,onClick}){
  return <button key={pillKey} onClick={onClick} style={LIB_FILTER_PILL_STYLE(active,color)}><span>{label}</span>{count!=null&&<span style={{fontSize:"var(--text-sm)",opacity:0.85}}>{count}</span>}</button>;
}

function FilterLabel({children}){
  return <div style={{fontSize:"var(--text-sm)",textTransform:"uppercase",letterSpacing:"0.05em",color:"var(--text-muted)",fontFamily:mono,fontWeight:700,margin:"0.55rem 0 var(--sp-2)"}}>{children}</div>;
}

function FilterToggle({activeCount,isOpen,onClick,accent}){
  return <button onClick={onClick} style={{height:44,padding:"0 16px",display:"inline-flex",alignItems:"center",gap:8,background:"var(--border)",border:"1px solid #2a2a32",borderRadius:20,color:"var(--text-primary)",fontFamily:mono,fontSize:"var(--text-base)",fontWeight:700,cursor:"pointer"}}><span style={{fontSize:"var(--text-base)"}}>{MI({name:"tune",size:20})}</span><span>{LANG==='pt'?"Filtros":"Filters"}</span>{activeCount>0&&<span style={{background:accent,color:"var(--text-primary)",borderRadius:10,minWidth:18,height:18,padding:"0 5px",fontSize:"var(--text-sm)",fontWeight:700,display:"inline-flex",alignItems:"center",justifyContent:"center"}}>{activeCount}</span>}<span style={{fontSize:"var(--text-base)",color:"var(--text-muted)",transform:isOpen?"rotate(180deg)":"none",transition:"transform .2s ease"}}>⌄</span></button>;
}

function FilterSummaryPill({label,color,onClear}){
  return <span style={{minHeight:32,display:"inline-flex",alignItems:"center",gap:6,background:"var(--border)",borderRadius:6,padding:"0 6px",fontSize:"var(--text-sm)",fontFamily:mono,color:"var(--text-secondary)",whiteSpace:"nowrap"}}><span>{label}</span><button onClick={onClear} style={{background:"none",border:"none",color:"var(--text-muted)",cursor:"pointer",fontSize:"var(--text-sm)",lineHeight:1,padding:"0 2px"}}>✕</button></span>;
}

function ClearAllBtn({onClick,color}){
  return <div style={{textAlign:"right",marginTop:"0.4rem"}}><button onClick={onClick} style={{background:"none",border:"none",color:color,fontFamily:mono,fontSize:"var(--text-sm)",cursor:"pointer",textDecoration:"underline",padding:0}}>{LANG==='pt'?"Limpar tudo":"Clear all"}</button></div>;
}

function ExpandableCard({accentColor,isExpanded,onToggle,header,children}){
  return <div style={{background:"linear-gradient(160deg, rgba(255,25,67,0.03) 0%, #131316 40%, var(--code-bg) 100%)",borderRadius:14,border:"1px solid rgba(255,255,255,0.04)",boxShadow:"0 2px 12px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.02)",padding:"0.85rem 0.9rem"}}>
    <div onClick={onToggle} style={{cursor:"pointer"}}>{header}</div>
    {isExpanded&&<div style={{marginTop:"var(--sp-4)",paddingTop:"var(--sp-4)",borderTop:"1px solid transparent",borderImage:"linear-gradient(90deg, transparent, #2a2a32, transparent) 1"}}>{children}</div>}
  </div>;
}

function KumiteDrillsLibrary({onMenu,onHome}){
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
      <div className={"lib-filter-panel"+(fOpen?" open":"")}>
        <div className="content-card" style={{padding:16,marginTop:"var(--sp-3)",boxShadow:"0 2px 12px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.02)"}}>
          <FilterLabel>{LANG==='pt'?"Categoria":"Category"}</FilterLabel>
          <div style={rowStyle}>
            {pill('c-all',allLbl,cnt({cat:'all'}),cat==='all',accent,function(){setCat('all');})}
            {cats.map(function(c){return pill('c-'+c.id,L(c.name),cnt({cat:c.id}),cat===c.id,c.color,function(){setCat(cat===c.id?'all':c.id);});})}
          </div>
          <FilterLabel>{LANG==='pt'?"Nível":"Level"}</FilterLabel>
          <div style={rowStyle}>
            {pill('l-all',allLbl,cnt({lvl:'all'}),lvl==='all',accent,function(){setLvl('all');})}
            {Object.keys(levels).map(function(k){return pill('l-'+k,L(levels[k].label),cnt({lvl:k}),lvl===k,levels[k].color,function(){setLvl(lvl===k?'all':k);});})}
          </div>
          <FilterLabel>{LANG==='pt'?"Formato":"Format"}</FilterLabel>
          <div style={rowStyle}>
            {pill('f-all',allLbl,cnt({fmt:'all'}),fmt==='all',accent,function(){setFmt('all');})}
            {Object.keys(formats).map(function(k){return pill('f-'+k,L(formats[k].label),cnt({fmt:k}),fmt===k,"var(--accent-aqua)",function(){setFmt(fmt===k?'all':k);});})}
          </div>
          <ClearAllBtn onClick={clearAll} color={accent}/>
        </div>
      </div>
      {!fOpen&&activeCount>0&&<div style={{display:"flex",flexWrap:"wrap",gap:"0.4rem",marginTop:"var(--sp-3)"}}>
        {cat!=='all'&&sumPill('s-cat',L((catMap[cat]||{}).name),(catMap[cat]||{}).color||accent,function(){setCat('all');})}
        {lvl!=='all'&&sumPill('s-lvl',L(levels[lvl].label),levels[lvl].color,function(){setLvl('all');})}
        {fmt!=='all'&&sumPill('s-fmt',L(formats[fmt].label),"var(--accent-aqua)",function(){setFmt('all');})}
      </div>}
      {tag&&<div style={{display:"flex",alignItems:"center",gap:"0.4rem",marginTop:"0.4rem"}}>
        <span style={{fontSize:"var(--text-sm)",color:"var(--text-muted)",fontFamily:mono}}>{LANG==='pt'?"Etiqueta:":"Tag:"}</span>
        <button onClick={function(){setTag(null);}} style={{fontSize:"var(--text-sm)",fontFamily:mono,padding:"3px 9px",borderRadius:12,border:"1px solid var(--accent-red)",background:"var(--accent-red)",color:"var(--text-primary)",fontWeight:700,cursor:"pointer"}}>{tag} ✕</button>
      </div>}
    </div>
    <div style={{fontFamily:mono,fontSize:"var(--text-sm)",color:"var(--text-muted)",margin:"0 0 0.7rem"}}>{drills.length} {LANG==='pt'?(drills.length===1?"exercício":"exercícios"):(drills.length===1?"drill":"drills")}</div>
    {drills.length===0&&<div style={{textAlign:"center",padding:"2.5rem var(--sp-5)",color:"var(--text-muted)"}}>
      <div style={{fontSize:"var(--text-2xl)",marginBottom:"var(--sp-3)"}}>{MI({name:"dry_cleaning",size:60})}</div>
      <div style={{fontFamily:mono,fontSize:"var(--text-base)",fontWeight:700,color:"var(--text-secondary)"}}>{LANG==='pt'?"Nenhum exercício corresponde":"No drills match"}</div>
      <div style={{fontSize:"var(--text-sm)",marginTop:"var(--sp-2)"}}>{LANG==='pt'?"Ajusta ou limpa os filtros acima.":"Adjust or clear the filters above."}</div>
    </div>}
    <div className="lib-grid">{drills.map(function(d){
      var c=catMap[d.category]||{};var col=c.color||accent;
      var lev=levels[d.level]||{};var fm=formats[d.format]||{};
      var isOpen=open===d.id;
      var dtags=(d.tags&&(d.tags[LANG]||d.tags.en))||[];
      var equip=(d.equipment&&(d.equipment[LANG]||d.equipment.en))||[];
      var sec=function(title,body){return <div style={{marginBottom:"0.7rem"}}><div style={{fontFamily:mono,fontSize:"var(--text-xs)",fontWeight:700,letterSpacing:"0.04em",color:col,marginBottom:"var(--sp-2)"}}>{title}</div>{body}</div>;};
      return <ExpandableCard key={d.id} accentColor={col} isExpanded={isOpen} onToggle={function(){setOpen(isOpen?null:d.id);}} header={<>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:"0.6rem"}}>
            <div style={{flex:1,minWidth:0}}>
              <div style={{fontWeight:700,fontSize:"var(--text-md)",letterSpacing:"-0.01em",color:"var(--text-primary)",lineHeight:1.3}}>{L(d.name)}</div>
              {d.japanese_term&&<div style={{fontFamily:mono,fontSize:"var(--text-sm)",color:col,marginTop:"var(--sp-1)"}}>{d.japanese_term}</div>}
            </div>
            <span style={{fontSize:"var(--text-lg)",color:"var(--text-muted)",transform:isOpen?"rotate(180deg)":"none",transition:"transform .2s ease",flexShrink:0}}>⌄</span>
          </div>
          {dtags.length>0&&<div style={{display:"flex",flexWrap:"wrap",gap:"var(--sp-2)",marginTop:"0.45rem"}}>
            {dtags.map(function(t,i){return <button key={i} onClick={function(e){e.stopPropagation();setTag(tag===t?null:t);}} style={{fontSize:"var(--text-xs)",fontFamily:"'DM Sans',sans-serif",padding:"4px 10px",minHeight:28,borderRadius:4,border:"none",background:tag===t?col:"rgba(255,255,255,0.03)",color:tag===t?"var(--bg)":"var(--text-muted)",cursor:"pointer",fontWeight:tag===t?700:500}}>{t}</button>;})}
          </div>}
          <div style={{display:"flex",flexWrap:"wrap",gap:"0.35rem",marginTop:"var(--sp-3)",alignItems:"center"}}>
            {d.scoring_value&&<span style={{fontFamily:mono,fontSize:"var(--text-xs)",fontWeight:700,color:"var(--accent-gold)",background:"rgba(233,196,106,0.08)",border:"none",borderRadius:4,padding:"2px 6px"}}>{d.scoring_value}</span>}
            {lev.label&&<span style={{fontFamily:mono,fontSize:"var(--text-xs)",fontWeight:700,color:lev.color,background:lev.color+"15",border:"none",borderRadius:4,padding:"2px 6px"}}>{L(lev.label)}</span>}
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

var SM_LEVELS={foundation:{c:"var(--accent-teal)",l:{en:"Foundation",pt:"Fundação"}},performance:{c:"var(--accent-orange)",l:{en:"Performance",pt:"Desempenho"}},competition:{c:"var(--belt-red)",l:{en:"Competition",pt:"Competição"}}};
function smL(s){return (s&&typeof s==='object'&&!Array.isArray(s))?(s[LANG]!==undefined?s[LANG]:s.en):s;}
function smPillStyle(active,color){return {height:44,padding:"0 14px",fontSize:"var(--text-sm)",borderRadius:18,border:"1px solid "+(active?color:"var(--text-floor)"),background:active?color:"var(--border)",color:active?"var(--bg)":"var(--text-secondary)",fontWeight:active?700:500,whiteSpace:"nowrap",cursor:"pointer",fontFamily:mono,flexShrink:0,display:"inline-flex",alignItems:"center",gap:6,lineHeight:1};}
function smPill(key,label,count,active,color,onClick){return <button key={key} onClick={onClick} style={smPillStyle(active,color)}><span>{label}</span>{count!=null&&<span style={{fontSize:"var(--text-sm)",opacity:0.85}}>{count}</span>}</button>;}
var SM_ROW={display:"flex",gap:"0.4rem",overflowX:"auto",paddingBottom:"0.45rem",WebkitOverflowScrolling:"touch"};
function smSec(title,col,body){return <div style={{marginBottom:"0.7rem"}}><div style={{fontFamily:mono,fontSize:"var(--text-xs)",fontWeight:700,letterSpacing:"0.04em",color:col,marginBottom:"var(--sp-2)"}}>{title}</div>{body}</div>;}
function smPara(t){return <p style={{fontSize:"var(--text-base)",color:"var(--text-secondary)",lineHeight:1.6,margin:0}}>{t}</p>;}
function smList(arr){return <ul style={{margin:0,paddingLeft:"1.1rem",display:"flex",flexDirection:"column",gap:"var(--sp-2)"}}>{arr.map(function(x,i){return <li key={i} style={{fontSize:"var(--text-base)",color:"var(--text-secondary)",lineHeight:1.5}}>{x}</li>;})}</ul>;}
function smNote(title,col,bg,brd,body){return <div style={{marginTop:"0.2rem",marginBottom:"0.6rem",background:bg,border:"1px solid "+brd,borderRadius:8,padding:"0.6rem 0.7rem"}}><div style={{fontFamily:mono,fontSize:"var(--text-xs)",fontWeight:700,letterSpacing:"0.04em",color:col,marginBottom:"var(--sp-2)"}}>{title}</div>{Array.isArray(body)?smList(body.map(smL)):<p style={{fontSize:"var(--text-base)",color:"var(--text-secondary)",lineHeight:1.6,margin:0}}>{body}</p>}</div>;}
function smZoneHeader(name,relevance,muscles,accent){return <div style={{margin:"0.2rem 0 0.7rem",paddingBottom:"var(--sp-3)",borderBottom:"var(--surface-border)"}}>
  <div style={{fontFamily:mono,fontSize:"var(--text-lg)",fontWeight:700,color:accent}}>{name}</div>
  {relevance&&<p style={{fontSize:"var(--text-base)",color:"var(--text-secondary)",lineHeight:1.6,margin:"0.35rem 0 0"}}>{relevance}</p>}
  {muscles&&muscles.length>0&&<div style={{display:"flex",flexWrap:"wrap",gap:"var(--sp-2)",marginTop:"0.45rem"}}>{muscles.map(function(m,i){return <span key={i} style={{fontSize:"var(--text-xs)",fontFamily:mono,padding:"2px 8px",borderRadius:10,border:"1px solid #2a2a30",color:"var(--text-muted)"}}>{smL(m)}</span>;})}</div>}
</div>;}

function StrengthLibrary({onMenu,onHome}){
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
      <div className={"lib-filter-panel"+(fOpen?" open":"")}>
        <div className="content-card" style={{padding:16,marginTop:"var(--sp-3)",boxShadow:"0 2px 12px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.02)"}}>
          <FilterLabel>{LANG==='pt'?"Nível":"Level"}</FilterLabel>
          <div style={SM_ROW}>
            {smPill('l-all',allLbl,exCount('all',pat),lvl==='all',accent,function(){setLvl('all');})}
            {Object.keys(SM_LEVELS).map(function(k){return smPill('l-'+k,smL(SM_LEVELS[k].l),exCount(k,pat),lvl===k,SM_LEVELS[k].c,function(){setLvl(lvl===k?'all':k);});})}
          </div>
          <FilterLabel>{LANG==='pt'?"Padrão":"Pattern"}</FilterLabel>
          <div style={SM_ROW}>
            {smPill('p-all',allLbl,null,pat==='all',accent,function(){setPat('all');})}
            {patterns.map(function(P){return smPill('p-'+P.pattern_id,smL(P.pattern),null,pat===P.pattern_id,"var(--accent-aqua)",function(){setPat(pat===P.pattern_id?'all':P.pattern_id);});})}
          </div>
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
              {e.contraindications&&smNote(LANG==='pt'?"CONTRAINDICAÇÕES":"CONTRAINDICATIONS","var(--belt-red)","rgba(255,25,67,0.06)","rgba(255,25,67,0.25)",smL(e.contraindications))}
              {e.masters_note&&smNote(LANG==='pt'?"NOTA PARA MASTERS":"MASTERS NOTE","var(--accent-gold)","rgba(212,175,55,0.06)","rgba(212,175,55,0.25)",smL(e.masters_note))}
          </ExpandableCard>;
        })}</div>
      </div>;
    })}
  </PageShell>;
}

function MobilityLibrary({onMenu,onHome}){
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
      <div className={"lib-filter-panel"+(fOpen?" open":"")}>
        <div className="content-card" style={{padding:16,marginTop:"var(--sp-3)",boxShadow:"0 2px 12px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.02)"}}>
          <FilterLabel>{LANG==='pt'?"Nível":"Level"}</FilterLabel>
          <div style={SM_ROW}>
            {smPill('l-all',allLbl,exCount('all',zone),lvl==='all',accent,function(){setLvl('all');})}
            {Object.keys(SM_LEVELS).map(function(k){return smPill('l-'+k,smL(SM_LEVELS[k].l),exCount(k,zone),lvl===k,SM_LEVELS[k].c,function(){setLvl(lvl===k?'all':k);});})}
          </div>
          <FilterLabel>{LANG==='pt'?"Zona":"Zone"}</FilterLabel>
          <div style={SM_ROW}>
            {smPill('z-all',allLbl,null,zone==='all',accent,function(){setZone('all');})}
            {zones.map(function(Z){return smPill('z-'+Z.zone_id,smL(Z.zone),null,zone===Z.zone_id,"var(--accent-aqua)",function(){setZone(zone===Z.zone_id?'all':Z.zone_id);});})}
          </div>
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
        {hotspots.map(function(h,i){return <div key={i} style={{paddingTop:"0.7rem",marginTop:"0.7rem",borderTop:"1px solid #1e1e24"}}>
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
              {e.contraindications&&smNote(LANG==='pt'?"CONTRAINDICAÇÕES":"CONTRAINDICATIONS","var(--belt-red)","rgba(255,25,67,0.06)","rgba(255,25,67,0.25)",smL(e.contraindications))}
              {e.masters_note&&smNote(LANG==='pt'?"NOTA PARA MASTERS":"MASTERS NOTE","var(--accent-gold)","rgba(212,175,55,0.06)","rgba(212,175,55,0.25)",smL(e.masters_note))}
          </ExpandableCard>;
        })}</div>
      </div>;
    })}
  </PageShell>;
}

function WarmupLibrary({onMenu,onHome}){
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
                {isOpen&&<div style={{marginTop:"0.7rem",paddingTop:"0.7rem",borderTop:"1px solid #1e1e24"}}>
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

function SportKumiteHub({onNav,onMenu,onHome}){
  const scoring=LANG==='pt'?[["YUKO","1 pt","Tsuki (soco) ou uchi (golpe) à cabeça ou ao tronco","var(--accent-gold)"],["WAZA-ARI","2 pts","Geri (pontapé) ao tronco","var(--accent-orange)"],["IPPON","3 pts","Pontapé à cabeça, ou técnica pontuada sobre adversário projetado/no chão","var(--accent-red)"]]:[["YUKO","1 pt","Tsuki (punch) or uchi (strike) to head or body","var(--accent-gold)"],["WAZA-ARI","2 pts","Geri (kick) to the body","var(--accent-orange)"],["IPPON","3 pts","Kick to the head, or a scoring technique on a thrown/downed opponent","var(--accent-red)"]];
  return <PageShell accent="var(--accent-red)" onMenu={onMenu} onHome={onHome}>
    <div className="subpage-hero">
      <h1>{LANG==='pt'?"Kumite Desportivo":"Sport Kumite"}</h1>
      <p className="subpage-hero-subtitle">{LANG==='pt'?"Exercícios de kumite WKF, sessões de treino estruturadas e recursos de competição para atletas e treinadores.":"WKF kumite drills, structured training sessions, and competition resources for athletes and coaches."}</p>
      <div className="subpage-hero-stats">{LANG==='pt'?"88 exercícios · 5 sessões · 5 categorias · 3 níveis":"88 drills · 5 sessions · 5 categories · 3 levels"}</div>
      <div className="hero-divider" style={{height:"1px",background:"linear-gradient(90deg,transparent,var(--accent-red),transparent)",margin:"var(--sp-6) auto 0",maxWidth:"60%"}}/>
    </div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:"var(--sp-4)",marginTop:"var(--sp-5)"}}>
      <NavTile icon={MI({name:"sports_mma",size:25})} name={LANG==='pt'?"Exercícios de Kumite":"Kumite Drills"} desc={LANG==='pt'?"88 exercícios · 5 categorias · 3 níveis":"88 drills · 5 categories · 3 levels"} color="var(--accent-red)" onClick={()=>onNav({type:"kumiteDrills"})} gradClass="tile-grad-red"/>
      <NavTile icon={MI({name:"assignment",size:25})} name={LANG==='pt'?"Sessões":"Sessions"} desc={LANG==='pt'?"5 sessões de 60 min + 30 exercícios":"5 ready-to-run 60-min sessions"} color="var(--accent-orange)" onClick={()=>onNav({type:"sportKumiteSessions"})} gradClass="tile-grad-red-aqua"/>
      <NavTile icon={MI({name:"menu_book",size:25})} name={LANG==='pt'?"Regras WKF":"WKF Rules"} desc={LANG==='pt'?"Pontuação, penalizações, decisões (2026.01)":"Scoring, penalties, decisions (2026.01)"} color="var(--accent-aqua)" onClick={()=>onNav({type:"wkfRules"})} gradClass="tile-grad-aqua"/>
      <NavTile icon={MI({name:"flag",size:25})} name={LANG==='pt'?"Sinais de Árbitro":"Referee Signals"} desc={LANG==='pt'?"64 gestos e sinais de bandeira":"64 gestures & flag signals"} color="var(--accent-purple)" onClick={()=>onNav({type:"wkfGestures"})} gradClass="tile-grad-aqua-red"/>
    </div>
    <div className="content-card" style={{marginTop:"1.1rem",padding:"var(--sp-5)"}}>
      <div style={{fontFamily:mono,fontSize:"var(--text-sm)",fontWeight:700,color:"var(--accent-aqua)",letterSpacing:"0.04em",marginBottom:"0.6rem"}}>{LANG==='pt'?"REGRAS E PONTUAÇÃO WKF":"WKF RULES & SCORING"}</div>
      <div style={{display:"flex",flexDirection:"column",gap:"0.4rem",marginBottom:"0.7rem"}}>
        {scoring.map(([k,p,d,c])=><div key={k} style={{display:"flex",alignItems:"baseline",gap:"var(--sp-3)",flexWrap:"wrap"}}>
          <span style={{fontFamily:mono,fontSize:"var(--text-xs)",fontWeight:700,color:c,minWidth:78}}>{k}</span>
          <span style={{fontFamily:mono,fontWeight:500,fontSize:"var(--text-xs)",color:monoLight,minWidth:42}}>{p}</span>
          <span style={{fontSize:"var(--text-sm)",color:"var(--text-muted)",flex:1}}>{d}</span>
        </div>)}
      </div>
      <p style={{fontSize:"var(--text-sm)",color:"var(--text-secondary)",lineHeight:1.6,margin:"0 0 0.8rem"}}><strong style={{color:"var(--accent-aqua)"}}>Senshu</strong>{LANG==='pt'?" — a vantagem de pontuar primeiro: o atleta que pontua primeiro vence um combate empatado. O contacto é controlado à distância de ":" — the first-score advantage: the athlete who scores first wins a drawn bout. Contact is controlled to "}<em>sun-dome</em>{LANG==='pt'?" (2cm mão / 5cm pé para seniores; 5cm / 10cm para cadetes e juniores).":" distance (2cm hand / 5cm foot for seniors; 5cm / 10cm for cadets & juniors)."}</p>
    </div>
  </PageShell>;
}

function SportKumiteSessionsView({onNav,onMenu,onHome}){
  var [openId,setOpenId]=useState(null);
  var [openDrill,setOpenDrill]=useState(null);
  var [showLib,setShowLib]=useState(false);
  var sessions=(KUMITE_SESSIONS[LANG]||KUMITE_SESSIONS.en);
  var pk=LANG==='pt'?["Nível","Duração","Tipo","Foco"]:["Level","Duration","Type","Focus"];
  var slotC=function(sl){var s=sl.toUpperCase();if(s.indexOf("WARM")>=0||s.indexOf("AQUEC")>=0)return "var(--accent-gold)";if(s.indexOf("MAIN")>=0||s.indexOf("PRINCIPAL")>=0||s.indexOf("BLOCK")>=0||s.indexOf("BLOCO")>=0)return "var(--accent-red)";if(s.indexOf("FINISH")>=0||s.indexOf("FINAL")>=0)return "var(--accent-orange)";if(s.indexOf("COOL")>=0||s.indexOf("CALMA")>=0)return "var(--accent-teal)";if(s.indexOf("REST")>=0||s.indexOf("RECOVER")>=0||s.indexOf("DESCANSO")>=0||s.indexOf("RECUPER")>=0)return "var(--text-dim)";return "var(--text-muted)";};
  return <PageShell title={tL("Sport Kumite Sessions")} subtitle={LANG==='pt'?"Cinco planos de treino de 60 min prontos a usar":"Five ready-to-run 60-minute training plans"} accent="var(--accent-orange)" onMenu={onMenu} onHome={onHome}>
    <p style={{color:"var(--text-muted)",fontSize:"var(--text-base)",lineHeight:1.7,margin:"0.4rem 0 var(--sp-5)"}}>{LANG==='pt'?"Cada sessão é construída a partir da biblioteca de exercícios abaixo. A intensidade de papel diz ao alimentador e ao atleta ativo com que dureza trabalhar em cada bloco.":"Each session is built from the drill library below. Role intensity tells the feeder and the active athlete how hard to work in every block."}</p>
    <RIScaleLegend/>
    <div className="lvgrid" style={{marginBottom:"1.2rem"}}>
    {sessions.map(function(s){var isOpen=openId===s.id;return <ExpandableCard key={s.id} accentColor={s.color} isExpanded={isOpen} onToggle={function(){setOpenId(isOpen?null:s.id);}} header={<>
      <div style={{display:"flex",alignItems:"center",gap:"var(--sp-3)",marginBottom:"0.4rem"}}>
        <div style={{width:4,height:24,background:s.color,flexShrink:0}}></div>
        <h3 style={{color:s.color,margin:0,fontSize:"var(--text-md)",fontWeight:700,flex:1}}>{s.title}</h3>
        <span style={{fontSize:"var(--text-lg)",color:"var(--text-muted)",transform:isOpen?"rotate(180deg)":"none",transition:"transform .2s ease",flexShrink:0}}>⌄</span>
      </div>
      <div style={{display:"flex",gap:"0.35rem",flexWrap:"wrap",paddingLeft:"0.6rem"}}>
        {pk.map(function(k){return s.params[k]?<span key={k} style={{fontFamily:mono,fontSize:"var(--text-xs)",fontWeight:500,padding:"var(--sp-1) 0.45rem",borderRadius:14,background:"rgba(255,255,255,0.04)",color:"var(--text-muted)"}}>{s.params[k]}</span>:null;})}
      </div>
    </>}>
      <div style={{marginBottom:"var(--sp-5)",fontSize:"var(--text-sm)"}}>
        {Object.entries(s.params).map(function(e){return <div key={e[0]} style={{display:"flex",gap:"0.8rem",padding:"var(--sp-1) 0"}}>
          <span style={{fontFamily:mono,fontWeight:500,fontSize:"var(--text-xs)",textTransform:"uppercase",letterSpacing:"0.05em",color:monoLight,minWidth:80,flexShrink:0}}>{e[0]}</span>
          <span style={{color:"var(--text-secondary)"}}>{e[1]}</span>
        </div>;})}
      </div>
      {s.blocks.map(function(b,i){var sc=slotC(b.slot);return <div key={i} style={{marginBottom:"0.8rem"}}>
        <div style={{display:"flex",alignItems:"center",gap:"var(--sp-3)",marginBottom:"var(--sp-3)",flexWrap:"wrap"}}>
          <span style={{fontFamily:mono,fontSize:"var(--text-xs)",fontWeight:700,padding:"0.12rem 0.4rem",borderRadius:14,background:sc+"22",color:sc}}>{b.slot}</span>
          <span style={{fontFamily:mono,fontWeight:500,fontSize:"var(--text-xs)",color:monoLight}}>{b.time}</span>
          <span style={{marginLeft:"auto",fontFamily:mono,fontWeight:500,fontSize:"var(--text-xs)",color:monoLight}}>{b.mins} min</span>
        </div>
        {b.drills.map(function(dr,j){return <div key={j} style={{padding:"0.4rem 0",borderTop:j>0?"var(--surface-border)":"none"}}>
          <div style={{display:"flex",alignItems:"baseline",gap:"0.45rem",flexWrap:"wrap"}}>
            <span style={{fontFamily:mono,fontSize:"var(--text-xs)",fontWeight:700,color:dr.ref==="—"?"var(--text-dim)":"var(--accent-red)"}}>{dr.ref}</span>
            <span style={{fontWeight:700,fontSize:"var(--text-base)",color:"var(--text-primary)"}}>{dr.name}</span>
            <span style={{marginLeft:"auto",fontFamily:mono,fontWeight:500,fontSize:"var(--text-xs)",color:monoLight}}>{dr.mins} min</span>
          </div>
          <p style={{fontSize:"var(--text-sm)",color:"var(--text-muted)",lineHeight:1.5,margin:"0.25rem 0 0"}}>{dr.notes}</p>
          {dr.ri&&<div style={{fontSize:"var(--text-sm)",color:"var(--accent-orange)",fontFamily:mono,fontWeight:500,marginTop:"0.25rem"}}>{dr.ri}</div>}
        </div>;})}
      </div>;})}
    </ExpandableCard>;})}
    </div>
    <button onClick={function(){setShowLib(function(v){return !v;});}} style={{width:"100%",background:"linear-gradient(160deg, rgba(255,25,67,0.03) 0%, #131316 40%, var(--code-bg) 100%)",border:"1px solid var(--border-active)",borderRadius:14,padding:"var(--sp-5)",cursor:"pointer",color:"var(--accent-red)",fontFamily:mono,fontSize:"var(--text-sm)",fontWeight:700,letterSpacing:"0.04em",marginBottom:"0.8rem"}}>{showLib?(LANG==='pt'?"− OCULTAR BIBLIOTECA DE EXERCÍCIOS":"− HIDE DRILL LIBRARY"):(LANG==='pt'?"+ VER BIBLIOTECA COMPLETA (30)":"+ SHOW FULL DRILL LIBRARY (30)")}</button>
    {showLib&&<div className="lvgrid">{(LANG==='pt'?SK_DRILLS_PT:SK_DRILLS).map(function(d){return <SKDrillCard key={d.id} d={d} open={openDrill===d.id} toggle={function(){setOpenDrill(openDrill===d.id?null:d.id);}}/>;})}</div>}
  </PageShell>;
}

function gradeColor(g){const m={"7th Kyu":"var(--accent-gold)","6th Kyu":"var(--accent-teal)","5th Kyu":"var(--belt-blue)","4th Kyu":"var(--belt-red)","3rd Kyu":"var(--belt-brown)","2nd Kyu":"var(--belt-brown)","1st Kyu":"var(--belt-brown)","Nidan":"var(--logo-body)","Sandan":"var(--logo-body)","Yondan":"var(--logo-body)"};return m[g]||"var(--text-muted)";}

function KataListView({onNav,onMenu,onHome}){
  const pinan=KATA.filter(k=>k.series==="Pinan");const adv=KATA.filter(k=>k.series==="Advanced");
  const renderKata=(list)=>list.map(k=><button key={k.id} className={"nav-tile nav-tile-row tile-grad-gold-red"} onClick={()=>onNav({type:"kataDetail",id:k.id})}>
    <div style={{position:"relative",zIndex:1,display:"flex",alignItems:"center",gap:"0.8rem",width:"100%"}}>
      <span className="tile-icon-sm" style={{background:gradeColor(k.grade)+"22",color:gradeColor(k.grade),fontFamily:mono,fontSize:"var(--text-sm)",fontWeight:700}}>{k.num}</span>
      <div style={{flex:1}}><div style={{fontWeight:700,fontSize:"var(--text-md)",color:"var(--text-primary)"}}>{k.name}</div><div style={{fontSize:"var(--text-sm)",color:monoLight,fontFamily:mono,fontWeight:500}}>{k.jp}</div></div>
      <div style={{fontSize:"var(--text-sm)",color:gradeColor(k.grade),fontFamily:mono,fontWeight:700,flexShrink:0}}>{glabel(k.grade)}</div>
    </div>
  </button>);
  return <PageShell title={LANG==='pt'?"Biblioteca de Kata":"Kata Library"} subtitle={LANG==='pt'?"Os 15 kata do programa WIKF Wado-Ryū":"All 15 kata of the WIKF Wado-Ryū syllabus"} onMenu={onMenu} onHome={onHome}>
    {(() => {
      const intro = (LANG==='pt' && typeof KATA_INTRO_PT!=='undefined') ? KATA_INTRO_PT : "## What is Kata?\n\nFrom Suzuki Sensei's 1967 *Karate-Do*, Chapter 6.\n\nKata in Karate refers to the art of combining in a sequence of moves all the attacking and blocking techniques of Karate in a rational and highly skilled and refined manner. The nearest English word equivalent to kata is 'form'. It is clear from a study of the form of Karate how Karate evolved and developed as an art of self-defence. There are many kinds of form, all of which start with defence. This shows that every move in Karate developed out of the need for self-defence against attack.\n\n## Characteristics of Form\n\nThe advantage of Karate form exercises is that we can practise them by ourselves, anytime, anywhere. They are an excellent way of keeping fit, for every muscle is exerted correctly and to its maximum potential. For older people, as well as women and children, they are a way of preserving and developing physical strength and alertness, while young people can exercise their strength, and at the same time they learn self-defence.\n\n## Points to Note\n\nIt is said that in the old days each form was practised by itself thoroughly for three years; there is a Japanese saying, 'one form in three years'. This emphasises the fact that it is more important to master one form correctly than to learn many forms insufficiently.\n\nIt is useless to exercise mechanically without understanding the meaning of what you are doing. You should first understand the meaning of form and then practise your form exercises in a 'living' way, always imagining an opponent. For example, the movements of each form must flow one into the other and if you do not know the meaning of each form as a whole, you will not know what you are doing or why. Of course, this sequence of techniques must be followed carefully and properly.";
      return <div className="content-card" style={{padding:"var(--sp-5)",marginTop:"var(--sp-3)",marginBottom:"var(--sp-5)"}}>{intro.split("\n\n").map((p,i)=>{if(p.startsWith("## ")) return <h3 key={i} style={{color:"var(--text-primary)",fontSize:"var(--text-lg)",fontWeight:700,marginTop:i===0?"0":"1.2rem",marginBottom:"var(--sp-3)",letterSpacing:"-0.01em"}}>{p.slice(3)}</h3>; return <p key={i} style={{color:"var(--text-secondary)",fontSize:"var(--text-md)",lineHeight:1.7,marginBottom:"0.6rem"}}>{p}</p>;})}</div>;
    })()}
    <h3 style={{fontSize:"var(--text-md)",color:"var(--accent-orange)",fontWeight:700,marginBottom:"var(--sp-4)",marginTop:"var(--sp-3)"}}>{LANG==='pt'?'Série Pinan (B\u00e1sica)':'Pinan Series (Basic)'}</h3><div className="lvgrid">{renderKata(pinan)}</div>
    <h3 style={{fontSize:"var(--text-md)",color:"var(--accent-orange)",fontWeight:700,marginBottom:"var(--sp-4)",marginTop:"1.2rem"}}>{LANG==='pt'?'Kata Avan\u00e7ados':'Advanced Kata'}</h3><div className="lvgrid">{renderKata(adv)}</div>
  </PageShell>
}

const KATA_VIDEOS={
"pinan-nidan":[{id:"vxTqKjJZk2A",label:"Charlie Fairhead"},{id:"rJD6zDdLbOY",label:"Suzuki Sensei"}],
"pinan-shodan":[{id:"yJaTRL7CuAY",label:"Charlie Fairhead"},{id:"NN2lxAT4Tp4",label:"Suzuki Sensei"}],
"pinan-sandan":[{id:"Xokvb141ArI",label:"Charlie Fairhead"},{id:"J7LjNQsWJVk",label:"Suzuki Sensei"}],
"pinan-yondan":[{id:"KlLTZ30c0jw",label:"Charlie Fairhead"},{id:"99iNccINDls",label:"Suzuki Sensei"}],
"pinan-godan":[{id:"llZgfPF-uqE",label:"Charlie Fairhead"},{id:"i7AVss06ix8",label:"Suzuki Sensei"}],
"kushanku":[{id:"Vm9pxU15JY0",label:"Charlie Fairhead"},{id:"ZShYMMnI35k",label:"Suzuki Sensei"}],
"naihanchi":[{id:"5vFDAFcNJq4",label:"Charlie Fairhead"},{id:"2ZFXh-RXo1Y",label:"Suzuki Sensei"}],
"seishan":[{id:"auXdJ4tRqFg",label:"Charlie Fairhead"},{id:"eyhv5QdLNxI",label:"Suzuki Sensei"}],
"chinto":[{id:"Q435vgXtmi8",label:"Charlie Fairhead"},{id:"KfdAQnWqHtk",label:"Suzuki Sensei"}],
"jihon":[{id:"9ObpTB3ybn4",label:"Fukazawa Sensei"},{id:"pugYKLtj3y4",label:"Suzuki Sensei"}],
"jitte":[{id:"tCrIEawc1p0",label:"Charlie Fairhead"},{id:"jrMtKUjcJGY",label:"Suzuki Sensei"}],
"bassai":[{id:"HDkJcs-wjkM",label:"Charlie Fairhead"},{id:"_UNoqptMDCg",label:"Suzuki Sensei"}],
"niseishi":[{id:"wlThepD0P7U",label:"Charlie Fairhead"},{id:"XJFOdNMqRO0",label:"Suzuki Sensei"}],
"rohai":[{id:"YbmUR12HvBQ",label:"Charlie Fairhead"},{id:"YlrTiH8UwYk",label:"Suzuki Sensei"}],
"wanshu":[{id:"LHAPSYIv08o",label:"Charlie Fairhead"},{id:"jEviGpSKaFo",label:"Suzuki Sensei"}]
};
const KUMITE_VIDEOS={
"chudan-uchi-uke":"Ekza20aXIb0",
"chudan-soto-uke":"Sbkliz4csxo",
"maegeri-uke-1":"8Pd94-kYKH8",
"maegeri-uke-2":"Kub1JGi14Wg",
"maegeri-uke-3":"9gMNpe9dkqE",
"maegeri-uke-4":"lDhAKuvqMqQ",
"maegeri-uke-5":"1hzQtO0e20o",
"maegeri-uke-6":"hzCRVkDpXT0",
"jodan-uke-1":"U8dEe-wJaWc",
"jodan-uke-2":"ChGJL-Hnt2M",
"jodan-uke-3":"EBVUKKQFDb4",
"jodan-uke-4":"rhzhNIGv-2M",
"ohyo-1":"Rs1qhnZ1jjA",
"ohyo-2":"0VYX47DxVGc",
"ohyo-3":"GfOuaT5M6bA",
"ohyo-4":"9sGr3nhXVPM",
"ohyo-5":"wnEjkrTwtSk",
"ohyo-6":"-MH57eOx7hg",
"ohyo-7":"8SZj9Opl4w4",
"ohyo-8":"0g6_dNVHg5E",
"kihon-1":"ZCxC9O3yEh0",
"kihon-2":"bzMf99d2GSo",
"kihon-3":"Oa9iVlKrw4w",
"kihon-4":"5KmjyApLzOU",
"kihon-5":"Nj2Yzb3Gg0k",
"kihon-6":"kCjmaVW_Dt8",
"kihon-7":"nLB2NS48pzk",
"kihon-8":"1PA2QUukVJg",
"kihon-9":"xO0PkBKAse0",
"kihon-10":"rrfZEVTQTPo"
};
function KataDetailView({id,onMenu,onHome}){
  const k=KATA.find(x=>x.id===id);
  if(!k) return <PageShell title="Not Found" onMenu={onMenu} onHome={onHome}><p style={{color:"var(--text-muted)"}}>Kata not found.</p></PageShell>;
  const photoKey=k.id+"_photo";
  const diagramKey=k.id+"_diagram";
  const embusenKey=k.id+"_embusen";
  const hasImages=typeof KATA_IMAGES!=="undefined"&&(KATA_IMAGES[photoKey]||KATA_IMAGES[diagramKey]);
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
  {(typeof KATA_VIDEOS!=="undefined"&&KATA_VIDEOS[k.id]&&KATA_VIDEOS[k.id].length>0)?<div style={{marginTop:"0.8rem"}}><div style={{display:"flex",alignItems:"center",gap:"var(--sp-3)",marginBottom:"var(--sp-4)"}}><span style={{fontFamily:mono,fontSize:"var(--text-sm)",color:"var(--accent-red)",fontWeight:700,letterSpacing:"0.05em"}}>{LANG==='pt'?'VÍDEO':'VIDEO'}</span><div style={{flex:1,height:1,background:"var(--border)"}}></div></div>{KATA_VIDEOS[k.id].map(v=><div key={v.id} style={cardStyle}><div style={labelStyle}>{v.label}</div><iframe src={"https://www.youtube.com/embed/"+v.id} loading="lazy" allowFullScreen title={k.name+" — "+v.label} style={{width:"100%",aspectRatio:"16 / 9",border:0,display:"block"}}></iframe></div>)}</div>:null}
  </PageShell>
}

function KihonView({onNav,onMenu,onHome}){
  return <PageShell title={LANG==='pt'?"Refer\u00EAncia Kihon":"Kihon Reference"} subtitle={LANG==='pt'?"T\u00E9cnicas fundamentais do Wado-Ryū":"Fundamental techniques of Wado-Ryū"} onMenu={onMenu} onHome={onHome}>
    <p style={{fontSize:"var(--text-base)",color:"var(--text-muted)",margin:"var(--sp-2) 0 0.8rem",lineHeight:1.6}}>The building blocks of all Wado-Ryū technique. Tap a section for illustrated reference sheets and descriptions from the WIKF Belgium Handbook.</p>
    <div className="lvgrid">
      {(LANG==='pt'&&typeof KIHON_SECTIONS_PT!=='undefined'?KIHON_SECTIONS_PT:KIHON_SECTIONS).map(s=><button key={s.id} className={"nav-tile nav-tile-row tile-grad-red-gold"} onClick={()=>onNav({type:"kihonSection",id:s.id})}>
        <div style={{position:"relative",zIndex:1,display:"flex",alignItems:"center",gap:"0.8rem",width:"100%"}}>
          <span className="tile-icon" style={{background:"var(--accent-orange)15",color:"var(--accent-orange)"}}>{MI({name:s.icon,size:20})}</span>
          <div style={{flex:1,minWidth:0}}>
            <div style={{fontWeight:700,fontSize:"var(--text-lg)",color:"var(--text-primary)"}}>{s.name}</div>
            <div style={{fontSize:"var(--text-sm)",color:monoLight,marginTop:"var(--sp-1)",fontFamily:mono,fontWeight:500}}>{s.count} {LANG==='pt'?'técnicas':'techniques'}</div>
          </div>
          <span style={{color:"var(--text-dim)",fontSize:"var(--text-md)",flexShrink:0}}>{"›"}</span>
        </div>
      </button>)}
    </div>
    <div className="content-card" style={{textAlign:"center",marginTop:"var(--sp-5)",padding:"0.6rem"}}>
      <p style={{fontSize:"var(--text-sm)",color:monoLight,fontFamily:mono,fontWeight:500}}>Illustrations: WIKF Belgium Handbook (Stan Weckx, 2020)</p>
    </div>
  </PageShell>
}

function KihonSectionView({id,onMenu,onHome}){
  const section=(LANG==='pt'&&typeof KIHON_SECTIONS_PT!=='undefined'?KIHON_SECTIONS_PT:KIHON_SECTIONS).find(s=>s.id===id);
  const [expanded,setExpanded]=useState(null);
  if(!section) return <PageShell title="Not Found" onMenu={onMenu} onHome={onHome}><p style={{color:"var(--text-muted)"}}>Section not found.</p></PageShell>;
  return <PageShell title={section.name} subtitle={section.count+(LANG==='pt'?" técnicas":" techniques")} onMenu={onMenu} onHome={onHome}>
    {section.images&&section.images.map((imgKey,i)=>KIHON_IMAGES[imgKey]?<div key={imgKey} style={{marginTop:i===0?"var(--sp-3)":"0.8rem",background:"var(--bg-code)",border:"var(--surface-border)",borderRadius:14,overflow:"hidden"}}>
      <img {...KIHON_IMAGES[imgKey]} className="kihonimg" alt={section.name+" reference "+i} style={{width:"100%",display:"block"}} />
    </div>:null)}
    {section.intro&&<div className="content-card" style={{padding:"var(--sp-5)",marginTop:"var(--sp-5)"}}><p style={{color:"var(--text-secondary)",fontSize:"var(--text-md)",lineHeight:1.7}}>{section.intro}</p></div>}
    <div style={{marginTop:"var(--sp-5)"}}>
      <div style={{display:"flex",alignItems:"center",gap:"var(--sp-3)",marginBottom:"0.6rem"}}><span style={{fontFamily:mono,fontSize:"var(--text-sm)",color:"var(--accent-red)",fontWeight:700}}>{LANG==='pt'?'REFER\u00caNCIA DE T\u00c9CNICAS':'TECHNIQUE REFERENCE'}</span><div style={{flex:1,height:1,background:"var(--border)"}}></div></div>
      {section.techniques.map((t,i)=>{
        const isOpen=expanded===i;
        return <div key={i} style={{background:"linear-gradient(160deg, rgba(255,25,67,0.03) 0%, #131316 40%, var(--code-bg) 100%)",border:"1px solid "+(isOpen?"var(--border-active)":"var(--border)"),borderRadius:14,marginBottom:"0.35rem",overflow:"hidden"}}>
          <button onClick={()=>setExpanded(isOpen?null:i)} style={{width:"100%",padding:"var(--sp-5)",cursor:"pointer",textAlign:"left",display:"flex",alignItems:"center",gap:"0.6rem",background:"transparent",border:"none"}}>
            <div style={{width:24,height:24,borderRadius:14,background:"var(--accent-red)15",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:mono,fontSize:"var(--text-xs)",fontWeight:700,color:"var(--accent-red)",flexShrink:0}}>{i+1}</div>
            <div style={{flex:1,minWidth:0}}>
              <div style={{fontWeight:700,fontSize:"var(--text-base)",color:"var(--text-primary)"}}>{t.jp}</div>
              <div style={{fontSize:"var(--text-sm)",color:"var(--text-muted)",marginTop:"0.05rem"}}>{t.en}</div>
            </div>
            <span style={{color:"var(--text-dim)",fontSize:"var(--text-base)",flexShrink:0,transform:isOpen?"rotate(90deg)":"none",transition:"transform 0.15s"}}>{"›"}</span>
          </button>
          {isOpen&&<div style={{padding:"0 0.9rem 0.8rem",borderTop:"var(--surface-border)"}}>
            <p style={{color:"var(--text-secondary)",fontSize:"var(--text-base)",lineHeight:1.7,marginTop:"0.6rem"}}>{t.desc}</p>
          </div>}
        </div>
      })}
    </div>
  </PageShell>
}

function KumiteFormsView({onNav,onMenu,onHome}){
  const KF=(LANG==='pt'&&typeof KUMITE_FORMS_PT!=='undefined')?KUMITE_FORMS_PT:KUMITE_FORMS;const groups=[KF.sanbon,KF.ohyo,KF.kihon];
  return <PageShell title={LANG==='pt'?"Formas de Kumite":"Kumite Forms"} subtitle="Sanbon, Ohyo & Kihon Kumite" onMenu={onMenu} onHome={onHome}>
    {groups.map(g=><div key={g.name} style={{marginTop:"var(--sp-5)"}}>
      <h3 style={{fontSize:"var(--text-lg)",color:"var(--accent-red)",fontWeight:700,fontFamily:mono,marginBottom:"0.45rem"}}>{g.name}</h3>
      <p style={{fontSize:"var(--text-base)",color:"var(--text-muted)",marginBottom:"0.6rem"}}>{g.desc}</p>
      <div className="lvgrid">{g.items.map(item=><button key={item.id} className={"nav-tile nav-tile-row tile-grad-red"} onClick={()=>onNav({type:"kumiteFormDetail",groupKey:g===KF.sanbon?"sanbon":g===KF.ohyo?"ohyo":"kihon",id:item.id})}>
        <div style={{position:"relative",zIndex:1,display:"flex",alignItems:"center",gap:"0.6rem",width:"100%"}}>
          {item.num!=null&&<span className="tile-icon-sm" style={{background:"var(--accent-red)22",color:"var(--accent-red)",fontFamily:mono,fontSize:"var(--text-sm)",fontWeight:700}}>{item.num}</span>}
          <div style={{flex:1}}><div style={{fontWeight:700,fontSize:"var(--text-md)",color:"var(--text-primary)"}}>{item.name}</div></div>
        </div>
      </button>)}</div>
    </div>)}
  </PageShell>
}

function KumiteFormDetailView({groupKey,id,onMenu,onHome}){
  const group=(LANG==='pt'&&typeof KUMITE_FORMS_PT!=='undefined'?KUMITE_FORMS_PT:KUMITE_FORMS)[groupKey];const form=group?group.items.find(x=>x.id===id):null;
  if(!form) return <PageShell title="Not Found" onMenu={onMenu} onHome={onHome}><p style={{color:"var(--text-muted)"}}>Form not found.</p></PageShell>;
  return <PageShell title={form.name} subtitle={group.name} onMenu={onMenu} onHome={onHome}>
    <div className="content-card" style={{padding:"var(--sp-5)",marginTop:"var(--sp-3)"}}>
      <p style={{color:"var(--text-secondary)",fontSize:"var(--text-md)",lineHeight:1.7}}>{form.desc}</p>
      {form.taisabaki&&<div style={{marginTop:"0.6rem"}}><span style={{fontFamily:mono,fontWeight:500,fontSize:"var(--text-sm)",color:monoLight}}>TAISABAKI: </span><span style={{fontFamily:mono,fontSize:"var(--text-sm)",color:"var(--accent-teal)",fontWeight:700}}>{form.taisabaki}</span></div>}
    </div>
    {(form.attacker||form.defender)&&<div className="content-card" style={{padding:"var(--sp-5)",marginTop:"0.8rem"}}>{form.attacker&&<div style={{marginBottom:"0.7rem"}}><div style={{fontFamily:mono,fontSize:"var(--text-sm)",color:"var(--accent-red)",fontWeight:700,letterSpacing:"0.05em",marginBottom:"0.25rem"}}>ATTACKER</div><p style={{color:"var(--text-secondary)",fontSize:"var(--text-base)",lineHeight:1.7}}>{form.attacker}</p></div>}{form.defender&&<div><div style={{fontFamily:mono,fontSize:"var(--text-sm)",color:"var(--accent-teal)",fontWeight:700,letterSpacing:"0.05em",marginBottom:"0.25rem"}}>DEFENDER</div><p style={{color:"var(--text-secondary)",fontSize:"var(--text-base)",lineHeight:1.7}}>{form.defender}</p></div>}</div>}{(typeof KUMITE_IMAGES!=="undefined"&&KUMITE_IMAGES[form.id])?<div className="content-card" style={{padding:"var(--sp-5)",marginTop:"0.8rem"}}><div style={{fontFamily:mono,fontWeight:500,fontSize:"var(--text-sm)",color:monoLight,letterSpacing:"0.05em",marginBottom:"var(--sp-4)"}}>PHOTO SEQUENCE</div><img {...KUMITE_IMAGES[form.id]} alt={form.name+" photo sequence"} style={{width:"100%",borderRadius:14,display:"block"}} /><div style={{fontFamily:mono,fontWeight:500,fontSize:"var(--text-xs)",color:monoLight,marginTop:"var(--sp-3)"}}>WIKF Belgium Handbook</div></div>:<div className="content-card" style={{padding:"var(--sp-6)",marginTop:"0.8rem",textAlign:"center"}}><div style={{fontSize:"var(--text-3xl)",marginBottom:"var(--sp-4)"}}>{MI({name:"photo_camera",size:60})}</div><p style={{color:"var(--text-muted)",fontSize:"var(--text-base)"}}>Photo sequence not yet available</p></div>}
  {(typeof KUMITE_VIDEOS!=="undefined"&&KUMITE_VIDEOS[form.id])?<div className="content-card" style={{padding:"var(--sp-5)",marginTop:"0.8rem"}}><div style={{fontFamily:mono,fontWeight:500,fontSize:"var(--text-sm)",color:monoLight,letterSpacing:"0.05em",marginBottom:"var(--sp-4)"}}>{(LANG==='pt'?'VÍDEO':'VIDEO')+' — SUZUKI SENSEI'}</div><iframe src={"https://www.youtube.com/embed/"+KUMITE_VIDEOS[form.id]} loading="lazy" allowFullScreen title={form.name+" — Suzuki Sensei"} style={{width:"100%",aspectRatio:"16 / 9",border:0,display:"block"}}></iframe></div>:null}
  </PageShell>
}

function WeaponsView({onNav,onMenu,onHome}){
  return <PageShell title={LANG==='pt'?"Armas e Defesa":"Weapons & Defence"} subtitle="Tanto Dori, Idori, Tachi Dori, Nage-Waza" onMenu={onMenu} onHome={onHome}>
    {(LANG==='pt'&&typeof WEAPONS_DATA_PT!=='undefined'?WEAPONS_DATA_PT:WEAPONS_DATA).map(w=><div key={w.id} style={{marginTop:"var(--sp-5)"}}>
      <div style={{display:"flex",alignItems:"center",gap:"var(--sp-3)",marginBottom:"0.45rem"}}>{MI({name:w.icon,size:20})}<h3 style={{fontSize:"var(--text-lg)",color:"var(--accent-red)",fontWeight:700,fontFamily:mono}}>{w.name}</h3><span style={{fontFamily:mono,fontWeight:500,fontSize:"var(--text-sm)",color:monoLight}}>{w.count} {LANG==='pt'?'formas':'forms'}</span></div>
      <p style={{fontSize:"var(--text-base)",color:"var(--text-muted)",marginBottom:"0.6rem"}}>{w.desc}</p>
      <div className="wpgrid">{w.items.map(item=><button key={item.id} className={"nav-tile nav-tile-row tile-grad-aqua"} onClick={()=>onNav({type:"weaponDetail",weaponGroup:w.id,id:item.id})} style={{padding:"0.6rem 0.8rem"}}>
        <div style={{position:"relative",zIndex:1,display:"flex",alignItems:"center",gap:"var(--sp-3)",width:"100%",minWidth:0}}>
          <span className="tile-icon-sm" style={{background:"var(--accent-teal)22",color:"var(--accent-teal)",fontFamily:mono,fontSize:"var(--text-xs)",fontWeight:700}}>{item.num}</span>
          <div style={{flex:1,minWidth:0}}><div style={{fontWeight:700,fontSize:"var(--text-base)",color:"var(--text-primary)",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{item.name}</div>{item.desc&&<div style={{fontSize:"var(--text-sm)",color:"var(--text-muted)",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{item.desc}</div>}</div>
        </div>
      </button>)}</div>
    </div>)}
  </PageShell>
}

function WeaponDetailView({weaponGroup,id,onMenu,onHome}){
  const group=(LANG==='pt'&&typeof WEAPONS_DATA_PT!=='undefined'?WEAPONS_DATA_PT:WEAPONS_DATA).find(w=>w.id===weaponGroup);const item=group?group.items.find(x=>x.id===id):null;
  if(!item) return <PageShell title="Not Found" onMenu={onMenu} onHome={onHome}><p style={{color:"var(--text-muted)"}}>Technique not found.</p></PageShell>;
  return <PageShell title={item.name} subtitle={group.name} onMenu={onMenu} onHome={onHome}>
    <div className="content-card" style={{padding:"var(--sp-5)",marginTop:"var(--sp-3)"}}>
      <p style={{color:"var(--text-secondary)",fontSize:"var(--text-md)",lineHeight:1.7}}>{item.desc}</p>
    </div>
    {(item.attacker||item.defender)&&<div className="content-card" style={{padding:"var(--sp-5)",marginTop:"0.8rem"}}>{item.attacker&&<div style={{marginBottom:"0.7rem"}}><div style={{fontFamily:mono,fontSize:"var(--text-sm)",color:"var(--accent-red)",fontWeight:700,letterSpacing:"0.05em",marginBottom:"0.25rem"}}>ATTACKER</div><p style={{color:"var(--text-secondary)",fontSize:"var(--text-base)",lineHeight:1.7}}>{item.attacker}</p></div>}{item.defender&&<div><div style={{fontFamily:mono,fontSize:"var(--text-sm)",color:"var(--accent-teal)",fontWeight:700,letterSpacing:"0.05em",marginBottom:"0.25rem"}}>DEFENDER</div><p style={{color:"var(--text-secondary)",fontSize:"var(--text-base)",lineHeight:1.7}}>{item.defender}</p></div>}</div>}{(typeof WEAPONS_IMAGES!=="undefined"&&WEAPONS_IMAGES[item.id])?<div className="content-card" style={{padding:"var(--sp-5)",marginTop:"0.8rem"}}><div style={{fontFamily:mono,fontWeight:500,fontSize:"var(--text-sm)",color:monoLight,letterSpacing:"0.05em",marginBottom:"var(--sp-4)"}}>PHOTO SEQUENCE</div><img {...WEAPONS_IMAGES[item.id]} alt={item.name+" photo sequence"} style={{width:"100%",borderRadius:14,display:"block"}} /><div style={{fontFamily:mono,fontWeight:500,fontSize:"var(--text-xs)",color:monoLight,marginTop:"var(--sp-3)"}}>WIKF Belgium Handbook</div></div>:<div className="content-card" style={{padding:"var(--sp-6)",marginTop:"0.8rem",textAlign:"center"}}><div style={{fontSize:"var(--text-3xl)",marginBottom:"var(--sp-4)"}}>{MI({name:"photo_camera",size:60})}</div><p style={{color:"var(--text-muted)",fontSize:"var(--text-base)"}}>Photo sequence not yet available</p></div>}
  </PageShell>
}

function HistoryView({onNav,onMenu,onHome}){
  var pages=(LANG==='pt'&&typeof HISTORY_PAGES_PT!=='undefined'?HISTORY_PAGES_PT:HISTORY_PAGES);
  var find=function(id){return pages.find(function(h){return h.id===id;});};
  var nav=function(id){return function(){onNav({type:"historyDetail",id:id});};};
  var origins=find("karate-origins"),japan=find("karate-schools-japan"),otsuka=find("otsuka"),suzuki=find("suzuki"),wikf=find("wikf"),joaquim=find("joaquim"),awikp=find("awikp");
  var storyLbl=LANG==='pt'?"AS DUAS HIST\u00d3RIAS":"THE TWO HISTORIES";
  var lineageLbl=LANG==='pt'?"LINHAGEM":"LINEAGE";
  var wicksNote=LANG==='pt'?"\u21B3 Jon Wicks foi nomeado Instrutor-Chefe Mundial em 2009.":"\u21B3 Appointed Jon Wicks as World Chief Instructor in 2009.";
  var tileLineage=function(p,color,grad){return <ContentTile icon={MI({name:p.icon,size:25})} title={p.name} subtitle={p.dates} body={p.desc} color={color} gradClass={grad} onClick={nav(p.id)}/>;};
  return <PageShell accent="var(--accent-orange)" onMenu={onMenu} onHome={onHome}>
    <ContentHero
      title={LANG==='pt'?"Hist\u00f3ria e Linhagem":"History & Lineage"}
      subtitle={LANG==='pt'?"Do Pankration grego ao dojo em Braga \u2014 duas hist\u00f3rias e uma linhagem.":"From Greek Pankration to a dojo in Braga \u2014 two histories and one lineage."}
      stats={LANG==='pt'?"2 cap\u00edtulos \u00b7 5 marcos \u00b7 1 linhagem":"2 chapters \u00b7 5 tiles \u00b7 1 lineage"}
      accent="var(--accent-orange)"
    />
    <SecLabel>{storyLbl}</SecLabel>
    <div className="home-2" style={{marginBottom:"var(--sp-6)"}}>
      <ContentTile icon={MI({name:origins.icon,size:25})} title={origins.name} subtitle={origins.dates} body={origins.desc} color="var(--accent-gold)" gradClass="tile-grad-gold-red" onClick={nav("karate-origins")} big/>
      <ContentTile icon={MI({name:japan.icon,size:25})} title={japan.name} subtitle={japan.dates} body={japan.desc} color="var(--accent-aqua)" gradClass="tile-grad-aqua-gold" onClick={nav("karate-schools-japan")} big/>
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
          onClick={nav("suzuki")}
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

function HistoryDetailView({id,onMenu,onHome}){
  const page=(LANG==='pt'&&typeof HISTORY_PAGES_PT!=='undefined'?HISTORY_PAGES_PT:HISTORY_PAGES).find(h=>h.id===id);
  if(!page) return <PageShell title="Not Found" onMenu={onMenu} onHome={onHome}><p style={{color:"var(--text-muted)"}}>Page not found.</p></PageShell>;
  const C=(LANG==='pt'&&typeof HISTORY_C_PT!=='undefined')?HISTORY_C_PT:{"karate-origins":"This is Tatsuo Suzuki Sensei's account of how karate came to be, transcribed from his 1967 book *Karate-Do*. He traces the lineage from ancient Greek wrestling through India, China, and Okinawa — explaining where every punch, kick, and stance in the dojo today came from.\n\n## The Early Forms of Fighting\n\nHuman combat is as old as human beings themselves. The first men, some 600,000 years ago, must have had to defend themselves against animals in the 'instinctive fight for survival'. But as man evolved and became different from the other animals, particularly in his mastery of language, fire, and tools, communities began to develop. It is possible that there was already fighting among men as early as this.\n\nAs the family emerged as the chief social unit, awareness of blood relationship would have led to feuds between clans.\n\nLater, as agriculture developed, men began to keep domestic cattle, living in settled communities with more highly organized and complex structures. One class in this society which now grew up was the warrior-class, and men made for themselves weapons both for self-defence and for attacking enemies. This warrior-class, together with the religious class, the priests, formed the ruling element in human society.\n\nIn addition to the ancient practice of fighting between man and man, we find in many societies a highly sophisticated ritual, a branch of fighting, designed to represent the preservation or service of a god or gods. With the development of modified and improved weapons, elaborate rules of procedure for these rituals were formulated, and the foundations were laid of practices and techniques which still persist today.\n\n## Unarmed Combat — Europe\n\nAt the first Olympic Games (in 776 B.C.) there was an event called the *Pankration*. This was a form of all-in unarmed combat, and by the time Greece was overrun by the Romans, it had developed into the two modern sports of boxing and wrestling.\n\nThe techniques used in the *Pankration* included punching, kicking, throwing, and holding; but since the *Pankration* the art of unarmed combat in the West has been divided into two main streams. One of them, boxing, lays the chief emphasis on punching, the other, wrestling, on throwing and holding; the rules of each sport are formulated with these chief characteristics firmly in mind.\n\n## Unarmed Combat — India\n\nIt is more than likely that the influence of these European techniques of fighting spread into Asia, following the invasion of Alexander the Great into India (336–323 B.C.). The Indian fist-arts also show some Persian influence. The influence of some of these techniques, after they had been adopted in India, spread further throughout Asia in the wake of the Buddhist missionaries. Thus, for example, in Thailand, Thai-style boxing evolved, and in Java the fist-art called *penchac*.\n\n## Unarmed Combat — China\n\nThe Indian martial art was introduced into China as one of the Buddhist practices, necessary in order to preserve health. T'ai Chi Chüan ('the fist-art of China') was developed by blending the Indian style with the ancient Chinese fist-art.\n\nThe founder of Zen Buddhism, Bodhi Dharma, being of royal blood, was instructed in the martial arts of India from his childhood. Invited to China by the Emperor Wu of the Liang dynasty (about A.D. 520), he travelled there, where he undertook the form of meditation known as 'nine years facing the wall' at Shaolin-szu. Having founded the Zen sect (A.D. 557) at the age of seventy-six, he taught his disciples the arts of the preservation of health, the eighteen ways of Lo-han, the *I-hu ching*, and the *Hsi-sui ching*, all of which had a marked influence on Chinese theories of fighting methods.\n\n### Kakuteijitsu (Chiao Ti Shu)\n\nChinese-style wrestling is called Chiao Ti Shu, or in Japanese, Kakuteijitsu.\n\nDuring the so-called 'Spring–Autumn period' (770–481 B.C.), and the period of civil wars (480–222 B.C.) the various arts of fighting, among which was the popular Kakuteijitsu, were highly valued among the noble classes in China. During the Tsin (221–207 B.C.) and the Han dynasties (208–206 B.C.) the Chinese emperors, particularly Shia Huang Ti (the first Tsin Emperor) and the Han Emperor Liang Wu Ti patronized Kakuteijitsu, which soon spread among the military and the people, as a sport, with the result that techniques were gradually improved. Kakuteijitsu in the Han period became known as Kaiko. In 1558 a Chinese named Ch'en Yuan Yün went over to Japan and lived at Shokokuji in Edo (now Tokyo), where he initiated the Japanese into the mysteries of Kakuteijitsu.\n\nToday Kaiko is chiefly popular in Po Ting, in Ho Buk province, and it is known as Hotei (Po Ting) Kaiko (K'uai Chiao). When the Mongols invaded China during the Yue period (1206–1368), they brought with them Mongolian wrestling, and this form of athletic art mingled with Kakuteijitsu and eventually became widespread. During the Ming dynasty (1368–1644), however, people came to value technique and speed, and to despise mere physical strength, which the Mongols, on the other hand, emphasized.\n\n### Kenpo (Fist-Art)\n\nOriginally Kenpo was called Kenyu or Gigeki ('art of attack'). At that time it was said: 'Gigeki is for the military class and Kakuteijitsu for the people.' In ancient times, Gigeki was highly valued, and became extremely popular during the Han dynasty. Gigeki was fairly similar to Kakuteijitsu in origin, and emphasized strength, but lacked the speed which was developed later, in Kenpo. Kenpo probably developed from ancient Kakuteijitsu, just as boxing came from the *Pankration*.\n\nOf all the fist-arts of China, Taikyokuken is the most popular today, and has also had an important effect upon the martial arts of Okinawa through China. Taikyokuken has had such a considerable influence upon modern Karate that it is desirable to consider it here in more detail.\n\n### Taikyokuken (T'ai Chi Ch'üan)\n\nTaikyokuken, founded at about the time of the end of the Ming dynasty and the beginning of the Chin dynasty, has a history of some three hundred years.\n\nAt that time there were a great number of fist-arts and methods of fighting developed in different schools all over China, all with their various merits and demerits. During the Ming dynasty, the great general Ch'i Chi-Kuang (1528–1587), combined all the fist-arts of sixteen ancient and modern schools to produce his *Thirty-two zei of Kenkyo*, i.e. thirty-two fist positions, making them the basis of a standard style of fighting. Half a century later, at the end of the Ming dynasty, General Ch'en Wang-T'ing, having studied and selected fist-arts from every school, perfected Taikyokuken, in which he adopted twenty-nine of Ch'i Chi-Kuang's Thirty-two zei. Taikyokuken is the result of the union of the theories of fist-arts from many schools with ancient Tao-yin shu and T'u-na shu and in adaptation Ching-lo hsüeh-shuo, which is a basic principle of Chinese medicine.\n\n### Modification of Taikyokuken\n\nOriginally a fist-art, concerned with practical unarmed combat, Taikyokuken also contains elements for the preservation of health and fitness as well as the power of successful destruction in attack.\n\nHowever, the development of firearms and other modern weapons about a century ago made fist fighting of less value in war, and consequently Taikyokuken has come to be used chiefly as an art for the preservation of health and fitness. Today the most popular style of Taikyokuken is the Yo style, which Yang Lu-Ch'an (1799–1872) first introduced in Peking. Yang Lu-Ch'an and his second son, Pan Hou, taught it to Ch'i Jen, who initiated Wu Chien-Chuan (1870–1942), in mastery of this style.\n\nTaikyokuken in Go style, is the second most popular style after the Yo style. As Taikyokuken has many aspects and is very adaptable, anyone, man or woman, young or old, can practise it in any way, depending on the object he has in mind. Not only does the present Chinese government recommend Taikyokuken as an important subject in the martial arts, but it is also used in medical treatment and physical education.\n\nSynthesizing these elements — fist-arts, the techniques of preserving health and of breathing, backed by medical theory — Taikyokuken unites control of consciousness, breathing, and movement in practice.\n\n## Okinawa — History\n\nBefore the twelfth century little is known of the primitive community in Okinawa. But in 1314 there is evidence that three powerful lords were in conflict. By 1429 — more than a century later — the Lord of Nakayama Castle, Syo Hasshi, had united all the main islands by the sword. This period corresponds to the Ming dynasty in China, and the Muromachi period in Japan.\n\nThroughout the course of this period there was extensive trade with China, and in 1392 Chinese immigrants were permitted to settle.\n\nRelations with Japan were also active. It was during this period that the Japanese pirate Wako infested the seas around Okinawa. Although the martial arts of Japan and China influenced those of Okinawa, they were not very popular, as there had been peace under the thriving Buddhist culture since the political union of the islands by Syo Hasshi.\n\nIn 1609, the islands of Ryukyu were easily conquered by troops despatched by the Satsuma clan in Japan. The prince of Okinawa was taken as a hostage and a police force was established at Naha (the capital of Okinawa) to superintend internal affairs. The military class was banned and all arms were confiscated. For this reason the combative techniques of Okinawa, which have been handed down to the present day, use only the stick, the club, and Karate — the empty hand.\n\n## Okinawa — The Name Karate\n\nKarate was originally called 'Tode' (T'ang hand) or just 'Te' (hand) in Okinawa. It is recorded that a certain Karate instructor in Okinawa, Nagashige Hanagusuku, used the Japanese characters Karate (Empty hand) instead of T'ang in August 1905. In Japan, the instructor Gichin Funakoshi changed T'ang hand to Karate (Empty hand) about 1930.\n\nNow, the Japanese character 'Kara' (or Ku) symbolizes the essence of Budo (martial way), which is to defend oneself against an enemy with empty hands. Those who practise this form of unarmed combat should always empty their minds, clearing them of selfish and evil thoughts, as 'an empty valley conveying sound'. It is said in Buddhism: 'Form is emptiness. Emptiness is form.' If one observes the phenomena of the universe, everything is empty. Emptiness is indeed the truth of everything.\n\nAlthough there are various Oriental martial arts, such as jujitsu, fighting with sword or spear, archery, or duelling with cudgels, the basis of them all is the same as that of Karate: Karate is the most basic of all the martial arts, for it teaches fighting with no more weapons than a man is born with, and follows the teaching of emptiness as in Zen Buddhism.\n\n## Notes\n\n¹ *Tao-yin shu:* physical exercises, consisting of bending and stretching, lying on one's back or front.\n\n² *T'u-na shu:* art of abdominal breathing. Both Tao-yin shu and T'u-na shu are ancient Chinese arts for the preservation of health.\n\n³ *Ching-lo hsüeh-shuo:* the theory of exercising the internal organs to promote free circulation of the blood.","karate-schools-japan":"Continuing Suzuki Sensei's history from his 1967 book *Karate-Do*: the four main schools of Japanese karate, the chronology of how karate reached the Japanese mainland, the related arts of Sumo and Jujitsu, and Suzuki's own concluding summary of how everything ties together.\n\n## Schools of Karate\n\n**1. Shito school** (founder Kenwa Mabuni) — The name of this school comes from Japanese characters of instructors Itosu and Higaonna. It is popular chiefly in the west of Japan.\n\n**2. Goju school** (founder Chojun Miyagusuku) — This derives from the same origin as the Shito school. The name is taken from the Japanese words *Goken* (strong fist) and *Juken* (soft fist). It is also popular in the west of Japan.\n\n**3. Shotokan school** (founder Gichin Funakoshi) — Named after the term Funakoshi used for calligraphy: Shoto. Prevailing mainly in the east of Japan.\n\n**4. Wado school** (instructor Hironori Otsuka) — Called Wado (way of peace) in the belief that the basis of Budo (martial way) is the way of peace. Also popular in the east of Japan.\n\n## Introduction of Karate\n\n**1912** — Ten officers of Japan's First Fleet had training in Karate for one week in Okinawa.\n\n**1920** — Norimichi Yabe (instructor in Karate of the Okinawa Teacher's College) gave a demonstration of Karate in Los Angeles, U.S.A.\n\n**1921** — Instructor Gichin Funakoshi introduced Karate in Tokyo.\n\n**1923** — Asamoto Motobu introduced Karate into Osaka (Japan).\n\n## Japan — Sumo\n\nAlthough it has been claimed that Sumo is derived from the Chinese Kakuteijitsu, it seems probable to me that Sumo started in Japan and developed from the ancient type of defensive combat like the other arts of fighting.\n\nIt is evident that Sumo was originally a form of combat with no holds barred, fought until one opponent knocked down the other, like the Chinese Kakuteijitsu and Greek *Pankration*.\n\nFor example, it is recorded that in the Yamato period, Nomino Sukune and Taimano Kehaya wrestled in the presence of the Emperor Suinin, and Sukune broke one of Kehaya's ribs and his hip-bone by kicking, and then stamped him to death.\n\nHowever, such techniques as punching, striking, and kicking were forbidden during the Naro period. Sumo has become a sport rather than a martial art in earnest. Today, Sumo is a Japanese national sport, and is very popular among both professionals and amateurs.\n\n## Japan — Jujitsu\n\nAs fighting in the Genpei and the Kamakura periods usually took the form of single combat in heavy armour, the popularity of wrestling increased greatly. But since the Strife of Onin (1469), in the Nanboku period, light armour took the place of the heavy type. In the following Sengoku period (civil war period), Takeuchi Minamoto Hisamori founded the Takeuchi school of Jujitsu (1532). He systematized all the known techniques of unarmed fighting, selecting them from the martial arts of his time, and developing them in his own style. It could be claimed that thus Jujitsu was to some extent influenced by Sumo.\n\nAfter the Takeuchi school of Jujitsu was founded, many other schools followed. Jujitsu in those days was a kind of wrestling, designed as practice for fighting in earnest on the battlefield. In 1558, at the end of the Ming dynasty, the Chinese Ch'en Yuan Yün came over to Japan and instructed Fukuno Masakatsu, Miura Yoshitatsu, and Isokai Jirozaemon in Kakuteijitsu, Kinshoho, and fighting with the arms (similar to jiujutsu).\n\nFukuno developed Shintoryu Wajitsu, and his pupil Ibaragi Mataemon founded Kitoyu. About that time, Akiyama Shirobē of Nagasaki went to China to study medicine, and there he was initiated into the mysteries of Byakuda sante (one of the Chinese fist-arts) and Kappo in 28 Ryu (twenty-eight ways of reviving) by a Chinese military officer, and on his return he founded Yoshinryu.\n\nThe honourable instructor Hironori Otsuka, who is the highest authority on Japanese Karate, and also the founder of Wadoryu, practised Shintoyoshinryu (a development of Yoshinryu) from his childhood, and became thoroughly conversant with it. He adopted the best points of the original Japanese Jujitsu and blended them with Okinawa Karate.\n\n## Summary\n\nIt is apparent that Karate was most influenced by the Chinese fist-art, although the origin of Karate can be traced back to *Pankration* in Europe. When Okinawa began to pay tribute to the Ming emperors, the Chinese fist-arts, developed by Ch'i Chi-Kuang and Ch'en Wang-Ting were introduced into Okinawa. As time went by, they were blended with the original native martial arts. But later, due to the ban on weapons of Satsuma, the unique Okinawa Karate, that is the art of developing the hands and feet as lethal weapons, was evolved, and spread throughout the island. This Karate was introduced into the mainland of Japan in 1921, took over a few good points from Japanese Jujitsu and this has developed in Japan as Nihon Karate-do today.\n\nThere is some similarity between the Chinese fist-arts and Karate, although the primary purpose of present-day Chinese fist-arts is physical training and the preservation of health. Japanese Karate, on the other hand, following Okinawa Karate, was developed as a martial, lethal art for practical fighting, although it, too, has become a sport today. There is a great difference of approach and attitude in that the Japanese Budo spirit (spirit of the martial way) is put into it.\n\nIt is worth mentioning here that on the occasion of the Tokyo Olympic Games in 1964, Japanese Karate, which had been divided into many schools, formed a federation, the All-Japan Karate Association, sponsored by the Ministry of Education, in October of that year. It is possible that Karate-do will join the Japan Athletic Association, and thus there will be a valid All-Japan Championship and there may also be in the future a Karate event in the Olympic Games. It gives me great satisfaction that Karate-do is now becoming more and more popular all over the world.",otsuka:"Born June 1, 1892, Shimodate City, Ibaragi, Japan. Studied Shind\u014D Y\u014Dshin-ryū Jūjutsu under Shinzabur\u014D Nakayama Sensei (3rd Grand Master) from 1897. Received Menkyo Kaiden (highest license) in 1920. Studied Okinawan karate under Gichin Funakoshi from 1922, later under Kenwa Mabuni and Ch\u014Dki Motobū. Registered \"Wado-Ryū\" officially in 1938. Awarded \"Meijin\" (10th Dan) in 1972. Died January 29, 1982.\n\nBefore his death, \u014Ctsuka requested Tatsuo Suzuki to help preserve the essence of Wado-Ryū.\n\nŌtsuka first encountered Okinawan karate at a 1922 sports festival in Tokyo, where Funakoshi was demonstrating, and went on to become Funakoshi's assistant instructor and senior student. Finding Okinawan practice focused almost entirely on kata, he developed Yakusoku Kumite (pre-arranged sparring) to restore the offensive, combative spirit of Budō — Wado meaning the way of peace. He was named Chief Japanese Karate Instructor in 1944, and the first All-Japan Wado-Ryū championships were held in 1955.",suzuki:"Born April 27, 1928, Yokohama, Japan. Began Wado-Ryū training in 1942 (age 14) under Kimura Sensei. Direct instruction from \u014Ctsuka from 1945\u20131956. 3rd Dan at age 19 (1947). 5th Dan at age 24 (1951) — highest grade in Wado-Ryū at that time. 8th Dan and title \"Hanshi\" in 1975.\n\nAlso held: 2nd Dan Tenshin Koryū B\u014D-jutsu, 1st Dan Judo, Zen study under Genpo Yamamoto and S\u014Dyen Nakagawa.\n\nSpread Wado-Ryū across Europe from 1963 onwards (London base from 1965). Founded WIKF in 1989 to protect \u014Ctsuka's authentic teachings. Appointed Jon Wicks as World Chief Instructor in 2009. Died July 12, 2011.\n\nAt Nihon University he became renowned for a devastating side kick, the Sokuto-Geri, executed so fast and hard that it became known as 'Suzuki's Sokuto'. From 1963 he travelled with Arakawa and Takashima to introduce Wado-Ryū to America and Europe, giving demonstrations in San Francisco, at the New York World's Fair, and in London. Beyond karate he held a 2nd Dan in Tenshin Koryū Bō-jutsu and a 1st Dan in Judo, and was made an Associate Professor and Doctor of Philosophy by the International Budo Academy.\n\n## In His Own Words — Prologue to *Karate-Do*, 1967\n\nUntil recently I had not thought of writing a book on Karate, for it is my opinion that it is as difficult to express the elaborate techniques of Karate as those of any other sport, and also that it is not possible to acquire technique merely by reading books.\n\nSince I settled in Britain, however, after travelling round the world, I began to feel a great desire to write about my experience. I wanted to convey the essence of Wadoryu (Wado school), in so far as I could, for Wadoryu was itself developed by rational study. It seems to me that of the many books on Karate hardly any explain and convey the real Karate. Furthermore, it seemed good to me to take the opportunity of writing my book here in Britain, since Karate has become increasingly popular all over the world, and English is such a widely known language.\n\nI have put all that I have learned from my practice of Karate into this book. I have tried to analyse many techniques as far as possible, illustrating them by photographs taken from every angle. The essential progress of a pupil in Karate is summed up in a Japanese saying, 'Obedience, divergence, and separation'. This means that first you must move correctly, as you are told by your instructor. Next, having mastered it, you must gradually break with this technique, so that subtly you develop your own style. Finally, you must separate yourself from your early practice, and your technique must follow naturally as a product of the blending of intention and movement.\n\nHowever, the most important part is to have a good instructor in the basic techniques, for if you once learn bad techniques, it is very difficult to make any progress, and it takes time to correct bad technique even if later you go to a good instructor. I am very fortunate in having had from the beginning of my practice, one of the best instructors, Mr. Hironori Otsuka. It will be a great satisfaction to me if the publication of this book helps to spread true Karate.\n\nHere I wish to record my appreciation to Mr. Menzies, of the magazine *Judo*, who took the photographs for this book in spite of the pressure of his business; to Mr. Wignall, Mr. Kono, Mr. Shiomitsu, Mr. Yamashita, Mr. Toyama; and to my good friends Mr. Resta, Mr. Beveridge, Miss Fong, and Miss Komiyama, who gave me great assistance in the preparation of the manuscript.",wikf:"The WIKF (Wado Kokusai Karate-D\u014D Renmei) was founded in 1989 to protect the teachings of \u014Ctsuka as transmitted through Suzuki. It is distinct from the Wado-Kai and the Wad\u014D-ryū Karate-d\u014D Renmei.\n\nWorld Technical Committee — appointed by Suzuki in 2008 for aligned, consistent standards.\n\nCurrent World Chief Instructor — Jon Wicks (appointed by Suzuki in 2009).",joaquim:"Joaquim Gon\u00E7alves is a distinguished Portuguese martial arts master who serves as the National Technical Director for the Federa\u00E7\u00E3o Nacional de Karate - Portugal (FNK-P). Holding a prestigious 7th Dan Black Belt in Wado-Ryū through WIKF, his journey began in November 1989 practicing the traditional Wado-Ryū style under Sensei Tatsuo Suzuki.\n\nHe is a multi-time kumite national champion, and Wado-Ryū kumite, Tanto Dori and kata European and World champion. Over the past three decades, he transitioned from an elite competitor into a highly respected National Coach, ultimately taking the helm of the country's technical development and shaping the future of competitive Portuguese Karate.\n\nBeyond his leadership in sport karate, Gon\u00E7alves serves as the chief Technical Leader for the Associa\u00E7\u00E3o Wado Internacional Karate-do Portugal (AWIKP), preserving the heritage of his style as part of WIKF World Technical Council.\n\nBegan Wado-Ryū on November 3, 1989 at Clube de Karate Wado-Ryū de Braga. Initial instruction under Sensei Jos\u00E9 Lezon (1st Kyu), national technical direction under Sensei Fernando Su\u00EDssas (2nd Dan), international direction under Tatsuo Suzuki (8th Dan Hanshi). Degree in Sports Science and Physical Education from the University of Coimbra (1998).",awikp:"AWIKP — Associa\u00E7\u00E3o Wado Internacional Karate-do Portugal. Founded on 15 February 1996 in Braga by nine founding members, under the technical direction of Joaquim Gon\u00E7alves.\n\nDirect branch of the WIKF in Portugal, preserving Tatsuo Suzuki's transmission of Hironori \u014Ctsuka's Wado-Ryū.\n\nSee the Credits section for the full list of founders and the association's mission and three pillars (traditional karate, competition, and recreational practice)."};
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
    {(typeof HISTORY_IMAGES!=="undefined"&&HISTORY_IMAGES[id])?<div className="content-card" style={{padding:"var(--sp-5)",marginTop:"0.8rem"}}><div style={{fontFamily:mono,fontWeight:500,fontSize:"var(--text-sm)",color:monoLight,letterSpacing:"0.05em",marginBottom:"var(--sp-4)",textAlign:"center"}}>PORTRAIT</div><img {...HISTORY_IMAGES[id]} alt={page.name+" portrait"} style={{width:"100%",maxWidth:300,borderRadius:14,display:"block",margin:"0 auto"}} /><div style={{fontFamily:mono,fontWeight:500,fontSize:"var(--text-xs)",color:monoLight,marginTop:"var(--sp-3)",textAlign:"center"}}>{id==="joaquim"?"AWIKP":"WIKF Belgium Handbook"}</div></div>:null}
  </PageShell>;
}

function PrinciplesView({onNav,onMenu,onHome}){
  var pages=(LANG==='pt'&&typeof PRINCIPLES_PAGES_PT!=='undefined'?PRINCIPLES_PAGES_PT:PRINCIPLES_PAGES);
  var find=function(id){return pages.find(function(p){return p.id===id;});};
  var nav=function(id){return function(){onNav({type:"principleDetail",id:id});};};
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
      <ContentTile icon={MI({name:what.icon,size:25})} title={what.name} body={what.desc} color="var(--accent-gold)" gradClass="tile-grad-gold-red" onClick={nav("what-is-karate")} big/>
      <ContentTile icon={MI({name:foundations.icon,size:25})} title={foundations.name} body={foundations.desc} color="var(--accent-orange)" gradClass="tile-grad-red-gold" onClick={nav("kihon-foundations")} big/>
    </div>
    <SecLabel>{coreLbl}</SecLabel>
    <div className="lvgrid">
      {rest.map(function(p){return <ContentTile key={p.id} icon={MI({name:p.icon,size:25})} title={p.name} body={p.desc} color="var(--accent-aqua)" gradClass="tile-grad-aqua" onClick={nav(p.id)}/>;})}
    </div>
  </PageShell>;
}

function PrincipleDetailView({id,onMenu,onHome}){
  const page=(LANG==='pt'&&typeof PRINCIPLES_PAGES_PT!=='undefined'?PRINCIPLES_PAGES_PT:PRINCIPLES_PAGES).find(p=>p.id===id);
  if(!page) return <PageShell title="Not Found" onMenu={onMenu} onHome={onHome}><p style={{color:"var(--text-muted)"}}>Page not found.</p></PageShell>;
  const C=(LANG==='pt'&&typeof PRINCIPLES_C_PT!=='undefined')?PRINCIPLES_C_PT:{"what-is-karate":"From Tatsuo Suzuki Sensei's 1967 book *Karate-Do*, Chapter 1. Suzuki frames karate not as a sport or a technique, but as a return to the natural, empty mind one was born with — drawing on Zen master Takuan and the philosophy of Budō.\n\nKarate is basically a training to bring a person back to the natural state of mind he was born with, dispelling delusions.\n\nIn *Fudochishinmyoroku*, a masterpiece in which the Zen master Takuan taught Yagyu Tajimanokami the essence of Kendo (Japanese fencing) through Zen Buddhism, a work highly valued by practitioners of Kendo and other forms of Budo (the martial arts), Takuan speaks of the real mind and the false or material mind as follows: 'The real mind is an inborn, pure mind, and the wordly mind is a mind soiled by evil thought and impressions through the experiences of life.'\n\nBudo, he says, aims to restore this soiled, vicious mind to its natural state of purity, as it was at birth.\n\nIn the martial arts the aim is this: If our mind, as we make an attack, is attached to the idea of the opponent's counter-attack, we cannot fight with complete freedom, because we are not concentrating on our own actions, but are wondering if the opponent will kick against our punch, and so on. In the same way, while blocking we cannot counter-attack properly, with an empty mind, if we are preoccupied with the blocking itself, through fear of being knocked down by the opponent's kick or punch.\n\nA baby does not have this complex of fear. A person who narrowly escapes being run over by a car will remain motionless, his limbs frozen by fear. But a baby would continue to move innocently, because he has no fear complex.\n\nSomeone once asked a famous Japanese fencing expert, 'What would you do if attacked suddenly?' 'When I am startled, I will step forward,' he replied. In a similar situation, an ordinary man would unconsciously step backward. This expert is able to act freely at any time and on any occasion, for he has an 'empty' mind, free from the illusions of life.\n\nThe essence of Budo, then, is to have a pure, empty mind, as at birth, free from doubts, fears, and delusions, according to the Zen master Takuan.\n\nIf our consciousness is too much attached to our action, that is, if our mind is attached to our punch while punching, or if it is obsessed only with the block while blocking, we cannot work freely.\n\nOur ideas and thoughts ought not to be attached to anything. We ought not to allow our mind to become involved in anything. Seeing a flower, we admire its beauty. But if we wonder why this flower is so beautiful, or how long it has been in bloom, this means that we begin to have a mental attachment to the flower. Seeing a flower, or any other thing, only as it is and for its own sake, nothing of it remains in the mind. This is what is meant by a real, pure mind.\n\nSimilarly, an act, such as a punch or a block, ought to occur naturally, arising out of a pure or empty mind. This is one of the precepts of Zen.\n\nIt is said that the aim of Karate is to overcome oneself. It can be achieved only if one has this pure mind. If we are not attached to anything, we can accept everything. We must be free from attachments to the idea of hardship or pain in practice, for in this way we can bear this hardship or pain, and this means that we can overcome ourselves.","kihon-foundations":"From Suzuki Sensei's 1967 *Karate-Do*, Chapter 5 — the philosophical and biomechanical preamble to the basic punch and kick. Read this before practising junzuki or gyakuzuki.\n\n## Foundations of Karate Technique\n\nAs the basic punch and kick are the foundations of all Karate techniques, it is impossible to make progress in the more advanced techniques without first acquiring these foundations. Young people today, especially in the rush of modern life, find it unbearable to repeat the same exercise again and again, but this essential practice — the almost monotonous repetition of basic techniques — is the only sure foundation for effective Karate. Many beginners who come to learn Karate, dreaming of marvellous skill and prowess, give up only too soon, getting tired of repeating the simple but essential exercises.\n\nIt is no exaggeration to say that it is impossible to repeat these simple techniques too often. There is infinite meaning to be gained from their repetition. On the mental side, we can build up our character through the basic techniques of Karate, for through them we learn patience and concentration; on the physical side, we acquire bodily powers and control of our bodies, learning how to relax our shoulders in action, how to concentrate our energy on a single point or on a movement, how to twist our waist or our fist, and how to preserve perfect balance at all times.\n\nIt does not take long to acquire the actual foundation in principle, for this consists of only a few basic techniques; however, it involves such profundity of skill in practice that one may say that not even a lifetime would be enough to acquire perfection, or even near-perfection.\n\nI have many recollections of hard but enjoyable training in which I repeated only the basic exercises for three hours without a break. Beginners should bear in mind that it is important to repeat each technique steadily and frequently — although this becomes a strain — since acquiring a proper foundation is essential for the development of more advanced techniques.\n\n## Points to Note\n\n### Avoiding a Strained Punch or Kick\n\nIf you are too conscious of your opponent in punching or kicking, you will tend, in punching, to move only your hand and arm, unconsciously putting your weight and power into your shoulder, and pushing your bottom out to counterbalance. This is the worst possible posture. In it, not only is your speed impaired, but your intended movement is obvious to your opponent before it happens. In boxing this is known as telegraphing a punch. You cannot hope to be effective unless you overcome this tendency.\n\nThe most important point in this basic movement is to avoid making a strained punch or kick — that is, one which will not knock down the opponent at one blow. The essence of a successful punch or kick is that it is aimed at a point some twelve inches *inside* the opponent's body. In this way he will receive the full force of your blow. Think of thrusting a needle firmly into a piece of paper. The hole made by your needle forms just one spot, not a wide, ragged hole.\n\nThis is the kind of concentration you should aim for in your blows. If you strike at the surface of your opponent's body, your effort will be exhausted by the time your punch or kick reaches him. Have enough force left to thrust some twelve inches inside your target if it were a fixed object. Concentrate all of your energy on the blow, as if your entire body were one piece.\n\n### Balance\n\nKeeping perfect balance at all times, especially after making an attack or block, is very important for your next movement of attack or block. If your balance is destroyed after a punch or kick, it is because wasteful energy has been exerted and the blow was strained. It is important to keep the weight concentrated in the lower part of the body, putting strength and power into the abdomen. If you put power into your shoulder, which means weight on the upper part of the body, your balance is vulnerable and easily destroyed.\n\n### Concentration\n\nAlways keep your eyes concentrated on your opponent, and in practice always imagine an opponent in front of you. You must never look down, especially when making a rising block or a downward block, even if it is done while turning.\n\n### Twisting the Fist\n\nPunching in Karate is unique in that it is done with a twist. You must learn this punch in basic practice.\n\nThe punching hand must be placed above the hip-bone with the back of the hand facing downward. Thrust it straight forward, so that your elbow touches your side, then twist a little before impact on the target. At this point, especially, you must be certain not to lift your elbow, because if your elbow comes up, it means that you will put some of the power of the blow into your shoulder and the direction of your punch will not be straight, so that you will waste your energy and produce a punch which is not sharply focused.\n\n### Keeping the Wrist Straight; Clenching the Fist\n\nIt is important to keep your wrist absolutely straight in punching. As beginners cannot clench their fists tightly, they tend to punch with their wrist bent. If they actually punch with a bent wrist, their punch is not only weak but their wrist will be damaged. As the photograph shows, you must clench your fingers tightly so that the line of the back of the hand makes a right or an acute angle with the striking point. It is necessary to practise clenching your fist tightly every day. For this practice it is a good idea to practise punching a rolled straw dummy.\n\n### Points to Watch in Kicking\n\nWhen kicking you must not straighten the knee of your supporting leg or lift your heel. This is for the sake of your balance; if your kick is blocked, you will be knocked over easily if your supporting leg is straightened or your heel lifted. You must be careful also not to lean over backward with the upper part of your body when kicking.\n\nIt is important to kick with the intention, as in punching, of using your entire body, not only your leg, to do so.\n\nIt is better for beginners to kick with the upper part of their body leaning slightly forward. It is not good to make a noise, bang, when you lower your kicking foot to the ground. It only means that you are wasting power and energy in your foot by doing this, and it makes it difficult for you to prepare your next move.\n\nKick with a snapping motion, and withdraw all power from the kicking foot after kicking immediately after the blow. Draw your foot back without unnecessary waste of energy: do not stamp your foot down. This will enable you to kick several times if you want to without shifting your balance or altering your posture. For this reason you should prepare your kicking posture with great care.","dojo-kun":"1. Reisetsu O Mamori — Respect the Rules\n2. Shingi O Omanji — A student must remain loyal to his Master\n3. Jojitsu Ni Oberezu — Teachers and Students are not Equal\n4. Shinkenmi Ni Tesseyo — Always apply yourself seriously","three-principles":"1. Mudana no Chikara — No unnecessary force\n2. Mudana no Ugoki — No unnecessary movement\n3. Mudana no Waza — No unnecessary technique","san-mi-ittai":"The Kihon Kumite are considered the best examples of san mi-ittai:\n\n1. Ten-i — Shifting position, moving away from the attack\n2. Ten-tai — Twisting/realigning the body to change its relation to the attack, reducing the exposed target area\n3. Ten-gi — Executing technique while allowing the attack to pass","taisabaki":"Methods of body evasion:\n\nSokushin — Step sideways\nKaishin — Rotating evasion (e.g., 1st Kihon Kumite)\nChinshin — Drop the body (e.g., 8th Kihon Kumite)\nSoremi — Upper body backward (e.g., 4th Kihon Kumite)\nHikimi — Evasion of middle and lower body (e.g., 5th Kihon Kumite)","timing":"1. Go no Sen — Block the attack and immediately counter\n2. Sen no Sen — Counter simultaneously with the attack\n3. Sen Sen no Sen — Attack just before being attacked","shu-ha-ri":"Shu — The beginner must correctly copy all techniques from the instructor\n\nHa — After years of training and reaching high dan grade, the karateka may develop new techniques provided they are improvements (except for basic techniques)\n\nRi — The highest form: after an even longer period, the karateka can execute all forms of karate automatically without conscious thought","kata-principles":"When practicing kata, attention must be paid to six elements — the Rokugensoku. If even one of them is not in order, the kata is not yet complete.\n\n1. Ikita Kata (a living kata) — The kata must come alive. Perform every defence and counter as if facing a real, living opponent, with feeling and purpose; only then can the movements later be applied against a real attacker.\n2. Spirit and conviction — A kata must be performed with full spirit and commitment. Techniques learned half-heartedly leave that same lack of commitment in your reaction during a real fight.\n3. Chikara no Kyojaku (strong and weak) — Vary the application of power. Some techniques are executed hard and forcefully, others soft and yielding.\n4. Waza no Kankyu (fast and slow) — Vary the tempo of the movements: sometimes fast, sometimes slow. A kata is never performed at one constant speed.\n5. Kisoku no Donto (breathing rhythm) — Perform with a correct breathing rhythm matched to the movements. Wado breathing is as natural as possible; as a guideline, exhale when applying force in an attack or defence.\n6. Balance — Maintain proper balance throughout. Anyone who loses balance cannot execute a technique effectively, in both basic movements and kata.","kumite-principles":"The five principles of kumite — the Gogensoku — describe the spirit and attitude with which sparring should be approached.\n\n1. Ki wa Hayaku (spirit must be quick) — Be quick in spirit and perception; your technique must be sharp.\n2. Kokoro wa Shizuka (a calm mind) — Always maintain a calm mind and spirit.\n3. Mi wa Karuku (a light body) — Keep the body light; your movement and technique must be polished, smooth and fluid.\n4. Me wa Akirakani (clear eyes) — When you face your opponent, see the whole of him; do not fix your gaze on a single point.\n5. Waza wa Hageshiku (fierce technique) — Attack with strong conviction; think not of defence alone, but of the attack.","budo-principles":"Junanshin — A pliable/moldable mind\nZanshin — A total state of alertness/awareness\nKiai — Spirit harmony (Ki = spirit, Ai = harmony)\nKime — Control, decision\nMetsuke — Looking, seeing\nMa-ai — Distance (combative distance)\nMuga Mushin — An empty mind\nRi-ai — Coherence, interconnection\nSei to Do — Action and non-action\nYoyū — Margin (having reserve)\nShisei — Posture/attitude\nKanken — Intuition and seeing\nFud\u014Dshin — Immovable mind/spirit\nShu Ha Ri — Protect/yield, reflect, depart\nMisogi — Purification"};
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

function CreditsView({onMenu,onHome}){
  const C=(LANG==='pt'&&typeof CREDITS_C_PT!=='undefined')?CREDITS_C_PT:[
    {src:"WIKF Belgium Handbook",meta:"Stan Weckx, 2020",detail:"Technique descriptions and the majority of the illustrations throughout this handbook — kihon, kumite forms, and the weapons-defence photo sequences (Tanto Dori, Idori, Tachi Dori)."},
    {src:"wadokarate.hu — Rostas Bros. Pictures",meta:"",detail:"Kata photo sequences for the Pinan series and the advanced kata."},
    {src:"Gichin Funakoshi — Karate-dō Kyōhan",meta:"",detail:"Historical illustrations for the nine Nage-Waza, the Lost Throws of Funakoshi."},
    {src:"AWIKP",meta:"Associação Wado Internacional Karate-do Portugal",detail:"Founded on 15 February 1996 in Braga, AWIKP was established through the vision and drive of nine founders: Sensei Ricardo Sobral, Sensei João Silva, Sensei Pedro Roby, Sensei Vicente Quintas, Sensei Elisabete Silva, Manuel Gonçalves, Eurico Vasques, Maria do Sameiro Nogueira, and Sensei Joaquim Gonçalves. Over thirty years, the association's mission has extended beyond producing karate practitioners — it aims to develop people of character, guided by the values of their Masters: respect, courtesy, honour, humility, self-control, courage, perseverance, and loyalty. These principles apply inside and outside the dojo equally. AWIKP operates across three pillars: traditional karate (Wado-Ryū, Shotokan, Gojū-Ryū, Shūkōkai, and Shitō-Ryū), competition, and recreational practice. Its instructors — described by the association as the true guardians of AWIKP — have placed it at the forefront of Portuguese and international karate."},
    {src:"WIKF Dan Grade Syllabus",meta:"2024–2026",detail:"Dan-grade examination requirements."},
    {src:"Pedro Gomes — Performance Coach, NKS",meta:"Núcleo Karate Sangalhos · 3rd Dan AWIKP",detail:"Sport kumite drills, session design, strength & conditioning content. Coach and founder of NKS, competition coaching (National Champion-level athletes), youth training specialist, Coordinator of the Sunlive Karate Academy, Grau 1 Treinador de Desporto (Karate), and author of 'O Treinador de Competição — Desafios e Leis' (FNKP)."},{src:"Training Partners",meta:"Rodrigo Pereira · Vasco Teixeira · Guilherme Gonçalves · Leonor Gonçalves",detail:"Training partners, friends, and karatekas who every day try to improve themselves and their passion for the art in its different forms. Their passion deeply influenced the creation of this project."},{src:"Cornerstones",meta:"Joaquim Gonçalves · Elisabete Silva · Pedro Roby · Vicente Quintas · Ricardo Sobral · João Silva",detail:"A special and personal thank you to these four people who made me who I am. Stalwarts of what Wado-Ryū is, was, and will continue to be — as a martial art and as a way of creating better human beings."},{src:"WKF Kumite Competition Rules",meta:"Version 2026.01 · World Karate Federation",detail:"Competition-rules summaries (Articles 5 and 7–12), referee terminology, weight categories, and the referee gesture and flag-signal illustrations reproduced in the WKF Competition Rules section."},
    {src:"Charlie Fairhead",meta:"WIKF European & World Kata Champion",detail:"Kata demonstrations."},
    {src:"Hiroji Fukazawa Sensei",meta:"Wado-Ryū Kata",detail:"Jion kata demonstration."}
  ];
  const ACK_INTRO=(LANG==='pt')?"Isto é um projeto de paixão. Pela arte do Karaté Wado Ryu. E pelas pessoas que ajudaram a nutrir esse amor desde o início até agora. Estas são apenas algumas delas. Há muitas mais que não foram mencionadas, mas cujas contribuições, ajuda, partilha e amizade na minha jornada e neste projeto são tremendamente vitais, e às quais estarei para sempre em dívida.":"This is a labour of love. For the art of Wado Ryu. And for the people who helped nurture that love from day 1 until now. These are only some of them. There are many more whose contributions to my journey and this project are tremendously vital and to whom I will forever be indebted.";
  const _isAck=(x)=>["Cornerstones","Pilares","Training Partners","Parceiros de Treino"].includes(x);
  const _pillarsRaw=C.find(c=>c.src==="Cornerstones"||c.src==="Pilares");
  const _pillars=_pillarsRaw?Object.assign({},_pillarsRaw,{image:(typeof CORNERSTONES_IMAGE!=='undefined')?CORNERSTONES_IMAGE:null}):null;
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
    <p style={{color:"var(--text-secondary)",fontSize:"var(--text-md)",lineHeight:1.6,marginTop:"var(--sp-3)"}}>{ACK_INTRO}</p>
    {_ack.map(card)}
    <div style={{height:1,background:"var(--border)",margin:"2.4rem 0 0"}}/>
    <h2 style={{fontFamily:"'DM Sans',sans-serif",fontWeight:700,fontSize:"var(--text-xl)",color:"var(--text-primary)",marginTop:"1.6rem"}}>{LANG==='pt'?"Créditos":"Credits"}</h2>
    <p style={{color:"var(--text-secondary)",fontSize:"var(--text-base)",lineHeight:1.7,marginTop:"var(--sp-3)"}}>{LANG==='pt'?CREDITS_INTRO_PT:"This handbook draws on the sources below, reproduced for educational, non-commercial use by AWIKP dojo students, with thanks to the original authors and photographers."}</p>
    {_credits.map(card)}
    <div className="content-card" style={{padding:"var(--sp-5)",marginTop:"0.7rem"}}>
      <p style={{fontSize:"var(--text-base)",color:"var(--text-muted)",lineHeight:1.6}}>{LANG==='pt'?CREDITS_LINEAGE_PT:"Lineage: Hironori Ōtsuka → Tatsuo Suzuki → Jon Wicks (World Chief Instructor) and Joaquim Gonçalves (7th Dan, AWIKP Technical Director)."}</p>
    </div>
  </PageShell>
}
const GLOSSARY=[{cat:"Stances (Dachi)",terms:[{jp:"Hachiji dachi",en:"Natural stance, feet shoulder-width with toes slightly outward"},{jp:"Heiko dachi",en:"Parallel stance, feet parallel at shoulder width"},{jp:"Heisoku dachi",en:"Closed stance, feet together"},{jp:"Musubi dachi",en:"Attention stance, heels together and toes turned out"},{jp:"Zenkutsu dachi",en:"Front (forward-leaning) stance, about 70% weight on the front leg"},{jp:"Kokutsu dachi",en:"Back stance, about 70% weight on the rear leg"},{jp:"Kiba dachi",en:"Horse-riding stance"},{jp:"Shiko dachi",en:"Square or sumo stance, feet pointing outward"},{jp:"Neko ashi dachi",en:"Cat stance, about 90% weight on the rear leg"},{jp:"Sanchin dachi",en:"Hourglass stance"},{jp:"Hangetsu dachi",en:"Half-moon stance"},{jp:"Fudo dachi",en:"Rooted, immovable stance"},{jp:"Kosa dachi",en:"Crossed-leg stance"},{jp:"Tsuru ashi dachi",en:"Crane stance on one leg"},{jp:"Renoji dachi",en:"L-shaped stance"},{jp:"Teiji dachi",en:"T-shaped stance"},{jp:"Shizentai",en:"Natural posture"},{jp:"Kamae",en:"Fighting stance or ready posture"}]},{cat:"Punches and Thrusts (Tsuki)",terms:[{jp:"Choku tsuki",en:"Straight punch"},{jp:"Oi tsuki",en:"Lunge punch, same side as the leading leg"},{jp:"Gyaku tsuki",en:"Reverse punch, opposite side to the leading leg"},{jp:"Jun tsuki",en:"Front-arm thrust"},{jp:"Kizami tsuki",en:"Leading-hand snap punch (jab)"},{jp:"Nagashi tsuki",en:"Flowing punch delivered while shifting off the line"},{jp:"Kagi tsuki",en:"Hook punch"},{jp:"Mawashi tsuki",en:"Roundhouse punch"},{jp:"Ura tsuki",en:"Short close-range punch"},{jp:"Tate tsuki",en:"Vertical-fist punch"},{jp:"Age tsuki",en:"Rising punch"},{jp:"Otoshi zuki",en:"Dropping downward punch"},{jp:"Yama tsuki",en:"Wide U-shaped double punch"},{jp:"Awase tsuki",en:"U-punch to throat and solar plexus together"},{jp:"Heiko tsuki",en:"Parallel double punch"},{jp:"Hasami tsuki",en:"Scissor punch"},{jp:"Morote tsuki",en:"Double-handed punch"},{jp:"Ren tsuki",en:"Consecutive punches with alternating hands"},{jp:"Sanbon tsuki",en:"Three punches in succession (jodan, chudan, gedan)"},{jp:"Nukite",en:"Spear-hand thrust"},{jp:"Tobikomi tsuki",en:"Jumping or lunging thrust"}]},{cat:"Strikes (Uchi)",terms:[{jp:"Uraken uchi",en:"Back-fist strike"},{jp:"Tettsui uchi",en:"Hammer-fist strike (little-finger side of the fist)"},{jp:"Shuto uchi",en:"Knife-hand strike"},{jp:"Haito uchi",en:"Ridge-hand strike (thumb side of the hand)"},{jp:"Haishu uchi",en:"Back-hand strike"},{jp:"Empi uchi",en:"Elbow strike (also hiji uchi)"},{jp:"Otoshi empi uchi",en:"Downward elbow strike"},{jp:"Yoko empi uchi",en:"Sideways elbow strike"},{jp:"Teisho uchi",en:"Palm-heel strike"},{jp:"Hirate uchi",en:"Open-hand (flat-hand) strike"}]},{cat:"Kicks (Geri)",terms:[{jp:"Mae geri",en:"Front kick"},{jp:"Mawashi geri",en:"Roundhouse kick"},{jp:"Yoko geri keage",en:"Side snap kick"},{jp:"Yoko geri kekomi",en:"Side thrust kick"},{jp:"Ushiro geri",en:"Back kick"},{jp:"Kakato geri",en:"Heel kick, dropping from top to bottom"},{jp:"Mikazuki geri",en:"Crescent kick"},{jp:"Ura mawashi geri",en:"Reverse roundhouse kick"},{jp:"Kansetsu geri",en:"Joint kick to the knee with the foot edge"},{jp:"Kin geri",en:"Groin kick"},{jp:"Kizami geri",en:"Leading-leg snap kick"},{jp:"Mae tobi geri",en:"Jumping front kick"},{jp:"Fumikomi",en:"Stamping kick"},{jp:"Mae ren geri",en:"Consecutive front kicks"},{jp:"Nami ashi",en:"Returning (inside snapping) wave kick"}]},{cat:"Blocks (Uke)",terms:[{jp:"Age uke",en:"Rising block"},{jp:"Soto uke",en:"Outside block, forearm moving outside to inside"},{jp:"Uchi uke",en:"Inside block, forearm moving inside to outside"},{jp:"Gedan barai",en:"Downward sweeping (low) block"},{jp:"Shuto uke",en:"Knife-hand block"},{jp:"Juji uke",en:"X-block with crossed arms"},{jp:"Morote uke",en:"Augmented two-handed block"},{jp:"Nagashi uke",en:"Sweeping, flowing block"},{jp:"Osae uke",en:"Pressing block"},{jp:"Otoshi uke",en:"Dropping block"},{jp:"Kakewake uke",en:"Wedge block, parting the arms outward"},{jp:"Haishu uke",en:"Back-hand block"},{jp:"Haiwan uke",en:"Back-arm block"},{jp:"Teisho uke",en:"Palm-heel block"},{jp:"Sukui uke",en:"Scooping block"},{jp:"Tate shuto uke",en:"Vertical knife-hand block"}]},{cat:"Body and Striking Surfaces",terms:[{jp:"Seiken",en:"Fore-fist, the normal closed fist"},{jp:"Shuto",en:"Knife-hand (sword hand), little-finger edge"},{jp:"Haito",en:"Ridge-hand, thumb side of the hand"},{jp:"Empi (hiji)",en:"Elbow"},{jp:"Sokuto",en:"Knife-edge of the foot"},{jp:"Haisoku",en:"Instep of the foot"},{jp:"Chusoku",en:"Ball of the foot"},{jp:"Kakato",en:"Heel"},{jp:"Koshi",en:"Hip; also the ball of the foot in kicking"},{jp:"Te",en:"Hand"},{jp:"Ude",en:"Arm or forearm"},{jp:"Ashi",en:"Foot or leg"},{jp:"Hiza",en:"Knee"},{jp:"Atama",en:"Head"},{jp:"Ganmen",en:"Face"},{jp:"Ago",en:"Chin"},{jp:"Hara",en:"Abdomen, the body's centre"},{jp:"Kubi",en:"Neck or throat"}]},{cat:"Sparring (Kumite)",terms:[{jp:"Kumite",en:"Sparring"},{jp:"Gohon kumite",en:"Five-step sparring"},{jp:"Sanbon kumite",en:"Three-step sparring"},{jp:"Ippon kumite",en:"One-step sparring"},{jp:"Kihon ippon kumite",en:"Basic one-step sparring"},{jp:"Jiyu ippon kumite",en:"Free one-step sparring"},{jp:"Jiyu kumite",en:"Free sparring"},{jp:"Yakusoku kumite",en:"Pre-arranged (promise) sparring"},{jp:"Kaeshi ippon kumite",en:"Reaction one-step sparring, countering the defender's response"},{jp:"Okuri ippon kumite",en:"Repeating one-step sparring"},{jp:"Ohyo kumite",en:"Application sparring using kata techniques"},{jp:"Shiai kumite",en:"Competition sparring"},{jp:"Randori",en:"Free practice"},{jp:"Maai",en:"Combative engagement distance"},{jp:"Taisabaki",en:"Body shifting and evasion"}]},{cat:"Training and Kata",terms:[{jp:"Kihon",en:"Basics, fundamental techniques"},{jp:"Kata",en:"Form, a set pattern of techniques"},{jp:"Bunkai",en:"Analysis and application of kata"},{jp:"Embusen",en:"The performance line of a kata"},{jp:"Renraku waza",en:"Combination techniques"},{jp:"Tokui kata",en:"A practitioner's favourite or chosen kata"},{jp:"Shitei kata",en:"Prescribed kata for grading"},{jp:"Makiwara",en:"Striking post for conditioning the hands and feet"},{jp:"Hojo undo",en:"Supplementary conditioning exercises"},{jp:"Taiso",en:"Warm-up and calisthenics"},{jp:"Waza",en:"Technique"},{jp:"Tori",en:"The attacker, the one who applies the technique"},{jp:"Uke",en:"The defender, the one who receives the attack"}]},{cat:"Ranks and Titles",terms:[{jp:"Sensei",en:"Teacher or instructor"},{jp:"Sempai",en:"Senior student"},{jp:"Kohai",en:"Junior student"},{jp:"Renshi",en:"Polished-instructor title"},{jp:"Kyoshi",en:"Senior teacher title, awarded up to about 7th Dan"},{jp:"Hanshi",en:"Master teacher title, the highest, up to about 9th Dan"},{jp:"Shihan",en:"Master instructor"},{jp:"Kancho",en:"Head or founder of a style"},{jp:"Kaicho",en:"Head of an association"}]},{cat:"Zones and Directions",terms:[{jp:"Jodan",en:"Upper level, the head and neck"},{jp:"Chudan",en:"Middle level, the torso"},{jp:"Gedan",en:"Lower level, below the hips"},{jp:"Migi",en:"Right"},{jp:"Hidari",en:"Left"},{jp:"Mae",en:"Front, forward"},{jp:"Ushiro",en:"Rear, backward"},{jp:"Yoko",en:"Side"},{jp:"Soto",en:"Outside"},{jp:"Uchi",en:"Inside"},{jp:"Ura",en:"Reverse, back"}]},{cat:"Commands and Etiquette",terms:[{jp:"Rei",en:"Bow, salutation"},{jp:"Ritsurei",en:"Standing bow"},{jp:"Zarei",en:"Kneeling bow"},{jp:"Seiza",en:"Formal kneeling position"},{jp:"Mokuso",en:"Meditation with the eyes closed"},{jp:"Mokuso yame",en:"End the meditation"},{jp:"Yoi",en:"Ready"},{jp:"Hajime",en:"Begin"},{jp:"Yame",en:"Stop"},{jp:"Mawate",en:"Turn around"},{jp:"Naore",en:"Return to the normal position"},{jp:"Yasume",en:"Relax, at ease"},{jp:"Kiritsu",en:"Stand up"},{jp:"Otagai ni rei",en:"Bow to one another"},{jp:"Sensei ni rei",en:"Bow to the teacher"},{jp:"Shomen ni rei",en:"Bow to the front"},{jp:"Osu",en:"Expression of respect and perseverance"},{jp:"Hayaku",en:"Fast, quickly"},{jp:"Yukkuri",en:"Slowly"},{jp:"Kiai",en:"Spirit shout, a focused expression of energy"}]},{cat:"Counting (Numbers)",terms:[{jp:"Ichi",en:"One"},{jp:"Ni",en:"Two"},{jp:"San",en:"Three"},{jp:"Shi (yon)",en:"Four"},{jp:"Go",en:"Five"},{jp:"Roku",en:"Six"},{jp:"Shichi (nana)",en:"Seven"},{jp:"Hachi",en:"Eight"},{jp:"Ku (kyu)",en:"Nine"},{jp:"Ju",en:"Ten"}]},{cat:"Belt Colours",terms:[{jp:"Shiro",en:"White"},{jp:"Kiiro",en:"Yellow"},{jp:"Orenji iro",en:"Orange"},{jp:"Midori",en:"Green"},{jp:"Ao",en:"Blue"},{jp:"Aka",en:"Red"},{jp:"Cha iro",en:"Brown"},{jp:"Kuro",en:"Black"}]},{cat:"Budo and General Concepts",terms:[{jp:"Budo",en:"The martial way"},{jp:"Bushido",en:"The way of the warrior"},{jp:"Do",en:"Way, path, method"},{jp:"Dojo",en:"Training hall, the place of the way"},{jp:"Dojo kun",en:"The rules or code of the dojo"},{jp:"Karate-do",en:"The way of the empty hand"},{jp:"Kara",en:"Empty"},{jp:"Ki",en:"Spirit, energy, life force"},{jp:"Kime",en:"Focus; concentration of energy at the instant of impact"},{jp:"Kokyu",en:"Breathing"},{jp:"Ibuki",en:"Hard, controlled forceful breathing"},{jp:"Nogare",en:"Soft, controlled breathing"},{jp:"Zanshin",en:"Sustained alertness and awareness"},{jp:"Mubobi",en:"Leaving oneself unguarded"},{jp:"Gi (dogi)",en:"Training uniform"},{jp:"Obi",en:"Belt"},{jp:"Kyu",en:"Student grade, below black belt"},{jp:"Dan",en:"Black-belt grade"}]}];
const GLOSSARY_PT=[{cat:"Posicoes (Dachi)",terms:[{jp:"Hachiji dachi",en:"Posicao natural, pes a largura dos ombros com as pontas ligeiramente abertas"},{jp:"Heiko dachi",en:"Posicao paralela, pes paralelos a largura dos ombros"},{jp:"Heisoku dachi",en:"Posicao fechada, pes juntos"},{jp:"Musubi dachi",en:"Posicao de sentido, calcanhares juntos e pontas dos pes abertas"},{jp:"Zenkutsu dachi",en:"Posicao avancada (inclinada para a frente), cerca de 70% do peso na perna da frente"},{jp:"Kokutsu dachi",en:"Posicao recuada, cerca de 70% do peso na perna de tras"},{jp:"Kiba dachi",en:"Posicao do cavaleiro"},{jp:"Shiko dachi",en:"Posicao quadrada ou de sumo, pes virados para fora"},{jp:"Neko ashi dachi",en:"Posicao do gato, cerca de 90% do peso na perna de tras"},{jp:"Sanchin dachi",en:"Posicao em ampulheta"},{jp:"Hangetsu dachi",en:"Posicao de meia-lua"},{jp:"Fudo dachi",en:"Posicao enraizada e imovel"},{jp:"Kosa dachi",en:"Posicao de pernas cruzadas"},{jp:"Tsuru ashi dachi",en:"Posicao da grua sobre uma perna"},{jp:"Renoji dachi",en:"Posicao em forma de L"},{jp:"Teiji dachi",en:"Posicao em forma de T"},{jp:"Shizentai",en:"Postura natural"},{jp:"Kamae",en:"Posicao de combate ou postura de prontidao"}]},{cat:"Socos e Estocadas (Tsuki)",terms:[{jp:"Choku tsuki",en:"Soco direto"},{jp:"Oi tsuki",en:"Soco avancado, do mesmo lado da perna da frente"},{jp:"Gyaku tsuki",en:"Soco invertido, do lado oposto a perna da frente"},{jp:"Jun tsuki",en:"Estocada com o braco da frente"},{jp:"Kizami tsuki",en:"Soco seco com a mao da frente (direto)"},{jp:"Nagashi tsuki",en:"Soco fluido dado ao sair da linha"},{jp:"Kagi tsuki",en:"Soco em gancho"},{jp:"Mawashi tsuki",en:"Soco circular"},{jp:"Ura tsuki",en:"Soco curto a curta distancia"},{jp:"Tate tsuki",en:"Soco de punho vertical"},{jp:"Age tsuki",en:"Soco ascendente"},{jp:"Otoshi zuki",en:"Soco descendente"},{jp:"Yama tsuki",en:"Soco duplo largo em forma de U"},{jp:"Awase tsuki",en:"Soco em U a garganta e ao plexo solar em simultaneo"},{jp:"Heiko tsuki",en:"Soco duplo paralelo"},{jp:"Hasami tsuki",en:"Soco tesoura"},{jp:"Morote tsuki",en:"Soco com as duas maos"},{jp:"Ren tsuki",en:"Socos consecutivos com maos alternadas"},{jp:"Sanbon tsuki",en:"Tres socos em sequencia (jodan, chudan, gedan)"},{jp:"Nukite",en:"Estocada com a mao em lanca"},{jp:"Tobikomi tsuki",en:"Estocada saltada ou avancada"}]},{cat:"Golpes (Uchi)",terms:[{jp:"Uraken uchi",en:"Golpe com o dorso do punho"},{jp:"Tettsui uchi",en:"Golpe com o punho-martelo (lado do dedo mindinho)"},{jp:"Shuto uchi",en:"Golpe com a mao em sabre"},{jp:"Haito uchi",en:"Golpe com o gume interno da mao (lado do polegar)"},{jp:"Haishu uchi",en:"Golpe com o dorso da mao"},{jp:"Empi uchi",en:"Cotovelada (tambem hiji uchi)"},{jp:"Otoshi empi uchi",en:"Cotovelada descendente"},{jp:"Yoko empi uchi",en:"Cotovelada lateral"},{jp:"Teisho uchi",en:"Golpe com a base da palma"},{jp:"Hirate uchi",en:"Golpe de mao aberta (espalmada)"}]},{cat:"Pontapes (Geri)",terms:[{jp:"Mae geri",en:"Pontape frontal"},{jp:"Mawashi geri",en:"Pontape circular"},{jp:"Yoko geri keage",en:"Pontape lateral seco"},{jp:"Yoko geri kekomi",en:"Pontape lateral de impulso"},{jp:"Ushiro geri",en:"Pontape para tras"},{jp:"Kakato geri",en:"Pontape de calcanhar, descendo de cima para baixo"},{jp:"Mikazuki geri",en:"Pontape em crescente"},{jp:"Ura mawashi geri",en:"Pontape circular invertido"},{jp:"Kansetsu geri",en:"Pontape ao joelho com o gume do pe"},{jp:"Kin geri",en:"Pontape a virilha"},{jp:"Kizami geri",en:"Pontape seco com a perna da frente"},{jp:"Mae tobi geri",en:"Pontape frontal saltado"},{jp:"Fumikomi",en:"Pontape de pisao"},{jp:"Mae ren geri",en:"Pontapes frontais consecutivos"},{jp:"Nami ashi",en:"Pontape em onda (recolhido para dentro)"}]},{cat:"Defesas (Uke)",terms:[{jp:"Age uke",en:"Defesa ascendente"},{jp:"Soto uke",en:"Defesa exterior, antebraco de fora para dentro"},{jp:"Uchi uke",en:"Defesa interior, antebraco de dentro para fora"},{jp:"Gedan barai",en:"Defesa baixa de varrimento descendente"},{jp:"Shuto uke",en:"Defesa com a mao em sabre"},{jp:"Juji uke",en:"Defesa em X com os bracos cruzados"},{jp:"Morote uke",en:"Defesa reforcada com as duas maos"},{jp:"Nagashi uke",en:"Defesa de varrimento, fluida"},{jp:"Osae uke",en:"Defesa de pressao"},{jp:"Otoshi uke",en:"Defesa descendente"},{jp:"Kakewake uke",en:"Defesa em cunha, separando os bracos para fora"},{jp:"Haishu uke",en:"Defesa com o dorso da mao"},{jp:"Haiwan uke",en:"Defesa com o dorso do braco"},{jp:"Teisho uke",en:"Defesa com a base da palma"},{jp:"Sukui uke",en:"Defesa de colher (recolha)"},{jp:"Tate shuto uke",en:"Defesa vertical com a mao em sabre"}]},{cat:"Corpo e Superficies de Impacto",terms:[{jp:"Seiken",en:"Frente do punho, o punho fechado normal"},{jp:"Shuto",en:"Mao em sabre (mao-espada), gume do dedo mindinho"},{jp:"Haito",en:"Gume interno da mao, lado do polegar"},{jp:"Empi (hiji)",en:"Cotovelo"},{jp:"Sokuto",en:"Gume do pe"},{jp:"Haisoku",en:"Peito do pe"},{jp:"Chusoku",en:"Base dos dedos do pe"},{jp:"Kakato",en:"Calcanhar"},{jp:"Koshi",en:"Anca; tambem a base do pe no pontape"},{jp:"Te",en:"Mao"},{jp:"Ude",en:"Braco ou antebraco"},{jp:"Ashi",en:"Pe ou perna"},{jp:"Hiza",en:"Joelho"},{jp:"Atama",en:"Cabeca"},{jp:"Ganmen",en:"Face"},{jp:"Ago",en:"Queixo"},{jp:"Hara",en:"Abdomen, o centro do corpo"},{jp:"Kubi",en:"Pescoco ou garganta"}]},{cat:"Combate (Kumite)",terms:[{jp:"Kumite",en:"Combate"},{jp:"Gohon kumite",en:"Combate de cinco passos"},{jp:"Sanbon kumite",en:"Combate de tres passos"},{jp:"Ippon kumite",en:"Combate de um passo"},{jp:"Kihon ippon kumite",en:"Combate basico de um passo"},{jp:"Jiyu ippon kumite",en:"Combate livre de um passo"},{jp:"Jiyu kumite",en:"Combate livre"},{jp:"Yakusoku kumite",en:"Combate pre-combinado (de promessa)"},{jp:"Kaeshi ippon kumite",en:"Combate de um passo de reacao, contra-atacando a resposta do defensor"},{jp:"Okuri ippon kumite",en:"Combate de um passo repetido"},{jp:"Ohyo kumite",en:"Combate de aplicacao com tecnicas de kata"},{jp:"Shiai kumite",en:"Combate de competicao"},{jp:"Randori",en:"Pratica livre"},{jp:"Maai",en:"Distancia de combate"},{jp:"Taisabaki",en:"Deslocamento e evasao do corpo"}]},{cat:"Treino e Kata",terms:[{jp:"Kihon",en:"Fundamentos, tecnicas basicas"},{jp:"Kata",en:"Forma, um padrao fixo de tecnicas"},{jp:"Bunkai",en:"Analise e aplicacao do kata"},{jp:"Embusen",en:"A linha de execucao de um kata"},{jp:"Renraku waza",en:"Tecnicas de combinacao"},{jp:"Tokui kata",en:"O kata preferido ou escolhido de um praticante"},{jp:"Shitei kata",en:"Kata prescrito para o exame"},{jp:"Makiwara",en:"Poste de impacto para condicionar as maos e os pes"},{jp:"Hojo undo",en:"Exercicios complementares de condicao"},{jp:"Taiso",en:"Aquecimento e calistenia"},{jp:"Waza",en:"Tecnica"},{jp:"Tori",en:"O atacante, quem aplica a tecnica"},{jp:"Uke",en:"O defensor, quem recebe o ataque"}]},{cat:"Graus e Titulos",terms:[{jp:"Sensei",en:"Professor ou instrutor"},{jp:"Sempai",en:"Aluno mais antigo"},{jp:"Kohai",en:"Aluno mais novo"},{jp:"Renshi",en:"Titulo de instrutor experiente"},{jp:"Kyoshi",en:"Titulo de professor senior, atribuido ate cerca do 7.º Dan"},{jp:"Hanshi",en:"Titulo de mestre-professor, o mais alto, ate cerca do 9.º Dan"},{jp:"Shihan",en:"Mestre-instrutor"},{jp:"Kancho",en:"Chefe ou fundador de um estilo"},{jp:"Kaicho",en:"Chefe de uma associacao"}]},{cat:"Zonas e Direcoes",terms:[{jp:"Jodan",en:"Nivel superior, a cabeca e o pescoco"},{jp:"Chudan",en:"Nivel medio, o tronco"},{jp:"Gedan",en:"Nivel inferior, abaixo das ancas"},{jp:"Migi",en:"Direita"},{jp:"Hidari",en:"Esquerda"},{jp:"Mae",en:"Frente, para a frente"},{jp:"Ushiro",en:"Atras, para tras"},{jp:"Yoko",en:"Lado"},{jp:"Soto",en:"Exterior"},{jp:"Uchi",en:"Interior"},{jp:"Ura",en:"Inverso, atras"}]},{cat:"Comandos e Etiqueta",terms:[{jp:"Rei",en:"Saudacao, vénia"},{jp:"Ritsurei",en:"Vénia de pe"},{jp:"Zarei",en:"Vénia ajoelhada"},{jp:"Seiza",en:"Posicao formal de joelhos"},{jp:"Mokuso",en:"Meditacao de olhos fechados"},{jp:"Mokuso yame",en:"Terminar a meditacao"},{jp:"Yoi",en:"Prontos"},{jp:"Hajime",en:"Comecar"},{jp:"Yame",en:"Parar"},{jp:"Mawate",en:"Voltar (rodar)"},{jp:"Naore",en:"Voltar a posicao normal"},{jp:"Yasume",en:"Descansar, a vontade"},{jp:"Kiritsu",en:"Levantar-se"},{jp:"Otagai ni rei",en:"Saudar-se mutuamente"},{jp:"Sensei ni rei",en:"Saudar o professor"},{jp:"Shomen ni rei",en:"Saudar a frente"},{jp:"Osu",en:"Expressao de respeito e perseveranca"},{jp:"Hayaku",en:"Rapido, depressa"},{jp:"Yukkuri",en:"Devagar"},{jp:"Kiai",en:"Grito de espirito, uma expressao concentrada de energia"}]},{cat:"Contagem (Numeros)",terms:[{jp:"Ichi",en:"Um"},{jp:"Ni",en:"Dois"},{jp:"San",en:"Tres"},{jp:"Shi (yon)",en:"Quatro"},{jp:"Go",en:"Cinco"},{jp:"Roku",en:"Seis"},{jp:"Shichi (nana)",en:"Sete"},{jp:"Hachi",en:"Oito"},{jp:"Ku (kyu)",en:"Nove"},{jp:"Ju",en:"Dez"}]},{cat:"Cores dos Cintos",terms:[{jp:"Shiro",en:"Branco"},{jp:"Kiiro",en:"Amarelo"},{jp:"Orenji iro",en:"Laranja"},{jp:"Midori",en:"Verde"},{jp:"Ao",en:"Azul"},{jp:"Aka",en:"Vermelho"},{jp:"Cha iro",en:"Castanho"},{jp:"Kuro",en:"Preto"}]},{cat:"Budo e Conceitos Gerais",terms:[{jp:"Budo",en:"O caminho marcial"},{jp:"Bushido",en:"O caminho do guerreiro"},{jp:"Do",en:"Caminho, via, metodo"},{jp:"Dojo",en:"Sala de treino, o lugar do caminho"},{jp:"Dojo kun",en:"As regras ou o codigo do dojo"},{jp:"Karate-do",en:"O caminho da mao vazia"},{jp:"Kara",en:"Vazio"},{jp:"Ki",en:"Espirito, energia, forca vital"},{jp:"Kime",en:"Foco; concentracao de energia no instante do impacto"},{jp:"Kokyu",en:"Respiracao"},{jp:"Ibuki",en:"Respiracao forcada, dura e controlada"},{jp:"Nogare",en:"Respiracao suave e controlada"},{jp:"Zanshin",en:"Alerta e consciencia sustentados"},{jp:"Mubobi",en:"Deixar-se desprotegido"},{jp:"Gi (dogi)",en:"Uniforme de treino"},{jp:"Obi",en:"Cinto"},{jp:"Kyu",en:"Grau de aluno, abaixo do cinto preto"},{jp:"Dan",en:"Grau de cinto preto"}]}];
function GlossaryView({onMenu,onHome}){
  const [q,setQ]=useState("");const [showSearch,setShowSearch]=useState(false);const [cat,setCat]=useState("All");
  const GL=(LANG==='pt'&&typeof GLOSSARY_PT!=='undefined')?GLOSSARY_PT:GLOSSARY;const cats=useMemo(()=>["All",...GL.map(g=>g.cat)],[LANG]);
  const ql=q.trim().toLowerCase();
  const groups=useMemo(()=>GL.filter(g=>cat==="All"||g.cat===cat).map(g=>({cat:g.cat,terms:g.terms.filter(t=>!ql||t.jp.toLowerCase().includes(ql)||t.en.toLowerCase().includes(ql))})).filter(g=>g.terms.length>0),[ql,cat,LANG]);
  const total=groups.reduce((n,g)=>n+g.terms.length,0);
  const searchBtn=<button onClick={()=>setShowSearch(!showSearch)} style={{background:"none",border:"none",color:showSearch?"var(--accent-orange)":"var(--text-muted)",cursor:"pointer",fontSize:"var(--text-lg)",padding:"0.2rem",minWidth:44,minHeight:44,display:"flex",alignItems:"center",justifyContent:"center"}}>{MI({name:"tune",size:20})}</button>;
  return <div><TopBar onMenu={onMenu} onHome={onHome} right={searchBtn} />
    <div className="responsive-container" style={{paddingTop:0,paddingBottom:"var(--sp-7)"}}>
    <div style={{padding:"var(--sp-5) 0 0.6rem",display:"flex",alignItems:"center",gap:"var(--sp-3)"}}><span style={{fontSize:"var(--text-xl)"}}>{MI({name:"translate",size:25})}</span><h2 style={{fontSize:"var(--text-xl)",fontWeight:700,color:"var(--accent-orange)"}}>Japanese Glossary</h2><span style={{fontFamily:mono,fontWeight:500,fontSize:"var(--text-sm)",color:monoLight}}>{total}</span></div><BackLink/>
    {showSearch&&<input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search Japanese or English..." autoFocus style={{width:"100%",background:"linear-gradient(160deg, rgba(255,25,67,0.03) 0%, #131316 40%, var(--code-bg) 100%)",border:"1px solid var(--border-active)",borderRadius:14,padding:"0.6rem 0.9rem",color:"var(--text-primary)",fontSize:"var(--text-md)",fontFamily:"'DM Sans',sans-serif",marginBottom:"0.6rem",outline:"none"}}/>}
    <div style={{display:"flex",gap:"var(--sp-2)",overflowX:"auto",WebkitOverflowScrolling:"touch",paddingBottom:"var(--sp-3)",marginBottom:"var(--sp-4)"}}>{cats.map(c=><button key={c} onClick={()=>setCat(c)} style={{fontFamily:mono,fontWeight:500,fontSize:"var(--text-xs)",padding:"0.4rem 0.7rem",minHeight:36,borderRadius:14,border:"1px solid "+(cat===c?"var(--accent-orange)":"var(--border)"),background:cat===c?"var(--accent-orange)18":"transparent",color:cat===c?"var(--accent-orange)":"var(--text-muted)",cursor:"pointer",whiteSpace:"nowrap",flexShrink:0}}>{c}</button>)}</div>
    <div className="lvgrid3">{groups.map((g,i)=><div key={i} className="content-card" style={{padding:"var(--sp-5)"}}>
      <div style={{fontFamily:mono,fontWeight:500,fontSize:"var(--text-sm)",color:"var(--accent-orange)",letterSpacing:"0.05em",marginBottom:"var(--sp-4)"}}>{g.cat}</div>
      {g.terms.map((t,j)=><div key={j} style={{padding:"0.4rem 0",borderTop:j===0?"none":"var(--surface-border)"}}><div style={{fontWeight:700,fontSize:"var(--text-base)",color:"var(--text-primary)"}}>{t.jp}</div><div style={{fontSize:"var(--text-base)",color:"var(--text-secondary)",marginTop:"0.1rem",lineHeight:1.5}}>{t.en}</div></div>)}
    </div>)}</div>
    {total===0&&<p style={{color:"var(--text-muted)",textAlign:"center",padding:"var(--sp-7) 0",fontSize:"var(--text-base)"}}>No terms match your search.</p>}
    <div style={{textAlign:"center",padding:"0.8rem",color:"var(--text-dim)",fontSize:"var(--text-xs)",fontFamily:mono}}>Wado-Ryū Handbook v75 · AWIKP (EN+PT)<br/><span style={{color:"var(--text-ghost)"}}>{LANG==='pt'?"Projeto criado e desenvolvido por Pedro Canário":"Project created and curated by Pedro Canário"}</span></div>
  </div></div>
}
/* Colour and icon of each exercise category: the values of the tile that opens it (home: Sport Kumite; Strength & Mobility: Karate Specific). */
const CM=[["Sport Kumite","sports_mma","var(--accent-red)","var(--accent-red-faint)"],["Wado-Ryū Drills","exercise","var(--accent-blue)","var(--accent-blue-faint)"]];
function CategoryView({name,onMenu,onHome}){
  const [exp,setExp]=useState(null);const [sub,setSub]=useState("All");const [q,setQ]=useState("");const [showSearch,setShowSearch]=useState(false);
  const cc=CM.find(m=>m[0]===name);const color=cc?cc[2]:"var(--accent-red)";const tint=cc?cc[3]:"var(--accent-red-faint)";const icon=cc?MI({name:cc[1],size:24}):"";const exs=((LANG==='pt'&&typeof EX_PT!=='undefined'&&EX_PT[name])?EX_PT[name]:EX[name])||[];
  const subs=useMemo(()=>{const s=new Set(exs.map(e=>e.group||e.chapter).filter(Boolean));return["All",...s];},[name,LANG]);
  const filtered=useMemo(()=>{let f=exs;if(sub!=="All") f=f.filter(e=>(e.group||e.chapter)===sub);if(q.trim()&&q.length>=2){const ql=q.toLowerCase();f=f.filter(e=>e.name.toLowerCase().includes(ql)||e.desc.toLowerCase().includes(ql));}return f;},[name,sub,q,LANG]);
  const searchBtn=<button onClick={()=>setShowSearch(!showSearch)} style={{background:"none",border:"none",color:showSearch?"var(--accent-red)":"var(--text-muted)",cursor:"pointer",fontSize:"var(--text-lg)",padding:"0.2rem",minWidth:44,minHeight:44,display:"flex",alignItems:"center",justifyContent:"center"}}>{MI({name:"tune",size:20})}</button>;
  return <div><TopBar onMenu={onMenu} onHome={onHome} right={searchBtn} />
    <div className="responsive-container" style={{paddingTop:0,paddingBottom:"var(--sp-7)"}}>
    <div style={{padding:"var(--sp-5) 0 0.6rem",display:"flex",alignItems:"center",gap:"var(--sp-3)"}}><span style={{fontSize:"var(--text-xl)"}}>{icon}</span><h2 style={{fontSize:"var(--text-xl)",fontWeight:700,color}}>{tL(name)}</h2><span style={{fontFamily:mono,fontWeight:500,fontSize:"var(--text-sm)",color:monoLight}}>{filtered.length}</span></div><BackLink/>
    {showSearch&&<input value={q} onChange={e=>setQ(e.target.value)} placeholder="Filter..." autoFocus style={{width:"100%",background:"linear-gradient(160deg, rgba(255,25,67,0.03) 0%, #131316 40%, var(--code-bg) 100%)",border:"1px solid var(--border-active)",borderRadius:14,padding:"0.6rem 0.9rem",color:"var(--text-primary)",fontSize:"var(--text-md)",fontFamily:"'DM Sans',sans-serif",marginBottom:"0.6rem",outline:"none"}}/>}
    {subs.length>2&&<div style={{display:"flex",gap:"var(--sp-2)",overflowX:"auto",WebkitOverflowScrolling:"touch",paddingBottom:"var(--sp-3)",marginBottom:"0.45rem"}}>{subs.map(s=><button key={s} onClick={()=>setSub(s)} style={{fontFamily:mono,fontWeight:500,fontSize:"var(--text-xs)",padding:"0.4rem 0.7rem",minHeight:36,borderRadius:14,border:"1px solid "+(sub===s?color:"var(--border)"),background:sub===s?tint:"transparent",color:sub===s?color:"var(--text-muted)",cursor:"pointer",whiteSpace:"nowrap",flexShrink:0}}>{s}</button>)}</div>}
    <div className="lvgrid">{filtered.map((ex,i)=>{const isOpen=exp===i;return <div key={i} style={{background:"linear-gradient(160deg, rgba(255,25,67,0.03) 0%, #131316 40%, var(--code-bg) 100%)",border:"1px solid "+(isOpen?"var(--border-active)":"var(--border)"),borderRadius:14}}><button onClick={()=>setExp(isOpen?null:i)} style={{width:"100%",background:"transparent",border:"none",padding:"var(--sp-5)",cursor:"pointer",textAlign:"left",display:"flex",alignItems:"center",gap:"var(--sp-3)"}}><div style={{width:6,height:6,borderRadius:14,background:color,flexShrink:0,opacity:0.6}}/><span style={{flex:1,fontWeight:700,fontSize:"var(--text-md)",color:isOpen?"var(--text-primary)":"var(--text-secondary)",lineHeight:1.4}}>{ex.name}</span><span style={{fontSize:"var(--text-sm)",color:"var(--text-dim)",transform:isOpen?"rotate(180deg)":"none",transition:"transform 0.15s"}}>▼</span></button>{isOpen&&<div style={{padding:"0 0.9rem 0.9rem"}}><p style={{fontSize:"var(--text-base)",color:"var(--text-secondary)",lineHeight:1.7}}>{ex.desc}</p></div>}</div>})}</div>
    <div style={{textAlign:"center",padding:"0.8rem",color:"var(--text-dim)",fontSize:"var(--text-xs)",fontFamily:mono}}>Wado-Ryū Handbook v75 · AWIKP (EN+PT)<br/><span style={{color:"var(--text-ghost)"}}>{LANG==='pt'?"Projeto criado e desenvolvido por Pedro Canário":"Project created and curated by Pedro Canário"}</span></div>
  </div></div>
}

function SearchView({query,onMenu,onHome}){
  const [q,setQ]=useState(query);const [exp,setExp]=useState(null);
  const results=useMemo(()=>{if(!q||q.length<2) return [];const ql=q.toLowerCase();const r=[];const SRC=(LANG==='pt'&&typeof EX_PT!=='undefined')?EX_PT:EX;for(const [cat,list] of Object.entries(SRC)){for(const e of list){if(e.name.toLowerCase().includes(ql)||e.desc.toLowerCase().includes(ql)){r.push({...e,_cat:cat});}}}return r;},[q,LANG]);
  return <div><TopBar onMenu={onMenu} onHome={onHome} />
    <div className="responsive-container" style={{paddingTop:0,paddingBottom:"var(--sp-7)"}}>
    <BackLink/><input value={q} onChange={e=>setQ(e.target.value)} autoFocus placeholder={t('searchPlaceholder')} style={{width:"100%",background:"linear-gradient(160deg, rgba(255,25,67,0.03) 0%, #131316 40%, var(--code-bg) 100%)",border:"1px solid var(--border-active)",borderRadius:14,padding:"var(--sp-5)",color:"var(--text-primary)",fontSize:"var(--text-md)",fontFamily:"'DM Sans',sans-serif",margin:"var(--sp-5) 0",outline:"none"}} />
    <div style={{fontFamily:mono,fontWeight:500,fontSize:"var(--text-sm)",color:monoLight,marginBottom:"0.6rem"}}>{results.length} result{results.length!==1?"s":""}</div>
    {results.map((ex,i)=>{const isOpen=exp===i;const eColor=CM.find(m=>m[0]===ex._cat)?.[2]||"var(--accent-red)";return <div key={i} className="content-card" style={{marginBottom:"0.6rem"}}><button onClick={()=>setExp(isOpen?null:i)} style={{width:"100%",background:"transparent",border:"none",padding:"var(--sp-5)",cursor:"pointer",textAlign:"left"}}><div style={{fontWeight:700,fontSize:"var(--text-md)",color:"var(--text-primary)"}}>{ex.name}</div><div style={{fontSize:"var(--text-sm)",color:eColor,fontFamily:mono,fontWeight:500,marginTop:"0.1rem"}}>{ex._cat}</div></button>{isOpen&&<div style={{padding:"0 0.9rem 0.9rem"}}><p style={{fontSize:"var(--text-base)",color:"var(--text-secondary)",lineHeight:1.7}}>{ex.desc}</p></div>}</div>})}
    <div style={{textAlign:"center",padding:"0.8rem",color:"var(--text-dim)",fontSize:"var(--text-xs)",fontFamily:mono}}>Wado-Ryū Handbook v75 · AWIKP (EN+PT)<br/><span style={{color:"var(--text-ghost)"}}>{LANG==='pt'?"Projeto criado e desenvolvido por Pedro Canário":"Project created and curated by Pedro Canário"}</span></div>
  </div></div>
}

function SyllabusView({onNav,onMenu,onHome}){
  const ref=useRef(null);
  useEffect(()=>{if(ref.current&&typeof marked!=='undefined'){ref.current.innerHTML=marked.parse((LANG==='pt'&&typeof SYL_PT!=='undefined')?SYL_PT:SYL);}},[LANG]);
  return <div><TopBar onMenu={onMenu} onHome={onHome} />
    <div className="responsive-container" style={{paddingTop:0,paddingBottom:"var(--sp-7)"}}>
      <div style={{padding:"var(--sp-5) 0 var(--sp-3)"}}><h1 style={{fontSize:"var(--text-xl)",fontWeight:700,fontFamily:mono,color:"var(--accent-red)"}}>{tL("WIKF Syllabus")}</h1><p style={{fontSize:"var(--text-base)",color:"var(--text-muted)",marginTop:"0.2rem"}}>{tL("Complete reference text. For structured content, use the dedicated sections below.")}</p></div><BackLink/>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"0.4rem",marginBottom:"1.2rem"}}>{[{icon:"dry_cleaning",name:"Kata",v:{type:"kata"}},{icon:"sports_martial_arts",name:"Kihon",v:{type:"kihon"}},{icon:"sports_martial_arts",name:"Kumite Forms",v:{type:"kumiteForms"}},{icon:"swords",name:"Weapons",v:{type:"weapons"}},{icon:"account_balance",name:"History",v:{type:"history"}},{icon:"contrast",name:"Principles",v:{type:"principles"}}].map(s=><button key={s.name} onClick={()=>onNav(s.v)} style={{background:"linear-gradient(160deg, rgba(255,25,67,0.03) 0%, #131316 40%, var(--code-bg) 100%)",border:"1px solid rgba(255,255,255,0.04)",borderRadius:14,padding:"0.7rem",cursor:"pointer",textAlign:"center",display:"flex",alignItems:"center",justifyContent:"center",gap:"0.4rem"}}>{MI({name:s.icon,size:18})}<span style={{fontSize:"var(--text-base)",color:"var(--text-secondary)",fontWeight:700}}>{tL(s.name)}</span></button>)}</div>
      <div ref={ref} className="syl" style={{paddingBottom:"var(--sp-7)"}} />
      <div style={{textAlign:"center",padding:"0.8rem",color:"var(--text-dim)",fontSize:"var(--text-xs)",fontFamily:mono}}>Wado-Ryū Handbook v75 · AWIKP (EN+PT)<br/><span style={{color:"var(--text-ghost)"}}>{LANG==='pt'?"Projeto criado e desenvolvido por Pedro Canário":"Project created and curated by Pedro Canário"}</span></div>
    </div>
  </div>
}

function ExamListView({onMenu,onHome,onSelectGrade,onNav}){
  const EXM=(LANG==='pt'&&typeof EXAMS_PT!=='undefined')?EXAMS_PT:EXAMS;const kyuGrades=EXM.filter(e=>e.grade.includes("Kyu"));
  const danGrades=EXM.filter(e=>!e.grade.includes("Kyu"));
  const journey=[{n:"White",c:"var(--logo-body)"},{n:"Yellow",c:"var(--accent-gold)"},{n:"Orange",c:"var(--accent-orange)"},{n:"Green",c:"var(--accent-teal)"},{n:"Blue",c:"var(--belt-blue)"},{n:"Red",c:"var(--belt-red)"},{n:"Brown",c:"var(--belt-brown)"},{n:"Black",c:"var(--code-bg)"}];
  const beltGradMap={"var(--accent-gold)":"tile-belt-yellow","var(--accent-orange)":"tile-belt-orange","var(--accent-teal)":"tile-belt-green","var(--accent-blue)":"tile-belt-blue","var(--accent-red)":"tile-belt-red","var(--accent-brown)":"tile-belt-brown","var(--text-primary)":"tile-belt-dan"};
  const renderCard=(ex)=>{
    const isDan=!ex.grade.includes("Kyu");
    const c=ex.color;
    const time=ex.min||(ex.from?(LANG==='pt'?"De ":"From ")+ex.from:"");
    const summary=ex.sections.map(s=>s.title).join(" · ");
    const gc=beltGradMap[c]||"tile-belt-dan";
    return <button key={ex.grade} className={"nav-tile "+gc} onClick={()=>onSelectGrade(ex.grade)} style={{padding:0,overflow:"hidden",flexDirection:"column"}}>
      <div style={{height:6,width:"100%",background:isDan?"linear-gradient(90deg,#f0eeeb,var(--code-bg))":c}}/>
      <div style={{padding:"var(--sp-5)",display:"flex",flexDirection:"column",gap:"0.22rem",flex:1,position:"relative",zIndex:1}}>
        <div style={{display:"flex",alignItems:"baseline",justifyContent:"space-between",gap:"var(--sp-3)"}}><span style={{fontWeight:700,fontSize:"var(--text-lg)",color:"var(--text-primary)"}}>{glabel(ex.grade)}</span><span style={{fontSize:"var(--text-md)",color:c}}>{"›"}</span></div>
        <div style={{fontSize:"var(--text-sm)",color:isDan?"var(--text-secondary)":c,fontWeight:700,fontFamily:mono}}>{ex.belt} {LANG==='pt'?'cinto':'belt'}</div>
        {time&&<div style={{fontSize:"var(--text-sm)",color:monoLight,fontFamily:mono,fontWeight:500}}>{time}</div>}
        <div style={{fontSize:"var(--text-sm)",color:"var(--text-muted)",marginTop:"0.2rem",lineHeight:1.5}}>{summary}</div>
      </div>
    </button>;
  };
  return <PageShell title={LANG==='pt'?"Programa de Exames":"Exam Syllabus"} subtitle={LANG==='pt'?"Requisitos de gradua\u00e7\u00e3o AWIKP / WIKF":"AWIKP / WIKF grading requirements"} accent="var(--accent-orange)" onMenu={onMenu} onHome={onHome}>
    <p style={{fontSize:"var(--text-base)",color:"var(--text-secondary)",lineHeight:1.6,margin:"0.2rem 0 1.1rem"}}>Wado-Ryū grading climbs from <strong style={{color:"var(--text-primary)"}}>8th Kyu (Yellow belt)</strong> through the green, blue, red and brown grades to <strong style={{color:"var(--text-primary)"}}>Shodan</strong> and the Dan ranks. Each grade builds on every requirement before it — tap any belt to see its full syllabus.</p>
    <div className="beltbar">{journey.map(b=><div key={b.n} className="beltbar-seg"><div className="beltbar-swatch" style={{background:b.c}}/><div className="beltbar-lbl">{LANG==='pt'?({White:'Branco',Yellow:'Amarelo',Orange:'Laranja',Green:'Verde',Blue:'Azul',Red:'Vermelho',Brown:'Castanho',Black:'Preto'}[b.n]||b.n):b.n}</div></div>)}</div>
    <h3 style={{fontSize:"var(--text-sm)",letterSpacing:"0.1em",textTransform:"uppercase",color:"var(--accent-orange)",fontWeight:700,fontFamily:mono,margin:"0 0 0.8rem"}}>{LANG==='pt'?'Graus Kyu':'Kyu Grades'}</h3>
    <div className="lvgrid3">{kyuGrades.map(renderCard)}</div>
    <h3 style={{fontSize:"var(--text-sm)",letterSpacing:"0.1em",textTransform:"uppercase",color:"var(--text-primary)",fontWeight:700,fontFamily:mono,margin:"1.6rem 0 0.8rem"}}>{LANG==='pt'?'Graus Dan':'Dan Grades'}</h3>
    <div className="lvgrid3">{danGrades.map(renderCard)}</div>
    {onNav&&<NavTile row icon={MI({name:"description",size:25})} name="View Complete WIKF Syllabus" desc="Full grading reference text — every kyu and dan requirement" color="var(--accent-red)" onClick={()=>onNav({type:"syllabus"})} gradClass="tile-grad-gold" className="exam-syllabus-link"/>}
  </PageShell>;
}

function ExamDetailView({grade,onNav,onMenu,onHome}){
  const ex=(LANG==='pt'&&typeof EXAMS_PT!=='undefined'?EXAMS_PT:EXAMS).find(e=>e.grade===grade);
  if(!ex) return <PageShell title="Not Found" onMenu={onMenu} onHome={onHome}><p style={{color:"var(--text-muted)"}}>Grade not found.</p></PageShell>;
  const kataLookup={};KATA.forEach(k=>{kataLookup[k.name.toLowerCase()]=k.id;});
  const findKata=(txt)=>{if(!txt||typeof txt!=="string")return null;const t=txt.toLowerCase().replace("yodan","yondan");return kataLookup[t]||null;};
  const formExists=(gk,id)=>{const g=KUMITE_FORMS[gk];return !!(g&&g.items.some(x=>x.id===id));};
  const weaponExists=(wg,id)=>{const g=WEAPONS_DATA.find(w=>w.id===wg);return !!(g&&g.items.some(x=>x.id===id));};
  const kihonSectionExists=(id)=>KIHON_SECTIONS.some(s=>s.id===id);
  // Resolve a syllabus line to zero or more link targets.
  // Returns array of {target, label}. label is the number string (for multi-target rows), or null.
  const resolveTargets=(secTitle,txt)=>{
    if(!txt||typeof txt!=="string")return [];
    const t=txt.toLowerCase();const st=(secTitle||"").toLowerCase();
    // Hard exclusions — these never link.
    if(st.includes("renraku"))return [];
    if(st.includes("jiyu")||st.includes("jiyū")||st.includes("written"))return [];
    if(t.includes("ji yu")||t.includes("jiyu")||t.includes("jiyū")||t.includes("free spar"))return [];
    const nums=(txt.match(/\d+/g)||[]).map(n=>parseInt(n,10));
    const out=[];
    const push=(target,label)=>{if(target)out.push({target,label:label});};
    // Weapons (per number)
    if(st.includes("tanto")){nums.forEach(n=>{const id="tanto-"+n;if(weaponExists("tanto-dori",id))push({type:"weaponDetail",weaponGroup:"tanto-dori",id:id},String(n));});return out;}
    if(st.includes("idori")){nums.forEach(n=>{const id="idori-"+n;if(weaponExists("idori",id))push({type:"weaponDetail",weaponGroup:"idori",id:id},String(n));});return out;}
    if(st.includes("tachi")){nums.forEach(n=>{const id="tachi-"+n;if(weaponExists("tachi-dori",id))push({type:"weaponDetail",weaponGroup:"tachi-dori",id:id},String(n));});return out;}
    // Ohyo Kumite
    if(st.includes("ohyo")){nums.forEach(n=>{const id="ohyo-"+n;if(formExists("ohyo",id))push({type:"kumiteFormDetail",groupKey:"ohyo",id:id},String(n));});return out;}
    // Kihon Kumite (numbered forms)
    if(st.includes("kihon")&&st.includes("kumite")){nums.forEach(n=>{const id="kihon-"+n;if(formExists("kihon",id))push({type:"kumiteFormDetail",groupKey:"kihon",id:id},String(n));});return out;}
    // Sanbon Kumite
    if(st.includes("sanbon")){
      if(t.includes("jodan")){nums.forEach(n=>{const id="jodan-uke-"+n;if(formExists("sanbon",id))push({type:"kumiteFormDetail",groupKey:"sanbon",id:id},String(n));});return out;}
      if(t.includes("maegeri")){nums.forEach(n=>{const id="maegeri-uke-"+n;if(formExists("sanbon",id))push({type:"kumiteFormDetail",groupKey:"sanbon",id:id},String(n));});return out;}
      if(t.includes("chudan soto uke")&&formExists("sanbon","chudan-soto-uke")){push({type:"kumiteFormDetail",groupKey:"sanbon",id:"chudan-soto-uke"},null);return out;}
      if(t.includes("chudan uchi uke")&&formExists("sanbon","chudan-uchi-uke")){push({type:"kumiteFormDetail",groupKey:"sanbon",id:"chudan-uchi-uke"},null);return out;}
      return out;
    }
    // Kihon technique sections (basics / ukes / tsuki & keri) -> Kihon reference section
    if(st.includes("kihon")||st.includes("ukes")||st.includes("tsuki & keri")){
      if(t.includes("any "))return out;
      let kid=null;
      if(t.includes("uke"))kid="blocks";
      else if(t.includes("geri")||t.includes("sokuto")||t.includes("fumikomi"))kid="kicks";
      else if(t.includes("zuki")||t.includes("tsuki"))kid="punches";
      else if(t.includes("uchi"))kid="strikes";
      if(kid&&kihonSectionExists(kid))push({type:"kihonSection",id:kid},null);
      return out;
    }
    return out;
  };
  // One uniform row — whole-row tap + › chevron, matching Ohyo/Kihon everywhere.
  const renderRow=(key,label,target,desc)=>{
    const clickable=!!(target&&onNav);
    return <div key={key} onClick={clickable?()=>onNav(target):undefined} style={{background:"linear-gradient(160deg, rgba(255,25,67,0.03) 0%, #131316 40%, var(--code-bg) 100%)",border:"1px solid rgba(255,255,255,0.04)",borderRadius:14,padding:"var(--sp-5)",marginBottom:"0.45rem",cursor:clickable?"pointer":"default"}}>
      <div style={{fontWeight:700,fontSize:"var(--text-base)",color:"var(--text-primary)",display:"flex",alignItems:"center",gap:"0.4rem"}}>
        <span>{label}</span>
        {target&&<span style={{fontSize:"var(--text-sm)",color:ex.color}}>{"›"}</span>}
      </div>
      {desc&&<div style={{fontSize:"var(--text-base)",color:"var(--text-muted)",marginTop:"var(--sp-1)",lineHeight:1.5}}>{desc}</div>}
    </div>;
  };
  const renderItem=(item,ii,secTitle)=>{
    const isObj=item&&typeof item==="object";const txt=isObj?item.t:item;
    const kataId=findKata(txt);
    const targets=kataId?[{target:{type:"kataDetail",id:kataId},label:null}]:resolveTargets(secTitle,txt);
    if(targets.length>1){
      // Split a multi-target line (e.g. "Jodan Uke 2 & 3") into one chevron row per form.
      const base=((txt.match(/^(.*?)\s*\d/)||[null,txt])[1]||txt).trim();
      return targets.map((tg,ci)=>renderRow(ii+"-"+ci,(base?base+" ":"")+tg.label,tg.target,null));
    }
    const single=targets.length===1?targets[0].target:null;
    return renderRow(ii,txt,single,isObj?item.d:null);
  };
  return <PageShell title={glabel(ex.grade)} subtitle={(ex.belt||"")+(LANG==='pt'?" cinto":" belt")+(ex.min?" · "+ex.min:"")} accent={ex.color} onMenu={onMenu} onHome={onHome}>
    {ex.sections.map((sec,si)=><div key={si} style={{marginTop:"var(--sp-5)"}}><h3 style={{fontSize:"var(--text-md)",fontWeight:700,color:ex.color,marginBottom:"0.6rem"}}>{sec.title}</h3>
      {sec.note&&<p style={{color:"var(--text-muted)",fontSize:"var(--text-sm)",fontFamily:mono,margin:"0 0 0.6rem",lineHeight:1.5}}>{sec.note}</p>}
      {sec.items.map((item,ii)=>renderItem(item,ii,sec.title))}</div>)}
  </PageShell>
}

const TOPO_SVG='<svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="1.1"><path d="M 0.0,60.0 L 20.0,68.0 L 40.0,75.8 L 60.0,83.0 L 80.0,89.3 L 100.0,94.7 L 120.0,98.7 L 140.0,101.4 L 160.0,102.7 L 180.0,102.5 L 200.0,100.9 L 220.0,98.0 L 240.0,93.9 L 260.0,88.8 L 280.0,82.9 L 300.0,76.5 L 320.0,69.9 L 340.0,63.3 L 360.0,57.0 L 380.0,51.3 L 400.0,46.4 L 420.0,42.5 L 440.0,39.6 L 460.0,38.0 L 480.0,37.6 L 500.0,38.5 L 520.0,40.5 L 540.0,43.5 L 560.0,47.4 L 580.0,51.9 L 600.0,56.9 L 620.0,62.0 L 640.0,67.0 L 660.0,71.6 L 680.0,75.7 L 700.0,78.9 L 720.0,81.2 L 740.0,82.3 L 760.0,82.2 L 780.0,80.8 L 800.0,78.3 L 820.0,74.6 L 840.0,69.9 L 860.0,64.3 L 880.0,58.1 L 900.0,51.6 L 920.0,45.0 L 940.0,38.5 L 960.0,32.5 L 980.0,27.2 L 1000.0,22.8 L 1020.0,19.6 L 1040.0,17.7 L 1060.0,17.2 L 1080.0,18.1 L 1100.0,20.5 L 1120.0,24.3 L 1140.0,29.4 L 1160.0,35.5 L 1180.0,42.5 L 1200.0,50.2 L 1220.0,58.2 L 1240.0,66.3 L 1260.0,74.1 L 1280.0,81.4 L 1300.0,88.0 L 1320.0,93.6 L 1340.0,97.9 L 1360.0,101.0 L 1380.0,102.6 L 1400.0,102.7 L 1420.0,101.4 L 1440.0,98.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M 0.0,202.3 L 20.0,210.9 L 40.0,217.9 L 60.0,223.1 L 80.0,226.3 L 100.0,227.4 L 120.0,226.3 L 140.0,223.1 L 160.0,217.9 L 180.0,210.9 L 200.0,202.4 L 220.0,192.7 L 240.0,182.0 L 260.0,170.8 L 280.0,159.5 L 300.0,148.5 L 320.0,138.1 L 340.0,128.7 L 360.0,120.6 L 380.0,114.0 L 400.0,109.2 L 420.0,106.3 L 440.0,105.3 L 460.0,106.1 L 480.0,108.8 L 500.0,113.1 L 520.0,118.8 L 540.0,125.6 L 560.0,133.3 L 580.0,141.3 L 600.0,149.5 L 620.0,157.4 L 640.0,164.7 L 660.0,171.1 L 680.0,176.2 L 700.0,179.9 L 720.0,182.0 L 740.0,182.5 L 760.0,181.2 L 780.0,178.2 L 800.0,173.8 L 820.0,167.9 L 840.0,161.0 L 860.0,153.2 L 880.0,144.9 L 900.0,136.5 L 920.0,128.4 L 940.0,120.8 L 960.0,114.2 L 980.0,108.8 L 1000.0,104.9 L 1020.0,102.8 L 1040.0,102.5 L 1060.0,104.1 L 1080.0,107.7 L 1100.0,113.1 L 1120.0,120.3 L 1140.0,129.0 L 1160.0,138.9 L 1180.0,149.7 L 1200.0,161.0 L 1220.0,172.5 L 1240.0,183.8 L 1260.0,194.4 L 1280.0,204.1 L 1300.0,212.4 L 1320.0,219.0 L 1340.0,223.9 L 1360.0,226.7 L 1380.0,227.3 L 1400.0,225.8 L 1420.0,222.3 L 1440.0,216.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M 0.0,305.6 L 20.0,306.8 L 40.0,306.6 L 60.0,305.0 L 80.0,302.0 L 100.0,297.6 L 120.0,292.0 L 140.0,285.3 L 160.0,277.7 L 180.0,269.3 L 200.0,260.5 L 220.0,251.5 L 240.0,242.4 L 260.0,233.6 L 280.0,225.3 L 300.0,217.8 L 320.0,211.1 L 340.0,205.5 L 360.0,201.2 L 380.0,198.2 L 400.0,196.6 L 420.0,196.4 L 440.0,197.6 L 460.0,200.1 L 480.0,203.8 L 500.0,208.6 L 520.0,214.3 L 540.0,220.8 L 560.0,227.7 L 580.0,234.9 L 600.0,242.1 L 620.0,249.2 L 640.0,255.8 L 660.0,261.8 L 680.0,267.0 L 700.0,271.2 L 720.0,274.4 L 740.0,276.4 L 760.0,277.2 L 780.0,276.8 L 800.0,275.3 L 820.0,272.6 L 840.0,269.1 L 860.0,264.6 L 880.0,259.6 L 900.0,254.1 L 920.0,248.4 L 940.0,242.6 L 960.0,237.1 L 980.0,232.0 L 1000.0,227.5 L 1020.0,223.8 L 1040.0,221.1 L 1060.0,219.5 L 1080.0,219.0 L 1100.0,219.8 L 1120.0,221.8 L 1140.0,225.0 L 1160.0,229.3 L 1180.0,234.7 L 1200.0,240.9 L 1220.0,247.7 L 1240.0,255.1 L 1260.0,262.7 L 1280.0,270.4 L 1300.0,277.9 L 1320.0,284.9 L 1340.0,291.3 L 1360.0,296.8 L 1380.0,301.2 L 1400.0,304.5 L 1420.0,306.4 L 1440.0,306.9" stroke-linecap="round" stroke-linejoin="round"/><path d="M 0.0,364.8 L 20.0,363.1 L 40.0,360.9 L 60.0,358.3 L 80.0,355.3 L 100.0,352.0 L 120.0,348.4 L 140.0,344.7 L 160.0,340.9 L 180.0,337.1 L 200.0,333.5 L 220.0,330.0 L 240.0,326.8 L 260.0,323.9 L 280.0,321.5 L 300.0,319.5 L 320.0,318.0 L 340.0,317.1 L 360.0,316.8 L 380.0,317.1 L 400.0,317.9 L 420.0,319.2 L 440.0,321.1 L 460.0,323.5 L 480.0,326.2 L 500.0,329.3 L 520.0,332.6 L 540.0,336.1 L 560.0,339.7 L 580.0,343.3 L 600.0,346.8 L 620.0,350.1 L 640.0,353.2 L 660.0,356.0 L 680.0,358.4 L 700.0,360.3 L 720.0,361.8 L 740.0,362.8 L 760.0,363.3 L 780.0,363.2 L 800.0,362.7 L 820.0,361.7 L 840.0,360.3 L 860.0,358.5 L 880.0,356.4 L 900.0,354.1 L 920.0,351.6 L 940.0,349.0 L 960.0,346.4 L 980.0,343.9 L 1000.0,341.6 L 1020.0,339.4 L 1040.0,337.6 L 1060.0,336.1 L 1080.0,335.0 L 1100.0,334.3 L 1120.0,334.1 L 1140.0,334.3 L 1160.0,335.0 L 1180.0,336.1 L 1200.0,337.7 L 1220.0,339.6 L 1240.0,341.9 L 1260.0,344.3 L 1280.0,347.0 L 1300.0,349.8 L 1320.0,352.6 L 1340.0,355.3 L 1360.0,357.9 L 1380.0,360.3 L 1400.0,362.4 L 1420.0,364.2 L 1440.0,365.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M 0.0,445.0 L 20.0,442.6 L 40.0,440.0 L 60.0,437.3 L 80.0,434.5 L 100.0,431.8 L 120.0,429.1 L 140.0,426.6 L 160.0,424.3 L 180.0,422.2 L 200.0,420.5 L 220.0,419.2 L 240.0,418.3 L 260.0,417.8 L 280.0,417.8 L 300.0,418.3 L 320.0,419.2 L 340.0,420.6 L 360.0,422.3 L 380.0,424.5 L 400.0,427.0 L 420.0,429.7 L 440.0,432.7 L 460.0,435.8 L 480.0,439.0 L 500.0,442.1 L 520.0,445.2 L 540.0,448.1 L 560.0,450.8 L 580.0,453.3 L 600.0,455.4 L 620.0,457.1 L 640.0,458.4 L 660.0,459.3 L 680.0,459.8 L 700.0,459.8 L 720.0,459.3 L 740.0,458.4 L 760.0,457.2 L 780.0,455.6 L 800.0,453.7 L 820.0,451.6 L 840.0,449.2 L 860.0,446.8 L 880.0,444.4 L 900.0,441.9 L 920.0,439.6 L 940.0,437.4 L 960.0,435.4 L 980.0,433.7 L 1000.0,432.3 L 1020.0,431.2 L 1040.0,430.5 L 1060.0,430.2 L 1080.0,430.2 L 1100.0,430.7 L 1120.0,431.5 L 1140.0,432.6 L 1160.0,434.0 L 1180.0,435.7 L 1200.0,437.5 L 1220.0,439.5 L 1240.0,441.5 L 1260.0,443.5 L 1280.0,445.5 L 1300.0,447.3 L 1320.0,449.0 L 1340.0,450.4 L 1360.0,451.5 L 1380.0,452.2 L 1400.0,452.6 L 1420.0,452.6 L 1440.0,452.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M 0.0,525.0 L 20.0,519.2 L 40.0,513.5 L 60.0,508.2 L 80.0,503.4 L 100.0,499.4 L 120.0,496.2 L 140.0,494.0 L 160.0,492.9 L 180.0,493.0 L 200.0,494.3 L 220.0,496.7 L 240.0,500.3 L 260.0,505.0 L 280.0,510.6 L 300.0,517.0 L 320.0,524.0 L 340.0,531.5 L 360.0,539.2 L 380.0,547.0 L 400.0,554.5 L 420.0,561.7 L 440.0,568.2 L 460.0,574.0 L 480.0,578.8 L 500.0,582.6 L 520.0,585.1 L 540.0,586.5 L 560.0,586.5 L 580.0,585.3 L 600.0,582.9 L 620.0,579.3 L 640.0,574.7 L 660.0,569.3 L 680.0,563.1 L 700.0,556.4 L 720.0,549.4 L 740.0,542.2 L 760.0,535.2 L 780.0,528.5 L 800.0,522.3 L 820.0,516.7 L 840.0,512.0 L 860.0,508.2 L 880.0,505.4 L 900.0,503.8 L 920.0,503.2 L 940.0,503.8 L 960.0,505.3 L 980.0,507.9 L 1000.0,511.3 L 1020.0,515.3 L 1040.0,520.0 L 1060.0,524.9 L 1080.0,530.1 L 1100.0,535.2 L 1120.0,540.1 L 1140.0,544.6 L 1160.0,548.5 L 1180.0,551.7 L 1200.0,554.0 L 1220.0,555.4 L 1240.0,555.8 L 1260.0,555.2 L 1280.0,553.6 L 1300.0,551.0 L 1320.0,547.5 L 1340.0,543.2 L 1360.0,538.2 L 1380.0,532.8 L 1400.0,527.1 L 1420.0,521.2 L 1440.0,515.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M 0.0,603.9 L 20.0,597.7 L 40.0,592.7 L 60.0,589.1 L 80.0,587.3 L 100.0,587.2 L 120.0,589.0 L 140.0,592.7 L 160.0,598.1 L 180.0,605.2 L 200.0,613.7 L 220.0,623.3 L 240.0,633.6 L 260.0,644.4 L 280.0,655.3 L 300.0,665.8 L 320.0,675.5 L 340.0,684.1 L 360.0,691.3 L 380.0,696.8 L 400.0,700.3 L 420.0,701.7 L 440.0,701.0 L 460.0,698.2 L 480.0,693.2 L 500.0,686.4 L 520.0,677.8 L 540.0,667.9 L 560.0,656.8 L 580.0,645.1 L 600.0,633.1 L 620.0,621.2 L 640.0,609.8 L 660.0,599.2 L 680.0,589.9 L 700.0,582.1 L 720.0,576.1 L 740.0,572.0 L 760.0,569.9 L 780.0,569.9 L 800.0,571.9 L 820.0,575.7 L 840.0,581.2 L 860.0,588.1 L 880.0,596.0 L 900.0,604.8 L 920.0,613.9 L 940.0,623.0 L 960.0,631.7 L 980.0,639.7 L 1000.0,646.7 L 1020.0,652.4 L 1040.0,656.5 L 1060.0,659.0 L 1080.0,659.8 L 1100.0,658.7 L 1120.0,656.0 L 1140.0,651.8 L 1160.0,646.3 L 1180.0,639.6 L 1200.0,632.2 L 1220.0,624.4 L 1240.0,616.5 L 1260.0,609.0 L 1280.0,602.1 L 1300.0,596.2 L 1320.0,591.5 L 1340.0,588.4 L 1360.0,587.1 L 1380.0,587.5 L 1400.0,589.9 L 1420.0,594.0 L 1440.0,600.0" stroke-linecap="round" stroke-linejoin="round"/><path d="M 0.0,704.8 L 20.0,702.7 L 40.0,702.1 L 60.0,702.9 L 80.0,705.1 L 100.0,708.6 L 120.0,713.4 L 140.0,719.2 L 160.0,725.8 L 180.0,732.9 L 200.0,740.1 L 220.0,747.3 L 240.0,754.0 L 260.0,760.0 L 280.0,764.9 L 300.0,768.6 L 320.0,770.8 L 340.0,771.4 L 360.0,770.3 L 380.0,767.6 L 400.0,763.2 L 420.0,757.4 L 440.0,750.3 L 460.0,742.1 L 480.0,733.2 L 500.0,723.8 L 520.0,714.3 L 540.0,705.1 L 560.0,696.5 L 580.0,688.8 L 600.0,682.2 L 620.0,677.1 L 640.0,673.5 L 660.0,671.7 L 680.0,671.6 L 700.0,673.2 L 720.0,676.5 L 740.0,681.3 L 760.0,687.4 L 780.0,694.6 L 800.0,702.5 L 820.0,710.8 L 840.0,719.2 L 860.0,727.3 L 880.0,734.9 L 900.0,741.7 L 920.0,747.4 L 940.0,751.8 L 960.0,754.7 L 980.0,756.2 L 1000.0,756.1 L 1020.0,754.6 L 1040.0,751.7 L 1060.0,747.6 L 1080.0,742.7 L 1100.0,737.0 L 1120.0,730.9 L 1140.0,724.8 L 1160.0,718.9 L 1180.0,713.5 L 1200.0,708.9 L 1220.0,705.4 L 1240.0,703.1 L 1260.0,702.1 L 1280.0,702.6 L 1300.0,704.5 L 1320.0,707.7 L 1340.0,712.2 L 1360.0,717.8 L 1380.0,724.2 L 1400.0,731.2 L 1420.0,738.5 L 1440.0,745.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M 0.0,810.4 L 20.0,810.7 L 40.0,811.6 L 60.0,813.1 L 80.0,815.0 L 100.0,817.2 L 120.0,819.7 L 140.0,822.4 L 160.0,825.0 L 180.0,827.6 L 200.0,830.0 L 220.0,832.1 L 240.0,833.7 L 260.0,834.8 L 280.0,835.4 L 300.0,835.3 L 320.0,834.6 L 340.0,833.2 L 360.0,831.3 L 380.0,828.8 L 400.0,825.9 L 420.0,822.6 L 440.0,819.0 L 460.0,815.3 L 480.0,811.6 L 500.0,808.0 L 520.0,804.7 L 540.0,801.8 L 560.0,799.3 L 580.0,797.4 L 600.0,796.2 L 620.0,795.7 L 640.0,795.8 L 660.0,796.8 L 680.0,798.4 L 700.0,800.6 L 720.0,803.4 L 740.0,806.7 L 760.0,810.3 L 780.0,814.2 L 800.0,818.2 L 820.0,822.1 L 840.0,825.9 L 860.0,829.4 L 880.0,832.5 L 900.0,835.1 L 920.0,837.1 L 940.0,838.5 L 960.0,839.2 L 980.0,839.3 L 1000.0,838.7 L 1020.0,837.4 L 1040.0,835.7 L 1060.0,833.4 L 1080.0,830.8 L 1100.0,828.0 L 1120.0,825.0 L 1140.0,822.1 L 1160.0,819.3 L 1180.0,816.7 L 1200.0,814.4 L 1220.0,812.6 L 1240.0,811.3 L 1260.0,810.6 L 1280.0,810.4 L 1300.0,810.8 L 1320.0,811.8 L 1340.0,813.2 L 1360.0,815.2 L 1380.0,817.4 L 1400.0,819.9 L 1420.0,822.6 L 1440.0,825.3" stroke-linecap="round" stroke-linejoin="round"/><path d="M 0.0,156.3 L 20.0,154.4 L 40.0,152.0 L 60.0,148.9 L 80.0,145.3 L 100.0,141.3 L 120.0,136.8 L 140.0,132.0 L 160.0,126.9 L 180.0,121.6 L 200.0,116.2 L 220.0,110.8 L 240.0,105.5 L 260.0,100.3 L 280.0,95.4 L 300.0,90.8 L 320.0,86.6 L 340.0,82.8 L 360.0,79.6 L 380.0,77.0 L 400.0,75.0 L 420.0,73.7 L 440.0,73.0 L 460.0,73.0 L 480.0,73.7 L 500.0,75.1 L 520.0,77.1 L 540.0,79.7 L 560.0,82.8 L 580.0,86.4 L 600.0,90.4 L 620.0,94.8 L 640.0,99.5 L 660.0,104.4 L 680.0,109.3 L 700.0,114.3 L 720.0,119.2 L 740.0,123.9 L 760.0,128.5 L 780.0,132.7 L 800.0,136.5 L 820.0,139.9 L 840.0,142.9 L 860.0,145.3 L 880.0,147.1 L 900.0,148.3 L 920.0,149.0 L 940.0,149.0 L 960.0,148.5 L 980.0,147.4 L 1000.0,145.8 L 1020.0,143.8 L 1040.0,141.3 L 1060.0,138.4 L 1080.0,135.2 L 1100.0,131.9 L 1120.0,128.3 L 1140.0,124.7 L 1160.0,121.1 L 1180.0,117.6 L 1200.0,114.3 L 1220.0,111.2 L 1240.0,108.5 L 1260.0,106.1 L 1280.0,104.1 L 1300.0,102.6 L 1320.0,101.6 L 1340.0,101.1 L 1360.0,101.2 L 1380.0,101.8 L 1400.0,103.0 L 1420.0,104.7 L 1440.0,106.9" stroke-linecap="round" stroke-linejoin="round"/><path d="M 0.0,249.8 L 20.0,247.2 L 40.0,244.4 L 60.0,241.4 L 80.0,238.3 L 100.0,235.1 L 120.0,231.9 L 140.0,228.6 L 160.0,225.5 L 180.0,222.4 L 200.0,219.6 L 220.0,217.0 L 240.0,214.6 L 260.0,212.5 L 280.0,210.8 L 300.0,209.5 L 320.0,208.5 L 340.0,208.0 L 360.0,207.8 L 380.0,208.2 L 400.0,208.9 L 420.0,210.1 L 440.0,211.6 L 460.0,213.6 L 480.0,215.9 L 500.0,218.5 L 520.0,221.4 L 540.0,224.6 L 560.0,227.9 L 580.0,231.4 L 600.0,235.0 L 620.0,238.6 L 640.0,242.2 L 660.0,245.7 L 680.0,249.1 L 700.0,252.3 L 720.0,255.3 L 740.0,258.0 L 760.0,260.4 L 780.0,262.5 L 800.0,264.2 L 820.0,265.6 L 840.0,266.5 L 860.0,267.0 L 880.0,267.2 L 900.0,266.9 L 920.0,266.2 L 940.0,265.2 L 960.0,263.8 L 980.0,262.1 L 1000.0,260.1 L 1020.0,257.9 L 1040.0,255.5 L 1060.0,252.9 L 1080.0,250.2 L 1100.0,247.5 L 1120.0,244.7 L 1140.0,242.0 L 1160.0,239.4 L 1180.0,237.0 L 1200.0,234.7 L 1220.0,232.6 L 1240.0,230.9 L 1260.0,229.3 L 1280.0,228.2 L 1300.0,227.3 L 1320.0,226.8 L 1340.0,226.6 L 1360.0,226.8 L 1380.0,227.3 L 1400.0,228.1 L 1420.0,229.3 L 1440.0,230.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M 0.0,358.0 L 20.0,356.9 L 40.0,355.8 L 60.0,354.7 L 80.0,353.6 L 100.0,352.6 L 120.0,351.7 L 140.0,350.8 L 160.0,350.0 L 180.0,349.3 L 200.0,348.8 L 220.0,348.3 L 240.0,348.0 L 260.0,347.9 L 280.0,347.9 L 300.0,348.0 L 320.0,348.3 L 340.0,348.7 L 360.0,349.3 L 380.0,350.0 L 400.0,350.8 L 420.0,351.8 L 440.0,352.8 L 460.0,354.0 L 480.0,355.3 L 500.0,356.6 L 520.0,358.0 L 540.0,359.4 L 560.0,360.8 L 580.0,362.3 L 600.0,363.7 L 620.0,365.1 L 640.0,366.4 L 660.0,367.7 L 680.0,368.9 L 700.0,370.0 L 720.0,371.0 L 740.0,371.9 L 760.0,372.6 L 780.0,373.2 L 800.0,373.7 L 820.0,374.0 L 840.0,374.1 L 860.0,374.1 L 880.0,373.9 L 900.0,373.6 L 920.0,373.1 L 940.0,372.5 L 960.0,371.8 L 980.0,371.0 L 1000.0,370.0 L 1020.0,369.0 L 1040.0,367.8 L 1060.0,366.6 L 1080.0,365.4 L 1100.0,364.1 L 1120.0,362.8 L 1140.0,361.6 L 1160.0,360.3 L 1180.0,359.1 L 1200.0,357.9 L 1220.0,356.8 L 1240.0,355.8 L 1260.0,354.9 L 1280.0,354.0 L 1300.0,353.3 L 1320.0,352.8 L 1340.0,352.3 L 1360.0,352.0 L 1380.0,351.8 L 1400.0,351.7 L 1420.0,351.8 L 1440.0,352.0" stroke-linecap="round" stroke-linejoin="round"/><path d="M 0.0,473.3 L 20.0,472.3 L 40.0,471.3 L 60.0,470.5 L 80.0,469.7 L 100.0,469.1 L 120.0,468.6 L 140.0,468.2 L 160.0,468.0 L 180.0,467.9 L 200.0,467.9 L 220.0,468.2 L 240.0,468.5 L 260.0,469.1 L 280.0,469.7 L 300.0,470.6 L 320.0,471.5 L 340.0,472.6 L 360.0,473.8 L 380.0,475.1 L 400.0,476.5 L 420.0,478.0 L 440.0,479.5 L 460.0,481.1 L 480.0,482.7 L 500.0,484.4 L 520.0,486.0 L 540.0,487.6 L 560.0,489.1 L 580.0,490.6 L 600.0,492.1 L 620.0,493.4 L 640.0,494.6 L 660.0,495.7 L 680.0,496.7 L 700.0,497.5 L 720.0,498.2 L 740.0,498.7 L 760.0,499.1 L 780.0,499.2 L 800.0,499.2 L 820.0,499.1 L 840.0,498.7 L 860.0,498.2 L 880.0,497.5 L 900.0,496.6 L 920.0,495.6 L 940.0,494.5 L 960.0,493.2 L 980.0,491.8 L 1000.0,490.3 L 1020.0,488.7 L 1040.0,487.1 L 1060.0,485.4 L 1080.0,483.7 L 1100.0,481.9 L 1120.0,480.2 L 1140.0,478.4 L 1160.0,476.7 L 1180.0,475.1 L 1200.0,473.5 L 1220.0,472.1 L 1240.0,470.7 L 1260.0,469.4 L 1280.0,468.3 L 1300.0,467.3 L 1320.0,466.5 L 1340.0,465.8 L 1360.0,465.3 L 1380.0,464.9 L 1400.0,464.7 L 1420.0,464.6 L 1440.0,464.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M 0.0,585.1 L 20.0,584.0 L 40.0,583.2 L 60.0,582.6 L 80.0,582.4 L 100.0,582.4 L 120.0,582.8 L 140.0,583.4 L 160.0,584.3 L 180.0,585.6 L 200.0,587.0 L 220.0,588.8 L 240.0,590.8 L 260.0,593.0 L 280.0,595.4 L 300.0,598.0 L 320.0,600.7 L 340.0,603.5 L 360.0,606.4 L 380.0,609.3 L 400.0,612.2 L 420.0,615.1 L 440.0,617.9 L 460.0,620.6 L 480.0,623.2 L 500.0,625.6 L 520.0,627.8 L 540.0,629.7 L 560.0,631.4 L 580.0,632.8 L 600.0,633.9 L 620.0,634.7 L 640.0,635.2 L 660.0,635.3 L 680.0,635.0 L 700.0,634.4 L 720.0,633.5 L 740.0,632.2 L 760.0,630.6 L 780.0,628.6 L 800.0,626.4 L 820.0,623.8 L 840.0,621.0 L 860.0,618.0 L 880.0,614.8 L 900.0,611.4 L 920.0,607.8 L 940.0,604.2 L 960.0,600.5 L 980.0,596.8 L 1000.0,593.1 L 1020.0,589.5 L 1040.0,585.9 L 1060.0,582.5 L 1080.0,579.2 L 1100.0,576.1 L 1120.0,573.3 L 1140.0,570.7 L 1160.0,568.3 L 1180.0,566.3 L 1200.0,564.6 L 1220.0,563.3 L 1240.0,562.3 L 1260.0,561.6 L 1280.0,561.3 L 1300.0,561.4 L 1320.0,561.9 L 1340.0,562.7 L 1360.0,563.8 L 1380.0,565.2 L 1400.0,567.0 L 1420.0,569.0 L 1440.0,571.3" stroke-linecap="round" stroke-linejoin="round"/><path d="M 0.0,702.1 L 20.0,702.1 L 40.0,702.6 L 60.0,703.4 L 80.0,704.6 L 100.0,706.2 L 120.0,708.1 L 140.0,710.4 L 160.0,712.9 L 180.0,715.6 L 200.0,718.5 L 220.0,721.5 L 240.0,724.6 L 260.0,727.8 L 280.0,730.9 L 300.0,734.0 L 320.0,737.0 L 340.0,739.7 L 360.0,742.3 L 380.0,744.6 L 400.0,746.6 L 420.0,748.3 L 440.0,749.6 L 460.0,750.5 L 480.0,751.0 L 500.0,751.0 L 520.0,750.6 L 540.0,749.7 L 560.0,748.4 L 580.0,746.7 L 600.0,744.5 L 620.0,741.9 L 640.0,739.0 L 660.0,735.7 L 680.0,732.1 L 700.0,728.3 L 720.0,724.2 L 740.0,720.0 L 760.0,715.7 L 780.0,711.3 L 800.0,707.0 L 820.0,702.7 L 840.0,698.5 L 860.0,694.4 L 880.0,690.6 L 900.0,687.1 L 920.0,683.9 L 940.0,681.1 L 960.0,678.6 L 980.0,676.6 L 1000.0,675.1 L 1020.0,674.0 L 1040.0,673.4 L 1060.0,673.3 L 1080.0,673.8 L 1100.0,674.7 L 1120.0,676.2 L 1140.0,678.1 L 1160.0,680.5 L 1180.0,683.2 L 1200.0,686.4 L 1220.0,689.9 L 1240.0,693.8 L 1260.0,697.8 L 1280.0,702.1 L 1300.0,706.5 L 1320.0,711.0 L 1340.0,715.6 L 1360.0,720.1 L 1380.0,724.5 L 1400.0,728.8 L 1420.0,733.0 L 1440.0,736.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M 0.0,826.9 L 20.0,828.0 L 40.0,829.3 L 60.0,830.8 L 80.0,832.5 L 100.0,834.3 L 120.0,836.3 L 140.0,838.3 L 160.0,840.4 L 180.0,842.4 L 200.0,844.4 L 220.0,846.2 L 240.0,848.0 L 260.0,849.5 L 280.0,850.8 L 300.0,851.9 L 320.0,852.7 L 340.0,853.2 L 360.0,853.5 L 380.0,853.4 L 400.0,853.0 L 420.0,852.2 L 440.0,851.2 L 460.0,849.9 L 480.0,848.3 L 500.0,846.4 L 520.0,844.3 L 540.0,842.1 L 560.0,839.7 L 580.0,837.2 L 600.0,834.6 L 620.0,832.0 L 640.0,829.4 L 660.0,826.8 L 680.0,824.4 L 700.0,822.2 L 720.0,820.1 L 740.0,818.3 L 760.0,816.7 L 780.0,815.5 L 800.0,814.6 L 820.0,814.0 L 840.0,813.7 L 860.0,813.9 L 880.0,814.4 L 900.0,815.3 L 920.0,816.5 L 940.0,818.1 L 960.0,820.1 L 980.0,822.3 L 1000.0,824.8 L 1020.0,827.5 L 1040.0,830.4 L 1060.0,833.4 L 1080.0,836.6 L 1100.0,839.8 L 1120.0,843.1 L 1140.0,846.3 L 1160.0,849.4 L 1180.0,852.3 L 1200.0,855.1 L 1220.0,857.7 L 1240.0,860.0 L 1260.0,862.1 L 1280.0,863.8 L 1300.0,865.2 L 1320.0,866.2 L 1340.0,866.9 L 1360.0,867.2 L 1380.0,867.1 L 1400.0,866.6 L 1420.0,865.8 L 1440.0,864.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="180.0" cy="102.5" r="2.3" fill="currentColor" stroke="none"/><circle cx="540.0" cy="43.5" r="2.3" fill="currentColor" stroke="none"/><circle cx="900.0" cy="51.6" r="2.3" fill="currentColor" stroke="none"/><circle cx="1260.0" cy="74.1" r="2.3" fill="currentColor" stroke="none"/><circle cx="180.0" cy="269.3" r="2.3" fill="currentColor" stroke="none"/><circle cx="540.0" cy="220.8" r="2.3" fill="currentColor" stroke="none"/><circle cx="900.0" cy="254.1" r="2.3" fill="currentColor" stroke="none"/><circle cx="1260.0" cy="262.7" r="2.3" fill="currentColor" stroke="none"/><circle cx="180.0" cy="422.2" r="2.3" fill="currentColor" stroke="none"/><circle cx="540.0" cy="448.1" r="2.3" fill="currentColor" stroke="none"/><circle cx="900.0" cy="441.9" r="2.3" fill="currentColor" stroke="none"/><circle cx="1260.0" cy="443.5" r="2.3" fill="currentColor" stroke="none"/><circle cx="180.0" cy="605.2" r="2.3" fill="currentColor" stroke="none"/><circle cx="540.0" cy="667.9" r="2.3" fill="currentColor" stroke="none"/><circle cx="900.0" cy="604.8" r="2.3" fill="currentColor" stroke="none"/><circle cx="1260.0" cy="609.0" r="2.3" fill="currentColor" stroke="none"/><circle cx="180.0" cy="827.6" r="2.3" fill="currentColor" stroke="none"/><circle cx="540.0" cy="801.8" r="2.3" fill="currentColor" stroke="none"/><circle cx="900.0" cy="835.1" r="2.3" fill="currentColor" stroke="none"/><circle cx="1260.0" cy="810.6" r="2.3" fill="currentColor" stroke="none"/><circle cx="180.0" cy="121.6" r="2.3" fill="currentColor" stroke="none"/><circle cx="540.0" cy="79.7" r="2.3" fill="currentColor" stroke="none"/><circle cx="900.0" cy="148.3" r="2.3" fill="currentColor" stroke="none"/><circle cx="1260.0" cy="106.1" r="2.3" fill="currentColor" stroke="none"/><circle cx="180.0" cy="349.3" r="2.3" fill="currentColor" stroke="none"/><circle cx="540.0" cy="359.4" r="2.3" fill="currentColor" stroke="none"/><circle cx="900.0" cy="373.6" r="2.3" fill="currentColor" stroke="none"/><circle cx="1260.0" cy="354.9" r="2.3" fill="currentColor" stroke="none"/><circle cx="180.0" cy="585.6" r="2.3" fill="currentColor" stroke="none"/><circle cx="540.0" cy="629.7" r="2.3" fill="currentColor" stroke="none"/><circle cx="900.0" cy="611.4" r="2.3" fill="currentColor" stroke="none"/><circle cx="1260.0" cy="561.6" r="2.3" fill="currentColor" stroke="none"/><circle cx="180.0" cy="842.4" r="2.3" fill="currentColor" stroke="none"/><circle cx="540.0" cy="842.1" r="2.3" fill="currentColor" stroke="none"/><circle cx="900.0" cy="815.3" r="2.3" fill="currentColor" stroke="none"/><circle cx="1260.0" cy="862.1" r="2.3" fill="currentColor" stroke="none"/></svg>';
const BIRD_BODY='M400.776 111.766C280.08 112.14 182.353 210.099 182.353 330.882C182.353 385.635 202.428 435.685 235.626 474.095C247.463 487.79 263.793 495.72 281.662 504.398L282.661 504.883C299.488 513.058 317.525 521.969 331.429 537.44C342.718 533.868 349.937 527.544 354.521 519.798C359.667 511.102 361.765 500.134 361.765 488.235C361.765 482.416 360.016 479.007 357.913 476.841C355.68 474.543 352.48 473.069 348.733 472.243C345.009 471.421 341.162 471.335 338.157 471.483C336.675 471.556 335.447 471.683 334.606 471.789C334.187 471.842 333.866 471.89 333.662 471.922C333.56 471.938 333.487 471.95 333.446 471.957L333.418 471.962L333.414 471.962L333.41 471.963L333.407 471.964C333.405 471.964 333.404 471.964 333.406 471.964L326.471 473.24V466.176C326.471 459.82 329.057 447.795 337.739 437.253C346.656 426.425 361.606 417.647 385.294 417.647C400.322 417.647 412.632 425.143 422.427 435.866C432.167 446.528 439.791 460.748 445.708 475.334C456.133 501.028 461.724 529.032 463.942 543.965C480.392 542.957 489.732 537.067 496.92 530.219C500.08 527.208 502.773 524.072 505.598 520.781C506.524 519.702 507.465 518.606 508.441 517.493C512.245 513.154 516.493 508.675 521.881 505.306C583.925 466.515 620.588 409.175 620.588 330.882C620.588 214.111 529.246 118.673 414.114 112.123C409.698 111.898 405.251 111.778 400.776 111.766ZM632.353 330.882C632.353 269.61 608.485 213.911 569.539 172.579C619.068 214.566 650 274.669 650 341.176C650 408.299 618.577 468.789 568.286 510.824L566.177 512.588V515.338C566.177 520.819 564.785 526.927 562.191 533.363C558.253 543.133 551.726 553.206 544.048 562.238C536.815 570.746 528.729 578.133 521.162 583.341C513.358 588.714 506.961 591.176 502.941 591.176H497.059V597.059C497.059 607.527 494.69 618.26 490.252 628.554C487.899 634.01 484.971 639.331 481.52 644.406C464.461 669.499 434.933 688.235 400 688.235C364.672 688.235 334.872 669.072 317.908 643.555C314.704 638.737 311.97 633.706 309.748 628.554C305.31 618.26 302.941 607.527 302.941 597.059C302.941 575.817 316.23 556.22 331.293 549.709C347.229 545.623 357.994 537.03 364.645 525.79C371.248 514.633 373.529 501.336 373.529 488.235C373.529 479.778 370.866 473.291 366.352 468.644C361.967 464.129 356.344 461.873 351.267 460.754C346.896 459.79 342.616 459.598 339.208 459.674C340.351 455.292 342.643 449.804 346.82 444.732C353.344 436.81 364.865 429.412 385.294 429.412C396.002 429.412 405.383 434.651 413.741 443.8C422.153 453.01 429.143 465.798 434.807 479.757C446.124 507.651 451.549 538.712 452.983 550.699L453.603 555.882H458.824C481.779 555.882 495.128 548.175 505.035 538.737C508.665 535.279 511.888 531.522 514.789 528.141L514.794 528.135C515.652 527.134 516.483 526.166 517.287 525.249C520.959 521.06 524.27 517.688 528.119 515.282C593.248 474.56 632.353 413.629 632.353 330.882ZM309.831 652.581C317.834 663.929 328.169 674.078 340.305 682.046C299.573 673.468 262.009 656.289 229.603 632.498C237.911 635.316 246.745 638.092 255.462 640.633C267.023 644.003 278.513 646.997 288.479 649.155C296.676 650.929 304.14 652.206 309.831 652.581ZM258.754 629.338C235.975 622.699 213.089 614.627 201.204 608.71C194.094 601.936 187.329 594.801 180.939 587.337C213.451 599.463 251.381 602.66 291.386 602.923C292.117 613.207 294.74 623.458 298.945 633.211C299.902 635.431 300.941 637.627 302.06 639.793C298.775 639.258 295.052 638.54 290.968 637.656C281.34 635.572 270.127 632.653 258.754 629.338ZM271.193 590.73C230.608 589.21 194.411 583.405 165.226 567.253C156.677 555.275 149.022 542.615 142.359 529.37C149.994 535.036 159.216 540.966 169.572 546.54C194.085 559.733 225.449 571.19 257.566 572.012C261.221 578.977 265.858 585.493 271.193 590.73ZM144.663 516.297C136.66 509.884 131.87 504.652 130.213 501.684C120.621 476.247 114.523 449.096 112.505 420.817C122.195 444.913 137.454 468.37 154.973 488.131C170.096 505.19 187.149 519.782 204.25 529.867C219.16 538.659 234.518 544.262 248.87 544.681C249.426 549.731 250.647 554.921 252.386 560C224.589 558.172 197.229 548.065 175.148 536.18C162.974 529.628 152.538 522.608 144.663 516.297ZM100 400C100 389.897 100.499 379.911 101.475 370.064C101.472 369.748 101.471 369.433 101.471 369.118H101.57C117.03 217.941 244.742 100 400 100C400.261 100 400.522 100 400.783 100.001C401.012 100 401.241 100 401.471 100C404.986 100 408.484 100.079 411.961 100.234C572.102 106.513 700 238.321 700 400C700 565.685 565.685 700 400 700C234.315 700 100 565.685 100 400ZM163.777 480.327C135.062 447.937 113.815 406.477 113.247 370.587C118.651 317.266 138.589 268.24 169.037 227.531C149.39 261.352 138.235 300.026 138.235 341.176C138.235 414.435 176.062 484.737 232.271 529.839C225.226 527.61 217.818 524.21 210.226 519.733C194.377 510.387 178.249 496.651 163.777 480.327ZM489.531 653.476C481.621 664.463 471.512 674.288 459.695 682.046C501.056 673.336 539.149 655.757 571.894 631.392C564.382 634.032 556.295 636.733 548.186 639.29C536.087 643.106 523.771 646.655 513.011 649.257C504.031 651.429 495.758 653.037 489.531 653.476ZM617.39 589.271C611.829 595.653 605.992 601.788 599.896 607.656L599.893 607.649C591.648 611.907 568.691 620.488 544.647 628.07C532.708 631.836 520.663 635.303 510.245 637.822C505.54 638.96 501.268 639.879 497.546 640.548C498.815 638.137 499.987 635.689 501.055 633.211C505.262 623.453 507.886 613.197 508.615 602.908C535.748 602.596 562.901 600.074 585.717 596.242C597.59 594.248 608.363 591.887 617.39 589.271ZM657.227 530.19C649.958 544.525 641.525 558.171 632.053 571.003C628.274 573.189 622.479 575.509 614.813 577.767C606.206 580.303 595.647 582.645 583.768 584.64C568.024 587.284 550.099 589.295 531.546 590.35C538.269 585.267 545.06 578.915 551.279 571.859C565.237 571.167 587.703 565.478 610.339 556.106C626.412 549.451 643.072 540.735 657.227 530.19ZM687.428 421.741C685.285 450.477 678.928 478.04 668.974 503.813C668.484 504.115 668.031 504.494 667.632 504.95C653.053 521.611 629.378 535.49 605.838 545.236C589.351 552.063 573.487 556.636 561.543 558.774C565.493 553.071 568.97 547.097 571.694 541.059C574.806 540.509 578.197 539.401 581.674 537.953C586.858 535.793 592.742 532.657 599.016 528.676C611.569 520.709 625.995 509.157 639.908 494.646C658.408 475.351 676.235 450.57 687.428 421.741ZM630.963 227.531C661.927 268.929 682.021 318.928 687.015 373.299C686.904 373.667 686.828 374.053 686.79 374.451C682.543 419.751 658.061 458.713 631.416 486.504C618.122 500.369 604.424 511.31 592.712 518.743C586.853 522.461 581.57 525.251 577.15 527.093C576.912 527.192 576.679 527.287 576.449 527.38C577.181 524.293 577.667 521.203 577.854 518.142C629.379 474.164 661.765 411.205 661.765 341.176C661.765 300.026 650.61 261.352 630.963 227.531ZM291.546 590.25C293.706 570.305 305.101 551.965 319.985 542.453C308.248 530.649 293.353 523.157 277.52 515.465L276.77 515.101L275.662 514.563L275.661 514.563C258.465 506.221 240.175 497.348 226.725 481.788C191.75 441.322 170.588 388.566 170.588 330.882C170.588 263.886 199.124 203.554 244.704 161.379C186.932 203.479 150 268.504 150 341.176C150 418.022 194.138 492.067 257.64 533.762L260.294 535.504V538.679C260.294 546.259 262.559 555.192 266.553 563.67C270.22 571.455 275.18 578.504 280.692 583.524C284.326 586.833 287.996 589.087 291.546 590.25ZM382.355 458.824C387.228 458.824 391.178 454.873 391.178 450C391.178 445.127 387.228 441.177 382.355 441.177C377.481 441.177 373.531 445.127 373.531 450C373.531 454.873 377.481 458.824 382.355 458.824Z';
function BackLink(){return <button className="backlink" onClick={()=>{if(window.history.length>1){window.history.back();}}}>{"← "}{t('back')}</button>;}
function BackgroundFX(){
  return <div className="bgfx" aria-hidden="true">
    <div className="bgfx-topo" dangerouslySetInnerHTML={{__html:TOPO_SVG}}/>
    <div className="bgfx-topo2" dangerouslySetInnerHTML={{__html:TOPO_SVG}}/>
  </div>;
}
const WKF_RULES=[{"id": "art5", "title": "Article 5 — Duration of Bout", "sub": "How long a bout lasts and how the clock runs", "sections": [{"heading": "Bout length", "text": "Senior and U21: 3 minutes. Cadet and Junior: 2 minutes. U14: 1 minute 30 seconds. The same times apply to individual and team bouts."}, {"heading": "The clock", "text": "Timing starts on the Referee's command HAJIME and stops on YAME. An audible buzzer (ATO SHIBARAKU) sounds 15 seconds before the end as a warning that little time remains."}, {"heading": "Rest between bouts", "text": "An athlete is normally given a rest equal to the bout duration between consecutive bouts. When changing belt colour (AKA/AO) the rest period is 5 minutes."}]}, {"id": "art7", "title": "Article 7 — Starting, Suspending & Ending", "sub": "The commands that run a bout, and how it finishes", "sections": [{"heading": "Starting & stopping", "text": "SHOBU HAJIME begins the bout and the Referee steps back. YAME suspends or ends it — the Referee makes a downward chopping motion and the athletes return to MOTO NO ICHI, their original positions."}, {"heading": "How a bout ends", "text": "A bout ends on an 8-point lead, when time runs out (highest score wins), by disqualification, or by KIKEN. If the scores are level at time-up the result goes to HANTEI: the panel votes and the Referee breaks any tie."}, {"heading": "Why the Referee calls YAME", "text": "The 14 reasons: an athlete leaves the area; equipment must be adjusted; a contravention occurs; injury or illness; one athlete seizes the other without an immediate technique; an athlete falls or is thrown with no follow-up; a clinch with no immediate effective technique; chest-to-chest with no advantage; wrestling or grappling; two or more Judges signal a score; a foul is about to be, or has been, committed; the KANSA (rules supervisor) intervenes; a Coach requests a video review; or any other reason the Referee deems necessary."}]}, {"id": "art8", "title": "Article 8 — Scoring", "sub": "What scores, the six criteria, and contact limits", "sections": [{"heading": "Score values", "text": "YUKO (1 point): any tsuki (punch) or uchi (strike). WAZA-ARI (2 points): a chudan (mid-level) kick. IPPON (3 points): a jodan (head) kick, or any scoring technique on a thrown or downed opponent — except after HIZA GAMAE (the kneeling guard)."}, {"heading": "Six scoring criteria", "text": "A technique must show all six: good form, sporting attitude, vigorous application, zanshin (awareness), correct timing, and correct distance."}, {"heading": "Contact rules", "text": "JODAN attacks are skin-touch only — controlled to roughly 5 cm for kicks and 2 cm for hand techniques (seniors), or 10 cm and 5 cm for cadets and juniors. Controlled CHUDAN impact is permitted."}, {"heading": "When a score is invalid", "text": "A technique does not score if delivered after YAME or WAKARETE, outside the competition area, immediately followed by a foul, while turning the back, or after the scorer's own rule violation."}]}, {"id": "art9", "title": "Article 9 — Prohibited Behaviour", "sub": "The two categories of fouls", "sections": [{"heading": "Category 1 — contact & danger", "text": "Excessive contact; attacks to the arms, legs, groin, joints or instep; open-hand attacks to the face; and dangerous or forbidden throws."}, {"heading": "Category 2 — conduct", "text": "Feigning or exaggerating injury; JOGAI (repeatedly exiting the area); MUBOBI (self-endangerment); avoiding combat to deny the opponent a chance to score; passivity; clinching, wrestling or pushing without an immediate technique; grabbing with two hands (except to catch a kicking leg); grabbing with one hand without an immediate technique; uncontrolled attacks; attacks with the head, knee or elbow; kicking a downed opponent; and talking to, goading or showing discourtesy toward the opponent."}]}, {"id": "art10", "title": "Article 10 — Warnings & Penalties", "sub": "From informal calls to disqualification", "sections": [{"heading": "Informal warnings", "text": "TSUZUKETE — keep fighting / show more activity. WAKARETE — break from a clinch or chest-to-chest position."}, {"heading": "Official penalties (escalating)", "text": "CHUI — a warning, up to three may be given. HANSOKU CHUI — warning of disqualification. HANSOKU — disqualification from the bout. SHIKKAKU — disqualification from the entire tournament."}, {"heading": "Throwing rules", "text": "A throw must take the opponent's pivot point below hip height, the thrower must keep hold throughout, and over-the-shoulder and sacrifice throws are forbidden."}, {"heading": "Grabbing & special rules", "text": "One hand may grab only to set up an immediate throw or technique; two hands are allowed only to catch a kicking leg. MUBOBI penalises an athlete who endangers themselves. Passivity is not called in the first or last 15 seconds. Avoiding combat in the last 15 seconds earns at least HANSOKU CHUI and loss of SENSHU."}]}, {"id": "art11", "title": "Article 11 — Injuries", "sub": "Medical time, the 10-second rule, and winning by injury", "sections": [{"heading": "Doctor & treatment", "text": "The Referee calls the doctor immediately. An injured athlete is allowed up to 3 minutes of treatment time, and the doctor authorises whether the bout may continue."}, {"heading": "The 10-second rule", "text": "If an athlete is flat on the floor and does not regain their feet within 10 seconds, they are withdrawn from all kumite for the rest of the tournament. The timekeeper counts and a bell sounds at 10 seconds."}, {"heading": "Winning by injury", "text": "An athlete who wins because the opponent is disqualified for an injury they caused may continue only with the doctor's permission, and is withdrawn after a second such win."}]}, {"id": "art12", "title": "Article 12 — Criteria for Decision", "sub": "How winners are decided and ties broken", "sections": [{"heading": "How a winner is decided", "text": "By an 8-point lead; by most points at time-up; by SENSHU (the first unopposed score) when points are equal; or by HANTEI vote when there is no SENSHU."}, {"heading": "Breaking a tie", "text": "Most IPPON, then most WAZA-ARI, then HANTEI. SENSHU is forfeited if its holder avoids combat in the last 15 seconds."}, {"heading": "Round-robin & teams", "text": "Round-robin: 3 points for a win, 1 for a scoring draw, 0 for a non-scoring draw, resolved by a 9-step tiebreaker cascade. A team match is decided by most bout wins, then most total points, then an extra deciding bout."}]}];
const WKF_RULES_PT=[{"id": "art5", "title": "Artigo 5 — Duração do Combate", "sub": "Quanto dura um combate e como corre o cronómetro", "sections": [{"heading": "Duração do combate", "text": "Seniores e Sub-21: 3 minutos. Cadetes e Juniores: 2 minutos. Sub-14: 1 minuto e 30 segundos. Os mesmos tempos aplicam-se a combates individuais e por equipas."}, {"heading": "O cronómetro", "text": "A contagem inicia-se com a ordem HAJIME do Árbitro e para com YAME. Um sinal sonoro (ATO SHIBARAKU) soa 15 segundos antes do fim, como aviso de que resta pouco tempo."}, {"heading": "Descanso entre combates", "text": "Um atleta tem normalmente direito a um descanso igual à duração do combate entre combates consecutivos. Ao mudar de cor de cinto (AKA/AO), o período de descanso é de 5 minutos."}]}, {"id": "art7", "title": "Artigo 7 — Início, Suspensão e Fim", "sub": "As ordens que conduzem o combate e como este termina", "sections": [{"heading": "Iniciar e parar", "text": "SHOBU HAJIME dá início ao combate e o Árbitro recua. YAME suspende-o ou termina-o — o Árbitro faz um movimento descendente de corte e os atletas regressam a MOTO NO ICHI, as suas posições de origem."}, {"heading": "Como termina um combate", "text": "Um combate termina com uma vantagem de 8 pontos, quando o tempo se esgota (vence quem tiver mais pontos), por desqualificação ou por KIKEN. Se a pontuação estiver empatada ao terminar o tempo, o resultado passa para HANTEI: o painel vota e o Árbitro desempata."}, {"heading": "Porque é que o Árbitro chama YAME", "text": "As 14 razões: um atleta sai da área; é preciso ajustar equipamento; ocorre uma infração; lesão ou doença; um atleta agarra o outro sem uma técnica imediata; um atleta cai ou é projetado sem continuidade; um clinch sem técnica eficaz imediata; peito-com-peito sem vantagem; luta agarrada ou no solo; dois ou mais Juízes assinalam uma pontuação; está prestes a ser, ou foi, cometida uma falta; o KANSA (supervisor de regras) intervém; um Treinador pede revisão de vídeo; ou qualquer outra razão que o Árbitro considere necessária."}]}, {"id": "art8", "title": "Artigo 8 — Pontuação", "sub": "O que pontua, os seis critérios e os limites de contacto", "sections": [{"heading": "Valores de pontuação", "text": "YUKO (1 ponto): qualquer tsuki (soco) ou uchi (golpe). WAZA-ARI (2 pontos): um pontapé chudan (nível médio). IPPON (3 pontos): um pontapé jodan (à cabeça), ou qualquer técnica pontuável sobre um adversário projetado ou caído — exceto após HIZA GAMAE (a guarda de joelhos)."}, {"heading": "Seis critérios de pontuação", "text": "Uma técnica deve evidenciar os seis: boa forma, atitude desportiva, aplicação vigorosa, zanshin (consciência), timing correto e distância correta."}, {"heading": "Regras de contacto", "text": "Os ataques JODAN são apenas de toque na pele — controlados a cerca de 5 cm nos pontapés e 2 cm nas técnicas de mão (seniores), ou 10 cm e 5 cm para cadetes e juniores. É permitido impacto CHUDAN controlado."}, {"heading": "Quando uma pontuação é inválida", "text": "Uma técnica não pontua se for executada após YAME ou WAKARETE, fora da área de competição, imediatamente seguida de uma falta, enquanto se volta as costas, ou após uma violação de regra do próprio executante."}]}, {"id": "art9", "title": "Artigo 9 — Comportamento Proibido", "sub": "As duas categorias de faltas", "sections": [{"heading": "Categoria 1 — contacto e perigo", "text": "Contacto excessivo; ataques aos braços, pernas, virilha, articulações ou peito do pé; ataques de mão aberta ao rosto; e projeções perigosas ou proibidas."}, {"heading": "Categoria 2 — conduta", "text": "Simular ou exagerar uma lesão; JOGAI (sair repetidamente da área); MUBOBI (autoexposição ao perigo); evitar o combate para negar ao adversário a oportunidade de pontuar; passividade; clinch, luta agarrada ou empurrões sem técnica imediata; agarrar com as duas mãos (exceto para apanhar uma perna que pontapeia); agarrar com uma mão sem técnica imediata; ataques descontrolados; ataques com a cabeça, joelho ou cotovelo; pontapear um adversário caído; e falar com o adversário, provocá-lo ou demonstrar descortesia."}]}, {"id": "art10", "title": "Artigo 10 — Avisos e Penalizações", "sub": "Desde chamadas informais até à desqualificação", "sections": [{"heading": "Avisos informais", "text": "TSUZUKETE — continuar a combater / mostrar mais atividade. WAKARETE — separar de um clinch ou de uma posição peito-com-peito."}, {"heading": "Penalizações oficiais (crescentes)", "text": "CHUI — um aviso; podem ser dados até três. HANSOKU CHUI — aviso de desqualificação. HANSOKU — desqualificação do combate. SHIKKAKU — desqualificação de todo o torneio."}, {"heading": "Regras das projeções", "text": "Uma projeção deve levar o ponto de pivô do adversário abaixo da altura da anca, o executante deve manter a pega durante toda a ação, e as projeções por cima do ombro e de sacrifício são proibidas."}, {"heading": "Agarrar e regras especiais", "text": "Uma mão só pode agarrar para preparar uma projeção ou técnica imediata; as duas mãos só são permitidas para apanhar uma perna que pontapeia. O MUBOBI penaliza o atleta que se expõe ao perigo. A passividade não é assinalada nos primeiros nem nos últimos 15 segundos. Evitar o combate nos últimos 15 segundos resulta em, pelo menos, HANSOKU CHUI e perda de SENSHU."}]}, {"id": "art11", "title": "Artigo 11 — Lesões", "sub": "Tempo médico, a regra dos 10 segundos e vencer por lesão", "sections": [{"heading": "Médico e tratamento", "text": "O Árbitro chama o médico de imediato. Um atleta lesionado dispõe de até 3 minutos de tempo de tratamento, e o médico autoriza se o combate pode prosseguir."}, {"heading": "A regra dos 10 segundos", "text": "Se um atleta estiver caído no chão e não se conseguir levantar em 10 segundos, é retirado de todo o kumite pelo resto do torneio. O cronometrista conta e soa uma campainha aos 10 segundos."}, {"heading": "Vencer por lesão", "text": "Um atleta que vence porque o adversário é desqualificado por uma lesão que ele causou só pode continuar com a autorização do médico, e é retirado após uma segunda vitória deste tipo."}]}, {"id": "art12", "title": "Artigo 12 — Critérios de Decisão", "sub": "Como se decidem os vencedores e se desfazem os empates", "sections": [{"heading": "Como se decide um vencedor", "text": "Por uma vantagem de 8 pontos; por mais pontos ao terminar o tempo; por SENSHU (a primeira pontuação não respondida) quando os pontos estão iguais; ou por votação HANTEI quando não há SENSHU."}, {"heading": "Desfazer um empate", "text": "Mais IPPON, depois mais WAZA-ARI, depois HANTEI. O SENSHU perde-se se o seu detentor evitar o combate nos últimos 15 segundos."}, {"heading": "Todos-contra-todos e equipas", "text": "Todos-contra-todos: 3 pontos por vitória, 1 por empate com pontuação, 0 por empate sem pontuação, resolvido por uma cascata de desempate de 9 passos. Um encontro por equipas é decidido por mais combates vencidos, depois mais pontos totais, e depois por um combate de desempate adicional."}]}];
const WKF_TERMINOLOGY=[{"cmd": "Shobu Hajime", "desc": "Start the match or bout. After announcing it, the Referee takes a step back."}, {"cmd": "Ato Shibaraku", "desc": "A little time left. An audible signal sounds 15 seconds before the end of the bout."}, {"cmd": "Yame", "desc": "Stop — an interruption or the end of the bout. The Referee makes a downward chopping motion."}, {"cmd": "Moto no Ichi", "desc": "Original position. Athletes and Referee return to their starting positions."}, {"cmd": "Tsuzukete", "desc": "Fight on. Resume fighting, or an informal order to be more active."}, {"cmd": "Tsuzukete Hajime", "desc": "Resume fighting — begin. The formal restart command."}, {"cmd": "Fukushin Shugo", "desc": "Judges called. The Referee calls the Judges to assemble."}, {"cmd": "Hantei", "desc": "Decision. Called at the end of an inconclusive bout; the Judges vote and the Referee indicates the winner."}, {"cmd": "Hikiwake", "desc": "Draw. The Referee crosses then extends the arms, palms to the front."}, {"cmd": "Aka (Ao) no Kachi", "desc": "Red (Blue) wins. The Referee raises the arm on the winner's side."}, {"cmd": "Aka (Ao) Ippon", "desc": "Red (Blue) scores three points. Arm raised at 45 degrees on the scorer's side."}, {"cmd": "Aka (Ao) Waza-Ari", "desc": "Red (Blue) scores two points. Arm extended at shoulder level on the scorer's side."}, {"cmd": "Aka (Ao) Yuko", "desc": "Red (Blue) scores one point. Arm extended downward at 45 degrees on the scorer's side."}, {"cmd": "Chui", "desc": "Warning. The offense signal followed by 1\u20133 fingers for the first, second or third warning."}, {"cmd": "Hansoku-Chui", "desc": "Warning of disqualification. The offense signal followed by one finger pointed at the offender's belt."}, {"cmd": "Hansoku", "desc": "Disqualification. The Referee points to the offender's face and announces a win for the opponent."}, {"cmd": "Jogai", "desc": "Exit from the competition area not caused by the opponent. Index finger points to the offender's side."}, {"cmd": "Senshu", "desc": "First unopposed point advantage. The Referee calls AKA (AO) SENSHU with a bent arm, palm to their own face."}, {"cmd": "Shikkaku", "desc": "Disqualification from the tournament. Points to the offender's face, then away from the area."}, {"cmd": "Torimasen", "desc": "Cancellation. A decision is annulled; the Referee crosses the hands in a downward movement."}, {"cmd": "Kiken", "desc": "Renunciation. The Referee points down at 45 degrees toward the withdrawing athlete's side."}, {"cmd": "Mubobi", "desc": "Self-endangerment. The Referee touches the face, then moves the hand edge back and forth."}, {"cmd": "Wakarete", "desc": "Separate. Order to break from a clinch or chest-to-chest; athletes halt until Tsuzukete."}];
const WKF_TERMINOLOGY_PT=[{"cmd": "Shobu Hajime", "desc": "Iniciar o encontro ou combate. Após anunciá-lo, o Árbitro dá um passo atrás."}, {"cmd": "Ato Shibaraku", "desc": "Resta pouco tempo. Soa um sinal sonoro 15 segundos antes do fim do combate."}, {"cmd": "Yame", "desc": "Parar — uma interrupção ou o fim do combate. O Árbitro faz um movimento descendente de corte."}, {"cmd": "Moto no Ichi", "desc": "Posição original. Atletas e Árbitro regressam às suas posições iniciais."}, {"cmd": "Tsuzukete", "desc": "Continuar a combater. Retomar o combate, ou ordem informal para ser mais ativo."}, {"cmd": "Tsuzukete Hajime", "desc": "Retomar o combate — começar. A ordem formal de recomeço."}, {"cmd": "Fukushin Shugo", "desc": "Juízes chamados. O Árbitro chama os Juízes para se reunirem."}, {"cmd": "Hantei", "desc": "Decisão. Chamada no fim de um combate inconclusivo; os Juízes votam e o Árbitro indica o vencedor."}, {"cmd": "Hikiwake", "desc": "Empate. O Árbitro cruza e depois estende os braços, com as palmas para a frente."}, {"cmd": "Aka (Ao) no Kachi", "desc": "Vermelho (Azul) vence. O Árbitro levanta o braço do lado do vencedor."}, {"cmd": "Aka (Ao) Ippon", "desc": "Vermelho (Azul) marca três pontos. Braço levantado a 45 graus do lado de quem pontuou."}, {"cmd": "Aka (Ao) Waza-Ari", "desc": "Vermelho (Azul) marca dois pontos. Braço estendido à altura do ombro do lado de quem pontuou."}, {"cmd": "Aka (Ao) Yuko", "desc": "Vermelho (Azul) marca um ponto. Braço estendido para baixo a 45 graus do lado de quem pontuou."}, {"cmd": "Chui", "desc": "Aviso. O sinal de infração seguido de 1 a 3 dedos para o primeiro, segundo ou terceiro aviso."}, {"cmd": "Hansoku-Chui", "desc": "Aviso de desqualificação. O sinal de infração seguido de um dedo apontado ao cinto do infrator."}, {"cmd": "Hansoku", "desc": "Desqualificação. O Árbitro aponta ao rosto do infrator e anuncia a vitória do adversário."}, {"cmd": "Jogai", "desc": "Saída da área de competição não provocada pelo adversário. O indicador aponta para o lado do infrator."}, {"cmd": "Senshu", "desc": "Vantagem do primeiro ponto não respondido. O Árbitro chama AKA (AO) SENSHU com o braço dobrado, palma virada ao próprio rosto."}, {"cmd": "Shikkaku", "desc": "Desqualificação do torneio. Aponta ao rosto do infrator e depois para fora da área."}, {"cmd": "Torimasen", "desc": "Anulação. Uma decisão é anulada; o Árbitro cruza as mãos num movimento descendente."}, {"cmd": "Kiken", "desc": "Renúncia. O Árbitro aponta para baixo a 45 graus na direção do lado do atleta que desiste."}, {"cmd": "Mubobi", "desc": "Autoexposição ao perigo. O Árbitro toca no rosto e depois move o gume da mão para a frente e para trás."}, {"cmd": "Wakarete", "desc": "Separar. Ordem para separar de um clinch ou posição peito-com-peito; os atletas param até ao Tsuzukete."}];
const WKF_CATEGORIES=[{"group": "Senior (18+ years)", "male": ["-60 kg", "-67 kg", "-75 kg", "-84 kg", "+84 kg"], "female": ["-50 kg", "-55 kg", "-61 kg", "-68 kg", "+68 kg"]}, {"group": "U21 (18 to <21 years)", "male": ["-60 kg", "-67 kg", "-75 kg", "-84 kg", "+84 kg"], "female": ["-50 kg", "-55 kg", "-61 kg", "-68 kg", "+68 kg"]}, {"group": "Junior (16 to <18 years)", "male": ["-55 kg", "-61 kg", "-68 kg", "-76 kg", "+76 kg"], "female": ["-48 kg", "-53 kg", "-59 kg", "-66 kg", "+66 kg"]}, {"group": "Cadet (14 to <16 years)", "male": ["-52 kg", "-57 kg", "-63 kg", "-70 kg", "+70 kg"], "female": ["-47 kg", "-54 kg", "-61 kg", "+61 kg"]}, {"group": "U14 (12 to <14 years)", "male": ["-40 kg", "-45 kg", "-50 kg", "-55 kg", "+55 kg"], "female": ["-42 kg", "-47 kg", "-52 kg", "+52 kg"]}];
const WKF_CATEGORIES_PT=[{"group": "Sénior (18+ anos)", "male": ["-60 kg", "-67 kg", "-75 kg", "-84 kg", "+84 kg"], "female": ["-50 kg", "-55 kg", "-61 kg", "-68 kg", "+68 kg"]}, {"group": "Sub-21 (18 a <21 anos)", "male": ["-60 kg", "-67 kg", "-75 kg", "-84 kg", "+84 kg"], "female": ["-50 kg", "-55 kg", "-61 kg", "-68 kg", "+68 kg"]}, {"group": "Júnior (16 a <18 anos)", "male": ["-55 kg", "-61 kg", "-68 kg", "-76 kg", "+76 kg"], "female": ["-48 kg", "-53 kg", "-59 kg", "-66 kg", "+66 kg"]}, {"group": "Cadete (14 a <16 anos)", "male": ["-52 kg", "-57 kg", "-63 kg", "-70 kg", "+70 kg"], "female": ["-47 kg", "-54 kg", "-61 kg", "+61 kg"]}, {"group": "Sub-14 (12 a <14 anos)", "male": ["-40 kg", "-45 kg", "-50 kg", "-55 kg", "+55 kg"], "female": ["-42 kg", "-47 kg", "-52 kg", "+52 kg"]}];
const WKF_GESTURES=[{"section": "Starting & Stopping the Bout", "items": [{"key": "shomen_ni_rei_1_3", "label": "SHOMEN NI REI (1/3)"}, {"key": "shomen_ni_rei_2_3", "label": "SHOMEN NI REI (2/3)"}, {"key": "shomen_ni_rei_3_3", "label": "SHOMEN NI REI (3/3)"}, {"key": "otagai_ni_rei_1_3", "label": "OTAGAI NI REI (1/3)"}, {"key": "otagai_ni_rei_2_3", "label": "OTAGAI NI REI (2/3)"}, {"key": "otagai_ni_rei_3_3", "label": "OTAGAI NI REI (3/3)"}, {"key": "shobu_hajime", "label": "SHOBU HAJIME"}, {"key": "moto_no_ichi", "label": "MOTO NO ICHI"}, {"key": "yame_1_2", "label": "YAME (1/2)"}, {"key": "yame_2_2", "label": "YAME (2/2)"}]}, {"section": "Awarding Points", "items": [{"key": "yuko_2_2", "label": "YUKO (2/2)"}, {"key": "yuko_1_2", "label": "YUKO (1/2)"}, {"key": "waza_ari_1_2", "label": "WAZA ARI (1/2)"}, {"key": "waza_ari_2_2", "label": "WAZA ARI (2/2)"}, {"key": "ippon_1_2", "label": "IPPON (1/2)"}, {"key": "ippon_2_2", "label": "IPPON (2/2)"}, {"key": "senshu", "label": "SENSHU"}, {"key": "torimasen_1_2_cancellation", "label": "TORIMASEN (1/2) CANCELLATION"}, {"key": "torimasen_2_2_cancellation", "label": "TORIMASEN (2/2) CANCELLATION"}]}, {"section": "Warnings & Fouls", "items": [{"key": "tsuzukete_1_2", "label": "TSUZUKETE (1/2)"}, {"key": "wakarete_1_2", "label": "WAKARETE (1/2)"}, {"key": "wakarete_2_2", "label": "WAKARETE (2/2)"}, {"key": "tsuzukete_2_2", "label": "TSUZUKETE (2/2)"}, {"key": "passivity_1_2", "label": "PASSIVITY (1/2)"}, {"key": "passivity_2_2", "label": "PASSIVITY (2/2)"}, {"key": "hard_contact_or_dangerous", "label": "HARD CONTACT OR DANGEROUS"}, {"key": "throws", "label": "THROWS"}, {"key": "exaggerating_injury", "label": "EXAGGERATING INJURY"}]}, {"section": "Prohibited Behaviour", "items": [{"key": "mubobi", "label": "MUBOBI"}, {"key": "avoiding_combat", "label": "AVOIDING COMBAT"}, {"key": "pushing", "label": "PUSHING"}, {"key": "grabbing", "label": "GRABBING"}, {"key": "uncontrolled_attack", "label": "UNCONTROLLED ATTACK"}, {"key": "simulated_attack_elbow", "label": "SIMULATED ATTACK (ELBOW)"}, {"key": "simulated_attack_head", "label": "SIMULATED ATTACK (HEAD)"}, {"key": "simulated_attack_knee", "label": "SIMULATED ATTACK (KNEE)"}, {"key": "goading_or_talking", "label": "GOADING OR TALKING"}, {"key": "chui_1", "label": "CHUI # 1"}, {"key": "chui_2", "label": "CHUI # 2"}, {"key": "chui_3", "label": "CHUI # 3"}, {"key": "hansoku_chui_1_2", "label": "HANSOKU CHUI (1/2)"}, {"key": "hansoku_chui_2_2", "label": "HANSOKU CHUI (2/2)"}]}, {"section": "Decisions & Penalties", "items": [{"key": "fukushin_shugo_1_2", "label": "FUKUSHIN SHUGO (1/2)"}, {"key": "fukushin_shugo_2_2", "label": "FUKUSHIN SHUGO (2/2)"}, {"key": "aka_ao_kiken", "label": "AKA (AO) KIKEN"}, {"key": "hantei", "label": "HANTEI"}, {"key": "hansoku_1_2", "label": "HANSOKU (1/2)"}, {"key": "hansoku_2_2", "label": "HANSOKU (2/2)"}, {"key": "shikkaku_1_3", "label": "SHIKKAKU (1/3)"}, {"key": "shikkaku_2_3", "label": "SHIKKAKU (2/3)"}, {"key": "shikkaku_3_3", "label": "SHIKKAKU (3/3)"}, {"key": "hikiwake_1_2", "label": "HIKIWAKE (1/2)"}, {"key": "hikiwake_2_2", "label": "HIKIWAKE (2/2)"}, {"key": "aka_ao_no_kachi_1_2", "label": "AKA/AO NO KACHI (1/2)"}, {"key": "aka_ao_no_kachi_2_2", "label": "AKA/AO NO KACHI (2/2)"}]}, {"section": "Video Review & Flag Signals", "items": [{"key": "video_review_1_4", "label": "VIDEO REVIEW (1/4)"}, {"key": "video_review_3_4", "label": "VIDEO REVIEW (3/4)"}, {"key": "video_review_2_4", "label": "VIDEO REVIEW (2/4)"}, {"key": "video_review_4_4", "label": "VIDEO REVIEW (4/4)"}, {"key": "mienai", "label": "MIENAI"}, {"key": "sitting_position", "label": "SITTING POSITION"}, {"key": "yuko", "label": "YUKO"}, {"key": "waza_ari", "label": "WAZA ARI"}, {"key": "ippon", "label": "IPPON"}]}];

function WkfRulesView({onNav,onMenu,onHome}){
  const card={width:"100%",background:"linear-gradient(160deg, rgba(255,25,67,0.03) 0%, #131316 40%, var(--code-bg) 100%)",border:"1px solid rgba(255,255,255,0.04)",borderRadius:14,padding:"var(--sp-5)",cursor:"pointer",textAlign:"left",display:"flex",flexDirection:"column",gap:"0.25rem"};
  return <PageShell title={tL("WKF Competition Rules")} subtitle={tL("Kumite — Version 2026.01")} accent="var(--accent-aqua)" onMenu={onMenu} onHome={onHome}>
    <p style={{color:"var(--text-muted)",fontSize:"var(--text-base)",lineHeight:1.7,margin:"0.4rem 0 0.9rem"}}>{tL("Athlete-friendly summaries of the WKF kumite rules that govern sport-kumite competition: bout duration, scoring, prohibited behaviour, penalties, injuries and how winners are decided. Tap an article for the detail.")}</p>
    <div className="lvgrid">
      {((LANG==='pt'&&typeof WKF_RULES_PT!=='undefined')?WKF_RULES_PT:WKF_RULES).map(r=><button key={r.id} style={card} onClick={()=>onNav({type:"wkfRuleDetail",id:r.id})}>
        <span style={{fontWeight:700,fontSize:"var(--text-md)",color:"var(--text-primary)",lineHeight:1.3}}>{r.title}</span>
        <span style={{fontSize:"var(--text-sm)",color:"var(--text-muted)",lineHeight:1.4}}>{r.sub}</span>
      </button>)}
      <button style={{...card}} onClick={()=>onNav({type:"wkfRuleDetail",id:"terminology"})}>
        <span style={{fontWeight:700,fontSize:"var(--text-md)",color:"var(--text-primary)"}}>{tL("Referee Terminology")}</span>
        <span style={{fontSize:"var(--text-sm)",color:"var(--text-muted)"}}>{tL("Appendix 1 — the referee commands and what each means")}</span>
      </button>
      <button style={{...card}} onClick={()=>onNav({type:"wkfRuleDetail",id:"categories"})}>
        <span style={{fontWeight:700,fontSize:"var(--text-md)",color:"var(--text-primary)"}}>{tL("Categories & Weight Divisions")}</span>
        <span style={{fontSize:"var(--text-sm)",color:"var(--text-muted)"}}>{tL("Appendix 3 — age groups and weight classes")}</span>
      </button>
      <button style={{...card}} onClick={()=>onNav({type:"wkfGestures"})}>
        <span style={{fontWeight:700,fontSize:"var(--text-md)",color:"var(--text-primary)"}}>{tL("Referee Signals")}</span>
        <span style={{fontSize:"var(--text-sm)",color:"var(--text-muted)"}}>{tL("Appendix 2 — 64 gesture & flag-signal illustrations")}</span>
      </button>
    </div>
    <button onClick={()=>onNav({type:"glossary"})} style={{width:"100%",marginTop:"0.8rem",background:"linear-gradient(160deg, rgba(255,25,67,0.03) 0%, #131316 40%, var(--code-bg) 100%)",border:"1px dashed var(--border-active)",borderRadius:14,padding:"var(--sp-5)",cursor:"pointer",textAlign:"left",color:"var(--text-secondary)",fontSize:"var(--text-base)",fontFamily:"'DM Sans',sans-serif"}}>Many of these terms also appear in the <strong style={{color:"var(--accent-orange)"}}>Japanese Glossary</strong> &rarr;</button>
    <div className="content-card" style={{textAlign:"center",marginTop:"var(--sp-5)",padding:"0.6rem"}}>
      <p style={{fontSize:"var(--text-sm)",color:monoLight,fontFamily:mono,fontWeight:500}}>WKF Kumite Competition Rules, Version 2026.01, World Karate Federation</p>
    </div>
  </PageShell>;
}

function WkfRuleDetailView({id,onNav,onMenu,onHome}){
  if(id==="terminology"){
    return <PageShell title={tL("Referee Terminology")} subtitle={tL("Appendix 1 — the language of the tatami")} accent="var(--accent-gold)" onMenu={onMenu} onHome={onHome}>
      <div className="lvgrid3" style={{marginTop:"0.6rem"}}>{((LANG==='pt'&&typeof WKF_TERMINOLOGY_PT!=='undefined')?WKF_TERMINOLOGY_PT:WKF_TERMINOLOGY).map((t,i)=><div key={i} className="content-card" style={{padding:"var(--sp-5)"}}>
        <div style={{fontWeight:700,fontSize:"var(--text-md)",color:"var(--accent-gold)",fontFamily:mono}}>{t.cmd}</div>
        <p style={{fontSize:"var(--text-base)",color:"var(--text-secondary)",lineHeight:1.6,marginTop:"0.25rem"}}>{t.desc}</p>
      </div>)}</div>
      <button onClick={()=>onNav({type:"glossary"})} style={{width:"100%",marginTop:"0.8rem",background:"linear-gradient(160deg, rgba(255,25,67,0.03) 0%, #131316 40%, var(--code-bg) 100%)",border:"1px dashed var(--border-active)",borderRadius:14,padding:"var(--sp-5)",cursor:"pointer",textAlign:"left",color:"var(--text-secondary)",fontSize:"var(--text-base)",fontFamily:"'DM Sans',sans-serif"}}>See the full <strong style={{color:"var(--accent-orange)"}}>Japanese Glossary</strong> for stances, techniques and more &rarr;</button>
    </PageShell>;
  }
  if(id==="categories"){
    return <PageShell title={tL("Categories & Weight Divisions")} subtitle={tL("Appendix 3 — age groups and weight classes")} accent="var(--accent-orange)" onMenu={onMenu} onHome={onHome}>
      <div className="lvgrid" style={{marginTop:"0.6rem"}}>{((LANG==='pt'&&typeof WKF_CATEGORIES_PT!=='undefined')?WKF_CATEGORIES_PT:WKF_CATEGORIES).map((c,i)=><div key={i} className="content-card" style={{padding:"var(--sp-5)"}}>
        <div style={{fontWeight:700,fontSize:"var(--text-md)",color:"var(--text-primary)",marginBottom:"var(--sp-4)"}}>{c.group}</div>
        <div style={{display:"flex",gap:"var(--sp-5)"}}>
          <div style={{flex:1}}>
            <div style={{fontFamily:mono,fontSize:"var(--text-xs)",color:"var(--accent-blue)",fontWeight:700,letterSpacing:"0.05em",marginBottom:"0.45rem"}}>{tL("MALE")}</div>
            {c.male.map((w,k)=><div key={k} style={{fontSize:"var(--text-base)",color:"var(--text-secondary)",padding:"0.12rem 0"}}>{w}</div>)}
          </div>
          <div style={{flex:1}}>
            <div style={{fontFamily:mono,fontSize:"var(--text-xs)",color:"var(--accent-red)",fontWeight:700,letterSpacing:"0.05em",marginBottom:"0.45rem"}}>{tL("FEMALE")}</div>
            {c.female.map((w,k)=><div key={k} style={{fontSize:"var(--text-base)",color:"var(--text-secondary)",padding:"0.12rem 0"}}>{w}</div>)}
          </div>
        </div>
      </div>)}</div>
    </PageShell>;
  }
  const r=((LANG==='pt'&&typeof WKF_RULES_PT!=='undefined')?WKF_RULES_PT:WKF_RULES).find(x=>x.id===id);
  if(!r) return <PageShell title={tL("Not Found")} onMenu={onMenu} onHome={onHome}><p style={{color:"var(--text-muted)"}}>{tL("Rule not found.")}</p></PageShell>;
  return <PageShell title={r.title} subtitle={r.sub} accent="var(--accent-aqua)" onMenu={onMenu} onHome={onHome}>
    {r.sections.map((s,i)=><div key={i} className="content-card" style={{padding:"var(--sp-5)",marginTop:"0.7rem"}}>
      <div style={{fontFamily:mono,fontSize:"var(--text-sm)",fontWeight:700,color:"var(--accent-aqua)",letterSpacing:"0.04em",textTransform:"uppercase",marginBottom:"0.45rem"}}>{s.heading}</div>
      <p style={{fontSize:"var(--text-base)",color:"var(--text-secondary)",lineHeight:1.7}}>{s.text}</p>
    </div>)}
    <div className="content-card" style={{textAlign:"center",marginTop:"var(--sp-5)",padding:"0.6rem"}}>
      <p style={{fontSize:"var(--text-sm)",color:monoLight,fontFamily:mono,fontWeight:500}}>WKF Kumite Competition Rules, Version 2026.01, World Karate Federation</p>
    </div>
  </PageShell>;
}

function WkfGesturesView({onMenu,onHome}){
  return <PageShell title={tL("Referee Signals")} subtitle={tL("Appendix 2 — gestures & flag signals (2026.01)")} accent="var(--accent-purple)" onMenu={onMenu} onHome={onHome}>
    <p style={{color:"var(--text-muted)",fontSize:"var(--text-base)",lineHeight:1.7,margin:"0.4rem 0 0.6rem"}}>{tL("The hand gestures and flag signals a referee uses on the tatami, as illustrated in the WKF rule book. Multi-part signals are shown as numbered steps.")}</p>
    {WKF_GESTURES.map((sec,si)=><div key={si} style={{marginTop:si===0?"0.6rem":"1.3rem"}}>
      <div style={{display:"flex",alignItems:"center",gap:"var(--sp-3)",marginBottom:"0.6rem"}}><span style={{fontFamily:mono,fontSize:"var(--text-sm)",color:"var(--accent-purple)",fontWeight:700,letterSpacing:"0.04em",textTransform:"uppercase"}}>{sec.section}</span><div style={{flex:1,height:1,background:"var(--border)"}}></div></div>
      <div className="wkfg">{sec.items.map((it,i)=><figure key={i} className="content-card" style={{margin:0,padding:"var(--sp-3)",display:"flex",flexDirection:"column",alignItems:"center"}}>
        <img className="wkfimg" {...WKF_IMAGES[it.key]} alt={it.label} style={{width:"100%",maxWidth:130,height:120,objectFit:"contain",background:"white",display:"block"}} />
        <figcaption style={{fontFamily:mono,fontWeight:500,fontSize:"var(--text-xs)",color:monoLight,textAlign:"center",marginTop:"0.4rem",lineHeight:1.3}}>{it.label}</figcaption>
      </figure>)}</div>
    </div>)}
    <div className="content-card" style={{padding:"var(--sp-5)",marginTop:"1.1rem"}}>
      <p style={{fontSize:"var(--text-sm)",color:"var(--text-muted)",lineHeight:1.6}}>{tL("Note: the source rule book lists FEIGNING INJURY and JOGAI as gestures but prints no illustration for them.")}</p>
    </div>
    <div className="content-card" style={{textAlign:"center",marginTop:"var(--sp-5)",padding:"0.6rem"}}>
      <p style={{fontSize:"var(--text-sm)",color:monoLight,fontFamily:mono,fontWeight:500}}>WKF Kumite Competition Rules, Version 2026.01, World Karate Federation</p>
    </div>
  </PageShell>;
}

/* --- Hash routing (v46) --- */
function encSeg(s){try{return encodeURIComponent(s==null?"":String(s)).replace(/%20/g,"+");}catch(e){return "";}}
function decSeg(s){try{return decodeURIComponent(String(s).replace(/\+/g,"%20"));}catch(e){return s;}}
function viewToHash(v){
  if(!v||!v.type) return "#/";
  switch(v.type){
    case "home": return "#/";
    case "category": return "#/category/"+encSeg(v.name);
    case "search": return "#/search/"+encSeg(v.query||"");
    case "syllabus": return "#/syllabus";
    case "exams": return "#/exams";
    case "exam": return "#/exam/"+encSeg(v.grade);
    case "kata": return "#/kata";
    case "kataDetail": return "#/kata/"+encSeg(v.id);
    case "kihon": return "#/kihon";
    case "kihonSection": return "#/kihon/"+encSeg(v.id);
    case "kumiteForms": return "#/kumite-forms";
    case "kumiteFormDetail": return "#/kumite-forms/"+encSeg(v.groupKey)+"/"+encSeg(v.id);
    case "weapons": return "#/weapons";
    case "weaponDetail": return "#/weapons/"+encSeg(v.weaponGroup)+"/"+encSeg(v.id);
    case "history": return "#/history";
    case "historyDetail": return "#/history/"+encSeg(v.id);
    case "principles": return "#/principles";
    case "principleDetail": return "#/principles/"+encSeg(v.id);
    case "glossary": return "#/glossary";
    case "credits": return "#/credits";
    case "strengthMobility": return "#/strength-mobility";
    case "sportKumite": return "#/sport-kumite";
    case "sportKumiteSessions": return "#/sport-kumite/sessions";
    case "kumiteDrills": return "#/sport-kumite/drills";
    case "strengthLibrary": return "#/strength-mobility/strength";
    case "mobilityLibrary": return "#/strength-mobility/mobility";
    case "warmupLibrary": return "#/strength-mobility/warmup";
    case "wkfRules": return "#/wkf-rules";
    case "wkfRuleDetail": return "#/wkf-rules/"+encSeg(v.id);
    case "wkfGestures": return "#/wkf-gestures";
    default: return "#/";
  }
}
function hashToView(hash){
  var h=(hash||"").replace(/^#/,"").replace(/^\//,"");
  if(!h) return {type:"home"};
  var parts=h.split("/").map(decSeg);
  var p0=parts[0], p1=parts[1], p2=parts[2];
  switch(p0){
    case "category": return p1!==undefined?{type:"category",name:p1}:{type:"home"};
    case "search": return {type:"search",query:p1!==undefined?p1:""};
    case "syllabus": return {type:"syllabus"};
    case "exams": return {type:"exams"};
    case "exam": return p1!==undefined?{type:"exam",grade:p1}:{type:"exams"};
    case "kata": return p1!==undefined?{type:"kataDetail",id:p1}:{type:"kata"};
    case "kihon": return p1!==undefined?{type:"kihonSection",id:p1}:{type:"kihon"};
    case "kumite-forms": return (p1!==undefined&&p2!==undefined)?{type:"kumiteFormDetail",groupKey:p1,id:p2}:{type:"kumiteForms"};
    case "weapons": return (p1!==undefined&&p2!==undefined)?{type:"weaponDetail",weaponGroup:p1,id:p2}:{type:"weapons"};
    case "history": return p1!==undefined?{type:"historyDetail",id:p1}:{type:"history"};
    case "principles": return p1!==undefined?{type:"principleDetail",id:p1}:{type:"principles"};
    case "glossary": return {type:"glossary"};
    case "credits": return {type:"credits"};
    case "library": return {type:"strengthMobility"};
    case "sport-kumite": return p1==="sessions"?{type:"sportKumiteSessions"}:(p1==="drills"?{type:"kumiteDrills"}:{type:"sportKumite"});
    case "strength-mobility": return p1==="strength"?{type:"strengthLibrary"}:(p1==="mobility"?{type:"mobilityLibrary"}:(p1==="warmup"?{type:"warmupLibrary"}:{type:"strengthMobility"}));
    case "wkf-rules": return p1!==undefined?{type:"wkfRuleDetail",id:p1}:{type:"wkfRules"};
    case "wkf-gestures": return {type:"wkfGestures"};
    default: return {type:"home"};
  }
}

function App(){
  const [view,setView]=useState(()=>hashToView(window.location.hash));const [drawer,setDrawer]=useState(false);const [,setLangTick]=useState(0);
  const vt=useCallback((fn)=>{if(!document.startViewTransition||window.matchMedia('(prefers-reduced-motion: reduce)').matches){fn();return;}document.documentElement.classList.add('vt');let t;try{t=document.startViewTransition(()=>{ReactDOM.flushSync(fn);});}catch(e){document.documentElement.classList.remove('vt');fn();return;}t.finished.finally(()=>document.documentElement.classList.remove('vt'));},[]);const go=useCallback((v)=>{vt(()=>{setView(v);window.history.pushState(null,"",viewToHash(v));window.scrollTo(0,0);});},[vt]);
  const navTo=useCallback((v)=>{vt(()=>{setView(v);window.history.pushState(null,"",viewToHash(v));window.scrollTo(0,0);});},[vt]);
  const menu=useCallback(()=>setDrawer(true),[]);
  const home=useCallback(()=>{vt(()=>{const v={type:"home"};setView(v);window.history.pushState(null,"",viewToHash(v));window.scrollTo(0,0);});},[vt]);
  useSwipeBack(()=>window.history.back(), view.type!=="home");
  useEffect(()=>{const onHash=()=>{vt(()=>{setView(hashToView(window.location.hash));window.scrollTo(0,0);});};window.addEventListener("hashchange",onHash);return()=>window.removeEventListener("hashchange",onHash);},[vt]);useEffect(()=>{const onLang=()=>setLangTick(x=>x+1);window.addEventListener("langchange",onLang);return()=>window.removeEventListener("langchange",onLang);},[]);
  useEffect(()=>{const ACC={home:"red",kata:"red",kataDetail:"red",kihon:"red",kihonSection:"red",kumiteForms:"red",kumiteFormDetail:"red",sportKumite:"red",sportKumiteSessions:"red",kumiteDrills:"red",wkfRules:"red",wkfRuleDetail:"red",wkfGestures:"red",exams:"red",exam:"red",syllabus:"red",credits:"red",strengthMobility:"teal",strengthLibrary:"teal",mobilityLibrary:"teal",warmupLibrary:"teal",library:"teal",category:"teal",search:"teal",glossary:"teal",history:"gold",historyDetail:"gold",principles:"gold",principleDetail:"gold",weapons:"gold",weaponDetail:"gold"};const KJ={kata:"型",kataDetail:"型",kihon:"基本",kihonSection:"基本",kumiteForms:"組手",kumiteFormDetail:"組手",weapons:"武",weaponDetail:"武",strengthMobility:"体",strengthLibrary:"体",mobilityLibrary:"体",warmupLibrary:"体",library:"体",sportKumite:"試合",sportKumiteSessions:"試合",kumiteDrills:"試合",wkfRules:"試合",wkfRuleDetail:"試合",wkfGestures:"試合",history:"歴史",historyDetail:"歴史",principles:"道",principleDetail:"道",glossary:"語",exams:"段",exam:"段",syllabus:"段",credits:"礼",category:"技",search:"技"};const d=document.documentElement;d.setAttribute("data-accent",ACC[view.type]||"red");if(KJ[view.type])d.setAttribute("data-kanji",KJ[view.type]);else d.removeAttribute("data-kanji");},[view]);const mp={onMenu:menu,onHome:home};
  return <>
    <BackgroundFX/>
    <NavDrawer open={drawer} onClose={()=>setDrawer(false)} onNav={navTo} />
    <div className="view-fade" key={view.type}>
    {view.type==="home"&&<Home onNav={v=>go(v)} onMenu={menu} />}
    {view.type==="category"&&<CategoryView name={view.name} {...mp} />}
    {view.type==="search"&&<SearchView query={view.query} {...mp} />}
    {view.type==="syllabus"&&<SyllabusView onNav={v=>go(v)} {...mp} />}
    {view.type==="exams"&&<ExamListView onSelectGrade={g=>go({type:"exam",grade:g})} onNav={v=>go(v)} {...mp} />}
    {view.type==="exam"&&<ExamDetailView grade={view.grade} onNav={v=>go(v)} {...mp} />}
    {view.type==="kata"&&<KataListView onNav={v=>go(v)} {...mp} />}
    {view.type==="kataDetail"&&<KataDetailView id={view.id} {...mp} />}
    {view.type==="kihon"&&<KihonView onNav={v=>go(v)} {...mp} />}
    {view.type==="kihonSection"&&<KihonSectionView id={view.id} {...mp} />}
    {view.type==="kumiteForms"&&<KumiteFormsView onNav={v=>go(v)} {...mp} />}
    {view.type==="kumiteFormDetail"&&<KumiteFormDetailView groupKey={view.groupKey} id={view.id} {...mp} />}
    {view.type==="weapons"&&<WeaponsView onNav={v=>go(v)} {...mp} />}
    {view.type==="weaponDetail"&&<WeaponDetailView weaponGroup={view.weaponGroup} id={view.id} {...mp} />}
    {view.type==="history"&&<HistoryView onNav={v=>go(v)} {...mp} />}
    {view.type==="historyDetail"&&<HistoryDetailView id={view.id} {...mp} />}
    {view.type==="principles"&&<PrinciplesView onNav={v=>go(v)} {...mp} />}
    {view.type==="principleDetail"&&<PrincipleDetailView id={view.id} {...mp} />}
    {view.type==="glossary"&&<GlossaryView {...mp} />}
    {view.type==="credits"&&<CreditsView {...mp} />}
    {view.type==="strengthMobility"&&<StrengthMobilityPage onNav={v=>go(v)} {...mp} />}
    {view.type==="sportKumite"&&<SportKumiteHub onNav={v=>go(v)} {...mp} />}
    {view.type==="sportKumiteSessions"&&<SportKumiteSessionsView onNav={v=>go(v)} {...mp} />}
    {view.type==="kumiteDrills"&&<KumiteDrillsLibrary onNav={v=>go(v)} {...mp} />}
    {view.type==="strengthLibrary"&&<StrengthLibrary {...mp} />}
    {view.type==="mobilityLibrary"&&<MobilityLibrary {...mp} />}
    {view.type==="warmupLibrary"&&<WarmupLibrary {...mp} />}
    {view.type==="wkfRules"&&<WkfRulesView onNav={v=>go(v)} {...mp} />}
    {view.type==="wkfRuleDetail"&&<WkfRuleDetailView id={view.id} onNav={v=>go(v)} {...mp} />}
    {view.type==="wkfGestures"&&<WkfGesturesView {...mp} />}
    </div>
  </>
}

ReactDOM.createRoot(document.getElementById("root")).render(<App/>);
