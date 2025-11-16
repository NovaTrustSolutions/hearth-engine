import React, { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Activity, Zap, Clock, TrendingUp, AlertTriangle, CheckCircle } from 'lucide-react';

interface PerformanceMetrics {
  fcp: number | null;
  lcp: number | null;
  fid: number | null;
  cls: number | null;
  ttfb: number | null;
  domContentLoaded: number | null;
  loadComplete: number | null;
}

interface WebVital {
  name: string;
  value: number;
  rating: 'good' | 'needs-improvement' | 'poor';
  target: number;
  unit: string;
}

export const PerformanceMonitor: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [metrics, setMetrics] = useState<PerformanceMetrics>({
    fcp: null,
    lcp: null,
    fid: null,
    cls: null,
    ttfb: null,
    domContentLoaded: null,
    loadComplete: null,
  });
  const [webVitals, setWebVitals] = useState<WebVital[]>([]);
  const [overallScore, setOverallScore] = useState<number>(0);

  const getPerformanceMetrics = useCallback(() => {
    try {
      // First Contentful Paint (FCP)
      const fcpEntries = performance.getEntriesByType('paint');
      const fcpEntry = fcpEntries.find(entry => entry.name === 'first-contentful-paint');
      const fcp = fcpEntry ? Math.round(fcpEntry.startTime) : null;

      // Largest Contentful Paint (LCP)
      const lcpEntries = performance.getEntriesByType('largest-contentful-paint');
      const lcp = lcpEntries.length > 0 ? Math.round(lcpEntries[lcpEntries.length - 1].startTime) : null;

      // First Input Delay (FID)
      const fidEntries = performance.getEntriesByType('first-input');
      const fid = fidEntries.length > 0 ? Math.round(fidEntries[0].processingStart - fidEntries[0].startTime) : null;

      // Cumulative Layout Shift (CLS)
      const clsEntries = performance.getEntriesByType('layout-shift');
      let cls = 0;
      if (clsEntries.length > 0) {
        clsEntries.forEach(entry => {
          const layoutShiftEntry = entry as PerformanceLayoutShiftEntry;
          if (!layoutShiftEntry.hadRecentInput) {
            cls += layoutShiftEntry.value;
          }
        });
      }

      // Time to First Byte (TTFB)
      const navigationEntries = performance.getEntriesByType('navigation');
      const navigationEntry = navigationEntries[0] as PerformanceNavigationTiming;
      const ttfb = navigationEntry ? Math.round(navigationEntry.responseStart - navigationEntry.requestStart) : null;

      // DOM Content Loaded
      const domContentLoaded = navigationEntry ? Math.round(navigationEntry.domContentLoadedEventEnd - navigationEntry.domContentLoadedEventStart) : null;

      // Load Complete
      const loadComplete = navigationEntry ? Math.round(navigationEntry.loadEventEnd - navigationEntry.loadEventStart) : null;

      setMetrics({
        fcp,
        lcp,
        fid,
        cls: Math.round(cls * 1000) / 1000, // Round to 3 decimal places
        ttfb,
        domContentLoaded,
        loadComplete,
      });
    } catch (error) {
      console.warn('Error getting performance metrics:', error);
    }
  }, []);

  // Calculate Web Vitals ratings
  useEffect(() => {
    const vitals: WebVital[] = [];

    if (metrics.fcp !== null) {
      vitals.push({
        name: 'FCP',
        value: metrics.fcp,
        rating: metrics.fcp < 1800 ? 'good' : metrics.fcp < 3000 ? 'needs-improvement' : 'poor',
        target: 1800,
        unit: 'ms'
      });
    }

    if (metrics.lcp !== null) {
      vitals.push({
        name: 'LCP',
        value: metrics.lcp,
        rating: metrics.lcp < 2500 ? 'good' : metrics.lcp < 4000 ? 'needs-improvement' : 'poor',
        target: 2500,
        unit: 'ms'
      });
    }

    if (metrics.fid !== null) {
      vitals.push({
        name: 'FID',
        value: metrics.fid,
        rating: metrics.fid < 100 ? 'good' : metrics.fid < 300 ? 'needs-improvement' : 'poor',
        target: 100,
        unit: 'ms'
      });
    }

    if (metrics.cls !== null) {
      vitals.push({
        name: 'CLS',
        value: metrics.cls,
        rating: metrics.cls < 0.1 ? 'good' : metrics.cls < 0.25 ? 'needs-improvement' : 'poor',
        target: 0.1,
        unit: ''
      });
    }

    setWebVitals(vitals);

    // Calculate overall score
    if (vitals.length > 0) {
      const scores = vitals.map(vital => {
        switch (vital.rating) {
          case 'good': return 100;
          case 'needs-improvement': return 60;
          case 'poor': return 20;
          default: return 0;
        }
      });
      const averageScore = scores.reduce((sum, score) => sum + score, 0) / scores.length;
      setOverallScore(Math.round(averageScore));
    }
  }, [metrics]);

  useEffect(() => {
    // Get initial metrics
    getPerformanceMetrics();

    // Set up performance observer for real-time updates
    const observer = new PerformanceObserver((list) => {
      getPerformanceMetrics();
    });

    try {
      observer.observe({ entryTypes: ['paint', 'largest-contentful-paint', 'first-input', 'layout-shift'] });
    } catch (error) {
      console.warn('Performance observer not supported:', error);
    }

    return () => observer.disconnect();
  }, [getPerformanceMetrics]);

  const getRatingColor = (rating: string) => {
    switch (rating) {
      case 'good': return 'bg-green-100 text-green-800 border-green-200';
      case 'needs-improvement': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'poor': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getRatingIcon = (rating: string) => {
    switch (rating) {
      case 'good': return <CheckCircle className="w-4 h-4" />;
      case 'needs-improvement': return <AlertTriangle className="w-4 h-4" />;
      case 'poor': return <AlertTriangle className="w-4 h-4" />;
      default: return <Activity className="w-4 h-4" />;
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <>
      {/* Floating button */}
      <Button
        onClick={() => setIsOpen(!isOpen)}
        variant="outline"
        size="icon"
        className="fixed bottom-4 right-96 z-50 w-12 h-12 rounded-full bg-white/90 backdrop-blur-md border border-gray-200 hover:bg-white shadow-lg hover:shadow-xl transition-all duration-300"
        aria-label="Performance Monitor"
      >
        <Activity className="w-5 h-5" />
      </Button>

      {/* Performance Dashboard */}
      {isOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <Card className="w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <CardHeader className="sticky top-0 bg-white border-b">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Activity className="w-5 h-5" />
                    Performance Monitor
                  </CardTitle>
                  <CardDescription>
                    Real-time web performance metrics and Core Web Vitals
                  </CardDescription>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsOpen(false)}
                  className="h-8 w-8 p-0"
                >
                  ×
                </Button>
              </div>
            </CardHeader>

            <CardContent className="space-y-6">
              {/* Overall Score */}
              <div className="text-center p-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg">
                <div className="text-4xl font-bold mb-2">
                  <span className={getScoreColor(overallScore)}>{overallScore}</span>
                  <span className="text-gray-500">/100</span>
                </div>
                <div className="text-lg text-gray-600 mb-4">Performance Score</div>
                <Progress value={overallScore} className="w-full max-w-md mx-auto" />
              </div>

              {/* Core Web Vitals */}
              <div>
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Zap className="w-5 h-5" />
                  Core Web Vitals
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {webVitals.map((vital) => (
                    <Card key={vital.name} className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">{vital.name}</span>
                        <Badge variant="outline" className={getRatingColor(vital.rating)}>
                          {getRatingIcon(vital.rating)}
                          <span className="ml-1 capitalize">{vital.rating}</span>
                        </Badge>
                      </div>
                      <div className="text-2xl font-bold mb-2">
                        {vital.value}{vital.unit}
                      </div>
                      <div className="text-sm text-gray-500">
                        Target: {vital.target}{vital.unit}
                      </div>
                      <Progress 
                        value={(vital.value / vital.target) * 100} 
                        className="mt-2"
                        max={100}
                      />
                    </Card>
                  ))}
                </div>
              </div>

              {/* Additional Metrics */}
              <div>
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  Additional Metrics
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {metrics.ttfb !== null && (
                    <Card className="p-4 text-center">
                      <div className="text-sm text-gray-500 mb-1">TTFB</div>
                      <div className="text-xl font-bold">{metrics.ttfb}ms</div>
                    </Card>
                  )}
                  {metrics.domContentLoaded !== null && (
                    <Card className="p-4 text-center">
                      <div className="text-sm text-gray-500 mb-1">DOM Ready</div>
                      <div className="text-xl font-bold">{metrics.domContentLoaded}ms</div>
                    </Card>
                  )}
                  {metrics.loadComplete !== null && (
                    <Card className="p-4 text-center">
                      <div className="text-sm text-gray-500 mb-1">Load Complete</div>
                      <div className="text-xl font-bold">{metrics.loadComplete}ms</div>
                    </Card>
                  )}
                </div>
              </div>

              {/* Performance Tips */}
              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-semibold text-blue-800 mb-2 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4" />
                  Performance Tips
                </h4>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li>• FCP should be under 1.8s for good performance</li>
                  <li>• LCP should be under 2.5s for good performance</li>
                  <li>• FID should be under 100ms for good performance</li>
                  <li>• CLS should be under 0.1 for good performance</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </>
  );
};
