import { API_CONFIG, RATE_LIMIT_CONFIG, API_ERRORS, FORM_VALIDATION } from '../config/api';

// Rate limiter utility
class RateLimiter {
  constructor(maxRequests = RATE_LIMIT_CONFIG.MAX_REQUESTS_PER_MINUTE) {
    this.maxRequests = maxRequests;
    this.storageKey = RATE_LIMIT_CONFIG.STORAGE_KEY;
  }

  checkLimit() {
    const now = Date.now();
    const oneMinuteAgo = now - 60000;

    // Get stored requests
    const stored = localStorage.getItem(this.storageKey);
    let requests = stored ? JSON.parse(stored) : [];

    // Filter out requests older than 1 minute
    requests = requests.filter((time) => time > oneMinuteAgo);

    // Check if limit exceeded
    if (requests.length >= this.maxRequests) {
      return false;
    }

    // Add current request
    requests.push(now);
    localStorage.setItem(this.storageKey, JSON.stringify(requests));

    return true;
  }

  getRemainingTime() {
    const stored = localStorage.getItem(this.storageKey);
    if (!stored) return 0;

    const requests = JSON.parse(stored);
    if (requests.length === 0) return 0;

    const oldestRequest = requests[0];
    const remaining = 60000 - (Date.now() - oldestRequest);

    return Math.max(0, Math.ceil(remaining / 1000));
  }
}

// Honeypot field validator
function validateHoneypot(honeypotValue) {
  return !honeypotValue || honeypotValue.trim() === '';
}

// Phone number validator
function validatePhone(phone) {
  const cleaned = phone.replace(/\D/g, '');
  return cleaned.length >= 10;
}

// Name validator
function validateName(name) {
  const trimmed = name.trim();
  return (
    trimmed.length >= FORM_VALIDATION.NAME_MIN_LENGTH &&
    trimmed.length <= FORM_VALIDATION.NAME_MAX_LENGTH &&
    /^[\p{L}\s'-]+$/u.test(trimmed)
  );
}

// Location validator
function validateLocation(location) {
  return location.trim().length >= FORM_VALIDATION.LOCATION_MIN_LENGTH;
}

// Today's date (YYYY-MM-DD) in Pacific time, the business's time zone.
export function getTodayInPacific() {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Los_Angeles',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());
}

// Validate entire estimate form
export function validateEstimateForm(formData) {
  const errors = {};

  // Name validation
  if (!formData.name) {
    errors.name = 'Name is required';
  } else if (!validateName(formData.name)) {
    errors.name = 'Please enter a valid name (letters, spaces, hyphens, and apostrophes only)';
  }

  // Company name optional but validate if provided
  if (formData.companyName && formData.companyName.trim() && formData.companyName.trim().length < 2) {
    errors.companyName = 'Company name must be at least 2 characters';
  }

  // Service validation
  if (!formData.service) {
    errors.service = 'Please select a service';
  }

  // Custom service validation
  if (formData.service === 'other' && !formData.customService) {
    errors.customService = 'Please describe the service you need';
  } else if (formData.customService && formData.customService.trim().length < FORM_VALIDATION.CUSTOM_SERVICE_MIN_LENGTH) {
    errors.customService = `Please provide at least ${FORM_VALIDATION.CUSTOM_SERVICE_MIN_LENGTH} characters`;
  }

  // Phone validation
  if (!formData.phone) {
    errors.phone = 'Phone number is required';
  } else if (!validatePhone(formData.phone)) {
    errors.phone = 'Please enter a valid phone number';
  }

  // Location validation
  if (!formData.location) {
    errors.location = 'Project location is required';
  } else if (formData.location === 'Other') {
    if (!formData.customLocation || formData.customLocation.trim().length < 2) {
      errors.customLocation = 'Please type the project location';
    }
  } else if (!validateLocation(formData.location)) {
    errors.location = 'Please enter a valid location';
  }

  // Type validation
  if (!formData.projectType) {
    errors.projectType = 'Please select residential or commercial';
  }

  // Preferred date is optional, but if given it must be today or later
  if (formData.preferredDate && (!/^\d{4}-\d{2}-\d{2}$/.test(formData.preferredDate) || formData.preferredDate < getTodayInPacific())) {
    errors.preferredDate = 'Please choose today or a future date';
  }

  // Honeypot validation
  if (!validateHoneypot(formData.website)) {
    errors.honeypot = 'Invalid form submission';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

// API Service for estimate submission
class EstimateAPIService {
  constructor() {
    this.rateLimiter = new RateLimiter();
    this.baseURL = API_CONFIG.BASE_URL;
  }

  async submitEstimate(formData) {
    // Check rate limit
    if (!this.rateLimiter.checkLimit()) {
      const remainingTime = this.rateLimiter.getRemainingTime();
      throw {
        code: 'RATE_LIMIT',
        message: `${API_ERRORS.RATE_LIMIT_ERROR} (${remainingTime}s)`,
        remainingTime,
      };
    }

    // Validate form
    const validation = validateEstimateForm(formData);
    if (!validation.isValid) {
      throw {
        code: 'VALIDATION_ERROR',
        message: API_ERRORS.VALIDATION_ERROR,
        errors: validation.errors,
      };
    }

    try {
      // Prepare payload
      const payload = {
        name: formData.name.trim(),
        companyName: formData.companyName?.trim() || null,
        service: formData.service,
        customService: formData.customService?.trim() || null,
        phone: formData.phone.replace(/\D/g, ''),
        location: formData.location.trim(),
        customLocation: formData.customLocation?.trim() || null,
        projectType: formData.projectType,
        preferredDate: formData.preferredDate || null,
        captchaToken: formData.captchaToken || null,
        additionalNotes: formData.additionalNotes?.trim() || null,
      };

      // Send to API
      const response = await fetch(`${this.baseURL}${API_CONFIG.ESTIMATE_ENDPOINT}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));

        // Handle specific error codes
        if (response.status === 429) {
          throw {
            code: 'RATE_LIMIT',
            message: API_ERRORS.RATE_LIMIT_ERROR,
          };
        }

        if (response.status === 400) {
          throw {
            code: 'VALIDATION_ERROR',
            message: errorData.message || API_ERRORS.VALIDATION_ERROR,
            errors: errorData.errors || {},
          };
        }

        if (response.status === 403) {
          throw {
            code: 'CAPTCHA_ERROR',
            message: API_ERRORS.CAPTCHA_ERROR,
          };
        }

        throw {
          code: 'SERVER_ERROR',
          message: errorData.message || API_ERRORS.SERVER_ERROR,
        };
      }

      return await response.json();
    } catch (error) {
      if (error.code) {
        throw error;
      }

      throw {
        code: 'NETWORK_ERROR',
        message: API_ERRORS.NETWORK_ERROR,
      };
    }
  }

  async checkHealth() {
    try {
      const response = await fetch(`${this.baseURL}${API_CONFIG.HEALTH_CHECK}`, {
        method: 'GET',
      });

      return response.ok;
    } catch {
      return false;
    }
  }
}

// Export singleton instance
export const estimateAPI = new EstimateAPIService();

// Export validators for use in components
export { validatePhone, validateName, validateLocation, validateHoneypot };
