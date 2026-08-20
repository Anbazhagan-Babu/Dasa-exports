import React from 'react';
import { cn } from '../../utils/cn';

const Section = ({ 
  children, 
  className, 
  containerClass, 
  bg = "default", 
  id 
}) => {
  const backgrounds = {
    default: "bg-surface-50",
    white: "bg-white",
    dark: "bg-primary-950 text-white",
    accent: "bg-accent-50",
  };

  return (
    <section 
      id={id} 
      className={cn(
        "py-16 md:py-24 lg:py-32 relative overflow-hidden", 
        backgrounds[bg],
        className
      )}
    >
      <div className={cn("container-premium relative z-10", containerClass)}>
        {children}
      </div>
    </section>
  );
};

export default Section;
