import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Route, Routes } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { CartProvider } from '../features/cart/CartProvider';
import { getProducts } from '../features/products/api/getProducts';
import { productFixtures } from '../test/fixtures';
import { renderWithRouter } from '../test/renderWithRouter';
import { CartPage } from './CartPage';
import { GranolasPage } from './GranolasPage';

vi.mock('../features/products/api/getProducts', () => ({
  getProducts: vi.fn(),
}));

const getProductsMock = vi.mocked(getProducts);

function renderPage(path = '/granola') {
  return renderWithRouter(
    <CartProvider>
      <Routes>
        <Route path="/granola" element={<GranolasPage />} />
        <Route path="/košarica" element={<CartPage />} />
      </Routes>
    </CartProvider>,
    { initialEntries: [path] },
  );
}

afterEach(() => {
  vi.resetAllMocks();
});

describe('GranolasPage', () => {
  it('lists every available product alphabetically with full details', async () => {
    getProductsMock.mockResolvedValue(productFixtures);

    renderPage();

    expect(await screen.findByText('Granola s bademima')).toBeInTheDocument();
    expect(screen.getByText('Granola s orasima')).toBeInTheDocument();
    expect(screen.queryByText('Nedostupna granola')).not.toBeInTheDocument();

    const names = screen
      .getAllByRole('heading', { level: 2 })
      .map((heading) => heading.textContent);

    expect(names).toEqual(['Granola s bademima', 'Granola s orasima']);
    expect(screen.getByText('13,00 KM')).toBeInTheDocument();
    expect(screen.getByText('13,50 KM')).toBeInTheDocument();
    expect(screen.getByText('Badem i med.')).toBeInTheDocument();
  });

  it('adds the chosen quantity and redirects to the cart page', async () => {
    const user = userEvent.setup();
    getProductsMock.mockResolvedValue(productFixtures);

    renderPage();

    await screen.findByText('Granola s bademima');

    await user.click(screen.getByRole('button', { name: 'Povećaj količinu za Granola s bademima' }));
    await user.click(screen.getByRole('button', { name: 'Povećaj količinu za Granola s bademima' }));
    await user.click(screen.getAllByRole('button', { name: 'Dodaj u košaricu' })[0]);

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Košarica' }),
    ).toBeInTheDocument();

    const quantity = screen.getByRole('group', { name: 'Količina za Granola s bademima' });
    expect(within(quantity).getByText('3')).toBeInTheDocument();
    expect(screen.getAllByText('39,00 KM').length).toBeGreaterThan(0);
  });

  it('filters products by name and shows a result count', async () => {
    const user = userEvent.setup();
    getProductsMock.mockResolvedValue(productFixtures);

    renderPage();

    await screen.findByText('Granola s bademima');

    await user.type(screen.getByRole('searchbox', { name: 'Pretraži granole' }), 'orasi');

    expect(screen.getByText('Granola s orasima')).toBeInTheDocument();
    expect(screen.queryByText('Granola s bademima')).not.toBeInTheDocument();
    expect(screen.getByText('Prikazano 1 od 2 proizvoda.')).toBeInTheDocument();
  });

  it('shows a no-results message and clears the search', async () => {
    const user = userEvent.setup();
    getProductsMock.mockResolvedValue(productFixtures);

    renderPage();

    await screen.findByText('Granola s bademima');

    const input = screen.getByRole('searchbox', { name: 'Pretraži granole' });
    await user.type(input, 'xyz');

    expect(screen.getByText('Nema proizvoda koji odgovaraju pretrazi „xyz“.')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Očisti' }));

    expect(screen.getByText('Granola s bademima')).toBeInTheDocument();
    expect(screen.getByText('Granola s orasima')).toBeInTheDocument();
  });

  it('highlights and focuses the product targeted by Buy now', async () => {
    getProductsMock.mockResolvedValue(productFixtures);

    renderPage('/granola#proizvod-1');

    await waitFor(() => {
      expect(
        screen.getByRole('heading', { level: 2, name: 'Granola s orasima' }),
      ).toHaveFocus();
    });
  });

  it('shows the loading, empty and error states', async () => {
    getProductsMock.mockReturnValue(new Promise(() => {}));
    const loading = renderPage();

    const status = screen.getByRole('status');
    expect(status).toHaveAttribute('aria-busy', 'true');

    loading.unmount();
    getProductsMock.mockResolvedValue([]);
    renderPage();
    expect(await screen.findByText('Trenutno nema dostupnih proizvoda.')).toBeInTheDocument();
  });

  it('recovers from an error after retry', async () => {
    const user = userEvent.setup();
    getProductsMock
      .mockRejectedValueOnce(new Error('network down'))
      .mockResolvedValueOnce(productFixtures);

    renderPage();

    expect(await screen.findByRole('alert')).toHaveTextContent(/katalog trenutno nije dostupan/i);

    await user.click(screen.getByRole('button', { name: 'Pokušaj ponovo' }));

    expect(await screen.findByText('Granola s bademima')).toBeInTheDocument();
  });
});
