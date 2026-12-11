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

export interface DeliveryResult {
  deliveredVia: 'webhook' | 'fallback';
  referenceId: string;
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
  overrideEndpoint?: string
): Promise<DeliveryResult> {
  const envEndpoint =
    channel === 'contact'
      ? import.meta.env.VITE_CONTACT_FORM_ENDPOINT
      : import.meta.env.VITE_SPEAKUP_FORM_ENDPOINT;

  const endpoint = (overrideEndpoint ?? envEndpoint ?? '').trim();
  const referenceId = `CTWT-${String(Date.now()).slice(-6)}`;

  if (!endpoint) {
    return { deliveredVia: 'fallback', referenceId };
  }

  const response = await fetch(endpoint, {
    method: 'POST',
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
}
