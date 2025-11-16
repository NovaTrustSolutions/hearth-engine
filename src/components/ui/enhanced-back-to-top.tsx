import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { ChevronUp, ArrowUp, Home } from 'lucide-react';

interface EnhancedBackToTopProps {
  threshold?: number;
  position?: 'bottom-right' | 'bottom-left' | 'bottom-center';
  variant?: 'default' | 'floating' | 'minimal';
  showHomeButton?: boolean;
  className?: string;
  smoothScroll?: boolean;
}

export const EnhancedBackToTop: React.FC<EnhancedBackToTopProps> = ({
  threshold = 300,
  position = 'bottom-right',
  variant = 'default',
  showHomeButton = false,
  className,
  smoothScroll = true,
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > threshold) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility, { passive: true });
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, [threshold]);

  const scrollToTop = () => {
    setIsScrolling(true);
    
    if (smoothScroll) {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    } else {
      window.scrollTo(0, 0);
    }

    // Reset scrolling state after animation
    setTimeout(() => setIsScrolling(false), 1000);
  };

  const scrollToHome = () => {
    const homeSection = document.querySelector('#home, .hero, [data-section="hero"]');
    if (homeSection) {
      homeSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      scrollToTop();
    }
  };

  const getPositionClasses = () => {
    switch (position) {
      case 'bottom-left':
        return 'bottom-4 left-4';
      case 'bottom-center':
        return 'bottom-4 left-1/2 transform -translate-x-1/2';
      case 'bottom-right':
      default:
        return 'bottom-4 right-4';
    }
  };

  const getVariantClasses = () => {
    switch (variant) {
      case 'floating':
        return 'shadow-2xl hover:shadow-3xl bg-white/90 backdrop-blur-md border border-gray-200 hover:bg-white';
      case 'minimal':
        return 'bg-gray-800/80 text-white hover:bg-gray-800';
      case 'default':
      default:
        return 'bg-gradient-to-r from-[hsl(var(--brand-beacon-red))] to-[hsl(var(--brand-flame-orange))] text-white hover:opacity-90 shadow-lg hover:shadow-xl';
    }
  };

  const getIcon = () => {
    if (isScrolling) {
      return <ChevronUp className="w-5 h-5 animate-bounce" />;
    }
    return <ArrowUp className="w-5 h-5" />;
  };

  if (!isVisible) return null;

  return (
    <div className={cn(
      'fixed z-50 transition-all duration-500 ease-in-out',
      getPositionClasses(),
      className
    )}>
      <div className="flex flex-col gap-2">
        {/* Main back to top button */}
        <Button
          onClick={scrollToTop}
          size="icon"
          className={cn(
            'w-12 h-12 rounded-full transition-all duration-300 transform hover:scale-110 active:scale-95',
            getVariantClasses(),
            isScrolling && 'animate-pulse'
          )}
          aria-label="Back to top"
        >
          {getIcon()}
        </Button>

        {/* Home button (optional) */}
        {showHomeButton && (
          <Button
            onClick={scrollToHome}
            size="icon"
            variant="outline"
            className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-md border border-gray-200 hover:bg-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110 active:scale-95"
            aria-label="Go to home section"
          >
            <Home className="w-4 h-4" />
          </Button>
        )}
      </div>

      {/* Progress indicator */}
      <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-1 h-2 bg-gradient-to-b from-transparent to-current opacity-60" />
    </div>
  );
};

// Convenience components
export const BrandBackToTop = () => (
  <EnhancedBackToTop variant="default" position="bottom-right" />
);

export const FloatingBackToTop = () => (
  <EnhancedBackToTop variant="floating" position="bottom-right" showHomeButton />
);

export const MinimalBackToTop = () => (
  <EnhancedBackToTop variant="minimal" position="bottom-left" />
);
