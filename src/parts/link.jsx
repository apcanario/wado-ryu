// A tile or a button that leads to an address is a link with that address: a middle click, a long press and "open in a new tab" are then the browser's own,
// and a screen reader says link. A plain click stays with the page: the same change of view, the same one step in the history, as when it was a button.
import React from 'react';
import { viewToHash } from '../routes.js';

/** to: the view that it leads to (routes.js). All else goes to the link as it is. */
export function Go({to,onNav,className,children,...rest}){
  // with a key of the keyboard held (Ctrl, Cmd, Shift, Alt) a click is an order to the browser: a new tab, a new window, a download
  const click=e=>{if(e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey) return;e.preventDefault();onNav(to);};
  // a hand that slides some pixels while it clicks would drag the link away, and no click would come: a button never did that
  return <a draggable={false} {...rest} className={"go"+(className?" "+className:"")} href={viewToHash(to)} onClick={click}>{children}</a>;
}
/** A film on YouTube, as a link in a tab of its own. Not a frame in the page: that asks YouTube at each visit, and privacy.html says that no other host is asked. */
export function Film({id,style,children}){
  return <a href={"https://www.youtube.com/watch?v="+id} target="_blank" rel="noreferrer" style={{...style,display:"flex",alignItems:"center",justifyContent:"space-between",gap:"var(--sp-4)",minHeight:44,textDecoration:"none"}}><span>{children}</span><span aria-hidden="true">{"→"}</span></a>;
}
