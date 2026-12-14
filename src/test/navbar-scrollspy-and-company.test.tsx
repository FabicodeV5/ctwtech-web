import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { CompanySection } from '../components/CompanySection';
import { Navbar } from '../components/Navbar';
import { LocaleProvider } from '../i18n/LocaleContext';

type ObserverCallback = (entries: Partial<IntersectionObserverEntry>[]) => void;

let latestObserverCallback: ObserverCallback | null = null;

class MockIntersectionObserver {
  constructor(callback: ObserverCallback) {
    latestObserverCallback = callback;
  }
  observe = vi.fn();
  unobserve = vi.fn();
  disconnect = vi.fn();
}

describe('Navbar IntersectionObserver Scroll-Spy and decoupled CompanySection', () => {
  beforeEach(() => {
    window.localStorage.clear();
    latestObserverCallback = null;
    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('renders CompanySection as a pure standalone component and localizes across English and Spanish', () => {
    const { container } = render(
      <LocaleProvider>
        <Navbar />
        <CompanySection />
      </LocaleProvider>
    );

    const companySection = container.querySelector('section#company');
    expect(companySection).not.toBeNull();
    expect(companySection?.textContent).toContain('Mission-Critical Systems Built for Continuous Operation');
    // Must not contain any <form> or input state
    expect(companySection?.querySelector('form')).toBeNull();

    fireEvent.click(screen.getByRole('button', { name: 'ES' }));
    expect(companySection?.textContent).toContain('Sistemas Críticos Diseñados para Operar sin Interrupciones');
  });

  it('updates aria-current="page" across Home, Catalogue, Company, Contact, and Speak Up via IntersectionObserver', () => {
    const { container, rerender } = render(
      <LocaleProvider>
        <div>
          <Navbar />
          <section id="home" />
          <section id="catalogue" />
          <section id="company" />
          <section id="contact" />
          <section id="speak-up" />
        </div>
      </LocaleProvider>
    );

    const primaryNav = container.querySelector('nav[aria-label="Primary"]')!;
    const getLink = (hash: string) => primaryNav.querySelector<HTMLAnchorElement>(`a[href="${hash}"]`)!;

    // Default active section on initial load is #home
    expect(getLink('#home').getAttribute('aria-current')).toBe('page');
    expect(getLink('#company').getAttribute('aria-current')).toBeNull();

    // Simulate scrolling into #company
    expect(latestObserverCallback).not.toBeNull();
    act(() => {
      latestObserverCallback!([
        { target: container.querySelector('#home')!, isIntersecting: false, intersectionRatio: 0 },
        { target: container.querySelector('#company')!, isIntersecting: true, intersectionRatio: 0.65 },
      ]);
    });

    expect(getLink('#home').getAttribute('aria-current')).toBeNull();
    expect(getLink('#company').getAttribute('aria-current')).toBe('page');

    // Simulate scrolling into #contact
    act(() => {
      latestObserverCallback!([
        { target: container.querySelector('#company')!, isIntersecting: false, intersectionRatio: 0 },
        { target: container.querySelector('#contact')!, isIntersecting: true, intersectionRatio: 0.7 },
      ]);
    });

    expect(getLink('#company').getAttribute('aria-current')).toBeNull();
    expect(getLink('#contact').getAttribute('aria-current')).toBe('page');

    // When promotionsActive is true, section links must relinquish aria-current="page" to Promotions
    rerender(
      <LocaleProvider>
        <div>
          <Navbar promotionsActive />
          <section id="home" />
          <section id="catalogue" />
          <section id="company" />
          <section id="contact" />
          <section id="speak-up" />
        </div>
      </LocaleProvider>
    );

    expect(getLink('#home').getAttribute('aria-current')).toBeNull();
    expect(getLink('#contact').getAttribute('aria-current')).toBeNull();
    expect(primaryNav.querySelector('a[href="?promotions=1"]')?.getAttribute('aria-current')).toBe('page');
  });
});
