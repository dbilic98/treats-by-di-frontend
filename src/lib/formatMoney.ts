/**
 * Formats a BAM amount as `13,00 KM` using a comma decimal separator and no
 * thousands separator, matching the owner mockup.
 */
export function formatMoney(value: number): string {
  return `${value.toFixed(2).replace('.', ',')} KM`;
}
