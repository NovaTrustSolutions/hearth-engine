import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertTriangle, RefreshCw, Home, Bug, AlertCircle, Info } from 'lucide-react';

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
  errorInfo: React.ErrorInfo | null;
  retryCount: number;
  errorId: string;
}

interface ErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ComponentType<{ error: Error; retry: () => void }>;
  onError?: (error: Error, errorInfo: React.ErrorInfo) => void;
}

class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
      retryCount: 0,
      errorId: '',
    };
  }

  static getDerivedStateFromError(error: Error): Partial<ErrorBoundaryState> {
    return { 
      hasError: true, 
      error,
      errorId: `error_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    this.setState({
      error,
      errorInfo,
    });

    // Call custom error handler if provided
    if (this.props.onError) {
      this.props.onError(error, errorInfo);
    }

    // Log error to console in development
    if (process.env.NODE_ENV === 'development') {
      console.error('Error caught by boundary:', error, errorInfo);
    }

    // In production, you could send this to an error reporting service
    if (process.env.NODE_ENV === 'production') {
      this.reportErrorToService(error, errorInfo);
    }
  }

  private reportErrorToService = (error: Error, errorInfo: React.ErrorInfo) => {
    try {
      // Example: Send to error reporting service
      const errorReport = {
        errorId: this.state.errorId,
        message: error.message,
        stack: error.stack,
        componentStack: errorInfo.componentStack,
        timestamp: new Date().toISOString(),
        url: window.location.href,
        userAgent: navigator.userAgent,
        retryCount: this.state.retryCount,
      };

      // You can implement your error reporting logic here
      // Example: fetch('/api/errors', { method: 'POST', body: JSON.stringify(errorReport) });
      
      console.warn('Error reported to service:', errorReport);
    } catch (reportError) {
      console.warn('Failed to report error:', reportError);
    }
  };

  handleRetry = () => {
    this.setState(prevState => ({
      hasError: false,
      error: null,
      errorInfo: null,
      retryCount: prevState.retryCount + 1,
    }));
  };

  handleGoHome = () => {
    window.location.href = '/';
  };

  handleCopyError = () => {
    if (this.state.error) {
      const errorText = `Error ID: ${this.state.errorId}\nMessage: ${this.state.error.message}\nStack: ${this.state.error.stack}`;
      navigator.clipboard.writeText(errorText).then(() => {
        // You could show a toast notification here
        console.log('Error details copied to clipboard');
      });
    }
  };

  getErrorSeverity = (): 'low' | 'medium' | 'high' => {
    if (!this.state.error) return 'low';
    
    const errorMessage = this.state.error.message.toLowerCase();
    
    // High severity errors
    if (errorMessage.includes('network') || errorMessage.includes('fetch') || errorMessage.includes('api')) {
      return 'high';
    }
    
    // Medium severity errors
    if (errorMessage.includes('render') || errorMessage.includes('component')) {
      return 'medium';
    }
    
    return 'low';
  };

  getSeverityIcon = (severity: 'low' | 'medium' | 'high') => {
    switch (severity) {
      case 'high':
        return <AlertTriangle className="w-6 h-6 text-red-600" />;
      case 'medium':
        return <AlertCircle className="w-6 h-6 text-yellow-600" />;
      case 'low':
        return <Info className="w-6 h-6 text-blue-600" />;
    }
  };

  getSeverityColor = (severity: 'low' | 'medium' | 'high') => {
    switch (severity) {
      case 'high':
        return 'from-red-500 to-red-600';
      case 'medium':
        return 'from-yellow-500 to-yellow-600';
      case 'low':
        return 'from-blue-500 to-blue-600';
    }
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        const FallbackComponent = this.props.fallback;
        return <FallbackComponent error={this.state.error!} retry={this.handleRetry} />;
      }

      const severity = this.getErrorSeverity();
      const SeverityIcon = this.getSeverityIcon(severity);
      const severityColor = this.getSeverityColor(severity);

      return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[hsl(var(--brand-beacon-red)/0.1)] via-[hsl(var(--brand-flame-orange)/0.1)] to-[hsl(var(--brand-beacon-blue)/0.1)] p-4">
          <Card className="max-w-md w-full p-8 text-center shadow-2xl border-0">
            <div className="flex justify-center mb-6">
              <div className={`w-20 h-20 rounded-full bg-gradient-to-r ${severityColor} flex items-center justify-center`}>
                {SeverityIcon}
              </div>
            </div>
            
            <CardHeader className="pb-4">
              <CardTitle className="text-2xl font-bold text-gray-900 mb-2">
                {severity === 'high' ? 'Critical Error' : 
                 severity === 'medium' ? 'Something went wrong' : 
                 'Minor Issue Detected'}
              </CardTitle>
              <CardDescription className="text-gray-600">
                {severity === 'high' ? 'We\'re experiencing technical difficulties. Please try again.' :
                 severity === 'medium' ? 'We\'re sorry, but something unexpected happened.' :
                 'A small issue occurred. This should resolve itself.'}
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              {/* Error ID for support */}
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="text-xs text-gray-500 mb-1">Error ID for support:</p>
                <p className="text-xs font-mono text-gray-700 break-all">{this.state.errorId}</p>
              </div>

              {/* Retry attempt counter */}
              {this.state.retryCount > 0 && (
                <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg">
                  <p className="text-sm text-amber-800">
                    Retry attempt: {this.state.retryCount}
                  </p>
                </div>
              )}

              {/* Action buttons */}
              <div className="space-y-3">
                <Button 
                  onClick={this.handleRetry}
                  className={`w-full bg-gradient-to-r ${severityColor} text-white hover:opacity-90 transition-all duration-200`}
                >
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Try Again
                </Button>
                
                <Button 
                  variant="outline" 
                  onClick={this.handleGoHome}
                  className="w-full hover:bg-gray-50"
                >
                  <Home className="w-4 h-4 mr-2" />
                  Go to Homepage
                </Button>

                {/* Copy error details button */}
                <Button 
                  variant="ghost" 
                  onClick={this.handleCopyError}
                  className="w-full text-sm text-gray-600 hover:text-gray-800"
                >
                  Copy Error Details
                </Button>
              </div>

              {/* Development error details */}
              {process.env.NODE_ENV === 'development' && this.state.error && (
                <details className="mt-6 text-left">
                  <summary className="cursor-pointer text-sm text-gray-500 hover:text-gray-700 mb-2 flex items-center gap-2">
                    <Bug className="w-4 h-4" />
                    Error Details (Development)
                  </summary>
                  <div className="bg-gray-100 p-3 rounded text-xs font-mono text-gray-800 overflow-auto max-h-40">
                    <div className="mb-2">
                      <strong>Error:</strong> {this.state.error.toString()}
                    </div>
                    {this.state.errorInfo && (
                      <div>
                        <strong>Stack:</strong>
                        <pre className="whitespace-pre-wrap mt-1">
                          {this.state.errorInfo.componentStack}
                        </pre>
                      </div>
                    )}
                  </div>
                </details>
              )}
            </CardContent>
          </Card>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
