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

export type DeliveryMode = 'webhook' | 'manual' | 'blocked';

export interface DeliveryResult {
  deliveredVia: DeliveryMode;
  referenceId: string | null;
}

export interface DeliveryOptions {
  overrideEndpoint?: string;
  honeypot?: string;
  timeoutMs?: number;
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
  return `https://wa.me/${OFFICIAL_CONTACTS.whatsappDigits}?text=${encodeURIComponent(message)}`;
}

export function buildMailtoUrl(subject: string, body: string): string {
  return `mailto:${OFFICIAL_CONTACTS.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export async function deliverFormPayload(
  channel: 'contact' | 'speakup',
  payload: Record<string, string | boolean>,
  options: DeliveryOptions = {}
): Promise<DeliveryResult> {
  if (options.honeypot && options.honeypot.trim().length > 0) {
    return { deliveredVia: 'blocked', referenceId: null };
  }

  const envEndpoint =
    channel === 'contact'
      ? import.meta.env.VITE_CONTACT_FORM_ENDPOINT
      : import.meta.env.VITE_SPEAKUP_FORM_ENDPOINT;

  const rawEndpoint = (options.overrideEndpoint ?? envEndpoint ?? '').trim();
  if (!rawEndpoint) {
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
        ...payload,
        channel,
        referenceId,
        submittedAt: new Date().toISOString(),
      }),
    });

    if (!response.ok) {
      throw new Error(`Form delivery failed with status ${response.status}`);
    }

    return { deliveredVia: 'webhook', referenceId };
  } finally {
    clearTimeout(timeout);
  }
}
