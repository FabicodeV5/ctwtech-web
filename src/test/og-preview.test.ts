import { existsSync, readFileSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const root = process.cwd();

describe('WhatsApp & LinkedIn Open Graph Link Preview', () => {
  it('ships a <300KB JPEG og-preview.jpg and complete absolute HTTPS meta tags in index.html', () => {
    const ogPath = resolve(root, 'public/og-preview.jpg');
    expect(existsSync(ogPath)).toBe(true);

    const sizeKb = statSync(ogPath).size / 1024;
    expect(sizeKb).toBeGreaterThan(10);
    expect(sizeKb).toBeLessThan(300);

    const html = readFileSync(resolve(root, 'index.html'), 'utf-8');
    expect(html).toContain('property="og:image" content="https://ctwtech-web.onrender.com/og-preview.jpg"');
    expect(html).toContain('property="og:image:type" content="image/jpeg"');
    expect(html).toContain('property="og:image:width" content="1200"');
    expect(html).toContain('property="og:image:height" content="630"');
    expect(html).toContain('name="twitter:card" content="summary_large_image"');
    expect(html).toContain('name="twitter:image" content="https://ctwtech-web.onrender.com/og-preview.jpg"');
  });
});
