import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { STORE_SHOWCASE_CONTENT, buildOnlineStoreUrl } from '../data/promotionsAndStoreData';
import { getSolutionDetail } from '../data/solutionCatalog';
import { ALL_SOLUTION_SLUGS } from '../data/solutionRoutes';
import { TRANSLATIONS as translations } from '../i18n/translations';

const root = process.cwd();
const read = (rel: string) => readFileSync(resolve(root, rel), 'utf-8');

describe('Tickets T1 & T2: Render A+ Blueprint, WebP Media Optimization, Canonical Profile & Glossary', () => {
  it('T1: ships render.yaml, public/_headers, vercel.json, and public/404.html with A+ security parity', () => {
    expect(existsSync(resolve(root, 'render.yaml'))).toBe(true);
    const renderYaml = read('render.yaml');
    expect(renderYaml).toContain('staticPublishPath: ./dist');
    expect(renderYaml).toContain('destination: /index.html');
    expect(renderYaml).toContain("frame-ancestors 'none'");
    expect(renderYaml).toContain('X-Frame-Options');
    expect(renderYaml).toContain('Cross-Origin-Opener-Policy');
    expect(renderYaml).toContain('path: /docs/*');

    const cfHeaders = read('public/_headers');
    expect(cfHeaders).toContain('Cross-Origin-Opener-Policy: same-origin');
    expect(cfHeaders).toContain('/docs/*');

    const vercel = read('vercel.json');
    expect(vercel).toContain('Cross-Origin-Opener-Policy');

    expect(existsSync(resolve(root, 'public/404.html'))).toBe(true);
    const notFound = read('public/404.html');
    expect(notFound).toContain('http-equiv="Content-Security-Policy"');
    expect(notFound).not.toMatch(/<script/i);
  });

  it('T1: aligns CTWT-Company-Profile.html with all 10 canonical solutions, valid CSS reset, UTM store link, and typo-free qrAriaLabel', () => {
    const profile = read('public/docs/CTWT-Company-Profile.html');
    expect(profile).not.toContain('- { box-sizing: border-box; }');
    expect(profile).toContain('* { box-sizing: border-box; }');
    expect(profile).toContain('utm_campaign=company_profile_doc');
    expect(profile).not.toContain('Fire Alarm');
    expect(profile).toContain('PBX');
    expect(profile).toContain('Wi-Fi');
    expect(profile).toContain('Time &amp; Attendance');

    expect(STORE_SHOWCASE_CONTENT.en.qrAriaLabel).toContain('www.ctwtech.store');
    expect(STORE_SHOWCASE_CONTENT.en.qrAriaLabel).not.toContain('wwwctwtech.store');
    expect(buildOnlineStoreUrl('company_profile_doc')).toContain('utm_campaign=company_profile_doc');

    const glossary = read('GLOSSARY.md');
    expect(glossary).toContain('### Solution Slug');
    expect(glossary).toContain('_Avoid:_');
  });

  it('T2: serves optimized <350KB WebP images across catalog and translations with zero raw .jpg or public/media/README.md', () => {
    expect(existsSync(resolve(root, 'public/media/README.md'))).toBe(false);

    for (const [dir, expectedCount] of [
      ['public/media/solutions', 4],
      ['public/media/starlink', 4],
      ['public/media/heroes', 10],
      ['public/media/tiers', 23],
    ] as const) {
      const files = readdirSync(resolve(root, dir));
      expect(files.some((f) => f.endsWith('.jpg'))).toBe(false);
      const webps = files.filter((f) => f.endsWith('.webp'));
      expect(webps.length).toBe(expectedCount);
      for (const file of webps) {
        const sizeKb = statSync(resolve(root, dir, file)).size / 1024;
        expect(sizeKb).toBeGreaterThan(5);
        expect(sizeKb).toBeLessThan(350);
      }
    }

    for (const slug of ALL_SOLUTION_SLUGS) {
      const detail = getSolutionDetail('en', slug);
      for (const tier of detail.tiers) {
        expect(tier.imageSrc, `Missing imageSrc on ${slug}/${tier.visualCode}`).toBeTruthy();
        expect(tier.imageSrc!.endsWith('.webp')).toBe(true);
      }
    }

    for (const loc of ['en', 'fr', 'es', 'pt', 'zh'] as const) {
      for (const item of translations[loc].solutionsSection.secondaryItems) {
        expect(item.imageSrc.endsWith('.webp')).toBe(true);
      }
    }
  });
});
