import { fetchJson } from './client';
import type { ProductDto } from './types';

/** Fetches the public catalog. No authentication is involved (FR-014). */
export function getProducts(signal?: AbortSignal): Promise<ProductDto[]> {
  return fetchJson<ProductDto[]>('/api/v1/products', signal);
}
