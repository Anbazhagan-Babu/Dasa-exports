import React from 'react';
import { cn } from '../../utils/cn';

const SectionHeader = ({ 
  badge, 
  title, 
  description, 
  alignment = "center",
  className 
}) => {
  const alignments = {
    left: "text-left",
    center: "text-center mx-auto",
    right: "text-right ml-auto",
  };

  return (
    <div className={cn("max-w-3xl mb-12 md:mb-16", alignments[alignment], className)}>
      {badge && (
        <span className="inline-block px-4 py-1.5 rounded-full bg-primary-50 border border-primary-100 font-mono text-xs font-semibold text-primary-700 uppercase tracking-[0.2em] mb-4">
          {badge}
        </span>
      )}
      
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold leading-[1.15] tracking-tight">
        {title}
      </h2>
      
      {description && (
        <p className="mt-5 text-surface-600 leading-relaxed text-base md:text-lg">
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionHeader;
