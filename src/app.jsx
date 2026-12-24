// The screens, line for line as they were in the page (v75).
// Each name of content/ must be in this list: a name that is not there makes the page English in Portuguese, with no error (tests/names.test.mjs looks).
import React from 'react';
import ReactDOM from 'react-dom';
import { marked } from 'marked';
import {
  EX, EX_PT, SYL, SYL_PT, EXAMS, EXAMS_PT, KATA_INTRO, KATA_INTRO_PT, KIHON_SECTIONS, KIHON_SECTIONS_PT, KUMITE_FORMS, KUMITE_FORMS_PT, WEAPONS_DATA,
  WEAPONS_DATA_PT, HISTORY_PAGES, HISTORY_PAGES_PT, HISTORY_C, HISTORY_C_PT, PRINCIPLES_PAGES, PRINCIPLES_PAGES_PT, PRINCIPLES_C, PRINCIPLES_C_PT,
  CREDITS_C, CREDITS_C_PT, CREDITS_INTRO, CREDITS_INTRO_PT, CREDITS_LINEAGE, CREDITS_LINEAGE_PT, ACK_INTRO, ACK_INTRO_PT, SK_DRILLS, SK_DRILLS_PT,
  SK_RI, SK_RI_PT, GLOSSARY, GLOSSARY_PT, WKF_RULES, WKF_RULES_PT, WKF_TERMINOLOGY, WKF_TERMINOLOGY_PT, WKF_CATEGORIES, WKF_CATEGORIES_PT, LABELS_PT,
  KUMITE_DRILLS, STRENGTH_MOBILITY, WARMUP_DATA, KUMITE_SESSIONS, KATA, UI, WKF_GESTURES, KATA_VIDEOS, KUMITE_VIDEOS,
} from './content/index.js';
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
function tL(s){return (LANG==='pt'&&LABELS_PT&&LABELS_PT[s])?LABELS_PT[s]:s;}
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
        <button onClick={function(){setTag(null);}} style={{fontSize:"var(--text-sm)",fontFamily:mono,padding:"3px 9px",borderRadius:12,border:"1px solid var(--accent-red)",background:"var(--accent-red)",color:"var(--bg)",fontWeight:700,cursor:"pointer"}}>{tag} ✕</button>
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
      const intro = (LANG==='pt' && typeof KATA_INTRO_PT!=='undefined') ? KATA_INTRO_PT : KATA_INTRO;
      return <div className="content-card" style={{padding:"var(--sp-5)",marginTop:"var(--sp-3)",marginBottom:"var(--sp-5)"}}>{intro.split("\n\n").map((p,i)=>{if(p.startsWith("## ")) return <h3 key={i} style={{color:"var(--text-primary)",fontSize:"var(--text-lg)",fontWeight:700,marginTop:i===0?"0":"1.2rem",marginBottom:"var(--sp-3)",letterSpacing:"-0.01em"}}>{p.slice(3)}</h3>; return <p key={i} style={{color:"var(--text-secondary)",fontSize:"var(--text-md)",lineHeight:1.7,marginBottom:"0.6rem"}}>{p}</p>;})}</div>;
    })()}
    <h3 style={{fontSize:"var(--text-md)",color:"var(--accent-orange)",fontWeight:700,marginBottom:"var(--sp-4)",marginTop:"var(--sp-3)"}}>{LANG==='pt'?'Série Pinan (B\u00e1sica)':'Pinan Series (Basic)'}</h3><div className="lvgrid">{renderKata(pinan)}</div>
    <h3 style={{fontSize:"var(--text-md)",color:"var(--accent-orange)",fontWeight:700,marginBottom:"var(--sp-4)",marginTop:"1.2rem"}}>{LANG==='pt'?'Kata Avan\u00e7ados':'Advanced Kata'}</h3><div className="lvgrid">{renderKata(adv)}</div>
  </PageShell>
}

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
  const C=(LANG==='pt'&&typeof HISTORY_C_PT!=='undefined')?HISTORY_C_PT:HISTORY_C;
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
  const C=(LANG==='pt'&&typeof PRINCIPLES_C_PT!=='undefined')?PRINCIPLES_C_PT:PRINCIPLES_C;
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
  const C=(LANG==='pt'&&typeof CREDITS_C_PT!=='undefined')?CREDITS_C_PT:CREDITS_C;
  const ackIntro=(LANG==='pt')?ACK_INTRO_PT:ACK_INTRO;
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
        <img className="wkfimg" {...WKF_IMAGES[it.picture]} alt={it.label} style={{width:"100%",maxWidth:130,height:120,objectFit:"contain",background:"white",display:"block"}} />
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
