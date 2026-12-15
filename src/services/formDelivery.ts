export const OFFICIAL_CONTACTS = {
  email: 'info@ctwtech.com',
  whatsappDigits: '5926221061',
  whatsappDisplay: '+592 622-1061',
  hqPhone: '+592 227-4247',
  mallPhone: '+592 227-4111',
  storeTextPhone: '+592 223-9666',
  usPhone: '+1 718-924-2247',
  hqAddress: 'Lot 4 Mandela Avenue, Georgetown, Guyana',
  mallAddress: 'Amazonia Mall, Block M Providence, East Bank Demerara, Georgetown, Guyana',
} as const;

export const FORM_COOLDOWN_MS = 15_000;
export const MAX_FIELD_LENGTH = 240;
export const MAX_MESSAGE_LENGTH = 2000;
export const MAX_URL_MESSAGE_LENGTH = 1200;

export type DeliveryMode = 'webhook' | 'manual' | 'blocked';
export type BlockedReason = 'honeypot' | 'empty' | 'cooldown';

export interface DeliveryResult {
  deliveredVia: DeliveryMode;
  referenceId: string | null;
  blockedReason?: BlockedReason;
  retryAfterMs?: number;
}

export interface DeliveryOptions {
  overrideEndpoint?: string;
  overrideAccessKey?: string;
  honeypot?: string;
  timeoutMs?: number;
  cooldownMs?: number;
  cooldownScope?: string;
}

const METADATA_KEYS = new Set(['locale', 'solution', 'category', 'channel', 'subject']);
const LONG_TEXT_KEYS = new Set(['message', 'details', 'brief']);
const COOLDOWN_STORAGE_PREFIX = 'ctwt_form_cd_';
const lastDeliveryTimestamps = new Map<string, number>();

// Strips ASCII control chars (preserving \n and \t) and Unicode BiDi spoofing overrides/isolates
const UNSAFE_CHARS_RE = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u200E\u200F\u202A-\u202E\u2066-\u2069]/g;

export function sanitizeTextValue(raw: string, maxLength = MAX_FIELD_LENGTH): string {
  return raw.replace(UNSAFE_CHARS_RE, '').trim().slice(0, maxLength);
}

function readPersistedCooldown(scope: string): number | undefined {
  try {
    if (typeof window === 'undefined' || !window.sessionStorage) return undefined;
    const raw = window.sessionStorage.getItem(`${COOLDOWN_STORAGE_PREFIX}${scope}`);
    if (!raw) return undefined;
    const parsed = Number(raw);
    return Number.isFinite(parsed) ? parsed : undefined;
  } catch {
    return undefined;
  }
}

function writePersistedCooldown(scope: string, timestamp: number): void {
  try {
    if (typeof window === 'undefined' || !window.sessionStorage) return;
    window.sessionStorage.setItem(`${COOLDOWN_STORAGE_PREFIX}${scope}`, String(timestamp));
  } catch {
    // Ignore storage quota or private-mode restrictions
  }
}

export function clearInMemoryCooldownsOnly(): void {
  lastDeliveryTimestamps.clear();
}

export function resetFormDeliveryCooldowns(): void {
  lastDeliveryTimestamps.clear();
  try {
    if (typeof window === 'undefined' || !window.sessionStorage) return;
    const keysToRemove: string[] = [];
    for (let i = 0; i < window.sessionStorage.length; i += 1) {
      const key = window.sessionStorage.key(i);
      if (key && key.startsWith(COOLDOWN_STORAGE_PREFIX)) {
        keysToRemove.push(key);
      }
    }
    for (const key of keysToRemove) {
      window.sessionStorage.removeItem(key);
    }
  } catch {
    // Ignore storage errors
  }
}

export function getRemainingCooldownMs(scope = 'contact', cooldownMs = FORM_COOLDOWN_MS): number {
  if (cooldownMs <= 0) return 0;
  const last = lastDeliveryTimestamps.get(scope) ?? readPersistedCooldown(scope);
  if (last === undefined) return 0;
  const elapsed = Date.now() - last;
  return elapsed >= cooldownMs ? 0 : Math.max(0, cooldownMs - elapsed);
}

export function sanitizeFormPayload(
  payload: Record<string, string | boolean>
): Record<string, string | boolean> {
  const sanitized: Record<string, string | boolean> = {};
  for (const [key, value] of Object.entries(payload)) {
    if (typeof value === 'string') {
      const limit = LONG_TEXT_KEYS.has(key) ? MAX_MESSAGE_LENGTH : MAX_FIELD_LENGTH;
      sanitized[key] = sanitizeTextValue(value, limit);
    } else {
      sanitized[key] = value;
    }
  }
  return sanitized;
}

function isPayloadMissingRequiredContent(
  channel: 'contact' | 'speakup',
  sanitized: Record<string, string | boolean>
): boolean {
  if (channel === 'contact') {
    if ('fullName' in sanitized && sanitized.fullName === '') return true;
    if ('email' in sanitized && sanitized.email === '') return true;
    if ('message' in sanitized && sanitized.message === '') return true;
  } else {
    if ('message' in sanitized && sanitized.message === '') return true;
    if ('details' in sanitized && sanitized.details === '') return true;
  }

  let hasNonEmptyUserField = false;
  for (const [key, value] of Object.entries(sanitized)) {
    if (METADATA_KEYS.has(key)) continue;
    if (typeof value === 'string' && value.length > 0) {
      hasNonEmptyUserField = true;
      break;
    }
  }

  return !hasNonEmptyUserField;
}

function generateReferenceId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    const buf = new Uint32Array(1);
    crypto.getRandomValues(buf);
    return `CTWT-${String(buf[0] % 1000000).padStart(6, '0')}`;
  }
  return `CTWT-${String(Date.now()).slice(-6)}`;
}

function isDisallowedWebhookHost(hostname: string): boolean {
  const host = hostname.toLowerCase();
  return (
    host === 'localhost' ||
    host === '0.0.0.0' ||
    host === '[::1]' ||
    host === '::1' ||
    host.endsWith('.local') ||
    /^127\./.test(host) ||
    /^10\./.test(host) ||
    /^192\.168\./.test(host) ||
    /^169\.254\./.test(host)
  );
}

function assertHttpsEndpoint(rawUrl: string): string {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    throw new Error('Invalid webhook endpoint URL');
  }
  if (parsed.protocol !== 'https:') {
    throw new Error('Webhook endpoint must use HTTPS');
  }
  if (parsed.username || parsed.password) {
    throw new Error('Webhook endpoint must not contain embedded credentials');
  }
  if (isDisallowedWebhookHost(parsed.hostname)) {
    throw new Error('Webhook endpoint cannot target local or private hosts');
  }
  return parsed.toString();
}

export function buildWhatsAppUrl(message: string): string {
  const safeMessage = sanitizeTextValue(message, MAX_URL_MESSAGE_LENGTH);
  return `https://wa.me/${OFFICIAL_CONTACTS.whatsappDigits}?text=${encodeURIComponent(safeMessage)}`;
}

export function buildMailtoUrl(subject: string, body: string): string {
  const safeSubject = sanitizeTextValue(subject, MAX_FIELD_LENGTH);
  const safeBody = sanitizeTextValue(body, MAX_URL_MESSAGE_LENGTH);
  return `mailto:${OFFICIAL_CONTACTS.email}?subject=${encodeURIComponent(safeSubject)}&body=${encodeURIComponent(safeBody)}`;
}

function recordCooldown(scope: string, cooldownMs: number): void {
  if (cooldownMs <= 0) return;
  const now = Date.now();
  lastDeliveryTimestamps.set(scope, now);
  writePersistedCooldown(scope, now);
}

export async function deliverFormPayload(
  channel: 'contact' | 'speakup',
  payload: Record<string, string | boolean>,
  options: DeliveryOptions = {}
): Promise<DeliveryResult> {
  if (options.honeypot && options.honeypot.trim().length > 0) {
    return { deliveredVia: 'blocked', referenceId: null, blockedReason: 'honeypot' };
  }

  const sanitized = sanitizeFormPayload(payload);
  if (isPayloadMissingRequiredContent(channel, sanitized)) {
    return { deliveredVia: 'blocked', referenceId: null, blockedReason: 'empty' };
  }

  const scope = options.cooldownScope ?? channel;
  const cooldownMs = options.cooldownMs ?? FORM_COOLDOWN_MS;
  const remainingMs = getRemainingCooldownMs(scope, cooldownMs);
  if (remainingMs > 0) {
    return {
      deliveredVia: 'blocked',
      referenceId: null,
      blockedReason: 'cooldown',
      retryAfterMs: remainingMs,
    };
  }

  const DEFAULT_PROD_WEB3FORMS_KEY =
    import.meta.env.MODE === 'production' ? '6c2c0a77-ae66-47bb-aad6-116b595cc90a' : '';

  const envAccessKey =
    channel === 'contact'
      ? (import.meta.env.VITE_CONTACT_WEB3FORMS_KEY ??
          import.meta.env.VITE_WEB3FORMS_ACCESS_KEY ??
          DEFAULT_PROD_WEB3FORMS_KEY)
      : (import.meta.env.VITE_SPEAKUP_WEB3FORMS_KEY ??
          import.meta.env.VITE_WEB3FORMS_ACCESS_KEY ??
          DEFAULT_PROD_WEB3FORMS_KEY);

  const accessKey = (options.overrideAccessKey ?? envAccessKey ?? '').trim();

  const envEndpoint =
    channel === 'contact'
      ? import.meta.env.VITE_CONTACT_FORM_ENDPOINT
      : import.meta.env.VITE_SPEAKUP_FORM_ENDPOINT;

  const rawEndpoint = (
    options.overrideEndpoint ??
    envEndpoint ??
    (accessKey ? 'https://api.web3forms.com/submit' : '')
  ).trim();

  if (!rawEndpoint) {
    recordCooldown(scope, cooldownMs);
    return { deliveredVia: 'manual', referenceId: null };
  }

  const endpoint = assertHttpsEndpoint(rawEndpoint);
  const isWeb3Forms = endpoint.startsWith('https://api.web3forms.com/');
  const referenceId = generateReferenceId();
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), options.timeoutMs ?? 10000);

  const bodyPayload: Record<string, string | boolean> = {
    ...sanitized,
    channel,
    referenceId,
    submittedAt: new Date().toISOString(),
  };

  if (isWeb3Forms) {
    if (accessKey) {
      bodyPayload.access_key = accessKey;
    }
    bodyPayload.from_name = 'C T Williams Technologies Website';
    if (!bodyPayload.subject) {
      bodyPayload.subject =
        channel === 'speakup'
          ? `[CTWT ${referenceId}] Confidential Speak Up Report`
          : `[CTWT ${referenceId}] New Website Inquiry`;
    }
    if (typeof sanitized.fullName === 'string' && sanitized.fullName && !bodyPayload.name) {
      bodyPayload.name = sanitized.fullName;
    }
  }

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      signal: controller.signal,
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(bodyPayload),
    });

    if (!response.ok) {
      throw new Error(`Form delivery failed with status ${response.status}`);
    }

    if (isWeb3Forms && typeof response.json === 'function') {
      const data = (await response.json().catch(() => null)) as {
        success?: boolean;
        message?: string;
      } | null;
      if (data && data.success === false) {
        throw new Error(data.message || 'Web3Forms rejected the submission');
      }
    }

    recordCooldown(scope, cooldownMs);
    return { deliveredVia: 'webhook', referenceId };
  } finally {
    clearTimeout(timeout);
  }
}
