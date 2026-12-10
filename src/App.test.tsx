import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { App } from './App';
import { getProducts } from './features/products/api/getProducts';
import { heroCopyFixture, productFixtures } from './test/fixtures';
import { renderWithRouter } from './test/renderWithRouter';

vi.mock('./features/products/api/getProducts', () => ({
  getProducts: vi.fn(),
}));

const getProductsMock = vi.mocked(getProducts);

function renderApp(path = '/') {
  return renderWithRouter(<App heroCopy={heroCopyFixture} />, {
    initialEntries: [path],
  });
}

afterEach(() => {
  vi.resetAllMocks();
});

describe('App', () => {
  it('renders the Croatian homepage with navigation and the preview', async () => {
    getProductsMock.mockResolvedValue(productFixtures);

    renderApp('/');

    expect(
      await screen.findByRole('heading', { level: 1, name: heroCopyFixture.headline }),
    ).toBeInTheDocument();

    expect(document.documentElement.lang).toBe('hr');
    await waitFor(() => expect(document.title).toBe('Početna | Treats by DI'));

    const nav = screen.getByRole('navigation', { name: 'Glavna navigacija' });
    expect(within(nav).getAllByRole('link')).toHaveLength(4);
    expect(within(nav).getByRole('link', { name: 'Naslovnica' })).toHaveAttribute(
      'aria-current',
      'page',
    );

    expect(screen.getByRole('link', { name: heroCopyFixture.ctaLabel })).toHaveAttribute(
      'href',
      '/granola',
    );

    expect(screen.queryByRole('heading', { name: 'O nama' })).not.toBeInTheDocument();
    expect(screen.queryByText('13,00 KM')).not.toBeInTheDocument();
    expect(screen.queryByText('Badem i med.')).not.toBeInTheDocument();
  });

  it('opens /granola directly and marks its navigation item', async () => {
    getProductsMock.mockResolvedValue(productFixtures);

    renderApp('/granola');

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Granole' }),
    ).toBeInTheDocument();

    const nav = screen.getByRole('navigation', { name: 'Glavna navigacija' });
    expect(within(nav).getByRole('link', { name: 'Granole' })).toHaveAttribute(
      'aria-current',
      'page',
    );
    await waitFor(() => expect(document.title).toBe('Granole | Treats by DI'));
  });

  it('opens the cart page directly with its empty state', async () => {
    renderApp('/košarica');

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Košarica' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Vaša je košarica prazna.')).toBeInTheDocument();
    expect(document.body.textContent).not.toMatch(/korpa/i);
  });

  it('opens the recipes page with clearly marked draft content', async () => {
    renderApp('/recepti');

    expect(await screen.findByRole('heading', { level: 1, name: 'Recepti' })).toBeInTheDocument();
    expect(screen.getByText('Predložak — čeka odobrenje')).toBeInTheDocument();
  });

  it('opens the about page with a pending-content state', async () => {
    renderApp('/o-nama');

    expect(await screen.findByRole('heading', { level: 1, name: 'O nama' })).toBeInTheDocument();
    expect(screen.getByText('Sadržaj čeka odobrenje')).toBeInTheDocument();
  });

  it('shows a recoverable not-found page for unknown addresses', async () => {
    renderApp('/nepostoji');

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Stranica nije pronađena' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Natrag na naslovnicu' })).toHaveAttribute(
      'href',
      '/',
    );
    expect(screen.getByRole('link', { name: 'Pogledaj granole' })).toHaveAttribute(
      'href',
      '/granola',
    );
    await waitFor(() =>
      expect(document.title).toBe('Stranica nije pronađena | Treats by DI'),
    );
  });

  it('adds the chosen quantity, redirects to the cart and keeps it across pages', async () => {
    const user = userEvent.setup();
    getProductsMock.mockResolvedValue(productFixtures);

    renderApp('/granola');

    await screen.findByText('Granola s bademima');

    await user.click(
      screen.getByRole('button', { name: 'Povećaj količinu za Granola s bademima' }),
    );
    await user.click(
      screen.getByRole('button', { name: 'Povećaj količinu za Granola s bademima' }),
    );
    await user.click(screen.getAllByRole('button', { name: 'Dodaj u košaricu' })[0]);

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Košarica' }),
    ).toBeInTheDocument();

    const quantityGroup = screen.getByRole('group', {
      name: 'Količina za Granola s bademima',
    });
    expect(within(quantityGroup).getByText('3')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Košarica, 3 proizvoda' })).toBeInTheDocument();

    const nav = screen.getByRole('navigation', { name: 'Glavna navigacija' });
    await user.click(within(nav).getByRole('link', { name: 'Recepti' }));

    expect(await screen.findByRole('heading', { level: 1, name: 'Recepti' })).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: 'Košarica, 3 proizvoda' }));

    expect(await screen.findByRole('heading', { level: 1, name: 'Košarica' })).toBeInTheDocument();
    expect(
      within(
        screen.getByRole('group', { name: 'Količina za Granola s bademima' }),
      ).getByText('3'),
    ).toBeInTheDocument();
  });

  it('uses Croatian titles for every page and no Bosnian cart noun', async () => {
    getProductsMock.mockResolvedValue(productFixtures);

    const cases = [
      ['/', 'Početna | Treats by DI'],
      ['/granola', 'Granole | Treats by DI'],
      ['/košarica', 'Košarica | Treats by DI'],
      ['/recepti', 'Recepti | Treats by DI'],
      ['/o-nama', 'O nama | Treats by DI'],
    ] as const;

    for (const [path, title] of cases) {
      const view = renderApp(path);

      await waitFor(() => expect(document.title).toBe(title));
      expect(document.body.textContent).not.toMatch(/\bkorpa\b/i);

      view.unmount();
    }
  });
});
