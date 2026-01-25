'use client';

import { useEffect, useRef } from 'react';

declare global {
  interface Window {
    grecaptcha: {
      ready: (callback: () => void) => void;
      execute: (sitekey: string, options: { action: string }) => Promise<string>;
    };
  }
}

interface ReCaptchaProps {
  siteKey: string;
  onVerify: (token: string) => void;
  onExpire?: () => void;
  onError?: () => void;
  action?: string;
}

/**
 * reCAPTCHA v3 Component (Invisible)
 * Automatically executes when component mounts and gets a token
 */
export default function ReCaptcha({ siteKey, onVerify, onExpire, onError, action = 'submit' }: ReCaptchaProps) {
  const executedRef = useRef(false);
  const scriptLoadedRef = useRef(false);

  useEffect(() => {
    if (!siteKey) {
      console.error('[ReCaptcha] Site key is missing');
      if (onError) onError();
      return;
    }

    const executeCaptcha = async () => {
      if (window.grecaptcha && !executedRef.current) {
        try {
          executedRef.current = true;
          const token = await window.grecaptcha.execute(siteKey, { action });
          onVerify(token);
        } catch (error: any) {
          console.error('[ReCaptcha] Error executing:', error);
          executedRef.current = false;
          if (onError) onError();
        }
      }
    };

    // Check if script already exists
    const existingScript = document.querySelector('script[src*="recaptcha/api.js"]');
    
    if (existingScript) {
      // Script already loaded, wait for grecaptcha to be ready
      if (window.grecaptcha) {
        window.grecaptcha.ready(() => {
          executeCaptcha();
        });
      } else {
        // Wait a bit for grecaptcha to initialize
        const checkInterval = setInterval(() => {
          if (window.grecaptcha) {
            clearInterval(checkInterval);
            window.grecaptcha.ready(() => {
              executeCaptcha();
            });
          }
        }, 100);
        
        // Timeout after 5 seconds
        setTimeout(() => {
          clearInterval(checkInterval);
          if (!window.grecaptcha) {
            console.error('[ReCaptcha] grecaptcha not available after script load');
            if (onError) onError();
          }
        }, 5000);
      }
    } else if (!scriptLoadedRef.current) {
      // Load reCAPTCHA v3 script
      scriptLoadedRef.current = true;
      const script = document.createElement('script');
      script.src = `https://www.google.com/recaptcha/api.js?render=${siteKey}`;
      script.async = true;
      script.defer = true;
      document.body.appendChild(script);

      script.onload = () => {
        if (window.grecaptcha) {
          window.grecaptcha.ready(() => {
            executeCaptcha();
          });
        } else {
          // Wait for grecaptcha to be available
          const checkInterval = setInterval(() => {
            if (window.grecaptcha) {
              clearInterval(checkInterval);
              window.grecaptcha.ready(() => {
                executeCaptcha();
              });
            }
          }, 100);
          
          setTimeout(() => {
            clearInterval(checkInterval);
            if (!window.grecaptcha) {
              console.error('[ReCaptcha] grecaptcha not available after script load');
              executedRef.current = false;
              if (onError) onError();
            }
          }, 5000);
        }
      };

      script.onerror = () => {
        console.error('[ReCaptcha] Failed to load reCAPTCHA script');
        executedRef.current = false;
        scriptLoadedRef.current = false;
        if (onError) onError();
      };
    }
  }, [siteKey, onVerify, onExpire, onError, action]);

  // reCAPTCHA v3 is invisible, no UI needed
  return null;
}

