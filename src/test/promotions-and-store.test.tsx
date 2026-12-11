import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { App } from '../App';

describe('Dedicated Promotions Page, Online Store (www.ctwtech.store), and Authorized Partners', () => {
  it('keeps Home focused on Solutions and Online Store Catalogue while navigating to the dedicated Promotions page on demand', () => {
    window.history.replaceState({}, '', '/');
    const { container } = render(<App />);

    expect(container.querySelector('#promotions')).toBeNull();
    expect(container.querySelector('#catalogue')).not.toBeNull();
    expect(screen.getAllByText(/www\.ctwtech\.store/i).length).toBeGreaterThan(0);

    const promoLinks = screen.getAllByRole('link', { name: /promotions/i });
    fireEvent.click(promoLinks[0]);

    expect(container.querySelector('[data-promotions-page="true"]')).not.toBeNull();
    expect(
      screen.getByRole('heading', { level: 1, name: /Enterprise & Commercial Technology Promotions/i })
    ).toBeInTheDocument();
  });

  it('localizes the dedicated Promotions page across Spanish and Chinese', () => {
    window.history.replaceState({}, '', '/?promotions=1');
    render(<App />);

    fireEvent.click(screen.getAllByRole('button', { name: 'ES' })[0]);
    expect(
      screen.getByRole('heading', { level: 1, name: /Promociones Tecnológicas Corporativas y Comerciales/i })
    ).toBeInTheDocument();

    fireEvent.click(screen.getAllByRole('button', { name: '中文' })[0]);
    expect(
      screen.getByRole('heading', { level: 1, name: /企业与商业技术部署优惠方案/i })
    ).toBeInTheDocument();
  });

  it('returns to Home and clears ?promotions=1 when clicking Home from the Promotions page', () => {
    window.localStorage.clear();
    window.history.replaceState({}, '', '/?promotions=1');
    const { container } = render(<App />);

    expect(container.querySelector('[data-promotions-page="true"]')).not.toBeNull();

    const homeLinks = screen.getAllByRole('link', { name: /^Home$/i });
    fireEvent.click(homeLinks[0]);

    expect(container.querySelector('[data-promotions-page="true"]')).toBeNull();
    expect(container.querySelector('#home')).not.toBeNull();
    expect(window.location.search).toBe('');
  });
});
