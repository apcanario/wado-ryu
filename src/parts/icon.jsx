import React from 'react';

export function MI({name, size, color, style}) {
  return React.createElement('span', {
    className: 'material-symbols-rounded' + (size === 18 ? ' icon-sm' : size === 24 ? ' icon-lg' : ' icon-md'),
    style: Object.assign({color: color || 'currentColor', flexShrink: 0}, style || {}),
  }, name);
}
