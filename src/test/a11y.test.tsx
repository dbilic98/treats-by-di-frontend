import { screen } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { App } from '../App';
import { getProducts } from '../features/products/api/getProducts';
import { heroCopyFixture, productFixtures } from './fixtures';
import { renderWithRouter } from './renderWithRouter';

vi.mock('../features/products/api/getProducts', () => ({
  getProducts: vi.fn(),
}));

const getProductsMock = vi.mocked(getProducts);

afterEach(() => {
  vi.resetAllMocks();
});

async function expectNoViolations(container: HTMLElement) {
  // jsdom has no layout/canvas, so contrast is covered by the design-token review.
  const results = await axe(container, {
    rules: { 'color-contrast': { enabled: false } },
  });
  expect(results.violations).toEqual([]);
}

const cases = [
  { path: '/', heading: heroCopyFixture.headline },
  { path: '/granola', heading: 'Granole' },
  { path: '/košarica', heading: 'Košarica' },
  { path: '/recepti', heading: 'Recepti' },
  { path: '/o-nama', heading: 'O nama' },
  { path: '/nepostoji', heading: 'Stranica nije pronađena' },
] as const;

describe.each(cases)('accessibility audit for $path', ({ path, heading }) => {
  it('has no critical axe violations', async () => {
    getProductsMock.mockResolvedValue(productFixtures);

    const { container } = renderWithRouter(<App heroCopy={heroCopyFixture} />, {
      initialEntries: [path],
    });

    expect(await screen.findByRole('heading', { level: 1, name: heading })).toBeInTheDocument();
    await expectNoViolations(container);
  });
});

describe('accessibility audit for catalog states', () => {
  it('has no critical axe violations in the empty state', async () => {
    getProductsMock.mockResolvedValue([]);

    const { container } = renderWithRouter(<App heroCopy={heroCopyFixture} />, {
      initialEntries: ['/granola'],
    });

    expect(await screen.findByText('Trenutno nema dostupnih proizvoda.')).toBeInTheDocument();
    await expectNoViolations(container);
  });

  it('has no critical axe violations in the error state', async () => {
    getProductsMock.mockRejectedValue(new Error('network down'));

    const { container } = renderWithRouter(<App heroCopy={heroCopyFixture} />, {
      initialEntries: ['/granola'],
    });

    expect(await screen.findByRole('alert')).toBeInTheDocument();
    await expectNoViolations(container);
  });
});
