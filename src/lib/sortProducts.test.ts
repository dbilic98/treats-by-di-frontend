import { describe, expect, it } from 'vitest';
import { sortProducts } from './sortProducts';

describe('sortProducts', () => {
  it('sorts by name without mutating the input', () => {
    const input = [{ name: 'Žitarice' }, { name: 'Ananas' }, { name: 'Badem' }];
    const sorted = sortProducts(input);

    expect(sorted.map((item) => item.name)).toEqual(['Ananas', 'Badem', 'Žitarice']);
    expect(input.map((item) => item.name)).toEqual(['Žitarice', 'Ananas', 'Badem']);
  });

  it('handles Bosnian diacritics with base sensitivity', () => {
    const input = [
      { name: 'žitarice' },
      { name: 'Čokolada' },
      { name: 'ćevap' },
      { name: 'Badem' },
    ];

    expect(sortProducts(input).map((item) => item.name)).toEqual([
      'Badem',
      'Čokolada',
      'ćevap',
      'žitarice',
    ]);
  });
});
