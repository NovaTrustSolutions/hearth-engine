interface AnalyticsEvent {
  action: string;
  category: string;
  label?: string;
  value?: number;
  timestamp: number;
  sessionId: string;
  userId?: string;
}

interface PageView {
  path: string;
  title: string;
  timestamp: number;
  sessionId: string;
  userId?: string;
  referrer?: string;
}

class Analytics {
  private sessionId: string;
  private userId?: string;
  private events: AnalyticsEvent[] = [];
  private pageViews: PageView[] = [];
  private isInitialized = false;

  constructor() {
    this.sessionId = this.generateSessionId();
    this.loadFromStorage();
  }

  private generateSessionId(): string {
    return 'session_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
  }

  private loadFromStorage(): void {
    try {
      const stored = localStorage.getItem('hearthbeacon_analytics');
      if (stored) {
        const data = JSON.parse(stored);
        this.events = data.events || [];
        this.pageViews = data.pageViews || [];
        this.userId = data.userId;
      }
    } catch (error) {
      console.warn('Failed to load analytics from storage:', error);
    }
  }

  private saveToStorage(): void {
    try {
      const data = {
        events: this.events.slice(-100), // Keep last 100 events
        pageViews: this.pageViews.slice(-50), // Keep last 50 page views
        userId: this.userId,
        lastUpdated: Date.now(),
      };
      localStorage.setItem('hearthbeacon_analytics', JSON.stringify(data));
    } catch (error) {
      console.warn('Failed to save analytics to storage:', error);
    }
  }

  init(userId?: string): void {
    if (this.isInitialized) return;
    
    this.userId = userId;
    this.isInitialized = true;
    
    // Track initial page view
    this.trackPageView(window.location.pathname, document.title);
    
    // Set up event listeners
    this.setupEventListeners();
    
    // Send session start event
    this.trackEvent('session_start', 'engagement', 'new_session');
    
    console.log('Analytics initialized for session:', this.sessionId);
  }

  private setupEventListeners(): void {
    // Track clicks on important elements
    document.addEventListener('click', (e) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'BUTTON' || target.closest('button')) {
        const button = target.tagName === 'BUTTON' ? target : target.closest('button');
        if (button) {
          const text = button.textContent?.trim() || 'Unknown Button';
          this.trackEvent('button_click', 'engagement', text);
        }
      }
      
      if (target.tagName === 'A' || target.closest('a')) {
        const link = target.tagName === 'A' ? target : target.closest('a');
        if (link) {
          const href = (link as HTMLAnchorElement).href;
          const text = link.textContent?.trim() || 'Unknown Link';
          this.trackEvent('link_click', 'navigation', text, undefined, { url: href });
        }
      }
    });

    // Track form submissions
    document.addEventListener('submit', (e) => {
      const form = e.target as HTMLFormElement;
      const formId = form.id || form.className || 'unknown_form';
      this.trackEvent('form_submit', 'engagement', formId);
    });

    // Track scroll depth
    let maxScrollDepth = 0;
    document.addEventListener('scroll', () => {
      const scrollTop = window.pageYOffset;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPercent = Math.round((scrollTop / docHeight) * 100);
      
      if (scrollPercent > maxScrollDepth) {
        maxScrollDepth = scrollPercent;
        if (scrollPercent % 25 === 0) { // Track at 25%, 50%, 75%, 100%
          this.trackEvent('scroll_depth', 'engagement', `${scrollPercent}%`);
        }
      }
    });

    // Track time on page
    const startTime = Date.now();
    setInterval(() => {
      const timeOnPage = Math.round((Date.now() - startTime) / 1000);
      if (timeOnPage % 30 === 0 && timeOnPage > 0) { // Track every 30 seconds
        this.trackEvent('time_on_page', 'engagement', `${timeOnPage}s`);
      }
    }, 1000);

    // Track page visibility changes
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        this.trackEvent('page_hidden', 'engagement', 'user_left_page');
      } else {
        this.trackEvent('page_visible', 'engagement', 'user_returned');
      }
    });
  }

  trackEvent(
    action: string, 
    category: string, 
    label?: string, 
    value?: number,
    customData?: Record<string, unknown>
  ): void {
    const event: AnalyticsEvent = {
      action,
      category,
      label,
      value,
      timestamp: Date.now(),
      sessionId: this.sessionId,
      userId: this.userId,
      ...customData,
    };

    this.events.push(event);
    this.saveToStorage();

    // Send to analytics service if configured
    this.sendToAnalytics(event);

    // Log in development
    if (process.env.NODE_ENV === 'development') {
      console.log('Analytics Event:', event);
    }
  }

  trackPageView(path: string, title: string, referrer?: string): void {
    const pageView: PageView = {
      path,
      title,
      timestamp: Date.now(),
      sessionId: this.sessionId,
      userId: this.userId,
      referrer: referrer || document.referrer,
    };

    this.pageViews.push(pageView);
    this.saveToStorage();

    // Send to analytics service if configured
    this.sendToAnalytics({ ...pageView, action: 'page_view', category: 'navigation' });
  }

  private sendToAnalytics(data: AnalyticsEvent | PageView & { action: string; category: string }): void {
    // Example: Send to Google Analytics 4
    if (typeof window !== 'undefined' && (window as Window & { gtag?: (command: string, action: string, params: Record<string, unknown>) => void }).gtag) {
      try {
        (window as Window & { gtag: (command: string, action: string, params: Record<string, unknown>) => void }).gtag('event', data.action, {
          event_category: data.category,
          event_label: data.label,
          value: data.value,
          custom_parameters: data,
        });
      } catch (error) {
        console.warn('Failed to send to GA4:', error);
      }
    }

    // Example: Send to custom analytics endpoint
    // fetch('/api/analytics', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(data),
    // }).catch(console.warn);
  }

  getSessionStats(): {
    sessionId: string;
    eventCount: number;
    pageViewCount: number;
    sessionDuration: number;
    userId?: string;
  } {
    const now = Date.now();
    const firstEvent = this.events[0];
    const sessionDuration = firstEvent ? now - firstEvent.timestamp : 0;

    return {
      sessionId: this.sessionId,
      eventCount: this.events.length,
      pageViewCount: this.pageViews.length,
      sessionDuration,
      userId: this.userId,
    };
  }

  exportData(): string {
    return JSON.stringify({
      sessionStats: this.getSessionStats(),
      events: this.events,
      pageViews: this.pageViews,
    }, null, 2);
  }

  clearData(): void {
    this.events = [];
    this.pageViews = [];
    localStorage.removeItem('hearthbeacon_analytics');
  }
}

// Create singleton instance
export const analytics = new Analytics();

// Export types for external use
export type { AnalyticsEvent, PageView };
