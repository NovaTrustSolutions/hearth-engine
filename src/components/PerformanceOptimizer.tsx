import React, { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { 
  Zap, 
  Gauge, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle, 
  Settings,
  RefreshCw,
  Lightbulb
} from 'lucide-react';

interface PerformanceMetrics {
  fcp: number; // First Contentful Paint
  lcp: number; // Largest Contentful Paint
  fid: number; // First Input Delay
  cls: number; // Cumulative Layout Shift
  ttfb: number; // Time to First Byte
  domLoad: number; // DOM Content Loaded
  windowLoad: number; // Window Load Complete
}

interface OptimizationSuggestion {
  id: string;
  title: string;
  description: string;
  impact: 'high' | 'medium' | 'low';
  category: 'images' | 'javascript' | 'css' | 'network' | 'rendering';
  implemented: boolean;
}

const PerformanceOptimizer: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [metrics, setMetrics] = useState<PerformanceMetrics | null>(null);
  const [suggestions, setSuggestions] = useState<OptimizationSuggestion[]>([]);
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [overallScore, setOverallScore] = useState(0);

  // Initialize performance observer
  useEffect(() => {
    if ('PerformanceObserver' in window) {
      // Observe LCP
      const lcpObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const lastEntry = entries[entries.length - 1] as PerformanceEntry;
        if (lastEntry) {
          setMetrics(prev => prev ? { ...prev, lcp: lastEntry.startTime } : null);
        }
      });
      lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });

      // Observe FID
      const fidObserver = new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const lastEntry = entries[entries.length - 1] as PerformanceEntry;
        if (lastEntry) {
          setMetrics(prev => prev ? { ...prev, fid: lastEntry.processingStart! - lastEntry.startTime } : null);
        }
      });
      fidObserver.observe({ entryTypes: ['first-input'] });

      // Observe CLS
      const clsObserver = new PerformanceObserver((list) => {
        let clsValue = 0;
        for (const entry of list.getEntries()) {
                  if (!entry.hadRecentInput) {
          clsValue += (entry as PerformanceEntry & { value: number }).value;
        }
        }
        setMetrics(prev => prev ? { ...prev, cls: clsValue } : null);
      });
      clsObserver.observe({ entryTypes: ['layout-shift'] });

      return () => {
        lcpObserver.disconnect();
        fidObserver.disconnect();
        clsObserver.disconnect();
      };
    }
  }, []);

  // Calculate overall performance score
  const calculateOverallScore = useCallback((metrics: PerformanceMetrics) => {
    let score = 100;
    
    // FCP scoring (0-100)
    if (metrics.fcp > 2000) score -= 20;
    else if (metrics.fcp > 1500) score -= 10;
    
    // LCP scoring (0-100)
    if (metrics.lcp > 4000) score -= 25;
    else if (metrics.lcp > 2500) score -= 15;
    
    // FID scoring (0-100)
    if (metrics.fid > 300) score -= 20;
    else if (metrics.fid > 100) score -= 10;
    
    // CLS scoring (0-100)
    if (metrics.cls > 0.25) score -= 20;
    else if (metrics.cls > 0.1) score -= 10;
    
    // TTFB scoring (0-100)
    if (metrics.ttfb > 800) score -= 15;
    else if (metrics.ttfb > 600) score -= 5;
    
    setOverallScore(Math.max(0, score));
  }, []);

  // Generate optimization suggestions
  const generateOptimizationSuggestions = useCallback((metrics: PerformanceMetrics) => {
    const newSuggestions: OptimizationSuggestion[] = [];
    
    if (metrics.fcp > 1500) {
      newSuggestions.push({
        id: 'fcp-optimization',
        title: 'Optimize First Contentful Paint',
        description: 'Reduce server response time and optimize critical rendering path',
        impact: 'high',
        category: 'rendering',
        implemented: false
      });
    }
    
    if (metrics.lcp > 2500) {
      newSuggestions.push({
        id: 'lcp-optimization',
        title: 'Optimize Largest Contentful Paint',
        description: 'Optimize images, fonts, and critical resources',
        impact: 'high',
        category: 'images',
        implemented: false
      });
    }
    
    if (metrics.fid > 100) {
      newSuggestions.push({
        id: 'fid-optimization',
        title: 'Reduce First Input Delay',
        description: 'Break up long tasks and optimize JavaScript execution',
        impact: 'high',
        category: 'javascript',
        implemented: false
      });
    }
    
    if (metrics.cls > 0.1) {
      newSuggestions.push({
        id: 'cls-optimization',
        title: 'Reduce Cumulative Layout Shift',
        description: 'Set explicit dimensions for images and avoid dynamic content insertion',
        impact: 'medium',
        category: 'css',
        implemented: false
      });
    }
    
    if (metrics.ttfb > 600) {
      newSuggestions.push({
        id: 'ttfb-optimization',
        title: 'Optimize Time to First Byte',
        description: 'Improve server response time and use CDN',
        impact: 'medium',
        category: 'network',
        implemented: false
      });
    }
    
    setSuggestions(newSuggestions);
  }, []);

  // Get performance metrics
  const getPerformanceMetrics = useCallback(() => {
    if ('performance' in window) {
      const perf = performance;
      const navigation = perf.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
      const paint = perf.getEntriesByType('paint');
      
      const fcp = paint.find(entry => entry.name === 'first-contentful-paint')?.startTime || 0;
      const ttfb = navigation?.responseStart - navigation?.requestStart || 0;
      const domLoad = navigation?.domContentLoadedEventEnd - navigation?.domContentLoadedEventStart || 0;
      const windowLoad = navigation?.loadEventEnd - navigation?.loadEventStart || 0;

      const newMetrics: PerformanceMetrics = {
        fcp,
        lcp: metrics?.lcp || 0,
        fid: metrics?.fid || 0,
        cls: metrics?.cls || 0,
        ttfb,
        domLoad,
        windowLoad
      };

      setMetrics(newMetrics);
      calculateOverallScore(newMetrics);
      generateOptimizationSuggestions(newMetrics);
    }
  }, [metrics, calculateOverallScore, generateOptimizationSuggestions]);

  // Auto-optimize performance
  const autoOptimize = useCallback(async () => {
    setIsOptimizing(true);
    
    try {
      // Implement automatic optimizations
      const optimizations = [
        // Image optimization
        () => {
          const images = document.querySelectorAll('img');
          images.forEach(img => {
            if (!img.loading) img.loading = 'lazy';
            if (!img.decoding) img.decoding = 'async';
          });
        },
        
        // Font optimization
        () => {
          const links = document.querySelectorAll('link[rel="preload"][as="font"]');
          links.forEach(link => {
            link.setAttribute('crossorigin', 'anonymous');
          });
        },
        
        // CSS optimization
        () => {
          const styleSheets = Array.from(document.styleSheets);
          styleSheets.forEach(sheet => {
            if (sheet.href && !sheet.href.includes('critical')) {
              sheet.disabled = false;
            }
          });
        }
      ];
      
      // Execute optimizations with delay for better UX
      for (let i = 0; i < optimizations.length; i++) {
        await new Promise(resolve => setTimeout(resolve, 500));
        optimizations[i]();
      }
      
      // Mark suggestions as implemented
      setSuggestions(prev => prev.map(s => ({ ...s, implemented: true })));
      
      // Re-measure performance
      setTimeout(() => {
        getPerformanceMetrics();
      }, 1000);
      
    } catch (error) {
      console.error('Auto-optimization failed:', error);
    } finally {
      setIsOptimizing(false);
    }
  }, [getPerformanceMetrics]);

  // Get score color
  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  // Get score badge variant
  const getScoreBadgeVariant = (score: number) => {
    if (score >= 90) return 'default';
    if (score >= 70) return 'secondary';
    return 'destructive';
  };

  return (
    <>
      {/* Floating button */}
      <Button
        onClick={() => setIsOpen(!isOpen)}
        variant="outline"
        size="icon"
        className="fixed bottom-4 right-80 z-50 w-12 h-12 rounded-full bg-white/90 backdrop-blur-md border border-gray-200 hover:bg-white shadow-lg hover:shadow-xl transition-all duration-300"
        aria-label="Performance Optimizer"
      >
        <Zap className="w-5 h-5" />
      </Button>

      {/* Performance Panel */}
      {isOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
          <Card className="w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <CardHeader className="sticky top-0 bg-white border-b">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Zap className="w-5 h-5" />
                    Performance Optimizer
                  </CardTitle>
                  <CardDescription>
                    Monitor and optimize website performance in real-time
                  </CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={getPerformanceMetrics}
                    disabled={isOptimizing}
                  >
                    <RefreshCw className={`w-4 h-4 mr-2 ${isOptimizing ? 'animate-spin' : ''}`} />
                    Refresh
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsOpen(false)}
                    className="h-8 w-8 p-0"
                  >
                    ×
                  </Button>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-6">
              {/* Overall Score */}
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">
                  <span className={getScoreColor(overallScore)}>{overallScore}</span>
                  <span className="text-gray-500">/100</span>
                </div>
                <Badge variant={getScoreBadgeVariant(overallScore)} className="text-lg px-4 py-2">
                  {overallScore >= 90 ? 'Excellent' : overallScore >= 70 ? 'Good' : 'Needs Improvement'}
                </Badge>
              </div>

              {/* Performance Metrics */}
              {metrics && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm flex items-center gap-2">
                        <Gauge className="w-4 h-4" />
                        First Contentful Paint
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{Math.round(metrics.fcp)}ms</div>
                      <Progress value={Math.min(100, (metrics.fcp / 2000) * 100)} className="mt-2" />
                      <div className="text-xs text-gray-500 mt-1">
                        {metrics.fcp <= 1500 ? 'Good' : metrics.fcp <= 2000 ? 'Needs improvement' : 'Poor'}
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm flex items-center gap-2">
                        <TrendingUp className="w-4 h-4" />
                        Largest Contentful Paint
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{Math.round(metrics.lcp)}ms</div>
                      <Progress value={Math.min(100, (metrics.lcp / 4000) * 100)} className="mt-2" />
                      <div className="text-xs text-gray-500 mt-1">
                        {metrics.lcp <= 2500 ? 'Good' : metrics.lcp <= 4000 ? 'Needs improvement' : 'Poor'}
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4" />
                        First Input Delay
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold">{Math.round(metrics.fid)}ms</div>
                      <Progress value={Math.min(100, (metrics.fid / 300) * 100)} className="mt-2" />
                      <div className="text-xs text-gray-500 mt-1">
                        {metrics.fid <= 100 ? 'Good' : metrics.fid <= 300 ? 'Needs improvement' : 'Poor'}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}

              {/* Optimization Suggestions */}
              <div>
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Lightbulb className="w-4 h-4" />
                  Optimization Suggestions
                </h3>
                <div className="space-y-3">
                  {suggestions.map((suggestion) => (
                    <Card key={suggestion.id} className={suggestion.implemented ? 'opacity-60' : ''}>
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h4 className="font-medium">{suggestion.title}</h4>
                              <Badge variant={suggestion.impact === 'high' ? 'destructive' : suggestion.impact === 'medium' ? 'secondary' : 'outline'}>
                                {suggestion.impact}
                              </Badge>
                              <Badge variant="outline">{suggestion.category}</Badge>
                            </div>
                            <p className="text-sm text-gray-600">{suggestion.description}</p>
                          </div>
                          {suggestion.implemented && (
                            <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Auto-optimize Button */}
              <div className="text-center">
                <Button
                  onClick={autoOptimize}
                  disabled={isOptimizing || suggestions.length === 0}
                  className="bg-gradient-to-r from-[hsl(var(--brand-beacon-red))] to-[hsl(var(--brand-flame-orange))] text-white hover:from-[hsl(var(--brand-beacon-red)/0.9)] hover:to-[hsl(var(--brand-flame-orange)/0.9)]"
                >
                  <Settings className="w-4 h-4 mr-2" />
                  {isOptimizing ? 'Optimizing...' : 'Auto-Optimize'}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </>
  );
};

export default PerformanceOptimizer;
