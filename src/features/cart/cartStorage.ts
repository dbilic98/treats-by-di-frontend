import type { CartItem } from './types';

export const CART_STORAGE_KEY = 'treats-by-di.cart.v1';
export const MIN_QUANTITY = 1;
export const MAX_QUANTITY = 99;

/** Clamps any number to the supported 1–99 quantity range. */
export function clampQuantity(quantity: number): number {
  if (!Number.isFinite(quantity)) {
    return MIN_QUANTITY;
  }

  return Math.min(MAX_QUANTITY, Math.max(MIN_QUANTITY, Math.trunc(quantity)));
}

function toCartItem(value: unknown): CartItem | null {
  if (typeof value !== 'object' || value === null) {
    return null;
  }

  const item = value as Partial<CartItem>;

  const valid =
    Number.isInteger(item.id) &&
    typeof item.name === 'string' &&
    item.name.trim() !== '' &&
    typeof item.priceValue === 'number' &&
    Number.isFinite(item.priceValue) &&
    item.priceValue >= 0 &&
    typeof item.priceLabel === 'string' &&
    typeof item.weightLabel === 'string' &&
    typeof item.imageUrl === 'string' &&
    Number.isInteger(item.quantity) &&
    (item.quantity as number) > 0;

  if (!valid) {
    return null;
  }

  return {
    id: item.id as number,
    name: item.name as string,
    priceValue: item.priceValue as number,
    priceLabel: item.priceLabel as string,
    weightLabel: item.weightLabel as string,
    imageUrl: item.imageUrl as string,
    quantity: clampQuantity(item.quantity as number),
  };
}

/** Merges lines with the same product id, summing and clamping quantities. */
export function mergeCartItems(items: readonly CartItem[]): CartItem[] {
  const byId = new Map<number, CartItem>();

  for (const item of items) {
    const existing = byId.get(item.id);

    byId.set(
      item.id,
      existing
        ? {
            ...existing,
            quantity: clampQuantity(existing.quantity + item.quantity),
          }
        : { ...item, quantity: clampQuantity(item.quantity) },
    );
  }

  return Array.from(byId.values());
}

function storageOrNull(storage?: Storage): Storage | null {
  if (storage) {
    return storage;
  }

  try {
    return typeof window !== 'undefined' ? window.localStorage : null;
  } catch {
    return null;
  }
}

/** Reads and validates the persisted cart. Never throws. */
export function readCart(storage?: Storage): CartItem[] {
  try {
    const target = storageOrNull(storage);

    if (!target) {
      return [];
    }

    const raw = target.getItem(CART_STORAGE_KEY);

    if (!raw) {
      return [];
    }

    const parsed: unknown = JSON.parse(raw);

    if (!Array.isArray(parsed)) {
      return [];
    }

    const valid = parsed
      .map(toCartItem)
      .filter((item): item is CartItem => item !== null);

    return mergeCartItems(valid);
  } catch {
    return [];
  }
}

/** Writes the cart, ignoring unavailable or full storage. Never throws. */
export function writeCart(items: readonly CartItem[], storage?: Storage): void {
  try {
    storageOrNull(storage)?.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Storage can be unavailable (private mode, quota); the in-memory cart still works.
  }
}
