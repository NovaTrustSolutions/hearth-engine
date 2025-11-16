import { useEffect, useRef, useState, useCallback } from 'react';

interface UseIntersectionObserverOptions {
  threshold?: number;
  rootMargin?: string;
  triggerOnce?: boolean;
  delay?: number;
  animationClass?: string;
}

interface AnimationConfig {
  enter: string;
  exit: string;
  duration: number;
  delay?: number;
}

const defaultAnimations: Record<string, AnimationConfig> = {
  fadeIn: {
    enter: 'opacity-100 translate-y-0 scale-100',
    exit: 'opacity-0 translate-y-8 scale-95',
    duration: 600,
  },
  slideInLeft: {
    enter: 'opacity-100 translate-x-0',
    exit: 'opacity-0 -translate-x-8',
    duration: 500,
  },
  slideInRight: {
    enter: 'opacity-100 translate-x-0',
    exit: 'opacity-0 translate-x-8',
    duration: 500,
  },
  slideInUp: {
    enter: 'opacity-100 translate-y-0',
    exit: 'opacity-0 translate-y-8',
    duration: 500,
  },
  slideInDown: {
    enter: 'opacity-100 translate-y-0',
    exit: 'opacity-0 -translate-y-8',
    duration: 500,
  },
  scaleIn: {
    enter: 'opacity-100 scale-100',
    exit: 'opacity-0 scale-95',
    duration: 400,
  },
  rotateIn: {
    enter: 'opacity-100 rotate-0',
    exit: 'opacity-0 rotate-12',
    duration: 500,
  },
};

export const useIntersectionObserver = (
  options: UseIntersectionObserverOptions = {}
) => {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const [hasTriggered, setHasTriggered] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const elementRef = useRef<HTMLElement>(null);
  const animationTimeoutRef = useRef<NodeJS.Timeout>();

  const { 
    threshold = 0.1, 
    rootMargin = '0px 0px -50px 0px', 
    triggerOnce = true,
    delay = 0,
    animationClass = 'fadeIn'
  } = options;

  const animation = defaultAnimations[animationClass] || defaultAnimations.fadeIn;

  const triggerAnimation = useCallback(() => {
    if (isAnimating) return;
    
    setIsAnimating(true);
    
    if (delay > 0) {
      animationTimeoutRef.current = setTimeout(() => {
        setIsIntersecting(true);
        setIsAnimating(false);
      }, delay);
    } else {
      setIsIntersecting(true);
      setIsAnimating(false);
    }
  }, [delay, isAnimating]);

  const resetAnimation = useCallback(() => {
    if (triggerOnce && hasTriggered) return;
    
    if (animationTimeoutRef.current) {
      clearTimeout(animationTimeoutRef.current);
    }
    
    setIsIntersecting(false);
    setIsAnimating(false);
  }, [triggerOnce, hasTriggered]);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const intersecting = entry.isIntersecting;
        
        if (intersecting) {
          triggerAnimation();
          if (triggerOnce && !hasTriggered) {
            setHasTriggered(true);
          }
        } else if (!triggerOnce || !hasTriggered) {
          resetAnimation();
        }
      },
      {
        threshold,
        rootMargin,
      }
    );

    observer.observe(element);

    return () => {
      observer.unobserve(element);
      if (animationTimeoutRef.current) {
        clearTimeout(animationTimeoutRef.current);
      }
    };
  }, [threshold, rootMargin, triggerOnce, hasTriggered, triggerAnimation, resetAnimation]);

  return { 
    elementRef, 
    isIntersecting, 
    hasTriggered, 
    isAnimating,
    animation 
  };
};

export const useScrollAnimation = (animationClass: string = 'fadeIn', options?: Partial<UseIntersectionObserverOptions>) => {
  const { elementRef, isIntersecting, animation } = useIntersectionObserver({
    animationClass,
    ...options,
  });

  const className = `transition-all duration-${animation.duration} ease-out ${
    isIntersecting ? animation.enter : animation.exit
  }`;

  return {
    elementRef,
    className,
    isIntersecting,
    animation,
  };
};

export const useStaggeredAnimation = <T = unknown>(
  items: T[],
  animationClass: string = 'fadeIn',
  staggerDelay: number = 100
) => {
  const [animatedItems, setAnimatedItems] = useState<Set<number>>(new Set());
  const { elementRef, isIntersecting } = useIntersectionObserver({
    animationClass,
    threshold: 0.1,
  });

  useEffect(() => {
    if (isIntersecting && animatedItems.size < items.length) {
      const timer = setTimeout(() => {
        setAnimatedItems(prev => {
          const next = new Set(prev);
          next.add(animatedItems.size);
          return next;
        });
      }, staggerDelay);

      return () => clearTimeout(timer);
    }
  }, [isIntersecting, animatedItems.size, items.length, staggerDelay]);

  const getItemAnimation = (index: number) => {
    const isAnimated = animatedItems.has(index);
    const animation = defaultAnimations[animationClass] || defaultAnimations.fadeIn;
    
    return {
      className: `transition-all duration-${animation.duration} ease-out ${
        isAnimated ? animation.enter : animation.exit
      }`,
      isAnimated,
    };
  };

  return {
    elementRef,
    getItemAnimation,
    animatedItems,
  };
};

// Predefined animation combinations
export const animations = {
  hero: {
    title: 'slideInUp',
    subtitle: 'slideInUp',
    logo: 'scaleIn',
    cta: 'slideInUp',
  },
  card: {
    container: 'fadeIn',
    content: 'slideInUp',
  },
  section: {
    header: 'slideInUp',
    content: 'fadeIn',
  },
  list: {
    container: 'fadeIn',
    items: 'slideInLeft',
  },
};
