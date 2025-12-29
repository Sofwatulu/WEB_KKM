'use client';

import { useEffect } from 'react';

export function usePageView() {
  useEffect(() => {
    const trackView = async () => {
      try {
        const response = await fetch('/api/track-views', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            path: window.location.pathname,
            timestamp: new Date().toISOString(),
            userAgent: navigator.userAgent,
            referer: document.referrer,
          }),
        });

        if (!response.ok) {
          console.warn('Failed to track page view');
        }
      } catch (error) {
        console.error('Error tracking page view:', error);
      }
    };

    trackView();
  }, []);
}
