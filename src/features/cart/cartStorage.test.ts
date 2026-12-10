import { describe, expect, it } from 'vitest';
import {
  CART_STORAGE_KEY,
  clampQuantity,
  mergeCartItems,
  readCart,
  writeCart,
} from './cartStorage';
import { cartItemFixture } from '../../test/fixtures';

function failingStorage(): Storage {
  return {
    getItem: () => {
      throw new Error('blocked');
    },
    setItem: () => {
      throw new Error('blocked');
    },
    removeItem: () => {
      throw new Error('blocked');
    },
    clear: () => {
      throw new Error('blocked');
    },
    key: () => null,
    length: 0,
  };
}

describe('cartStorage', () => {
  it('returns an empty cart when nothing is stored', () => {
    expect(readCart()).toEqual([]);
  });

  it('returns an empty cart for unparsable or non-array values', () => {
    window.localStorage.setItem(CART_STORAGE_KEY, 'not json');
    expect(readCart()).toEqual([]);

    window.localStorage.setItem(CART_STORAGE_KEY, '{"id":1}');
    expect(readCart()).toEqual([]);
  });

  it('drops invalid entries and keeps valid ones', () => {
    window.localStorage.setItem(
      CART_STORAGE_KEY,
      JSON.stringify([
        cartItemFixture,
        { ...cartItemFixture, id: 2, name: '   ' },
        { ...cartItemFixture, id: 3, priceValue: -1 },
        { ...cartItemFixture, id: 4, quantity: 0 },
        'nonsense',
      ]),
    );

    expect(readCart()).toEqual([cartItemFixture]);
  });

  it('clamps quantities and merges duplicate lines', () => {
    window.localStorage.setItem(
      CART_STORAGE_KEY,
      JSON.stringify([
        { ...cartItemFixture, quantity: 70 },
        { ...cartItemFixture, quantity: 70 },
      ]),
    );

    expect(readCart()).toEqual([{ ...cartItemFixture, quantity: 99 }]);
  });

  it('writes and reads a cart round trip', () => {
    writeCart([{ ...cartItemFixture, quantity: 3 }]);

    expect(readCart()).toEqual([{ ...cartItemFixture, quantity: 3 }]);
  });

  it('ignores unavailable storage for reads and writes', () => {
    const storage = failingStorage();

    expect(readCart(storage)).toEqual([]);
    expect(() => writeCart([cartItemFixture], storage)).not.toThrow();
  });

  it('clamps numbers to the 1–99 range', () => {
    expect(clampQuantity(0)).toBe(1);
    expect(clampQuantity(-5)).toBe(1);
    expect(clampQuantity(100)).toBe(99);
    expect(clampQuantity(12.9)).toBe(12);
    expect(clampQuantity(Number.NaN)).toBe(1);
  });

  it('merges duplicate ids for rendering', () => {
    const merged = mergeCartItems([
      { ...cartItemFixture, quantity: 2 },
      { ...cartItemFixture, id: 2, quantity: 4 },
      { ...cartItemFixture, id: 2, quantity: 5 },
    ]);

    expect(merged).toHaveLength(2);
    expect(merged[1]).toMatchObject({ id: 2, quantity: 9 });
  });
});
