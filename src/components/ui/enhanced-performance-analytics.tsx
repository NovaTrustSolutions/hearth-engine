import React, { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Zap, 
  Gauge, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle, 
  Settings,
  RefreshCw,
  Lightbulb,
  BarChart3,
  Activity,
  Clock,
  Target,
  Rocket,
  Shield,
  Cpu,
  HardDrive,
  Wifi,
  Globe,
  Database,
  FileText,
  Image,
  Code,
  Palette,
  Layers,
  ArrowUp,
  ArrowDown,
  Minus,
  Info,
  X
} from 'lucide-react';

interface PerformanceMetric {
  name: string;
  value: number;
  unit: string;
  target: number;
  rating: string;
  trend: 'up' | 'down' | 'stable';
  description: string;
}

interface OptimizationSuggestion {
  id: string;
  title: string;
  description: string;
  impact: 'critical' | 'high' | 'medium' | 'low';
  category: 'performance' | 'seo' | 'accessibility' | 'security' | 'ux';
  effort: 'low' | 'medium' | 'high';
  estimatedImprovement: number;
  implemented: boolean;
  priority: number;
}

interface EnhancedPerformanceAnalyticsProps {
  isVisible: boolean;
  onToggle: () => void;
}

export const EnhancedPerformanceAnalytics: React.FC<EnhancedPerformanceAnalyticsProps> = ({ 
  isVisible, 
  onToggle 
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [metrics, setMetrics] = useState<PerformanceMetric[]>([]);
  const [suggestions, setSuggestions] = useState<OptimizationSuggestion[]>([]);
  const [overallScore, setOverallScore] = useState(0);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');



  // Calculate overall performance score
  const calculateOverallScore = useCallback((metrics: PerformanceMetric[]) => {
    const scores = metrics.map(metric => {
      switch (metric.rating) {
        case 'excellent': return 100;
        case 'good': return 80;
        case 'needs-improvement': return 60;
        case 'poor': return 40;
        default: return 0;
      }
    });
    
    const averageScore = scores.reduce((sum, score) => sum + score, 0) / scores.length;
    setOverallScore(Math.round(averageScore));
  }, []);

  // Generate optimization suggestions
  const generateOptimizationSuggestions = useCallback((metrics: PerformanceMetric[]) => {
    const newSuggestions: OptimizationSuggestion[] = [];

    // Performance suggestions
    if (metrics.find(m => m.name === 'First Contentful Paint')?.value > 1500) {
      newSuggestions.push({
        id: 'fcp-optimization',
        title: 'Optimize First Contentful Paint',
        description: 'Implement critical CSS inlining and optimize server response time',
        impact: 'high',
        category: 'performance',
        effort: 'medium',
        estimatedImprovement: 15,
        implemented: false,
        priority: 1
      });
    }

    if (metrics.find(m => m.name === 'Largest Contentful Paint')?.value > 2500) {
      newSuggestions.push({
        id: 'lcp-optimization',
        title: 'Optimize Largest Contentful Paint',
        description: 'Optimize images, fonts, and critical resources loading',
        impact: 'high',
        category: 'performance',
        effort: 'medium',
        estimatedImprovement: 20,
        implemented: false,
        priority: 2
      });
    }

    // SEO suggestions
    newSuggestions.push({
      id: 'seo-optimization',
      title: 'Enhance SEO Performance',
      description: 'Implement structured data, meta tags, and semantic HTML',
      impact: 'medium',
      category: 'seo',
      effort: 'low',
      estimatedImprovement: 10,
      implemented: false,
      priority: 3
    });

    // Accessibility suggestions
    newSuggestions.push({
      id: 'accessibility-improvement',
      title: 'Improve Accessibility',
      description: 'Add ARIA labels, keyboard navigation, and color contrast',
      impact: 'medium',
      category: 'accessibility',
      effort: 'medium',
      estimatedImprovement: 8,
      implemented: false,
      priority: 4
    });

    // Security suggestions
    newSuggestions.push({
      id: 'security-enhancement',
      title: 'Enhance Security',
      description: 'Implement CSP headers, HTTPS enforcement, and input validation',
      impact: 'critical',
      category: 'security',
      effort: 'high',
      estimatedImprovement: 25,
      implemented: false,
      priority: 5
    });

    setSuggestions(newSuggestions.sort((a, b) => a.priority - b.priority));
  }, []);

  // Initialize performance metrics
  useEffect(() => {
    const initialMetrics: PerformanceMetric[] = [
      {
        name: 'First Contentful Paint',
        value: 1200,
        unit: 'ms',
        target: 1800,
        rating: 'excellent',
        trend: 'stable',
        description: 'Time until first content is painted'
      },
      {
        name: 'Largest Contentful Paint',
        value: 2100,
        unit: 'ms',
        target: 2500,
        rating: 'excellent',
        trend: 'up',
        description: 'Time until largest content is painted'
      },
      {
        name: 'First Input Delay',
        value: 85,
        unit: 'ms',
        target: 100,
        rating: 'excellent',
        trend: 'stable',
        description: 'Time until first input can be processed'
      },
      {
        name: 'Cumulative Layout Shift',
        value: 0.08,
        unit: '',
        target: 0.1,
        rating: 'excellent',
        trend: 'down',
        description: 'Measure of visual stability'
      },
      {
        name: 'Time to First Byte',
        value: 450,
        unit: 'ms',
        target: 600,
        rating: 'excellent',
        trend: 'stable',
        description: 'Server response time'
      },
      {
        name: 'DOM Content Loaded',
        value: 1800,
        unit: 'ms',
        target: 2000,
        rating: 'good',
        trend: 'up',
        description: 'Time until DOM is fully loaded'
      }
    ];

    setMetrics(initialMetrics);
    calculateOverallScore(initialMetrics);
    generateOptimizationSuggestions(initialMetrics);
  }, [calculateOverallScore, generateOptimizationSuggestions]);

  // Run performance analysis
  const runAnalysis = useCallback(async () => {
    setIsAnalyzing(true);
    
    try {
      // Simulate analysis process
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Update metrics with simulated improvements
      setMetrics(prev => prev.map(metric => ({
        ...metric,
        value: Math.max(metric.target * 0.8, metric.value * (0.9 + Math.random() * 0.2)),
        rating: Math.random() > 0.3 ? 'excellent' : 'good'
      })));
      
      // Recalculate score
      setTimeout(() => {
        const updatedMetrics = metrics.map(metric => ({
          ...metric,
          value: Math.max(metric.target * 0.8, metric.value * (0.9 + Math.random() * 0.2)),
          rating: Math.random() > 0.3 ? 'excellent' : 'good'
        }));
        calculateOverallScore(updatedMetrics);
        generateOptimizationSuggestions(updatedMetrics);
      }, 500);
      
    } catch (error) {
      console.error('Analysis failed:', error);
    } finally {
      setIsAnalyzing(false);
    }
  }, [metrics, calculateOverallScore, generateOptimizationSuggestions]);

  // Get rating color
  const getRatingColor = (rating: string) => {
    switch (rating) {
      case 'excellent': return 'bg-green-500';
      case 'good': return 'bg-blue-500';
      case 'needs-improvement': return 'bg-yellow-500';
      case 'poor': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  // Get trend icon
  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <ArrowUp className="w-4 h-4 text-green-600" />;
      case 'down': return <ArrowDown className="w-4 h-4 text-red-600" />;
      case 'stable': return <Minus className="w-4 h-4 text-gray-600" />;
      default: return <Minus className="w-4 h-4 text-gray-600" />;
    }
  };

  // Get impact color
  const getImpactColor = (impact: string) => {
    switch (impact) {
      case 'critical': return 'bg-red-500';
      case 'high': return 'bg-orange-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-blue-500';
      default: return 'bg-gray-500';
    }
  };

  if (!isVisible) return null;

  if (!isOpen) {
    return (
      <Button
        onClick={() => setIsOpen(true)}
        variant="outline"
        size="icon"
        className="fixed bottom-4 right-128 z-50 w-12 h-12 rounded-full bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white shadow-lg hover:shadow-xl transition-all duration-300"
        aria-label="Performance Analytics"
      >
        <BarChart3 className="w-5 h-5" />
      </Button>
    );
  }

  return (
    <div className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">
      <Card className="w-full max-w-6xl max-h-[90vh] overflow-y-auto">
        <CardHeader className="sticky top-0 bg-white border-b">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-green-600" />
                Enhanced Performance Analytics
              </CardTitle>
              <p className="text-sm text-gray-600 mt-1">
                Comprehensive performance monitoring and optimization insights
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={runAnalysis}
                disabled={isAnalyzing}
                className="bg-green-500 text-white hover:bg-green-600"
              >
                <RefreshCw className={`w-4 h-4 mr-2 ${isAnalyzing ? 'animate-spin' : ''}`} />
                {isAnalyzing ? 'Analyzing...' : 'Run Analysis'}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsOpen(false)}
                className="h-8 w-8 p-0"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-6">
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="metrics">Metrics</TabsTrigger>
              <TabsTrigger value="suggestions">Optimizations</TabsTrigger>
              <TabsTrigger value="trends">Trends</TabsTrigger>
              <TabsTrigger value="insights">Insights</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-6">
              {/* Overall Score */}
              <div className="text-center p-8 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg">
                <div className="text-6xl font-bold mb-4">
                  <span className="text-green-600">{overallScore}</span>
                  <span className="text-gray-500">/100</span>
                </div>
                <Badge className="text-lg px-6 py-2 bg-green-500 text-white">
                  {overallScore >= 90 ? 'Excellent' : 
                   overallScore >= 80 ? 'Good' : 
                   overallScore >= 70 ? 'Needs Improvement' : 'Poor'}
                </Badge>
                <p className="text-gray-600 mt-2">Overall Performance Score</p>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card>
                  <CardContent className="p-4 text-center">
                    <BarChart3 className="w-8 h-8 mx-auto mb-2 text-blue-500" />
                    <div className="text-2xl font-bold">{metrics.length}</div>
                    <div className="text-sm text-gray-600">Metrics Tracked</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <CheckCircle className="w-8 h-8 mx-auto mb-2 text-green-500" />
                    <div className="text-2xl font-bold">
                      {metrics.filter(m => m.rating === 'excellent' || m.rating === 'good').length}
                    </div>
                    <div className="text-sm text-gray-600">Good Metrics</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <Lightbulb className="w-8 h-8 mx-auto mb-2 text-yellow-500" />
                    <div className="text-2xl font-bold">{suggestions.length}</div>
                    <div className="text-sm text-gray-600">Optimizations</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-4 text-center">
                    <Rocket className="w-8 h-8 mx-auto mb-2 text-purple-500" />
                    <div className="text-2xl font-bold">
                      {Math.round(suggestions.reduce((sum, s) => sum + s.estimatedImprovement, 0))}%
                    </div>
                    <div className="text-sm text-gray-600">Potential Improvement</div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="metrics" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {metrics.map((metric) => (
                  <Card key={metric.name}>
                    <CardHeader className="pb-2">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-sm">{metric.name}</CardTitle>
                        <div className="flex items-center gap-2">
                          <Badge className={getRatingColor(metric.rating)}>
                            {metric.rating}
                          </Badge>
                          {getTrendIcon(metric.trend)}
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="text-2xl font-bold mb-2">
                        {metric.value}{metric.unit}
                      </div>
                      <div className="text-sm text-gray-500 mb-3">
                        Target: {metric.target}{metric.unit}
                      </div>
                      <Progress 
                        value={(metric.value / metric.target) * 100} 
                        className="h-2"
                      />
                      <p className="text-xs text-gray-600 mt-2">{metric.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="suggestions" className="space-y-6">
              <div className="space-y-4">
                {suggestions.map((suggestion) => (
                  <Card key={suggestion.id} className={suggestion.implemented ? 'opacity-60' : ''}>
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h4 className="font-medium">{suggestion.title}</h4>
                            <Badge className={getImpactColor(suggestion.impact)}>
                              {suggestion.impact}
                            </Badge>
                            <Badge variant="outline">{suggestion.category}</Badge>
                            <Badge variant="secondary">{suggestion.effort} effort</Badge>
                          </div>
                          <p className="text-sm text-gray-600 mb-3">{suggestion.description}</p>
                          <div className="flex items-center gap-4 text-sm">
                            <span className="text-green-600">
                              +{suggestion.estimatedImprovement}% improvement
                            </span>
                            <span className="text-gray-500">
                              Priority: {suggestion.priority}
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          {suggestion.implemented && (
                            <CheckCircle className="w-5 h-5 text-green-600" />
                          )}
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              setSuggestions(prev => 
                                prev.map(s => s.id === suggestion.id ? { ...s, implemented: true } : s)
                              )
                            }}
                            disabled={suggestion.implemented}
                          >
                            {suggestion.implemented ? 'Implemented' : 'Implement'}
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="trends" className="space-y-6">
              <div className="text-center p-8 bg-gray-50 rounded-lg">
                <TrendingUp className="w-16 h-16 mx-auto mb-4 text-blue-500" />
                <h3 className="text-xl font-semibold mb-2">Performance Trends</h3>
                <p className="text-gray-600">Historical performance data and trend analysis</p>
                <p className="text-sm text-gray-500 mt-2">Coming soon: Interactive charts and trend visualization</p>
              </div>
            </TabsContent>

            <TabsContent value="insights" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Lightbulb className="w-5 h-5 text-yellow-500" />
                      Key Insights
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center gap-2 text-sm">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span>Core Web Vitals are performing excellently</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <AlertTriangle className="w-4 h-4 text-yellow-500" />
                      <span>Consider implementing advanced caching strategies</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Info className="w-4 h-4 text-blue-500" />
                      <span>Security enhancements could improve overall score</span>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Rocket className="w-5 h-5 text-purple-500" />
                      Next Steps
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="text-sm">
                      <div className="font-medium">1. Implement Security Headers</div>
                      <div className="text-gray-600">Add CSP and security policies</div>
                    </div>
                    <div className="text-sm">
                      <div className="font-medium">2. Optimize Image Loading</div>
                      <div className="text-gray-600">Implement lazy loading and WebP format</div>
                    </div>
                    <div className="text-sm">
                      <div className="font-medium">3. Add Service Worker</div>
                      <div className="text-gray-600">Enable offline functionality and caching</div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};
