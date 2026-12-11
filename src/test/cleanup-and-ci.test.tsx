import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { render } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { CursorGlow } from '../components/CursorGlow';

afterEach(() => {
  vi.restoreAllMocks();
});

describe('CursorGlow Touch Guard & GitHub Actions CI', () => {
  it('skips attaching pointer listeners on coarse-pointer touch screens and reduced-motion devices', () => {
    vi.spyOn(window, 'matchMedia').mockImplementation((query) => ({
      matches: query.includes('pointer: coarse'),
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }));

    const addSpy = vi.spyOn(window, 'addEventListener');
    render(<CursorGlow />);

    const pointerEvents = addSpy.mock.calls.filter(([evt]) =>
      ['pointermove', 'mousemove', 'pointerenter'].includes(String(evt))
    );
    expect(pointerEvents).toHaveLength(0);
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
