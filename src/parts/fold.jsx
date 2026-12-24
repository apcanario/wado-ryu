// The sign of a card that folds is its button: a key reaches it, and a screen reader hears the title of the card, and if it is open. It has no click of its own:
// a press goes up to the card, which had the tap before there was a key. title: the id of the title; label: its words, where it has none of its own.
import React from 'react';

export function FoldSign({open,title,label,sign="⌄",style}){
  return <button type="button" className="foldsign" aria-expanded={!!open} aria-labelledby={title} aria-label={label} style={Object.assign({fontSize:"var(--text-lg)",color:"var(--text-muted)",transform:open?"rotate(180deg)":"none",transition:"transform .2s ease"},style)}>{sign}</button>;
}
