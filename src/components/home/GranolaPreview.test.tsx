import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { getProducts } from '../../features/products/api/getProducts';
import { productFixtures } from '../../test/fixtures';
import { renderWithRouter } from '../../test/renderWithRouter';
import { GranolaPreview } from './GranolaPreview';

vi.mock('../../features/products/api/getProducts', () => ({
  getProducts: vi.fn(),
}));

const getProductsMock = vi.mocked(getProducts);

const extraProducts = [
  { ...productFixtures[0], id: 10, name: 'Granola s lješnjacima' },
  { ...productFixtures[0], id: 11, name: 'Granola s čokoladom' },
];

afterEach(() => {
  vi.resetAllMocks();
});

describe('GranolaPreview', () => {
  it('shows at most three products without prices or descriptions', async () => {
    getProductsMock.mockResolvedValue([...productFixtures, ...extraProducts]);

    const { container } = renderWithRouter(<GranolaPreview />);

    expect(await screen.findByText('Granola s bademima')).toBeInTheDocument();
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(3);

    for (const card of container.querySelectorAll('article')) {
      expect(card.querySelector('img')).not.toBeNull();
      expect(card.textContent).not.toMatch(/KM/);
    }

    expect(screen.queryByText('Badem i med.')).not.toBeInTheDocument();
  });

  it('shows every available product when fewer than three exist', async () => {
    getProductsMock.mockResolvedValue(productFixtures);

    renderWithRouter(<GranolaPreview />);

    expect(await screen.findByText('Granola s bademima')).toBeInTheDocument();
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(2);
    expect(screen.queryByText('Nedostupna granola')).not.toBeInTheDocument();
  });

  it('offers a link to the full offer', async () => {
    getProductsMock.mockResolvedValue(productFixtures);

    renderWithRouter(<GranolaPreview />);

    expect(await screen.findByRole('link', { name: 'Pogledaj sve granole' })).toHaveAttribute(
      'href',
      '/granola',
    );
  });

  it('shows the error state and recovers after retry', async () => {
    const user = userEvent.setup();
    getProductsMock
      .mockRejectedValueOnce(new Error('network down'))
      .mockResolvedValueOnce(productFixtures);

    renderWithRouter(<GranolaPreview />);

    expect(await screen.findByRole('alert')).toHaveTextContent(/katalog trenutno nije dostupan/i);

    await user.click(screen.getByRole('button', { name: 'Pokušaj ponovo' }));

    expect(await screen.findByText('Granola s bademima')).toBeInTheDocument();
  });

  it('shows the honest empty state for an empty catalog', async () => {
    getProductsMock.mockResolvedValue([]);

    renderWithRouter(<GranolaPreview />);

    expect(await screen.findByText('Trenutno nema dostupnih proizvoda.')).toBeInTheDocument();
  });
});
