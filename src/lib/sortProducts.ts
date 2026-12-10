/**
 * Returns a new array sorted alphabetically by name using Bosnian collation.
 * The input array is never mutated; equal names keep their original order.
 */
export function sortProducts<T extends { name: string }>(products: readonly T[]): T[] {
  return [...products].sort((a, b) =>
    a.name.localeCompare(b.name, 'bs', { sensitivity: 'base' }),
  );
}
