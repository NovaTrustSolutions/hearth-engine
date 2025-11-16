import React from 'react';
// HearthBeacon logo with transparent background
import logoImage from '@/assets/optimized/hearth-white.png';
import ResponsiveImage from '@/components/ui/responsive-image';

interface HeaderLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | 'xxl';
  alt?: string;
  style?: React.CSSProperties;
}

const HeaderLogo: React.FC<HeaderLogoProps> = ({
  className = "",
  size = 'md',
  alt = "HearthBeacon Logo",
  style
}) => {
  // Define sizes that maintain aspect ratio
  const sizeClasses = {
    sm: 'h-8 w-auto', // ~32px height
    md: 'h-12 w-auto', // ~48px height  
    lg: 'h-16 w-auto', // ~64px height
    xl: 'h-16 w-auto', // ~64px height - fits well in header with padding
    xxl: 'h-32 w-auto', // ~128px height for hero section
  };

  return (
    <div className="logo-container">
      <ResponsiveImage
        src={logoImage}
        alt={alt}
        className={`logo-image ${sizeClasses[size]} ${className}`}
        sizes={`${sizeClasses[size].split('h-')[1].split(' ')[0]}px`}
        style={{
          backgroundColor: 'transparent',
          filter: 'drop-shadow(0 2px 8px rgba(0, 0, 0, 0.1))',
          ...style
        }}
      />
    </div>
  );
};

export default HeaderLogo;
