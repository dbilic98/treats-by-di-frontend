import { screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CartProvider } from '../../features/cart/CartProvider';
import { CART_STORAGE_KEY } from '../../features/cart/cartStorage';
import { cartItemFixture } from '../../test/fixtures';
import { renderWithRouter } from '../../test/renderWithRouter';
import { SiteHeader } from './SiteHeader';

function renderHeader(path = '/granola') {
  return renderWithRouter(
    <CartProvider>
      <SiteHeader />
    </CartProvider>,
    { initialEntries: [path] },
  );
}

describe('SiteHeader', () => {
  it('links to every primary page and marks the current one', () => {
    renderHeader('/granola');

    const nav = screen.getByRole('navigation', { name: 'Glavna navigacija' });

    expect(within(nav).getByRole('link', { name: 'Naslovnica' })).toHaveAttribute('href', '/');
    expect(within(nav).getByRole('link', { name: 'Granole' })).toHaveAttribute('href', '/granola');
    expect(within(nav).getByRole('link', { name: 'Recepti' })).toHaveAttribute('href', '/recepti');
    expect(within(nav).getByRole('link', { name: 'O nama' })).toHaveAttribute('href', '/o-nama');

    expect(within(nav).getByRole('link', { name: 'Granole' })).toHaveAttribute(
      'aria-current',
      'page',
    );
    expect(within(nav).getByRole('link', { name: 'Naslovnica' })).not.toHaveAttribute(
      'aria-current',
    );
  });

  it('marks the homepage only on the exact home address', () => {
    renderHeader('/');

    const nav = screen.getByRole('navigation', { name: 'Glavna navigacija' });

    expect(within(nav).getByRole('link', { name: 'Naslovnica' })).toHaveAttribute(
      'aria-current',
      'page',
    );
  });

  it('opens the cart page and includes the item count in the accessible name', () => {
    window.localStorage.setItem(
      CART_STORAGE_KEY,
      JSON.stringify([{ ...cartItemFixture, quantity: 2 }]),
    );

    renderHeader();

    expect(screen.getByRole('link', { name: 'Košarica, 2 proizvoda' })).toHaveAttribute(
      'href',
      '/košarica',
    );
  });

  it('links the brand to the homepage and keeps the approved announcement', () => {
    renderHeader();

    expect(screen.getByRole('link', { name: 'Treats by DI — početna' })).toHaveAttribute(
      'href',
      '/',
    );
    expect(screen.getByText('Domaća proizvodnja')).toBeInTheDocument();
    expect(screen.getByText('Plaćanje pouzećem')).toBeInTheDocument();
    expect(screen.getByText('Dostava diljem BiH')).toBeInTheDocument();
  });
});
