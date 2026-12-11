import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { App } from '../App';

describe('Company, Georgetown Contact Form, Speak Up Portal, and Official Footer', () => {
  it('renders Georgetown headquarters, phone numbers, consultation form, Speak Up channel, and footer links', async () => {
    window.localStorage.clear();
    const user = userEvent.setup();
    render(<App />);

    expect(screen.getAllByText(/Lot 4 Mandela Ave\., Georgetown, Guyana/i).length).toBeGreaterThanOrEqual(2);
    expect(screen.getAllByText(/\+592 227-4247/).length).toBeGreaterThanOrEqual(2);

    await user.type(screen.getByLabelText(/Full Name or Organization/i), 'Demerara Logistics Ltd');
    await user.type(screen.getByLabelText(/Work Email/i), 'ops@demeraralogistics.gy');
    await user.type(screen.getByLabelText(/Project Scope & Site Location/i), 'Starlink failover + 16 CCTV cameras');
    await user.click(screen.getByRole('button', { name: /Send Consultation Request/i }));

    expect(screen.getByRole('heading', { level: 4, name: /Consultation Request Logged/i })).toBeInTheDocument();

    await user.type(screen.getByLabelText(/Confidential Description/i), 'Safety inspection request for warehouse loading bay');
    await user.click(screen.getByRole('button', { name: /Submit Confidential Report/i }));

    expect(screen.getByRole('heading', { level: 3, name: /Confidential Report Received/i })).toBeInTheDocument();
    expect(screen.getByText(/CTWT-\d{6}/)).toBeInTheDocument();

    const footer = screen.getByRole('contentinfo');
    expect(within(footer).getByRole('link', { name: /www\.ctwtech\.store/i })).toHaveAttribute(
      'href',
      'https://www.ctwtech.store'
    );
  });

  it('localizes Company, Contact, Speak Up, and Footer across Spanish and Chinese', async () => {
    window.localStorage.clear();
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'ES' }));
    expect(screen.getByRole('heading', { level: 2, name: /Ingeniería e Infraestructura Confiable en Todo Guyana/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: /Contacta a Nuestro Equipo de Ingeniería en Georgetown/i })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: '中文' }));
    expect(screen.getByRole('heading', { level: 2, name: /深耕圭亚那的企业级科技基础设施工程专家/ })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 2, name: /联系乔治敦工程与技术支持团队/ })).toBeInTheDocument();
  });
});
