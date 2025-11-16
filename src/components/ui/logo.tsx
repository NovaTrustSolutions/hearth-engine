import React from 'react';
import logoImagePng from '@/assets/optimized/hearth-white.png';
import logoImageWebp from '@/assets/optimized/hearth-white.webp';
import logoImageAvif from '@/assets/optimized/hearth-white.avif';
import ResponsiveImage from '@/components/ui/responsive-image';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'xxl';
  alt?: string;
}

const Logo: React.FC<LogoProps> = ({ 
  className = "", 
  size = 'md',
  alt = "HearthBeacon Logo" 
}) => {
  // Define sizes that maintain aspect ratio
  const sizeClasses = {
    sm: 'h-8 w-auto', // ~32px height
    md: 'h-12 w-auto', // ~48px height  
    lg: 'h-16 w-auto', // ~64px height
    xl: 'h-20 w-auto', // ~80px height
    xxl: 'h-40 w-auto', // ~160px height (2x larger than xl)
  };

  return (
    <ResponsiveImage
      src={logoImagePng}
      webpSrc={logoImageWebp}
      avifSrc={logoImageAvif}
      alt={alt}
      className={`object-contain ${sizeClasses[size]} ${className}`}
      sizes={
        size === 'xxl' ? '160px' :
        size === 'xl' ? '80px' :
        size === 'lg' ? '64px' :
        size === 'md' ? '48px' : '32px'
      }
    />
  );
};

export default Logo;
