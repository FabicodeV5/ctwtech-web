import { afterEach, describe, expect, it, vi } from 'vitest';
import { deliverFormPayload, resetFormDeliveryCooldowns } from '../services/formDelivery';

describe('Web3Forms delivery integration', () => {
  afterEach(() => {
    resetFormDeliveryCooldowns();
    vi.restoreAllMocks();
  });

  it('posts access_key, subject, from_name, and mapped name to https://api.web3forms.com/submit', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({ success: true, message: 'Email sent successfully' }),
    });
    vi.stubGlobal('fetch', fetchMock);

    const result = await deliverFormPayload(
      'contact',
      {
        fullName: 'Fabian Perez',
        email: 'fabian@ctwtech.com',
        message: 'Testing Starlink quote delivery',
      },
      {
        overrideAccessKey: '6c2c0a77-ae66-47bb-aad6-116b595cc90a',
        cooldownMs: 0,
      }
    );

    expect(result.deliveredVia).toBe('webhook');
    expect(result.referenceId).toMatch(/^CTWT-\d{6}$/);
    expect(fetchMock).toHaveBeenCalledTimes(1);

    const [url, init] = fetchMock.mock.calls[0];
    expect(url).toBe('https://api.web3forms.com/submit');
    const parsed = JSON.parse(init.body as string);
    expect(parsed.access_key).toBe('6c2c0a77-ae66-47bb-aad6-116b595cc90a');
    expect(parsed.name).toBe('Fabian Perez');
    expect(parsed.from_name).toBe('C T Williams Technologies Website');
    expect(parsed.subject).toContain(result.referenceId);
  });
});
