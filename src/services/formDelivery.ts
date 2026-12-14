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
  honeypot?: string;
  timeoutMs?: number;
  cooldownMs?: number;
  cooldownScope?: string;
}

const METADATA_KEYS = new Set(['locale', 'solution', 'category', 'channel', 'subject']);
const lastDeliveryTimestamps = new Map<string, number>();

export function resetFormDeliveryCooldowns(): void {
  lastDeliveryTimestamps.clear();
}

export function getRemainingCooldownMs(scope = 'contact', cooldownMs = FORM_COOLDOWN_MS): number {
  if (cooldownMs <= 0) return 0;
  const last = lastDeliveryTimestamps.get(scope);
  if (last === undefined) return 0;
  const elapsed = Date.now() - last;
  return elapsed >= cooldownMs ? 0 : cooldownMs - elapsed;
}

export function sanitizeFormPayload(
  payload: Record<string, string | boolean>
): Record<string, string | boolean> {
  const sanitized: Record<string, string | boolean> = {};
  for (const [key, value] of Object.entries(payload)) {
    sanitized[key] = typeof value === 'string' ? value.trim() : value;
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
  return parsed.toString();
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${OFFICIAL_CONTACTS.whatsappDigits}?text=${encodeURIComponent(message.trim())}`;
}

export function buildMailtoUrl(subject: string, body: string): string {
  return `mailto:${OFFICIAL_CONTACTS.email}?subject=${encodeURIComponent(subject.trim())}&body=${encodeURIComponent(body.trim())}`;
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

  const envEndpoint =
    channel === 'contact'
      ? import.meta.env.VITE_CONTACT_FORM_ENDPOINT
      : import.meta.env.VITE_SPEAKUP_FORM_ENDPOINT;

  const rawEndpoint = (options.overrideEndpoint ?? envEndpoint ?? '').trim();
  if (!rawEndpoint) {
    if (cooldownMs > 0) {
      lastDeliveryTimestamps.set(scope, Date.now());
    }
    return { deliveredVia: 'manual', referenceId: null };
  }

  const endpoint = assertHttpsEndpoint(rawEndpoint);
  const referenceId = generateReferenceId();
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), options.timeoutMs ?? 10000);

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      signal: controller.signal,
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        ...sanitized,
        channel,
        referenceId,
        submittedAt: new Date().toISOString(),
      }),
    });

    if (!response.ok) {
      throw new Error(`Form delivery failed with status ${response.status}`);
    }

    if (cooldownMs > 0) {
      lastDeliveryTimestamps.set(scope, Date.now());
    }
    return { deliveredVia: 'webhook', referenceId };
  } finally {
    clearTimeout(timeout);
  }
}
