import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { withBaseUrl } from '../utils/assetUrl';

function collectSourceFiles(dir: string): string[] {
  const out: string[] = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (full.includes('/src/test') || full.endsWith('/utils/assetUrl.ts')) continue;
    if (statSync(full).isDirectory()) {
      out.push(...collectSourceFiles(full));
    } else if (full.endsWith('.ts') || full.endsWith('.tsx')) {
      out.push(full);
    }
  }
  return out;
}

describe('Subpath Base URL Asset Resolution (GitHub Pages)', () => {
  it('prefixes /images, /media, and /docs paths cleanly with BASE_URL', () => {
    expect(withBaseUrl('/images/starlink.webp')).toMatch(/\/images\/starlink\.webp$/);
    expect(withBaseUrl('/media/hero-scroll.mp4')).toMatch(/\/media\/hero-scroll\.mp4$/);
    expect(withBaseUrl('/docs/CTWT-Company-Profile.html')).toMatch(/\/docs\/CTWT-Company-Profile\.html$/);
  });

  it('has zero raw hardcoded /images/, /media/, or /docs/ literals left in src/', () => {
    const files = collectSourceFiles(resolve(process.cwd(), 'src'));
    const offenders: string[] = [];
    for (const file of files) {
      const content = readFileSync(file, 'utf-8');
      const stripped = content.replace(/withBaseUrl\(['"][^'"]+['"]\)/g, '');
      if (/['"]\/(?:images|media|docs)\/[^'"]+['"]/.test(stripped)) {
        offenders.push(file);
      }
    }
    expect(offenders).toEqual([]);
  });
});
