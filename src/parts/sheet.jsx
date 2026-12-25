// The drawer on the part `sheet` of the library (src/lib), on a native dialog: Escape and the back button of Android close it, the Tab key stays in it, the page behind is
// quiet for a screen reader, and the focus goes back to Menu. The dialog is as large as the screen and draws nothing; what is in it is the drawer as it was.
// Until Pedro has tried it on his phone it comes only at the address ?try=drawer, for that visit. A browser with no modal dialog keeps the other drawer for good.
import React, { useRef, useLayoutEffect } from 'react';

export const HAS_SHEET=(function(){try{return /[?&]try=drawer(&|$)/.test(window.location.search)&&'showModal' in HTMLDialogElement.prototype&&CSS.supports('selector(:modal)');}catch(e){return false;}})();

/** label: what a screen reader calls it. children: the dark layer and the panel. The panel has tabindex -1, so it takes the focus: else the browser gives it to the search field, and a phone opens its keyboard. */
export function Sheet({label,onClose,children}){
  const ref=useRef(null),shut=useRef(onClose);shut.current=onClose;
  useLayoutEffect(function(){
    const el=ref.current,hear=function(e){if(e.target===el)shut.current();};
    // partchange: the library asks (Escape, back). close: the browser shut it by itself, after a second Escape
    el.addEventListener('partchange',hear);el.addEventListener('close',hear);el.showModal();
    return function(){el.removeEventListener('partchange',hear);el.removeEventListener('close',hear);if(el.open)el.close();};
  },[]);
  return <dialog ref={ref} className="sheet" data-part="sheet" data-controlled="" aria-label={label} onClick={onClose}>{children}</dialog>;
}
