import React from 'react';
import { cn } from '../../utils/cn';

const Button = React.forwardRef(({ 
  className, 
  variant = 'primary', 
  size = 'md', 
  asChild = false, 
  children, 
  ...props 
}, ref) => {
  const Comp = asChild ? "span" : "button"; // In real usage you might use Radix Slot
  
  const variants = {
    primary: "bg-primary-900 text-white hover:bg-primary-800 shadow-sm hover:shadow-md",
    secondary: "bg-surface-100 text-surface-900 hover:bg-surface-200 border border-surface-200",
    outline: "bg-transparent text-primary-900 border border-primary-200 hover:border-primary-900 hover:bg-surface-50",
    ghost: "bg-transparent text-surface-600 hover:text-primary-900 hover:bg-surface-100",
    accent: "bg-accent-500 text-white hover:bg-accent-600 shadow-sm hover:shadow-md",
  };

  const sizes = {
    sm: "h-9 px-4 text-xs",
    md: "h-11 px-6 text-sm",
    lg: "h-14 px-8 text-base",
    icon: "h-11 w-11 flex justify-center items-center p-0",
  };

  return (
    <Comp
      className={cn(
        "inline-flex items-center justify-center rounded-full font-semibold transition-all duration-300 ease-out active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 disabled:pointer-events-none disabled:opacity-50",
        variants[variant],
        sizes[size],
        className
      )}
      ref={ref}
      {...props}
    >
      {children}
    </Comp>
  );
});

Button.displayName = "Button";

export default Button;
