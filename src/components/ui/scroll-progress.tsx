import React, { useEffect, useState, useCallback } from 'react';
import { cn } from '@/lib/utils';

interface ScrollProgressProps {
  showPercentage?: boolean;
  color?: 'default' | 'brand' | 'custom';
  customColor?: string;
  height?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const ScrollProgress: React.FC<ScrollProgressProps> = ({
  showPercentage = true,
  color = 'brand',
  customColor,
  height = 'md',
  className
}) => {
  const [progress, setProgress] = useState(0);

  const heightClasses = {
    sm: 'h-1',
    md: 'h-2',
    lg: 'h-3'
  };

  const colorClasses = {
    default: 'bg-blue-500',
    brand: 'bg-gradient-to-r from-orange-500 to-red-500',
    custom: customColor || 'bg-blue-500'
  };

  const updateProgress = useCallback(() => {
    const scrollTop = window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    
    // Use requestAnimationFrame for smooth updates
    requestAnimationFrame(() => {
      setProgress(Math.min(scrollPercent, 100));
    });
  }, []);

  useEffect(() => {
    // Throttle scroll events for better performance
    let ticking = false;
    
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          updateProgress();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    
    // Initial calculation
    updateProgress();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', updateProgress);
    };
  }, [updateProgress]);

  return (
    <div className={cn(
      'fixed top-0 left-0 w-full z-50 transition-all duration-300 ease-out',
      className
    )}>
      <div className={cn(
        'w-full transition-all duration-300 ease-out',
        heightClasses[height]
      )}>
        <div
          className={cn(
            'h-full transition-all duration-300 ease-out',
            color === 'custom' ? customColor : colorClasses[color]
          )}
          style={{ 
            width: `${progress}%`,
            transform: `translateX(${progress > 0 ? 0 : -100}%)`
          }}
        />
      </div>
      
      {showPercentage && progress > 0 && (
        <div className="absolute top-0 right-4 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-b-md text-xs font-medium text-gray-700 shadow-sm border border-gray-200">
          {Math.round(progress)}%
        </div>
      )}
    </div>
  );
};
