import React from 'react';
import { cn } from '@/lib/utils';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  variant?: 'default' | 'brand' | 'pulse';
}

const sizeClasses = {
  sm: 'w-4 h-4',
  md: 'w-6 h-6',
  lg: 'w-8 h-8',
  xl: 'w-12 h-12'
};

const variantClasses = {
  default: 'border-gray-300 border-t-blue-600',
  brand: 'border-[hsl(var(--brand-beacon-red)/0.2)] border-t-[hsl(var(--brand-beacon-red))]',
  pulse: 'bg-[hsl(var(--brand-beacon-red))]'
};

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ 
  size = 'md', 
  className,
  variant = 'default'
}) => {
  if (variant === 'pulse') {
    return (
      <div className={cn(
        'rounded-full animate-pulse',
        sizeClasses[size],
        variantClasses[variant],
        className
      )} />
    );
  }

  return (
    <div className={cn(
      'animate-spin rounded-full border-2 border-solid',
      sizeClasses[size],
      variantClasses[variant],
      className
    )} />
  );
};

// Branded loading spinner with gradient
export const BrandedSpinner: React.FC<{ size?: 'sm' | 'md' | 'lg' | 'xl'; className?: string }> = ({ 
  size = 'md', 
  className 
}) => {
  return (
    <div className={cn('relative', sizeClasses[size], className)}>
      <div className="absolute inset-0 rounded-full border-2 border-[hsl(var(--brand-beacon-red)/0.2)]" />
      <div className="absolute inset-0 rounded-full border-2 border-t-[hsl(var(--brand-beacon-red))] border-l-[hsl(var(--brand-flame-orange))] border-r-[hsl(var(--brand-beacon-blue))] animate-spin" />
    </div>
  );
};

// Loading dots animation
export const LoadingDots: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <div className={cn('flex space-x-1', className)}>
      <div className="w-2 h-2 bg-[hsl(var(--brand-beacon-red))] rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
      <div className="w-2 h-2 bg-[hsl(var(--brand-flame-orange))] rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
      <div className="w-2 h-2 bg-[hsl(var(--brand-beacon-blue))] rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
    </div>
  );
};
