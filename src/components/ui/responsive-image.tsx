import React from 'react';



interface ResponsiveImageProps {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  loading?: 'lazy' | 'eager';
  decoding?: 'async' | 'sync' | 'auto';
  priority?: boolean;
}

const ResponsiveImage: React.FC<ResponsiveImageProps> = ({
  src,
  alt,
  className = "",
  sizes = "100vw",
  loading = "lazy",
  decoding = "async",
  priority = false
}) => {
  
  // Generate optimized image paths
  const baseName = src.replace(/\.[^/.]+$/, "");
  const extension = src.split('.').pop();

  // For optimized images, use the optimized versions
  const isOptimized = src.includes('/optimized/');
  const imageBaseName = isOptimized ? baseName : baseName.replace('/assets/', '/assets/optimized/');

  

  // Use modern formats if available, fallback to original
  const useAvif = isOptimized; // AVIF exists for optimized images
  const useWebp = isOptimized; // WebP exists for optimized images

  return (
    <picture className={className}>
      {/* AVIF format - best compression, modern browsers */}
      {useAvif && (
        <source
          srcSet={`${imageBaseName}.avif`}
          sizes={sizes}
          type="image/avif"
        />
      )}

      {/* WebP format - good compression, wide browser support */}
      {useWebp && (
        <source
          srcSet={`${imageBaseName}.webp`}
          sizes={sizes}
          type="image/webp"
        />
      )}

      {/* Fallback to original format */}
      <img
        src={isOptimized ? `${imageBaseName}.${extension}` : src}
        alt={alt}
        loading={priority ? "eager" : loading}
        decoding={decoding}
        sizes={sizes}
        className={className}
      />
    </picture>
  );
};

export default ResponsiveImage;