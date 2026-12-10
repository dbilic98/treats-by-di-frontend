import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { CartProvider } from '../features/cart/CartProvider';
import { CART_STORAGE_KEY } from '../features/cart/cartStorage';
import type { CartItem } from '../features/cart/types';
import { cartItemFixture } from '../test/fixtures';
import { renderWithRouter } from '../test/renderWithRouter';
import { CartPage } from './CartPage';

const secondItem: CartItem = {
  id: 2,
  name: 'Granola s orasima',
  priceValue: 13.5,
  priceLabel: '13,50 KM',
  weightLabel: '450 g',
  imageUrl: '/images/products/placeholder.svg',
  quantity: 2,
};

function seed(items: CartItem[]) {
  window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
}

function renderCart() {
  return renderWithRouter(
    <CartProvider>
      <CartPage />
    </CartProvider>,
  );
}

describe('CartPage', () => {
  it('shows only selected products with quantities, unit prices and a total', () => {
    seed([{ ...cartItemFixture, quantity: 2 }, secondItem]);

    renderCart();

    expect(screen.getByRole('heading', { level: 1, name: 'Košarica' })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: 'Granola s bademima' }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: 'Granola s orasima' }),
    ).toBeInTheDocument();

    expect(screen.getByText('500 g · 13,00 KM / kom')).toBeInTheDocument();
    expect(screen.getByText('450 g · 13,50 KM / kom')).toBeInTheDocument();
    expect(screen.getAllByText('26,00 KM').length).toBeGreaterThan(0);
    expect(screen.getAllByText('27,00 KM').length).toBeGreaterThan(0);
    expect(screen.getByText('53,00 KM')).toBeInTheDocument();
    expect(screen.getByText('Broj proizvoda')).toBeInTheDocument();
  });

  it('updates the total immediately when a quantity changes', async () => {
    const user = userEvent.setup();
    seed([{ ...cartItemFixture, quantity: 2 }, secondItem]);

    renderCart();

    const stepper = screen.getByRole('group', { name: 'Količina za Granola s bademima' });
    await user.click(within(stepper).getByRole('button', { name: 'Povećaj količinu za Granola s bademima' }));

    expect(screen.getByText('66,00 KM')).toBeInTheDocument();
  });

  it('removes a line when its quantity drops below one', async () => {
    const user = userEvent.setup();
    seed([{ ...cartItemFixture, quantity: 1 }]);

    renderCart();

    await user.click(screen.getByRole('button', { name: 'Smanji količinu za Granola s bademima' }));

    expect(screen.getByText('Vaša je košarica prazna.')).toBeInTheDocument();
  });

  it('removes a line with the remove action', async () => {
    const user = userEvent.setup();
    seed([{ ...cartItemFixture, quantity: 1 }, secondItem]);

    renderCart();

    await user.click(screen.getAllByRole('button', { name: 'Ukloni' })[0]);

    expect(
      screen.queryByRole('heading', { level: 2, name: 'Granola s bademima' }),
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: 'Granola s orasima' }),
    ).toBeInTheDocument();
  });

  it('shows an empty state that leads back to the granola page', () => {
    renderCart();

    expect(screen.getByText('Vaša je košarica prazna.')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Pogledaj granole' })).toHaveAttribute(
      'href',
      '/granola',
    );
  });

  it('offers no payment, checkout or order action', () => {
    seed([{ ...cartItemFixture, quantity: 1 }]);

    const { container } = renderCart();

    expect(container.textContent).not.toMatch(/kartic|card|monri|checkout|naruči/i);
    expect(screen.queryByRole('button', { name: /plati|checkout|naruči/i })).toBeNull();
  });
});
