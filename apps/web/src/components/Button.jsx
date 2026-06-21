
import React from 'react';
import { cn } from '@/lib/utils';

const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'default', 
  className, 
  ...props 
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-medium transition-all duration-300 ease-in-out active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none';
  
  const variants = {
    primary: 'bg-wine-red text-white hover:brightness-110 shadow-lg shadow-[#800020]/20',
    secondary: 'bg-olive-green text-white hover:brightness-110 shadow-lg shadow-[#556B2F]/20',
    outline: 'border-2 border-wine-red text-wine-red hover:bg-wine-red hover:text-white',
    ghost: 'text-foreground hover:bg-muted'
  };
  
  const sizes = {
    sm: 'px-4 py-2 text-sm rounded-lg',
    default: 'px-6 py-3 text-base rounded-xl',
    lg: 'px-8 py-4 text-lg rounded-xl'
  };
  
  return (
    <button
      className={cn(
        baseStyles,
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
