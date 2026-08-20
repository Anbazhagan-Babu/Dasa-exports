import React from 'react';
import { cn } from '../../utils/cn';

export const Card = ({ children, className, interactive = false, ...props }) => {
  return (
    <div
      className={cn(
        "bg-white rounded-2xl border-premium p-6 md:p-8 flex flex-col",
        interactive && "transition-all duration-500 hover:-translate-y-1 hover:shadow-premium cursor-pointer group",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

export const CardImage = ({ src, alt, className, badge }) => (
  <div className={cn("relative overflow-hidden rounded-xl bg-surface-100 mb-6 aspect-4/3 shrink-0", className)}>
    <img 
      src={src} 
      alt={alt} 
      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
    />
    {badge && (
      <span className="absolute top-4 left-4 font-mono text-[10px] uppercase font-bold tracking-widest px-3 py-1.5 rounded-full bg-white/95 backdrop-blur-md border border-surface-200 text-surface-900 shadow-subtle">
        {badge}
      </span>
    )}
  </div>
);

export const CardTitle = ({ children, className }) => (
  <h3 className={cn("text-xl md:text-2xl font-bold text-surface-950 mb-3", className)}>
    {children}
  </h3>
);

export const CardDescription = ({ children, className }) => (
  <p className={cn("text-surface-600 text-sm md:text-base leading-relaxed flex-1", className)}>
    {children}
  </p>
);
