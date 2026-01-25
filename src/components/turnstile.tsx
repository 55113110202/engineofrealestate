'use client';

import { useEffect, useRef } from 'react';

declare global {
  interface Window {
    turnstile: {
      render: (element: HTMLElement, options: {
        sitekey: string;
        theme?: 'light' | 'dark' | 'auto';
        size?: 'normal' | 'compact' | 'invisible';
        callback: (token: string) => void;
        'error-callback'?: () => void;
        'expired-callback'?: () => void;
      }) => string;
      reset: (widgetId: string) => void;
      remove: (widgetId: string) => void;
    };
  }
}

interface TurnstileProps {
  siteKey: string;
  onVerify: (token: string) => void;
  onExpire?: () => void;
  onError?: () => void;
}

/**
 * Cloudflare Turnstile Component (Invisible/Mode: managed)
 * Automatically executes when component mounts and gets a token
 */
export default function Turnstile({ siteKey, onVerify, onExpire, onError }: TurnstileProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);
  const executedRef = useRef(false);

  useEffect(() => {
    const trimmedSiteKey = siteKey?.trim();
    if (!trimmedSiteKey) {
      console.error('[Turnstile] Site key is missing');
      if (onError) onError();
      return;
    }

    const loadAndRender = () => {
      if (window.turnstile && containerRef.current && !widgetIdRef.current) {
        try {
          widgetIdRef.current = window.turnstile.render(containerRef.current, {
            sitekey: trimmedSiteKey,
            theme: 'light',
            // Managed mode - invisible by default, shows challenge if needed
            callback: (token: string) => {
              if (!executedRef.current) {
                executedRef.current = true;
                onVerify(token);
              }
            },
            'error-callback': () => {
              executedRef.current = false;
              if (onError) onError();
            },
            'expired-callback': () => {
              executedRef.current = false;
              if (onExpire) onExpire();
            },
          });
        } catch (error) {
          console.error('[Turnstile] Error rendering:', error);
          if (onError) onError();
        }
      }
    };

    // Check if script already exists
    const existingScript = document.querySelector('script[src*="challenges.cloudflare.com"]');
    
    if (existingScript && window.turnstile) {
      // Script already loaded
      loadAndRender();
    } else if (!existingScript) {
      // Load Cloudflare Turnstile script
      const script = document.createElement('script');
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js';
      script.async = true;
      script.defer = true;
      document.body.appendChild(script);

      script.onload = () => {
        if (window.turnstile) {
          loadAndRender();
        } else {
          // Wait a bit for turnstile to initialize
          const checkInterval = setInterval(() => {
            if (window.turnstile) {
              clearInterval(checkInterval);
              loadAndRender();
            }
          }, 100);
          
          setTimeout(() => {
            clearInterval(checkInterval);
            if (!window.turnstile) {
              console.error('[Turnstile] Failed to initialize');
              if (onError) onError();
            }
          }, 5000);
        }
      };

      script.onerror = () => {
        console.error('[Turnstile] Failed to load script');
        if (onError) onError();
      };
    }

    return () => {
      // Cleanup
      if (widgetIdRef.current && window.turnstile && containerRef.current) {
        try {
          window.turnstile.remove(widgetIdRef.current);
          widgetIdRef.current = null;
        } catch (e) {
          // Ignore cleanup errors
        }
      }
    };
  }, [siteKey?.trim(), onVerify, onExpire, onError]);

  return <div ref={containerRef} className="turnstile-widget" />;
}

