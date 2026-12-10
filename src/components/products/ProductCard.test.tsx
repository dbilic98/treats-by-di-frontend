import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { ProductCard } from './ProductCard';
import { productViewFixture } from '../../test/fixtures';

describe('ProductCard', () => {
  it('renders the full product details without favourites', () => {
    render(<ProductCard product={productViewFixture} />);

    expect(
      screen.getByRole('heading', { level: 2, name: productViewFixture.name }),
    ).toBeInTheDocument();
    expect(screen.getByText(productViewFixture.description)).toBeInTheDocument();
    expect(screen.getByText(productViewFixture.priceLabel)).toBeInTheDocument();
    expect(screen.getByText(productViewFixture.weightLabel)).toBeInTheDocument();
    expect(
      screen.getByRole('img', { name: productViewFixture.imageAlt }),
    ).toHaveAttribute('src', productViewFixture.imageUrl);
    expect(screen.queryByRole('button', { name: /omiljene/i })).not.toBeInTheDocument();
  });

  it('adds the chosen quantity, not always one', async () => {
    const user = userEvent.setup();
    const onAddToCart = vi.fn();

    render(<ProductCard product={productViewFixture} onAddToCart={onAddToCart} />);

    await user.click(
      screen.getByRole('button', { name: `Povećaj količinu za ${productViewFixture.name}` }),
    );
    await user.click(
      screen.getByRole('button', { name: `Povećaj količinu za ${productViewFixture.name}` }),
    );
    await user.click(screen.getByRole('button', { name: 'Dodaj u košaricu' }));

    expect(onAddToCart).toHaveBeenCalledWith(productViewFixture, 3);
  });

  it('falls back to the neutral placeholder when the image fails', () => {
    render(<ProductCard product={productViewFixture} />);

    const image = screen.getByRole('img', { name: productViewFixture.imageAlt });
    fireEvent.error(image);

    expect(image).toHaveAttribute('src', '/images/products/placeholder.svg');
  });
});
