// import React from 'react';

// export function Card({ children, className = '', style }) {
//   return <div className={`card ${className}`} style={style}>{children}</div>;
// }
// export function CardHeader({ children, className='' }) { return <div className={`card-header ${className}`}>{children}</div>; }
// export function CardTitle({ children, className='' }) { return <h3 className={className}>{children}</h3>; }
// export function CardDescription({ children, className='' }) { return <p className={className}>{children}</p>; }
// export function CardContent({ children, className='' }) { return <div className={className}>{children}</div>; }

// export default Card;
import React from "react";

export function Card({ children, className = "", style }) {
  return (
    <div className={`rounded-2xl shadow-sm border border-pink-50 bg-white/60 ${className}`} style={style}>
      {children}
    </div>
  );
}
export function CardHeader({ children, className = "" }) {
  return <div className={`px-6 py-4 border-b border-pink-50 ${className}`}>{children}</div>;
}
export function CardContent({ children, className = "" }) {
  return <div className={`p-6 ${className}`}>{children}</div>;
}
export function CardTitle({ children, className = "" }) {
  return <h3 className={`text-lg font-semibold ${className}`}>{children}</h3>;
}
export function CardDescription({ children, className = "" }) {
  return <p className={`text-sm text-muted-foreground ${className}`}>{children}</p>;
}
export default Card;
