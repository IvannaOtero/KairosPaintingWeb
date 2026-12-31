import { useEffect, useRef, useState } from 'react';
import { TURNSTILE_CONFIG } from '../config/api';

export default function TurnstileWidget({ onTokenReceived, onError }) {
  const containerRef = useRef(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [token, setToken] = useState(null);

  useEffect(() => {
    // Load Turnstile script if not already loaded
    if (!window.turnstile) {
      const script = document.createElement('script');
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js';
      script.async = true;
      script.defer = true;
      script.onload = () => {
        setIsLoaded(true);
      };
      script.onerror = () => {
        if (onError) {
          onError('Failed to load Turnstile widget');
        }
      };
      document.head.appendChild(script);
    } else {
      setIsLoaded(true);
    }

    return () => {
      // Cleanup
      if (containerRef.current && window.turnstile) {
        try {
          window.turnstile.remove();
        } catch (e) {
          // Silently fail if already removed
        }
      }
    };
  }, [onError]);

  useEffect(() => {
    if (!isLoaded || !TURNSTILE_CONFIG.ENABLED || !containerRef.current) {
      return;
    }

    // Render Turnstile widget
    if (window.turnstile) {
      window.turnstile.render(`#turnstile-container`, {
        sitekey: TURNSTILE_CONFIG.SITE_KEY,
        theme: 'light',
        callback: (token) => {
          setToken(token);
          if (onTokenReceived) {
            onTokenReceived(token);
          }
        },
        'error-callback': () => {
          setToken(null);
          if (onError) {
            onError('Turnstile verification failed');
          }
        },
        'expired-callback': () => {
          setToken(null);
        },
      });
    }
  }, [isLoaded, onTokenReceived, onError]);

  if (!TURNSTILE_CONFIG.ENABLED) {
    return null;
  }

  return (
    <div ref={containerRef} id="turnstile-container" className="mb-4">
      <div className="flex justify-center">
        <div className="cf-turnstile" data-sitekey={TURNSTILE_CONFIG.SITE_KEY} />
      </div>
    </div>
  );
}
