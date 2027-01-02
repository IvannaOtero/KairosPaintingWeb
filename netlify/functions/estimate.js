import { getStore } from '@netlify/blobs';

export const config = { path: '/api/estimate' };

const SERVICE_NAMES_ES = {
  interior: 'Pintura interior',
  exterior: 'Pintura exterior',
  residential: 'Pintura residencial',
  commercial: 'Pintura comercial',
  'surface-prep': 'Preparación de superficies',
  drywall: 'Drywall',
};
const ALLOWED_SERVICES = [...Object.keys(SERVICE_NAMES_ES), 'other'];
const ALLOWED_LOCATIONS = [
  'Spanaway',
  'Puyallup',
  'Graham',
  'Tacoma',
  'Renton',
  'Auburn',
  'University Place',
];
const ALLOWED_PROJECT_TYPES = ['residential', 'commercial'];

const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 60_000;
const DEFAULT_RECIPIENT = '+12535718426';
const TURNSTILE_VERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';
const MICROSOFT_TRANSLATE_URL = 'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0&to=es';
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

// Today's date (YYYY-MM-DD) in Pacific time, the business's time zone.
const todayInPacific = () =>
  new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Los_Angeles',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());

// Rejects impossible dates such as 2027-02-31 by checking the date survives a round trip.
const isRealDate = (value) =>
  DATE_PATTERN.test(value) && new Date(`${value}T00:00:00Z`).toISOString().slice(0, 10) === value;

const json = (body, status = 200, headers = {}) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', ...headers },
  });

// Returns one message per field (the first rule that fails), like the .NET validator did.
function validate(data) {
  const errors = {};
  const fail = (field, message) => {
    if (!errors[field]) errors[field] = message;
  };
  const str = (value) => (typeof value === 'string' ? value : '');

  if (str(data.website) !== '') {
    fail('Website', 'Invalid form submission detected');
  }

  const name = str(data.name);
  if (!name) fail('Name', 'Name is required');
  else if (name.length < 2 || name.length > 100)
    fail('Name', 'Name must be between 2 and 100 characters');
  else if (!/^[\p{L}\s\-']+$/u.test(name)) fail('Name', 'Name contains invalid characters');

  const service = str(data.service);
  if (!service) fail('Service', 'Service is required');
  else if (!ALLOWED_SERVICES.includes(service.toLowerCase()))
    fail('Service', 'Invalid service selected');

  if (service.toLowerCase() === 'other' && !str(data.customService)) {
    fail('CustomService', "Service description is required when 'Other' is selected");
  }

  const phone = str(data.phone);
  if (!phone) fail('Phone', 'Phone number is required');
  else if (phone.replace(/\D/g, '').length < 10)
    fail('Phone', 'Phone number must have at least 10 digits');

  const location = str(data.location);
  if (!location) fail('Location', 'Location is required');
  else if (location === 'Other') {
    const customLocation = str(data.customLocation).trim();
    if (customLocation.length < 2 || customLocation.length > 100)
      fail('CustomLocation', 'Location must be between 2 and 100 characters');
  } else if (!ALLOWED_LOCATIONS.includes(location)) fail('Location', 'Invalid location selected');

  const projectType = str(data.projectType);
  if (!projectType) fail('ProjectType', 'Project type is required');
  else if (!ALLOWED_PROJECT_TYPES.includes(projectType.toLowerCase()))
    fail('ProjectType', 'Invalid project type selected');

  const preferredDate = str(data.preferredDate);
  if (preferredDate && (!isRealDate(preferredDate) || preferredDate < todayInPacific()))
    fail('PreferredDate', 'Preferred date must be today or later');

  return errors;
}

// Fixed-window limit of 5 requests per minute per IP. Timestamps live in Netlify Blobs
// so the limit is shared across function instances.
async function checkRateLimit(ip) {
  const store = getStore('rate-limits');
  const key = encodeURIComponent(ip);
  const now = Date.now();
  const stored = (await store.get(key, { type: 'json' })) ?? [];
  const recent = stored.filter((time) => now - time < RATE_LIMIT_WINDOW_MS);

  if (recent.length >= RATE_LIMIT_MAX) {
    const retryAfter = Math.ceil((recent[0] + RATE_LIMIT_WINDOW_MS - now) / 1000);
    return { allowed: false, retryAfter };
  }

  recent.push(now);
  await store.setJSON(key, recent);
  return { allowed: true };
}

// Netlify sets CONTEXT to "production" only on the live site. Required settings are enforced there.
const IS_PRODUCTION = process.env.CONTEXT === 'production';

// Without TURNSTILE_SECRET_KEY, the check is skipped outside production (local development).
async function verifyCaptcha(token) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) {
    if (IS_PRODUCTION) throw new Error('TURNSTILE_SECRET_KEY is not set in production');
    console.warn('Turnstile secret key not configured. Skipping verification.');
    return true;
  }
  if (!token) return false;

  try {
    const response = await fetch(TURNSTILE_VERIFY_URL, {
      method: 'POST',
      body: new URLSearchParams({ secret, response: token }),
    });
    if (!response.ok) return false;
    const result = await response.json();
    return result.success === true;
  } catch (error) {
    console.error('Error verifying Turnstile token', error);
    return false;
  }
}

// Translates only the free-text answers. Returns the original text and ok=false when the
// key is missing or the request fails, so the SMS still goes out in English with a note.
async function translateToSpanish(texts) {
  const indexes = texts.flatMap((text, index) => (text ? [index] : []));
  if (indexes.length === 0) return { ok: true, values: texts };

  const key = process.env.MICROSOFT_TRANSLATOR_KEY;
  if (!key) {
    console.warn('MICROSOFT_TRANSLATOR_KEY not configured. Sending untranslated text.');
    return { ok: false, values: texts };
  }

  try {
    const headers = { 'Ocp-Apim-Subscription-Key': key, 'Content-Type': 'application/json' };
    const region = process.env.MICROSOFT_TRANSLATOR_REGION;
    if (region) headers['Ocp-Apim-Subscription-Region'] = region;

    const response = await fetch(MICROSOFT_TRANSLATE_URL, {
      method: 'POST',
      headers,
      body: JSON.stringify(indexes.map((index) => ({ Text: texts[index] }))),
    });
    if (!response.ok) {
      throw new Error(`Microsoft Translator responded with status ${response.status}`);
    }

    const result = await response.json();
    const values = [...texts];
    indexes.forEach((textIndex, i) => {
      values[textIndex] = result[i].translations[0].text;
    });
    return { ok: true, values };
  } catch (error) {
    console.error('Error translating estimate request', error);
    return { ok: false, values: texts };
  }
}

async function buildEstimateMessage(data) {
  const serviceKey = data.service.toLowerCase();
  const isOtherService = serviceKey === 'other';
  const isOtherLocation = data.location === 'Other';
  const customLocation = isOtherLocation ? data.customLocation.trim() : '';
  const notes = data.additionalNotes?.trim() ?? '';

  const { ok, values } = await translateToSpanish([
    isOtherService ? data.customService.trim() : '',
    customLocation,
    notes,
  ]);
  const [customService, translatedLocation, translatedNotes] = values;

  const serviceDisplay = isOtherService ? customService : SERVICE_NAMES_ES[serviceKey] ?? data.service;
  const locationDisplay = isOtherLocation ? `Otra - ${translatedLocation}` : data.location;
  const projectType = data.projectType.toLowerCase() === 'residential' ? 'Residencial' : 'Comercial';
  const preferredDate = data.preferredDate
    ? data.preferredDate.split('-').reverse().join('/')
    : null;
  const timestamp = new Date().toISOString().slice(0, 19).replace('T', ' ');
  const translationStatus = ok
    ? 'Sí'
    : 'No (traducción no disponible, texto original en inglés)';

  const lines = [
    'Nueva solicitud de cotización:',
    `Nombre: ${data.name}`,
    data.companyName ? `Empresa: ${data.companyName}` : null,
    `Servicio: ${serviceDisplay}`,
    `Teléfono: ${data.phone}`,
    `Ubicación: ${locationDisplay}`,
    `Tipo de proyecto: ${projectType}`,
    preferredDate ? `Fecha preferida de inicio: ${preferredDate}` : null,
    notes ? `Notas: ${translatedNotes}` : null,
    `Fecha: ${timestamp} UTC`,
    `Traducido al español: ${translationStatus}`,
  ];
  return lines.filter((line) => line !== null).join('\n');
}

// Outside production, missing Twilio settings skip the SMS so the form works during development.
// Throws on failure so the visitor sees an error instead of a lead that was never delivered.
async function sendEstimateSms(data) {
  const sid = process.env.TWILIO_ACCOUNT_SID;
  const token = process.env.TWILIO_AUTH_TOKEN;
  const from = process.env.TWILIO_PHONE_NUMBER;
  const to = process.env.TWILIO_RECIPIENT_NUMBER || DEFAULT_RECIPIENT;

  if (!sid || !token || !from) {
    if (IS_PRODUCTION) throw new Error('Twilio environment variables are not set in production');
    console.warn('Twilio not configured. SMS not sent.');
    return;
  }

  const response = await fetch(`https://api.twilio.com/2010-04-01/Accounts/${sid}/Messages.json`, {
    method: 'POST',
    headers: {
      Authorization: `Basic ${btoa(`${sid}:${token}`)}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({ To: to, From: from, Body: await buildEstimateMessage(data) }),
  });

  if (!response.ok) {
    throw new Error(`Twilio responded with status ${response.status}`);
  }
}

export default async (req, context) => {
  if (req.method !== 'POST') {
    return json({ error: 'Method not allowed' }, 405, { Allow: 'POST' });
  }

  try {
    const ip = context.ip || 'unknown';

    const limit = await checkRateLimit(ip);
    if (!limit.allowed) {
      return json(
        { error: 'Too many requests. Please try again later.', retryAfter: limit.retryAfter },
        429,
        { 'Retry-After': String(limit.retryAfter) }
      );
    }

    let data;
    try {
      data = await req.json();
    } catch {
      return json({ error: 'Invalid request body' }, 400);
    }
    if (typeof data !== 'object' || data === null) {
      return json({ error: 'Invalid request body' }, 400);
    }

    const errors = validate(data);
    if (Object.keys(errors).length > 0) {
      return json({ error: 'Validation failed', errors }, 400);
    }

    if (!(await verifyCaptcha(typeof data.captchaToken === 'string' ? data.captchaToken : ''))) {
      console.warn('Invalid captcha token from IP:', ip);
      return json({ error: 'Captcha verification failed' }, 403);
    }

    // A failed SMS returns 500 (via the catch below) so the visitor knows to call instead of assuming it was sent.
    await sendEstimateSms(data);

    console.info('Estimate submitted. Name:', data.name, 'Service:', data.service);

    return json({
      id: crypto.randomUUID(),
      message: 'Estimate request received successfully. We will contact you shortly.',
      estimatedResponseTime: '24 hours',
      createdAt: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Error processing estimate request', error);
    return json({ error: 'An error occurred while processing your request' }, 500);
  }
};
