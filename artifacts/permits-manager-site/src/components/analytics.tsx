import { useEffect } from 'react';
import { useLocation } from 'wouter';
import { trackPageView } from '@/lib/google-analytics';

export function Analytics() {
  const [location] = useLocation();
  useEffect(() => {
    // Wait for page-specific title effects and legacy route replacements.
    const timer = window.setTimeout(trackPageView, 0);
    return () => window.clearTimeout(timer);
  }, [location]);
  return null;
}
