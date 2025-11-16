'use client';

import { Suspense, lazy, useEffect, useState } from 'react';
const Spline = lazy(() => import('@splinetool/react-spline'));

interface InteractiveRobotSplineProps {
  scene: string;
  className?: string;
}

export function InteractiveRobotSpline({ scene, className }: InteractiveRobotSplineProps) {
  const [webGLError, setWebGLError] = useState(false);

  // Check WebGL support on mount
  useEffect(() => {
    const checkWebGLSupport = () => {
      try {
        const canvas = document.createElement('canvas');
        const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
        if (!gl) {
          console.warn('WebGL not supported, falling back to static robot');
          setWebGLError(true);
        }
      } catch (e) {
        console.warn('WebGL context creation failed, falling back to static robot');
        setWebGLError(true);
      }
    };

    checkWebGLSupport();
  }, []);

  useEffect(() => {
    // Function to hide Spline watermark
    const hideWatermark = () => {
      // Try multiple selectors to find and hide the watermark
      const selectors = [
        '[class*="spline-watermark"]',
        '[class*="watermark"]',
        'div[style*="position: fixed"][style*="bottom"][style*="right"]',
        'div[style*="background"][style*="border-radius"][style*="padding"]'
      ];

      selectors.forEach(selector => {
        try {
          const elements = document.querySelectorAll(selector);
          elements.forEach(element => {
            (element as HTMLElement).style.display = 'none';
            (element as HTMLElement).style.visibility = 'hidden';
            (element as HTMLElement).style.opacity = '0';
          });
        } catch (e) {
          // Skip invalid selectors
          console.warn('Invalid selector:', selector);
        }
      });

      // Look for elements containing "Built with Spline" text
      const allDivs = document.querySelectorAll('div');
      allDivs.forEach(div => {
        if (div.textContent?.includes('Built with Spline')) {
          (div as HTMLElement).style.display = 'none';
          (div as HTMLElement).style.visibility = 'hidden';
          (div as HTMLElement).style.opacity = '0';
        }
      });

      // Also check for iframe elements that might contain the watermark
      const iframes = document.querySelectorAll('iframe');
      iframes.forEach(iframe => {
        try {
          const iframeDoc = iframe.contentDocument || iframe.contentWindow?.document;
          if (iframeDoc) {
            const iframeDivs = iframeDoc.querySelectorAll('div');
            iframeDivs.forEach(div => {
              if (div.textContent?.includes('Built with Spline')) {
                (div as HTMLElement).style.display = 'none';
                (div as HTMLElement).style.visibility = 'hidden';
                (div as HTMLElement).style.opacity = '0';
              }
            });
          }
        } catch (e) {
          // Cross-origin iframe access denied
        }
      });
    };

    // Hide watermark immediately and set up interval to catch dynamically added elements
    hideWatermark();
    const interval = setInterval(hideWatermark, 1000);

    // Cleanup interval on unmount
    return () => clearInterval(interval);
  }, []);

  // Fallback component for when WebGL is not available
  const WebGLFallback = () => (
    <div className={`w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-900 to-gray-800 text-white ${className}`}>
      <div className="text-center p-4">
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
          <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" />
          </svg>
        </div>
        <p className="text-sm opacity-75">3D Robot</p>
      </div>
    </div>
  );

  // If WebGL failed, show fallback immediately
  if (webGLError) {
    return <WebGLFallback />;
  }

  return (
    <Suspense
      fallback={
        <div className={`w-full h-full flex items-center justify-center bg-gray-900 text-white ${className}`}>
          <svg className="animate-spin h-5 w-5 text-white mr-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l2-2.647z"></path>
          </svg>
        </div>
      }
    >
      <Spline
        scene={scene}
        className={className}
      />
    </Suspense>
  );
}
