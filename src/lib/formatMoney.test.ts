import { describe, expect, it } from 'vitest';
import { formatMoney } from './formatMoney';

describe('formatMoney', () => {
  it('formats a whole amount with two decimals and a comma', () => {
    expect(formatMoney(13)).toBe('13,00 KM');
  });

  it('formats one decimal place with two decimals', () => {
    expect(formatMoney(13.5)).toBe('13,50 KM');
  });

  it('does not add a thousands separator', () => {
    expect(formatMoney(1250)).toBe('1250,00 KM');
  });

  it('uses a comma as the decimal separator', () => {
    expect(formatMoney(0.1)).toBe('0,10 KM');
  });
});
