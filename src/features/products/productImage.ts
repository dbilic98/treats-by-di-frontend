import { normalizeText } from '../../lib/normalizeText';

export const PLACEHOLDER_IMAGE = '/images/products/placeholder.svg';

/**
 * Owner-supplied product images, keyed by normalized product name. Until the
 * owner provides files, every product resolves to the neutral placeholder.
 */
export const productImages: Record<string, string> = {};

export function resolveProductImage(name: string): string {
  return productImages[normalizeText(name)] ?? PLACEHOLDER_IMAGE;
}
