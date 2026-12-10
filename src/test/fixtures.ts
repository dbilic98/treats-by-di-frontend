import type { HeroCopy } from '../content/heroCopy';
import type { CartItem } from '../features/cart/types';
import type { ProductDto } from '../features/products/api/types';
import type { ProductView } from '../features/products/productView';

/** Test-only content fixture; not approved production copy. */
export const heroCopyFixture: HeroCopy = {
  headline: 'Testni naslov',
  supporting: 'Testni opis za provjeru.',
  ctaLabel: 'Test CTA',
};

export const productFixtures: ProductDto[] = [
  {
    id: 2,
    name: 'Granola s bademima',
    description: 'Badem i med.',
    price: 13,
    packageWeight: 500,
    available: true,
  },
  {
    id: 1,
    name: 'Granola s orasima',
    description: 'Orasi i med.',
    price: 13.5,
    packageWeight: 450,
    available: true,
  },
  {
    id: 3,
    name: 'Nedostupna granola',
    description: 'Nije dostupna.',
    price: 12,
    packageWeight: 400,
    available: false,
  },
];

export const productViewFixture: ProductView = {
  id: 1,
  name: 'Granola s bademima',
  description: 'Badem i med.',
  priceValue: 13,
  priceLabel: '13,00 KM',
  weightLabel: '500 g',
  imageUrl: '/images/products/granola-s-bademima.jpg',
  imageAlt: 'Granola s bademima',
};

export const cartItemFixture: CartItem = {
  id: 1,
  name: 'Granola s bademima',
  priceValue: 13,
  priceLabel: '13,00 KM',
  weightLabel: '500 g',
  imageUrl: '/images/products/placeholder.svg',
  quantity: 1,
};
