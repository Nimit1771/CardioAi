// import React from 'react';

// export function Button({ children, asChild, variant, size, className = '', ...props }) {
//   const Comp = asChild ? React.Fragment : 'button';
//   const p = { ...props };
//   if (!asChild) p.type = p.type || 'button';
//   return (
//     <Comp {...(asChild ? {} : p)} className={`${className}`}>
//       {children}
//     </Comp>
//   );
// }
// export default Button;
import React from "react";

export function Button({ children, variant = "solid", size = "md", asChild = false, className = "", ...props }) {
  const base = "inline-flex items-center justify-center rounded-2xl font-semibold transition-all";
  const sizes = {
    sm: "px-3 py-1 text-sm h-8",
    md: "px-4 py-2 text-base h-10",
    lg: "px-6 py-3 text-lg h-12"
  };
  const variants = {
    solid: "bg-gradient-to-r from-pink-500 to-rose-400 text-white",
    ghost: "bg-transparent text-muted-foreground",
    outline: "bg-transparent border border-pink-200 text-pink-600"
  };
  const classes = `${base} ${sizes[size]} ${variants[variant]} ${className}`;
  if (asChild) {
    return <span className={classes} {...props}>{children}</span>;
  }
  return <button className={classes} {...props}>{children}</button>;
}
export default Button;
