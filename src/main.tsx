import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'
import { HelmetProvider } from 'react-helmet-async'
import { initializePWA } from './utils/serviceWorker'

// Initialize PWA features
initializePWA().catch(console.error);

// Performance monitoring
if (process.env.NODE_ENV === 'production') {
  // Report Web Vitals to analytics
  const reportWebVitals = (metric: { id: string; name: string; value: number }) => {
    if (typeof window !== 'undefined' && (window as Window & { gtag?: (command: string, action: string, params: Record<string, unknown>) => void }).gtag) {
      (window as Window & { gtag: (command: string, action: string, params: Record<string, unknown>) => void }).gtag('event', 'web_vitals', {
        event_category: 'Web Vitals',
        value: Math.round(metric.value),
        custom_parameters: {
          metric_id: metric.id,
          metric_name: metric.name,
          metric_value: metric.value,
        }
      });
    }
  };

  // Import and use web-vitals if available
  import('web-vitals').then(({ getCLS, getFID, getFCP, getLCP, getTTFB }) => {
    getCLS(reportWebVitals);
    getFID(reportWebVitals);
    getFCP(reportWebVitals);
    getLCP(reportWebVitals);
    getTTFB(reportWebVitals);
  }).catch(() => {
    // web-vitals not available, continue without it
    console.log('web-vitals not available');
  });
}

createRoot(document.getElementById("root")!).render(
  <HelmetProvider>
    <App />
  </HelmetProvider>
);
