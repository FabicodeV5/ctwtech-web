import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fireEvent, render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { App } from '../App';
import { SpotlightCard } from '../components/SpotlightCard';

describe('Industrial Surface Discipline & GitHub Actions CI', () => {
  it('omits synthetic cursor-glow overlays and renders flat non-tilting architectural cards', () => {
    const { container } = render(<App />);
    expect(container.querySelector('[data-cursor-aura]')).toBeNull();

    const { container: cardRoot } = render(
      <SpotlightCard enableTilt={true} className="border border-slate-200 p-4">
        <p>Spec Card</p>
      </SpotlightCard>
    );
    const card = cardRoot.firstElementChild as HTMLElement;
    fireEvent.mouseMove(card, { clientX: 80, clientY: 40 });
    expect(card.style.transform).toBe('');
    expect(card).toHaveAttribute('data-surface-card', 'true');
  });

  it('defines a least-privilege GitHub Actions CI pipeline running typecheck, tests, build, and npm audit', () => {
    const ci = readFileSync(resolve(process.cwd(), '.github/workflows/ci.yml'), 'utf-8');
    expect(ci).toContain('contents: read');
    expect(ci).toContain('npx tsc -b');
    expect(ci).toContain('npm test');
    expect(ci).toContain('npm run build');
    expect(ci).toContain('npm audit --omit=dev --audit-level=high');
    expect(ci).toContain('      - name: Checkout repository');
  });
});
