import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { CompanyAndContact } from '../components/CompanyAndContact';
import { Navbar } from '../components/Navbar';
import { buildEngineeringScopeBrief } from '../data/siteScopeBuilder';
import { LocaleProvider } from '../i18n/LocaleContext';

describe('3-Step Site Scope Builder (data logic, i18n, and contact form integration)', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('builds a structured engineering brief cleanly and localizes across English, Spanish, and Chinese', () => {
    const enBrief = buildEngineeringScopeBrief({
      locale: 'en',
      siteType: 'mining',
      systems: ['starlink', 'cctv'],
      urgency: 'immediate',
    });
    expect(enBrief.primarySolution).toBe('starlink');
    expect(enBrief.brief).toContain('Mining / Interior Remote Site');
    expect(enBrief.brief).toContain('Starlink');
    expect(enBrief.brief).toContain('CCTV');

    const esBrief = buildEngineeringScopeBrief({
      locale: 'es',
      siteType: 'maritime',
      systems: ['networking'],
      urgency: 'planned',
    });
    expect(esBrief.primarySolution).toBe('networking');
    expect(esBrief.brief).toContain('Marítimo');

    const zhBrief = buildEngineeringScopeBrief({
      locale: 'zh',
      siteType: 'corporate',
      systems: [],
      urgency: 'budgeting',
    });
    expect(zhBrief.primarySolution).toBe('starlink');
    expect(zhBrief.brief).toContain('企业总部');
  });

  it('pre-fills the #contact quote form and updates the direct WhatsApp link from the 3-step builder', () => {
    const { container } = render(
      <LocaleProvider>
        <Navbar />
        <CompanyAndContact />
      </LocaleProvider>
    );

    const builder = container.querySelector('[data-site-scope-builder="true"]')!;
    expect(builder).not.toBeNull();

    // Step 1: Select Mining / Interior Remote Site
    fireEvent.click(builder.querySelector('[data-scope-site="mining"]')!);

    // Step 2: Select CCTV and unselect default Starlink, or keep both (keep Starlink + add CCTV)
    fireEvent.click(builder.querySelector('[data-scope-system="cctv"]')!);

    // Step 3: Select Immediate urgency
    fireEvent.click(builder.querySelector('[data-scope-urgency="immediate"]')!);

    // Apply scope directly to the contact form
    fireEvent.click(builder.querySelector('[data-scope-apply="true"]')!);

    const contactForm = container.querySelector('section#contact form')!;
    const textarea = contactForm.querySelector<HTMLTextAreaElement>('textarea')!;
    expect(textarea.value).toContain('Mining / Interior Remote Site');
    expect(textarea.value).toContain('CCTV');

    // Direct WhatsApp action includes the encoded engineering brief
    const waLink = builder.querySelector<HTMLAnchorElement>('[data-scope-whatsapp="true"]')!;
    expect(decodeURIComponent(waLink.href)).toContain('Mining / Interior Remote Site');

    // Switching language to Spanish updates the builder UI labels
    fireEvent.click(screen.getByRole('button', { name: 'ES' }));
    expect(builder.textContent).toContain('Configurador de Alcance Técnico');
  });
});
