import { screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { productViewFixture } from '../../test/fixtures';
import { renderWithRouter } from '../../test/renderWithRouter';
import { ProductPreviewCard } from './ProductPreviewCard';

describe('ProductPreviewCard', () => {
  it('shows only photo, name, weight and a Buy now action', () => {
    renderWithRouter(<ProductPreviewCard product={productViewFixture} />);

    expect(
      screen.getByRole('heading', { level: 3, name: productViewFixture.name }),
    ).toBeInTheDocument();
    expect(screen.getByText(productViewFixture.weightLabel)).toBeInTheDocument();
    expect(screen.queryByText(productViewFixture.priceLabel)).not.toBeInTheDocument();
    expect(screen.queryByText(productViewFixture.description)).not.toBeInTheDocument();
    expect(screen.getByRole('img', { name: productViewFixture.imageAlt })).toBeInTheDocument();
  });

  it('links Buy now to the chosen product on the granola page', () => {
    renderWithRouter(<ProductPreviewCard product={productViewFixture} />);

    expect(
      screen.getByRole('link', { name: `Kupi odmah: ${productViewFixture.name}` }),
    ).toHaveAttribute('href', `/granola#proizvod-${productViewFixture.id}`);
  });
});
