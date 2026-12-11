import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { App } from '../App';

describe('Promotions, Online Store (www.ctwtech.store), and Authorized Partners', () => {
  it('renders promotion bundles, www.ctwtech.store links, QR code, and partner brands in English by default', () => {
    window.localStorage.clear();
    render(<App />);

    expect(screen.getByRole('heading', { level: 2, name: /Featured Deployment Bundles & Promotions/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: /Official Online Store & Digital Catalogue/i })).toBeInTheDocument();

    const storeLinks = screen.getAllByRole('link', { name: /ctwtech\.store/i });
    expect(storeLinks.length).toBeGreaterThanOrEqual(4);
    for (const link of storeLinks) {
      expect(link).toHaveAttribute('href', 'https://www.ctwtech.store');
      expect(link).toHaveAttribute('target', '_blank');
    }

    expect(screen.getByRole('img', { name: /QR code linking to CT Williams Technologies online store at www\.ctwtech\.store/i })).toBeInTheDocument();
    expect(screen.getByText('Innovair Corporation')).toBeInTheDocument();
  });

  it('localizes Promotions and Online Store sections across Spanish and Chinese', async () => {
    window.localStorage.clear();
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'ES' }));
    expect(screen.getByRole('heading', { level: 2, name: /Paquetes Destacados y Promociones Vigentes/i })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: '中文' }));
    expect(screen.getByRole('heading', { level: 2, name: /精选工程套装与限时优惠/ })).toBeInTheDocument();
  });
});
