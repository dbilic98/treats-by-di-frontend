import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { CartProvider } from './CartProvider';
import { useCart } from './useCart';
import { productViewFixture } from '../../test/fixtures';

function Probe() {
  const cart = useCart();

  return (
    <div>
      <span data-testid="count">{cart.count}</span>
      <span data-testid="total">{cart.totalValue}</span>
      <span data-testid="items">{cart.items.map((item) => item.quantity).join(',')}</span>
      <button type="button" onClick={() => cart.addItem(productViewFixture, 3)}>
        add-three
      </button>
      <button type="button" onClick={() => cart.addItem(productViewFixture, 200)}>
        add-many
      </button>
      <button type="button" onClick={() => cart.setQuantity(productViewFixture.id, 0)}>
        set-zero
      </button>
      <button type="button" onClick={() => cart.removeItem(productViewFixture.id)}>
        remove
      </button>
      <button type="button" onClick={cart.clear}>
        clear
      </button>
    </div>
  );
}

function renderProbe() {
  return render(
    <CartProvider>
      <Probe />
    </CartProvider>,
  );
}

describe('CartProvider', () => {
  it('adds the chosen quantity and merges repeated products', async () => {
    const user = userEvent.setup();
    renderProbe();

    await user.click(screen.getByRole('button', { name: 'add-three' }));
    expect(screen.getByTestId('count')).toHaveTextContent('3');
    expect(screen.getByTestId('items')).toHaveTextContent('3');

    await user.click(screen.getByRole('button', { name: 'add-three' }));
    expect(screen.getByTestId('count')).toHaveTextContent('6');
    expect(screen.getByTestId('items')).toHaveTextContent('6');
    expect(screen.getByTestId('total')).toHaveTextContent('78');
  });

  it('clamps the requested quantity to the maximum', async () => {
    const user = userEvent.setup();
    renderProbe();

    await user.click(screen.getByRole('button', { name: 'add-many' }));

    expect(screen.getByTestId('count')).toHaveTextContent('99');
  });

  it('removes a line when its quantity is zero and can be emptied', async () => {
    const user = userEvent.setup();
    renderProbe();

    await user.click(screen.getByRole('button', { name: 'add-three' }));
    await user.click(screen.getByRole('button', { name: 'set-zero' }));
    expect(screen.getByTestId('count')).toHaveTextContent('0');

    await user.click(screen.getByRole('button', { name: 'add-three' }));
    await user.click(screen.getByRole('button', { name: 'remove' }));
    expect(screen.getByTestId('count')).toHaveTextContent('0');

    await user.click(screen.getByRole('button', { name: 'add-three' }));
    await user.click(screen.getByRole('button', { name: 'clear' }));
    expect(screen.getByTestId('count')).toHaveTextContent('0');
  });

  it('persists across a remount', async () => {
    const user = userEvent.setup();
    const first = renderProbe();

    await user.click(screen.getByRole('button', { name: 'add-three' }));
    first.unmount();

    renderProbe();

    expect(screen.getByTestId('count')).toHaveTextContent('3');
  });
});
