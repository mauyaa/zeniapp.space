import { describe, it, expect } from 'vitest';
import { formatKesPrice, formatDisplayPrice } from '../price';

describe('formatKesPrice', () => {
  it('formats millions with an M suffix', () => {
    expect(formatKesPrice(25_000_000)).toBe('KES 25.0M');
    expect(formatKesPrice(1_500_000)).toBe('KES 1.5M');
  });

  it('formats thousands with a K suffix', () => {
    expect(formatKesPrice(85_000)).toBe('KES 85K');
  });

  it('formats sub-thousand values in full', () => {
    expect(formatKesPrice(750)).toBe('KES 750');
  });

  // Regression: rentals used to bypass the magnitude check entirely, so a
  // 25M property rendered as "KES 25000K" instead of "KES 25.0M".
  it('applies magnitude scaling to rentals, not just a raw /1000', () => {
    expect(formatKesPrice(25_000_000, true)).toBe('KES 25.0M/mo');
    expect(formatKesPrice(85_000, true)).toBe('KES 85K/mo');
  });

  it('guards against missing and invalid values', () => {
    expect(formatKesPrice(undefined)).toBe('KES —');
    expect(formatKesPrice(null)).toBe('KES —');
    expect(formatKesPrice(Number.NaN)).toBe('KES —');
    expect(formatKesPrice(-1)).toBe('KES —');
  });
});

describe('formatDisplayPrice', () => {
  it('scales large rents instead of emitting oversized K values', () => {
    expect(formatDisplayPrice(2_400_000, 'KES', true)).toBe('KES 2.4M/mo');
  });

  it('keeps a non-KES currency code', () => {
    expect(formatDisplayPrice(1_200_000, 'USD', false)).toBe('USD 1.2M');
  });

  it('guards against invalid amounts', () => {
    expect(formatDisplayPrice(Number.NaN, 'KES', false)).toBe('KES —');
  });
});
