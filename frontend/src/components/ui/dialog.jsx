import React from 'react';

// very small dialog shim for dev — not a production modal
export function Dialog({ children }) { return <div>{children}</div>; }
export function DialogContent({ children, className='' }) { return <div className={className}>{children}</div>; }
export function DialogHeader({ children }) { return <div>{children}</div>; }
export function DialogTitle({ children }) { return <h4>{children}</h4>; }
export function DialogDescription({ children }) { return <p>{children}</p>; }
export function DialogTrigger({ children }) { return <>{children}</>; }
export default Dialog;
