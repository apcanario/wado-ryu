// What is around each screen: the bar on top, the drawer, the frame of a page, the tiles that lead on.
import React, { useState, useRef, useEffect } from 'react';
import { mono, monoLight } from './fonts.js';
import { MI } from './icon.jsx';
import { LANG, tL, t, setLang } from '../language.js';
import { TOPO_SVG } from './art.js';
import { HAS_SHEET, Sheet } from './sheet.jsx';
import { Go } from './link.jsx';
import { goBack } from '../back.js';

/* ─── Swipe-back hook ─── */
export function useSwipeBack(onBack,enabled){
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
/* ─── NavDrawer ─── */
export function NavDrawer({open,onClose,onNav}){
  // preventDefault in the field: the drawer shuts while the key is still down, the focus goes back to Menu, and the rest of the same press would open it again
  const go=(v)=>{onNav(v);onClose();};
  const [q,setQ]=useState("");
  if(!open) return null;
  const inside=<>
    <div style={{position:"absolute",inset:0,background:"rgba(0,0,0,0.7)",backdropFilter:"blur(4px)"}} />
    <div onClick={e=>e.stopPropagation()} tabIndex={HAS_SHEET?-1:undefined} style={{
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
        <input value={q} onChange={e=>setQ(e.target.value)} onKeyDown={e=>{if(e.key==="Enter"&&q.trim().length>=2){e.preventDefault();go({type:"search",query:q.trim()});}}} placeholder={t('searchExercises')} style={{width:"100%",background:"linear-gradient(160deg, rgba(255,25,67,0.03) 0%, #131316 40%, var(--code-bg) 100%)",border:"1px solid var(--border-active)",borderRadius:14,padding:"0.6rem 0.8rem",color:"var(--text-primary)",fontSize:"var(--text-md)",fontFamily:"'DM Sans',sans-serif",marginBottom:"0.6rem"}}/>
        <div style={navSec("var(--accent-red)")}>{LANG==='pt'?'Navegar':'Navigate'}</div>
        <button onClick={()=>go({type:"home"})} style={navBtn()}>{MI({name:"home",size:22})}<span>{LANG==='pt'?'Início':'Home'}</span></button>
        <button onClick={()=>go({type:"sportKumite"})} style={navBtn()}>{MI({name:"sports_mma",size:22})}<span>{tL("Sport Kumite")}</span></button>
        <button onClick={()=>go({type:"strengthMobility"})} style={navBtn()}>{MI({name:"fitness_center",size:22})}<span>{tL("Strength & Mobility")}</span></button>
        <button onClick={()=>go({type:"syllabus"})} style={navBtn()}>{MI({name:"description",size:22})}<span>{tL('Full WIKF Syllabus')}</span></button>
        <button onClick={()=>go({type:"exams"})} style={navBtn()}>{MI({name:"school",size:22})}<span>{tL('Exam Syllabus')}</span></button>
      </div>
    </div>
  </>;
  return HAS_SHEET?<Sheet label="Menu" onClose={onClose}>{inside}</Sheet>:<div style={{position:"fixed",inset:0,zIndex:1000,display:"flex"}} onClick={onClose}>{inside}</div>;
}
function navBtn(){return{width:"100%",background:"transparent",border:"none",borderRadius:14,padding:"0.55rem var(--sp-3)",cursor:"pointer",textAlign:"left",display:"flex",alignItems:"center",gap:"0.6rem",fontSize:"var(--text-md)",color:"var(--text-secondary)",fontFamily:"'DM Sans',sans-serif"}}
function navSec(c){return{fontFamily:mono,fontSize:"var(--text-xs)",color:c,fontWeight:700,textTransform:"uppercase",letterSpacing:"0.05em",padding:"0.8rem var(--sp-3) var(--sp-2)"}}
export function Logo({size=28}){return (<svg width={size} height={size} viewBox="0 0 800 800" fill="none" xmlns="http://www.w3.org/2000/svg" style={{flexShrink:0,display:"block"}}><path fillRule="evenodd" clipRule="evenodd" d="M400.776 111.766C280.08 112.14 182.353 210.099 182.353 330.882C182.353 385.635 202.428 435.685 235.626 474.095C247.463 487.79 263.793 495.72 281.662 504.398L282.661 504.883C299.488 513.058 317.525 521.969 331.429 537.44C342.718 533.868 349.937 527.544 354.521 519.798C359.667 511.102 361.765 500.134 361.765 488.235C361.765 482.416 360.016 479.007 357.913 476.841C355.68 474.543 352.48 473.069 348.733 472.243C345.009 471.421 341.162 471.335 338.157 471.483C336.675 471.556 335.447 471.683 334.606 471.789C334.187 471.842 333.866 471.89 333.662 471.922C333.56 471.938 333.487 471.95 333.446 471.957L333.418 471.962L333.414 471.962L333.41 471.963L333.407 471.964C333.405 471.964 333.404 471.964 333.406 471.964L326.471 473.24V466.176C326.471 459.82 329.057 447.795 337.739 437.253C346.656 426.425 361.606 417.647 385.294 417.647C400.322 417.647 412.632 425.143 422.427 435.866C432.167 446.528 439.791 460.748 445.708 475.334C456.133 501.028 461.724 529.032 463.942 543.965C480.392 542.957 489.732 537.067 496.92 530.219C500.08 527.208 502.773 524.072 505.598 520.781C506.524 519.702 507.465 518.606 508.441 517.493C512.245 513.154 516.493 508.675 521.881 505.306C583.925 466.515 620.588 409.175 620.588 330.882C620.588 214.111 529.246 118.673 414.114 112.123C409.698 111.898 405.251 111.778 400.776 111.766ZM632.353 330.882C632.353 269.61 608.485 213.911 569.539 172.579C619.068 214.566 650 274.669 650 341.176C650 408.299 618.577 468.789 568.286 510.824L566.177 512.588V515.338C566.177 520.819 564.785 526.927 562.191 533.363C558.253 543.133 551.726 553.206 544.048 562.238C536.815 570.746 528.729 578.133 521.162 583.341C513.358 588.714 506.961 591.176 502.941 591.176H497.059V597.059C497.059 607.527 494.69 618.26 490.252 628.554C487.899 634.01 484.971 639.331 481.52 644.406C464.461 669.499 434.933 688.235 400 688.235C364.672 688.235 334.872 669.072 317.908 643.555C314.704 638.737 311.97 633.706 309.748 628.554C305.31 618.26 302.941 607.527 302.941 597.059C302.941 575.817 316.23 556.22 331.293 549.709C347.229 545.623 357.994 537.03 364.645 525.79C371.248 514.633 373.529 501.336 373.529 488.235C373.529 479.778 370.866 473.291 366.352 468.644C361.967 464.129 356.344 461.873 351.267 460.754C346.896 459.79 342.616 459.598 339.208 459.674C340.351 455.292 342.643 449.804 346.82 444.732C353.344 436.81 364.865 429.412 385.294 429.412C396.002 429.412 405.383 434.651 413.741 443.8C422.153 453.01 429.143 465.798 434.807 479.757C446.124 507.651 451.549 538.712 452.983 550.699L453.603 555.882H458.824C481.779 555.882 495.128 548.175 505.035 538.737C508.665 535.279 511.888 531.522 514.789 528.141L514.794 528.135C515.652 527.134 516.483 526.166 517.287 525.249C520.959 521.06 524.27 517.688 528.119 515.282C593.248 474.56 632.353 413.629 632.353 330.882ZM309.831 652.581C317.834 663.929 328.169 674.078 340.305 682.046C299.573 673.468 262.009 656.289 229.603 632.498C237.911 635.316 246.745 638.092 255.462 640.633C267.023 644.003 278.513 646.997 288.479 649.155C296.676 650.929 304.14 652.206 309.831 652.581ZM258.754 629.338C235.975 622.699 213.089 614.627 201.204 608.71C194.094 601.936 187.329 594.801 180.939 587.337C213.451 599.463 251.381 602.66 291.386 602.923C292.117 613.207 294.74 623.458 298.945 633.211C299.902 635.431 300.941 637.627 302.06 639.793C298.775 639.258 295.052 638.54 290.968 637.656C281.34 635.572 270.127 632.653 258.754 629.338ZM271.193 590.73C230.608 589.21 194.411 583.405 165.226 567.253C156.677 555.275 149.022 542.615 142.359 529.37C149.994 535.036 159.216 540.966 169.572 546.54C194.085 559.733 225.449 571.19 257.566 572.012C261.221 578.977 265.858 585.493 271.193 590.73ZM144.663 516.297C136.66 509.884 131.87 504.652 130.213 501.684C120.621 476.247 114.523 449.096 112.505 420.817C122.195 444.913 137.454 468.37 154.973 488.131C170.096 505.19 187.149 519.782 204.25 529.867C219.16 538.659 234.518 544.262 248.87 544.681C249.426 549.731 250.647 554.921 252.386 560C224.589 558.172 197.229 548.065 175.148 536.18C162.974 529.628 152.538 522.608 144.663 516.297ZM100 400C100 389.897 100.499 379.911 101.475 370.064C101.472 369.748 101.471 369.433 101.471 369.118H101.57C117.03 217.941 244.742 100 400 100C400.261 100 400.522 100 400.783 100.001C401.012 100 401.241 100 401.471 100C404.986 100 408.484 100.079 411.961 100.234C572.102 106.513 700 238.321 700 400C700 565.685 565.685 700 400 700C234.315 700 100 565.685 100 400ZM163.777 480.327C135.062 447.937 113.815 406.477 113.247 370.587C118.651 317.266 138.589 268.24 169.037 227.531C149.39 261.352 138.235 300.026 138.235 341.176C138.235 414.435 176.062 484.737 232.271 529.839C225.226 527.61 217.818 524.21 210.226 519.733C194.377 510.387 178.249 496.651 163.777 480.327ZM489.531 653.476C481.621 664.463 471.512 674.288 459.695 682.046C501.056 673.336 539.149 655.757 571.894 631.392C564.382 634.032 556.295 636.733 548.186 639.29C536.087 643.106 523.771 646.655 513.011 649.257C504.031 651.429 495.758 653.037 489.531 653.476ZM617.39 589.271C611.829 595.653 605.992 601.788 599.896 607.656L599.893 607.649C591.648 611.907 568.691 620.488 544.647 628.07C532.708 631.836 520.663 635.303 510.245 637.822C505.54 638.96 501.268 639.879 497.546 640.548C498.815 638.137 499.987 635.689 501.055 633.211C505.262 623.453 507.886 613.197 508.615 602.908C535.748 602.596 562.901 600.074 585.717 596.242C597.59 594.248 608.363 591.887 617.39 589.271ZM657.227 530.19C649.958 544.525 641.525 558.171 632.053 571.003C628.274 573.189 622.479 575.509 614.813 577.767C606.206 580.303 595.647 582.645 583.768 584.64C568.024 587.284 550.099 589.295 531.546 590.35C538.269 585.267 545.06 578.915 551.279 571.859C565.237 571.167 587.703 565.478 610.339 556.106C626.412 549.451 643.072 540.735 657.227 530.19ZM687.428 421.741C685.285 450.477 678.928 478.04 668.974 503.813C668.484 504.115 668.031 504.494 667.632 504.95C653.053 521.611 629.378 535.49 605.838 545.236C589.351 552.063 573.487 556.636 561.543 558.774C565.493 553.071 568.97 547.097 571.694 541.059C574.806 540.509 578.197 539.401 581.674 537.953C586.858 535.793 592.742 532.657 599.016 528.676C611.569 520.709 625.995 509.157 639.908 494.646C658.408 475.351 676.235 450.57 687.428 421.741ZM630.963 227.531C661.927 268.929 682.021 318.928 687.015 373.299C686.904 373.667 686.828 374.053 686.79 374.451C682.543 419.751 658.061 458.713 631.416 486.504C618.122 500.369 604.424 511.31 592.712 518.743C586.853 522.461 581.57 525.251 577.15 527.093C576.912 527.192 576.679 527.287 576.449 527.38C577.181 524.293 577.667 521.203 577.854 518.142C629.379 474.164 661.765 411.205 661.765 341.176C661.765 300.026 650.61 261.352 630.963 227.531ZM291.546 590.25C293.706 570.305 305.101 551.965 319.985 542.453C308.248 530.649 293.353 523.157 277.52 515.465L276.77 515.101L275.662 514.563L275.661 514.563C258.465 506.221 240.175 497.348 226.725 481.788C191.75 441.322 170.588 388.566 170.588 330.882C170.588 263.886 199.124 203.554 244.704 161.379C186.932 203.479 150 268.504 150 341.176C150 418.022 194.138 492.067 257.64 533.762L260.294 535.504V538.679C260.294 546.259 262.559 555.192 266.553 563.67C270.22 571.455 275.18 578.504 280.692 583.524C284.326 586.833 287.996 589.087 291.546 590.25ZM382.355 458.824C387.228 458.824 391.178 454.873 391.178 450C391.178 445.127 387.228 441.177 382.355 441.177C377.481 441.177 373.531 445.127 373.531 450C373.531 454.873 377.481 458.824 382.355 458.824Z" fill="var(--logo-body)"/><path d="M529.574 260.14C529.574 331.703 471.561 389.716 399.998 389.716C328.435 389.716 270.422 331.703 270.422 260.14C270.422 188.577 328.435 130.564 399.998 130.564C471.561 130.564 529.574 188.577 529.574 260.14Z" fill="var(--accent-red)"/></svg>);}
function LanguageToggle(){return <button onClick={()=>setLang(LANG==='en'?'pt':'en')} aria-label="Switch language / Mudar idioma" title={LANG==='en'?'English (tap for Português)':'Português (toque para English)'} style={{background:"none",border:"none",fontFamily:mono,fontSize:"var(--text-sm)",fontWeight:700,letterSpacing:"0.05em",cursor:"pointer",padding:"var(--sp-1) 0.4rem",minWidth:44,minHeight:44,display:"flex",alignItems:"center",justifyContent:"center",lineHeight:1,color:"var(--text-primary)"}}>{LANG==='en'?'EN':'PT'}</button>;}
function ThemeToggle(){const [t,setT]=useState(()=>{try{return document.documentElement.getAttribute('data-theme')||'dark';}catch(e){return 'dark';}});const toggle=()=>{const n=t==='light'?'dark':'light';try{document.documentElement.setAttribute('data-theme',n);localStorage.setItem('wrh-theme',n);}catch(e){}setT(n);};return <button onClick={toggle} aria-label={LANG==='pt'?"Mudar entre modo claro e escuro":"Toggle light or dark theme"} style={{background:"none",border:"none",color:"var(--text-secondary)",fontSize:"var(--text-lg)",cursor:"pointer",padding:"var(--sp-1) 0.4rem",minWidth:44,minHeight:44,display:"flex",alignItems:"center",justifyContent:"center"}}>{t==='light'?MI({name:'dark_mode',size:18}):MI({name:'light_mode',size:18})}</button>;}
export function TopBar({onMenu,onHome,right}){
  const brand=<><Logo size={26}/><span style={{fontFamily:mono,fontSize:"var(--text-base)",fontWeight:700,marginLeft:"0.45rem",color:"var(--accent-red)",letterSpacing:"0.03em",lineHeight:1}}>{LANG==="pt"?"MANUAL DE WADO-RYŪ":"WADO RYU HANDBOOK"}</span></>;
  return <div style={{position:"sticky",top:0,zIndex:100,background:"var(--bg-glass)",backdropFilter:"blur(12px)",WebkitBackdropFilter:"blur(12px)",borderBottom:"var(--surface-border)",padding:"0.6rem var(--sp-3) 0.6rem 0.6rem",display:"flex",alignItems:"center",gap:"0.2rem"}}>
    <button onClick={onMenu} aria-label="Menu" style={{background:"none",border:"none",color:"var(--text-secondary)",fontSize:"var(--text-xl)",cursor:"pointer",padding:"var(--sp-1) 0.4rem",minWidth:44,minHeight:44,display:"flex",alignItems:"center",justifyContent:"center"}}>{MI({name:"menu",size:25})}</button>
    {onHome
      ? <button onClick={onHome} aria-label={LANG==='pt'?"Início":"Home"} style={{background:"none",border:"none",cursor:"pointer",padding:"var(--sp-1) 0.2rem",minHeight:44,display:"flex",alignItems:"center",flex:1,textAlign:"left"}}>{brand}</button>
      : <div style={{display:"flex",alignItems:"center",flex:1,padding:"0 0.2rem"}}>{brand}</div>}
    <LanguageToggle/><ThemeToggle/>
    {right}
  </div>
}
export function PageShell({title,subtitle,accent,onMenu,onHome,children}){
  return <div>
    <TopBar onMenu={onMenu} onHome={onHome} />
    <div className="responsive-container" style={{paddingTop:0,paddingBottom:"var(--sp-7)"}}>
      <div style={{padding:"1.2rem 0 0.6rem"}}>
        <h1 style={{fontSize:"clamp(2.5rem, 5vw, 3.5rem)",fontWeight:800,letterSpacing:"-0.02em",fontFamily:"'DM Sans',sans-serif",background:"linear-gradient(135deg, #f0eeeb, #c0bfbb)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent"}}>{title}</h1>
        {subtitle&&<p style={{fontSize:"var(--text-base)",color:"var(--text-muted)",lineHeight:1.6,marginTop:"var(--sp-2)",fontWeight:400}}>{subtitle}</p>}
      </div>
      <BackLink/>
      {children}
      <div style={{textAlign:"center",padding:"var(--sp-6) 0 var(--sp-3)",color:"var(--text-dim)",fontSize:"var(--text-xs)",fontFamily:mono}}>Wado-Ryū Handbook v75 · AWIKP (EN+PT)<br/><span style={{color:"var(--text-ghost)"}}>{LANG==='pt'?"Projeto criado e desenvolvido por Pedro Canário":"Project created and curated by Pedro Canário"}</span><br/><PrivacyLink/></div>
    </div>
  </div>
}
/** The line in the foot that leads to the promise on data and AI: a page of its own, privacy.html, that needs no script to be read. */
export function PrivacyLink(){return <a href="privacy.html" style={{display:"inline-flex",alignItems:"center",justifyContent:"center",minWidth:44,minHeight:44,color:"var(--text-dim)"}}>{LANG==='pt'?"Privacidade":"Privacy"}</a>;}
export function NavTile({icon,name,desc,color,to,onNav,big,className,gradClass,badge,row}){
  var c=color||"var(--accent-red)";
  return <Go className={"nav-tile "+(big?"nav-tile-big ":"")+(row?"nav-tile-row ":"")+(gradClass||"tile-grad-red")+" "+(className||"")} to={to} onNav={onNav}>
    {big&&<div className="bgfx-topo tile-topo" style={{zIndex:0}} dangerouslySetInnerHTML={{__html:TOPO_SVG}}/>}
    <div style={{position:"relative",zIndex:1,display:"flex",flexDirection:row?"row":"column",gap:row?"0.8rem":"0.4rem"}}>
      <div className="tile-header">
        <span className={"tile-icon"+(big?" tile-icon-big":"")} style={{background:c+"15",color:c}}>{icon}</span>
        <span style={{fontFamily:"'DM Sans',sans-serif",fontWeight:700,fontSize:big?"var(--text-lg)":"var(--text-md)",color:"var(--text-primary)",lineHeight:1.2}}>{tL(name)}</span>
        {badge}
      </div>
      {desc&&<span style={{fontSize:"var(--text-base)",color:"var(--text-secondary)",lineHeight:1.5}}>{tL(desc)}</span>}
    </div>
  </Go>;
}
export function SecLabel({children}){
  return <div className="home-seclabel" style={{fontFamily:mono,fontSize:"var(--text-xs)",color:monoLight,fontWeight:700,letterSpacing:"0.08em",textTransform:"uppercase",alignItems:"center",gap:"var(--sp-3)",margin:"2.5rem 0 var(--sp-5)"}}><span>{children}</span><span className="line-fade" style={{flex:1,height:1,background:"linear-gradient(90deg, #2a2a32, transparent)"}}/></div>;
}
export function BackLink(){return <button className="backlink" onClick={goBack}>{"← "}{t('back')}</button>;}
export function BackgroundFX(){
  return <div className="bgfx" aria-hidden="true">
    <div className="bgfx-topo" dangerouslySetInnerHTML={{__html:TOPO_SVG}}/>
    <div className="bgfx-topo2" dangerouslySetInnerHTML={{__html:TOPO_SVG}}/>
  </div>;
}
