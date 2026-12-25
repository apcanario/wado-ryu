import React from 'react';

export function MI({name, size, color, style}) {
  return React.createElement('span', {
    'aria-hidden': true, // the name of an icon is text, and nobody should hear it: a button with an icon alone has a name of its own
    className: 'material-symbols-rounded' + (size === 18 ? ' icon-sm' : size === 24 ? ' icon-lg' : ' icon-md'),
    style: Object.assign({color: color || 'currentColor', flexShrink: 0}, style || {}),
  }, name);
}
