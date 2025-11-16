import React from 'react';
import logoImage from '@/assets/hearth-white.png';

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
    <img
      src={logoImage}
      alt={alt}
      className={`object-contain ${sizeClasses[size]} ${className}`}
    />
  );
};

export default Logo;
