import { describe, expect, it } from 'vitest';
import type { ProductDto } from './api/types';
import { mapProducts, toProductView } from './productView';

const validProduct: ProductDto = {
  id: 1,
  name: '  Granola s bademima  ',
  description: '  Badem i med.  ',
  price: 13,
  packageWeight: 500,
  available: true,
};

describe('productView', () => {
  it('maps a valid DTO to the rendered view model', () => {
    expect(toProductView(validProduct)).toEqual({
      id: 1,
      name: 'Granola s bademima',
      description: 'Badem i med.',
      priceValue: 13,
      priceLabel: '13,00 KM',
      weightLabel: '500 g',
      imageUrl: '/images/products/placeholder.svg',
      imageAlt: 'Granola s bademima',
    });
  });

  it('drops invalid rows while keeping valid ones', () => {
    const rows = [
      validProduct,
      { ...validProduct, id: 2, name: '   ' },
      { ...validProduct, id: 3, available: false },
      { ...validProduct, id: 4, price: -1 },
      { ...validProduct, id: 5, packageWeight: 0 },
    ];

    expect(mapProducts(rows).map((product) => product.id)).toEqual([1]);
  });

  it('returns null for a non-object row', () => {
    expect(toProductView(null)).toBeNull();
    expect(toProductView('not a product')).toBeNull();
  });
});
