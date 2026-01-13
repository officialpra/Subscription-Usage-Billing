export function decimalStringToCents(value: string): number {
  const n = Number.parseFloat(value);
  if (Number.isNaN(n)) return 0;
  return Math.round(n * 100);
}

export function centsToDecimalString(cents: number): string {
  const v = (cents / 100).toFixed(2);
  return v;
}
