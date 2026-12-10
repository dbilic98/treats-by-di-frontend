import { screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { getProducts } from '../features/products/api/getProducts';
import { heroCopyFixture, productFixtures } from '../test/fixtures';
import { renderWithRouter } from '../test/renderWithRouter';
import { HomePage } from './HomePage';

vi.mock('../features/products/api/getProducts', () => ({
  getProducts: vi.fn(),
}));

const getProductsMock = vi.mocked(getProducts);

afterEach(() => {
  vi.resetAllMocks();
});

describe('HomePage', () => {
  it('shows hero, granola preview and recipes teaser, without an About section', async () => {
    getProductsMock.mockResolvedValue(productFixtures);

    const { container } = renderWithRouter(<HomePage heroCopy={heroCopyFixture} />);

    expect(await screen.findByText('Granola s bademima')).toBeInTheDocument();

    expect(
      screen.getByRole('heading', { level: 1, name: heroCopyFixture.headline }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: heroCopyFixture.ctaLabel }),
    ).toHaveAttribute('href', '/granola');

    const sections = Array.from(container.querySelectorAll('section'));

    expect(sections[0]).toHaveAttribute('aria-labelledby', 'hero-heading');
    expect(sections[1]).toHaveAttribute('aria-labelledby', 'preview-heading');
    expect(sections[2]).toHaveAttribute('aria-labelledby', 'recipes-teaser-heading');

    expect(screen.queryByRole('heading', { name: 'O nama' })).not.toBeInTheDocument();
  });
});
