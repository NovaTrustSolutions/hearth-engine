import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  Activity, 
  Zap, 
  Clock, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle, 
  XCircle,
  RefreshCw,
  BarChart3
} from 'lucide-react';
import usePerformance from '@/hooks/usePerformance';

interface PerformanceAlert {
  id: string;
  type: 'warning' | 'error' | 'info';
  message: string;
  timestamp: Date;
}

const PerformanceDashboard = () => {
  const { metrics, webVitals, performanceScore, sendToAnalytics, isLoading } = usePerformance();
  const [alerts, setAlerts] = useState<PerformanceAlert[]>([]);
  const [showDashboard, setShowDashboard] = useState(false);
  const [autoRefresh, setAutoRefresh] = useState(false);

  // Generate performance alerts
  useEffect(() => {
    const newAlerts: PerformanceAlert[] = [];
    
    webVitals.forEach(vital => {
      if (vital.rating === 'poor') {
        newAlerts.push({
          id: `poor-${vital.name}`,
          type: 'error',
          message: `${vital.name} is performing poorly (${vital.value.toFixed(2)})`,
          timestamp: new Date()
        });
      } else if (vital.rating === 'needs-improvement') {
        newAlerts.push({
          id: `needs-improvement-${vital.name}`,
          type: 'warning',
          message: `${vital.name} needs improvement (${vital.value.toFixed(2)})`,
          timestamp: new Date()
        });
      }
    });

    // Check for specific performance issues
    if (metrics.lcp && metrics.lcp > 4000) {
      newAlerts.push({
        id: 'lcp-slow',
        type: 'error',
        message: 'Largest Contentful Paint is very slow',
        timestamp: new Date()
      });
    }

    if (metrics.cls && metrics.cls > 0.25) {
      newAlerts.push({
        id: 'cls-high',
        type: 'error',
        message: 'Cumulative Layout Shift is too high',
        timestamp: new Date()
      });
    }

    setAlerts(newAlerts);
  }, [webVitals, metrics]);

  // Auto-refresh functionality
  useEffect(() => {
    if (!autoRefresh) return;

    const interval = setInterval(() => {
      window.location.reload();
    }, 30000); // Refresh every 30 seconds

    return () => clearInterval(interval);
  }, [autoRefresh]);

  const getRatingColor = (rating: string) => {
    switch (rating) {
      case 'good': return 'bg-green-500';
      case 'needs-improvement': return 'bg-yellow-500';
      case 'poor': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getRatingIcon = (rating: string) => {
    switch (rating) {
      case 'good': return <CheckCircle className="w-4 h-4" />;
      case 'needs-improvement': return <AlertTriangle className="w-4 h-4" />;
      case 'poor': return <XCircle className="w-4 h-4" />;
      default: return <BarChart3 className="w-4 h-4" />;
    }
  };

  const formatMetric = (value: number | null, unit: string = 'ms') => {
    if (value === null) return 'N/A';
    return `${value.toFixed(2)} ${unit}`;
  };

  const handleSendToAnalytics = () => {
    sendToAnalytics();
    // Show success feedback
    setAlerts(prev => [...prev, {
      id: 'analytics-sent',
      type: 'info',
      message: 'Performance metrics sent to analytics',
      timestamp: new Date()
    }]);
  };

  if (!showDashboard) {
    return (
              <div className="fixed bottom-4 right-112 z-50">
        <Button
          onClick={() => setShowDashboard(true)}
          className="bg-gradient-to-r from-[hsl(var(--brand-beacon-red))] to-[hsl(var(--brand-flame-orange))] text-white shadow-lg hover:shadow-xl transition-all duration-300"
        >
          <Activity className="w-4 h-4 mr-2" />
          Performance
        </Button>
      </div>
    );
  }

  return (
    <div className="fixed inset-4 z-50 bg-background/95 backdrop-blur-sm border rounded-lg shadow-2xl overflow-hidden">
      <div className="flex items-center justify-between p-4 border-b bg-gradient-to-r from-[hsl(var(--brand-beacon-red)/0.1)] to-[hsl(var(--brand-flame-orange)/0.1)]">
        <div className="flex items-center gap-2">
          <Activity className="w-5 h-5 text-[hsl(var(--brand-beacon-red))]" />
          <h2 className="text-lg font-semibold">Performance Dashboard</h2>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setAutoRefresh(!autoRefresh)}
            className={autoRefresh ? 'bg-green-100 border-green-300' : ''}
          >
            <RefreshCw className={`w-4 h-4 ${autoRefresh ? 'animate-spin' : ''}`} />
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowDashboard(false)}
          >
            ✕
          </Button>
        </div>
      </div>

      <div className="p-4 overflow-y-auto max-h-[calc(100vh-8rem)]">
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="metrics">Metrics</TabsTrigger>
            <TabsTrigger value="alerts">Alerts</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-4">
            {/* Performance Score */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-[hsl(var(--brand-beacon-red))]" />
                  Overall Performance Score
                </CardTitle>
                <CardDescription>
                  Based on Core Web Vitals and other performance metrics
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <div className="text-4xl font-bold text-[hsl(var(--brand-beacon-red))] mb-2">
                    {performanceScore}/100
                  </div>
                  <Progress value={performanceScore} className="h-3" />
                  <div className="mt-2 text-sm text-muted-foreground">
                    {performanceScore >= 80 ? 'Excellent' : 
                     performanceScore >= 60 ? 'Good' : 
                     performanceScore >= 40 ? 'Needs Improvement' : 'Poor'}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Web Vitals</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{webVitals.length}</div>
                  <p className="text-xs text-muted-foreground">Metrics tracked</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Alerts</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-red-600">{alerts.filter(a => a.type === 'error').length}</div>
                  <p className="text-xs text-muted-foreground">Critical issues</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium">Status</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-600">Active</div>
                  <p className="text-xs text-muted-foreground">Monitoring</p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="metrics" className="space-y-4">
            {/* Core Web Vitals */}
            <Card>
              <CardHeader>
                <CardTitle>Core Web Vitals</CardTitle>
                <CardDescription>
                  Google's key performance indicators
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {webVitals.map((vital) => (
                  <div key={vital.name} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <Badge 
                        variant="secondary" 
                        className={`${getRatingColor(vital.rating)} text-white`}
                      >
                        {getRatingIcon(vital.rating)}
                        {vital.name}
                      </Badge>
                      <span className="font-mono text-sm">
                        {vital.value.toFixed(2)}
                      </span>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {vital.rating.replace('-', ' ')}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Additional Metrics */}
            <Card>
              <CardHeader>
                <CardTitle>Additional Metrics</CardTitle>
                <CardDescription>
                  Other performance indicators
                </CardDescription>
              </CardHeader>
              <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-blue-500" />
                    <span className="text-sm font-medium">TTFB</span>
                  </div>
                  <div className="font-mono text-lg">
                    {formatMetric(metrics.ttfb)}
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-green-500" />
                    <span className="text-sm font-medium">DOM Ready</span>
                  </div>
                  <div className="font-mono text-lg">
                    {formatMetric(metrics.domContentLoaded)}
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Activity className="w-4 h-4 text-purple-500" />
                    <span className="text-sm font-medium">Load Complete</span>
                  </div>
                  <div className="font-mono text-lg">
                    {formatMetric(metrics.loadComplete)}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="alerts" className="space-y-4">
            {alerts.length === 0 ? (
              <Card>
                <CardContent className="pt-6 text-center text-muted-foreground">
                  <CheckCircle className="w-12 h-12 mx-auto mb-4 text-green-500" />
                  <p>No performance alerts at this time</p>
                  <p className="text-sm">All metrics are performing well</p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-3">
                {alerts.map((alert) => (
                  <Alert key={alert.id} variant={alert.type === 'error' ? 'destructive' : 'default'}>
                    <AlertDescription className="flex items-center justify-between">
                      <span>{alert.message}</span>
                      <span className="text-xs opacity-70">
                        {alert.timestamp.toLocaleTimeString()}
                      </span>
                    </AlertDescription>
                  </Alert>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>

        {/* Action Buttons */}
        <div className="flex gap-3 mt-6 pt-4 border-t">
          <Button
            onClick={handleSendToAnalytics}
            className="bg-gradient-to-r from-[hsl(var(--brand-beacon-red))] to-[hsl(var(--brand-flame-orange))] text-white"
          >
            Send to Analytics
          </Button>
          <Button
            variant="outline"
            onClick={() => window.location.reload()}
          >
            Refresh Metrics
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PerformanceDashboard;
