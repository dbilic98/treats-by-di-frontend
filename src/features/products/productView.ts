import { formatMoney } from '../../lib/formatMoney';
import type { ProductDto } from './api/types';
import { resolveProductImage } from './productImage';

/** What a product card renders. */
export type ProductView = {
  id: number;
  name: string;
  description: string;
  priceValue: number;
  priceLabel: string;
  weightLabel: string;
  imageUrl: string;
  imageAlt: string;
};

function isValidProductDto(value: unknown): value is ProductDto {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const row = value as Partial<ProductDto>;

  return (
    Number.isInteger(row.id) &&
    (row.id as number) > 0 &&
    typeof row.name === 'string' &&
    row.name.trim() !== '' &&
    typeof row.description === 'string' &&
    row.description.trim() !== '' &&
    typeof row.price === 'number' &&
    Number.isFinite(row.price) &&
    row.price >= 0 &&
    Number.isInteger(row.packageWeight) &&
    (row.packageWeight as number) > 0 &&
    row.available === true
  );
}

/** Maps one DTO to the view model, or null when the row must be dropped. */
export function toProductView(value: unknown): ProductView | null {
  if (!isValidProductDto(value)) {
    return null;
  }

  const name = value.name.trim();

  return {
    id: value.id,
    name,
    description: value.description.trim(),
    priceValue: value.price,
    priceLabel: formatMoney(value.price),
    weightLabel: `${value.packageWeight} g`,
    imageUrl: resolveProductImage(name),
    imageAlt: name,
  };
}

/** Drops invalid rows and keeps every valid one (FR-010). */
export function mapProducts(dtos: readonly unknown[]): ProductView[] {
  return dtos
    .map(toProductView)
    .filter((product): product is ProductView => product !== null);
}
