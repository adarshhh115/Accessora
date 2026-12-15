import React from 'react';

export function Card({ tint = false, className = '', children, ...props }) {
  return (
    <div className={`card ${tint ? 'card-tint' : ''} ${className}`.trim()} {...props}>
      {children}
    </div>
  );
}
