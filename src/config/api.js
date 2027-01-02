// API Configuration (Netlify Functions, served from /api/* on the same site)
export const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_API_URL || '/api',
  ESTIMATE_ENDPOINT: '/estimate',
  HEALTH_CHECK: '/health',
};

// Turnstile (Cloudflare) configuration
export const TURNSTILE_CONFIG = {
  SITE_KEY: import.meta.env.VITE_TURNSTILE_SITE_KEY || '',
  ENABLED: !!import.meta.env.VITE_TURNSTILE_SITE_KEY,
};

// Rate limiting configuration (client-side)
export const RATE_LIMIT_CONFIG = {
  MAX_REQUESTS_PER_MINUTE: 5,
  STORAGE_KEY: 'estimate_requests',
};

// Form validation rules
export const FORM_VALIDATION = {
  NAME_MIN_LENGTH: 2,
  NAME_MAX_LENGTH: 100,
  PHONE_PATTERN: /^[\d\s\-\+\(\)]{10,}$/,
  LOCATION_MIN_LENGTH: 5,
  CUSTOM_SERVICE_MIN_LENGTH: 5,
};

// API error messages
export const API_ERRORS = {
  NETWORK_ERROR: 'Network connection failed. Please check your internet and try again.',
  VALIDATION_ERROR: 'Please fill in all required fields correctly.',
  RATE_LIMIT_ERROR: 'Too many requests. Please wait a moment before trying again.',
  SUBMISSION_ERROR: 'Failed to submit estimate. Please try again later.',
  CAPTCHA_ERROR: 'Bot verification failed. Please try again.',
  SMS_ERROR: 'Failed to send SMS notification. We\'ll contact you shortly.',
  SERVER_ERROR: 'Server error. Please try again later.',
};

// Success messages
export const SUCCESS_MESSAGES = {
  ESTIMATE_SUBMITTED: 'Estimate submitted successfully! We will contact you shortly.',
  CONFIRMATION_SENT: 'A confirmation has been sent to your phone.',
};
