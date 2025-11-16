import { useEffect, useState } from 'react';

interface PerformanceMetrics {
  fcp: number | null;
  lcp: number | null;
  fid: number | null;
  cls: number | null;
  ttfb: number | null;
  domContentLoaded: number | null;
  loadComplete: number | null;
}

interface WebVitals {
  name: string;
  value: number;
  rating: 'good' | 'needs-improvement' | 'poor';
}

const usePerformance = () => {
  const [metrics, setMetrics] = useState<PerformanceMetrics>({
    fcp: null,
    lcp: null,
    fid: null,
    cls: null,
    ttfb: null,
    domContentLoaded: null,
    loadComplete: null,
  });

  const [webVitals, setWebVitals] = useState<WebVitals[]>([]);

  useEffect(() => {
    // Check if PerformanceObserver is supported
    if (!('PerformanceObserver' in window)) {
      console.warn('PerformanceObserver not supported');
      return;
    }

    // First Contentful Paint (FCP)
    const fcpObserver = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      const fcpEntry = entries.find((entry) => entry.name === 'first-contentful-paint');
      if (fcpEntry) {
        setMetrics(prev => ({ ...prev, fcp: fcpEntry.startTime }));
      }
    });

    // Largest Contentful Paint (LCP)
    const lcpObserver = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      const lcpEntry = entries[entries.length - 1];
      if (lcpEntry) {
        setMetrics(prev => ({ ...prev, lcp: lcpEntry.startTime }));
      }
    });

    // First Input Delay (FID)
    const fidObserver = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      const fidEntry = entries[0];
      if (fidEntry) {
        setMetrics(prev => ({ ...prev, fid: fidEntry.processingStart - fidEntry.startTime }));
      }
    });

    // Cumulative Layout Shift (CLS)
    let clsValue = 0;
    const clsObserver = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (!entry.hadRecentInput) {
          clsValue += (entry as PerformanceLayoutShiftEntry).value;
        }
      }
      setMetrics(prev => ({ ...prev, cls: clsValue }));
    });

    try {
      fcpObserver.observe({ entryTypes: ['paint'] });
      lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });
      fidObserver.observe({ entryTypes: ['first-input'] });
      clsObserver.observe({ entryTypes: ['layout-shift'] });
    } catch (error) {
      console.warn('Error setting up performance observers:', error);
    }

    // Time to First Byte (TTFB)
    const navigationEntry = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
    if (navigationEntry) {
      setMetrics(prev => ({ ...prev, ttfb: navigationEntry.responseStart - navigationEntry.requestStart }));
    }

    // DOM Content Loaded
    const domContentLoaded = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
    if (domContentLoaded) {
      setMetrics(prev => ({ ...prev, domContentLoaded: domContentLoaded.domContentLoadedEventEnd - domContentLoaded.domContentLoadedEventStart }));
    }

    // Load Complete
    const loadComplete = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
    if (loadComplete) {
      setMetrics(prev => ({ ...prev, loadComplete: loadComplete.loadEventEnd - loadComplete.loadEventStart }));
    }

    // Cleanup observers
    return () => {
      fcpObserver.disconnect();
      lcpObserver.disconnect();
      fidObserver.disconnect();
      clsObserver.disconnect();
    };
  }, []);

  // Calculate Web Vitals ratings
  useEffect(() => {
    const vitals: WebVitals[] = [];

    if (metrics.fcp !== null) {
      vitals.push({
        name: 'FCP',
        value: metrics.fcp,
        rating: metrics.fcp < 1800 ? 'good' : metrics.fcp < 3000 ? 'needs-improvement' : 'poor'
      });
    }

    if (metrics.lcp !== null) {
      vitals.push({
        name: 'LCP',
        value: metrics.lcp,
        rating: metrics.lcp < 2500 ? 'good' : metrics.lcp < 4000 ? 'needs-improvement' : 'poor'
      });
    }

    if (metrics.fid !== null) {
      vitals.push({
        name: 'FID',
        value: metrics.fid,
        rating: metrics.fid < 100 ? 'good' : metrics.fid < 300 ? 'needs-improvement' : 'poor'
      });
    }

    if (metrics.cls !== null) {
      vitals.push({
        name: 'CLS',
        value: metrics.cls,
        rating: metrics.cls < 0.1 ? 'good' : metrics.cls < 0.25 ? 'needs-improvement' : 'poor'
      });
    }

    setWebVitals(vitals);
  }, [metrics]);

  // Send metrics to analytics (if configured)
  const sendToAnalytics = (customMetrics?: Partial<PerformanceMetrics>) => {
    const allMetrics = { ...metrics, ...customMetrics };
    
    // Example: Send to Google Analytics 4
    if (typeof window !== 'undefined' && (window as Window & { gtag?: (command: string, action: string, params: Record<string, unknown>) => void }).gtag) {
      (window as Window & { gtag: (command: string, action: string, params: Record<string, unknown>) => void }).gtag('event', 'performance_metrics', {
        event_category: 'Web Vitals',
        value: allMetrics.lcp,
        custom_parameters: {
          fcp: allMetrics.fcp,
          lcp: allMetrics.lcp,
          fid: allMetrics.fid,
          cls: allMetrics.cls,
          ttfb: allMetrics.ttfb,
        }
      });
    }

    // Example: Send to custom analytics endpoint
    if (process.env.NODE_ENV === 'production') {
      fetch('/api/analytics/performance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(allMetrics)
      }).catch(console.error);
    }
  };

  // Get performance score (0-100)
  const getPerformanceScore = (): number => {
    if (webVitals.length === 0) return 0;
    
    const scores = webVitals.map(vital => {
      switch (vital.rating) {
        case 'good': return 100;
        case 'needs-improvement': return 50;
        case 'poor': return 0;
        default: return 0;
      }
    });
    
    return Math.round(scores.reduce((sum, score) => sum + score, 0) / scores.length);
  };

  return {
    metrics,
    webVitals,
    performanceScore: getPerformanceScore(),
    sendToAnalytics,
    isLoading: Object.values(metrics).every(value => value === null)
  };
};

export default usePerformance;
