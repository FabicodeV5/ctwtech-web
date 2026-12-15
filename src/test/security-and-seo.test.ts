import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const root = process.cwd();
const read = (rel: string) => readFileSync(resolve(root, rel), 'utf-8');

describe('Production Security Headers, SEO Metadata, and Updated Company Profile', () => {
  it('configures strict CSP, HSTS, anti-clickjacking, and Permissions-Policy in both public/_headers and vercel.json', () => {
    const cfHeaders = read('public/_headers');
    const vercelConfig = JSON.parse(read('vercel.json')) as {
      headers: Array<{ source: string; headers: Array<{ key: string; value: string }> }>;
    };

    const requiredHeaders = [
      'Content-Security-Policy',
      'Strict-Transport-Security',
      'X-Content-Type-Options',
      'X-Frame-Options',
      'Referrer-Policy',
      'Permissions-Policy',
    ];

    for (const h of requiredHeaders) {
      expect(cfHeaders).toContain(h);
    }
    expect(cfHeaders).toContain("script-src 'self'");
    expect(cfHeaders).not.toContain('unsafe-eval');
    expect(cfHeaders).toContain("frame-ancestors 'none'");

    const globalVercelHeaders = vercelConfig.headers[0]?.headers ?? [];
    const headerMap = new Map(globalVercelHeaders.map((item) => [item.key, item.value]));
    for (const h of requiredHeaders) {
      expect(headerMap.has(h)).toBe(true);
    }
    expect(headerMap.get('Content-Security-Policy')).toContain("script-src 'self'");
    expect(headerMap.get('X-Frame-Options')).toBe('DENY');
  });

  it('includes canonical, OpenGraph, Twitter metadata, and valid LocalBusiness JSON-LD in index.html', () => {
    const html = read('index.html');
    expect(html).toMatch(/<meta\s+name="description"/);
    expect(html).toContain('<link rel="canonical" href="https://www.ctwtech.com/" />');
    expect(html).toContain('property="og:title"');
    expect(html).toContain('property="og:image"');
    expect(html).toContain('name="twitter:card"');

    const match = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    expect(match).not.toBeNull();
    const jsonLd = JSON.parse(match![1]);
    expect(jsonLd['@type']).toBe('LocalBusiness');
    expect(jsonLd.address.streetAddress).toContain('Lot 4 Mandela Avenue');
    expect(jsonLd.department[0].address.streetAddress).toContain('Amazonia Mall');
    expect(jsonLd.department[0].telephone).toBe('+592-227-4111');
  });

  it('ships valid robots.txt, sitemap.xml, and CSP-safe Company Profile with Amazonia Mall and official phones', () => {
    const robots = read('public/robots.txt');
    const sitemap = read('public/sitemap.xml');
    const profile = read('public/docs/CTWT-Company-Profile.html');

    expect(robots).toContain('Sitemap: https://www.ctwtech.com/sitemap.xml');
    expect(sitemap).toContain('<loc>https://www.ctwtech.com/</loc>');
    expect(profile).toContain('Lot 4 Mandela Avenue');
    expect(profile).toContain('Amazonia Mall, Block M Providence');
    expect(profile).toContain('+592 227-4247');
    expect(profile).toContain('+592 227-4111');
    expect(profile).toContain('+592 223-9666');
    expect(profile).toContain('+592 674-0099');
    expect(profile).not.toContain('+1 718-924-2247');
    expect(profile).not.toMatch(/\sonclick=/i);
  });
});
