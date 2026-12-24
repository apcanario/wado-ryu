// A row of pills on the part `choice` of the library (src/lib): its arrow keys go along the row. A tap stays with the page: each pill has its own onClick,
// so a phone on which the library does not start has every filter. data-controlled: React draws what is on, and the library writes nothing.
import React from 'react';

/** label: the id of the words over the row. A row with no words over it has no name, and then no role either. */
export function PillRow({label,style,children}){
  return <div data-part="choice" data-many="" data-controlled="" role={label?"group":undefined} aria-labelledby={label} style={style}>{children}</div>;
}
/** What a pill says of itself. In the three libraries a second tap lets go of it, so it is a button that stays pressed and no radio. */
export function pillState(active){return {"data-el":"item","aria-pressed":!!active};}
