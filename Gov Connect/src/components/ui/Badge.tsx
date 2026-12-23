import React, { ReactNode } from 'react';
import { cn } from '@/utils/cn';

export interface BadgeProps {
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info' | 'new' | 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md';
  children: ReactNode;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  variant = 'default',
  size = 'md',
  children,
  className,
}) => {
  const baseStyles = 'inline-flex items-center rounded-full font-medium tracking-tight';
  
  const variants = {
    default: 'bg-[#EEF4F0] text-[#142420] border border-[#DFE6E1]/60',
    success: 'bg-emerald-50 text-emerald-800 border border-emerald-200/60',
    warning: 'bg-amber-50 text-amber-900 border border-amber-200/70',
    error: 'bg-red-50 text-red-800 border border-red-200/60',
    info: 'bg-[#EEF4F0] text-[#173B35] border border-[#DFE6E1]',
    new: 'bg-[#FEF3C7] text-[#92400E] border border-amber-300/80',
    primary: 'bg-[#173B35] text-white shadow-2xs',
    secondary: 'bg-[#2D6A56] text-white shadow-2xs',
    outline: 'border border-[#DFE6E1] text-[#173B35] bg-white',
  };

  const sizes = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-sm',
  };

  return (
    <span className={cn(baseStyles, variants[variant], sizes[size], className)}>
      {children}
    </span>
  );
};
