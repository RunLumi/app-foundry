/** Currency code to symbol and minor-unit exponent. A short fixed list; no conversion between them. */
const TABLE = {
  USD: { symbol: '$', exponent: 2 },
  EUR: { symbol: '€', exponent: 2 },
  GBP: { symbol: '£', exponent: 2 },
  AUD: { symbol: 'A$', exponent: 2 },
  CAD: { symbol: 'C$', exponent: 2 },
  NZD: { symbol: 'NZ$', exponent: 2 },
  CHF: { symbol: 'CHF ', exponent: 2 },
  SGD: { symbol: 'S$', exponent: 2 },
  JPY: { symbol: '¥', exponent: 0 },
  VND: { symbol: '₫', exponent: 0 },
} as const;

export type Currency = keyof typeof TABLE;
export const CURRENCIES = Object.keys(TABLE) as readonly Currency[];
/** Largest price per kilogram, in minor units. Keeps price times grams a safe integer. */
export const MAX_PRICE_MINOR = 100_000_000;

export const isCurrency = (value: unknown): value is Currency =>
  typeof value === 'string' && Object.hasOwn(TABLE, value);
export const exponentOf = (currency: Currency): number => TABLE[currency].exponent;

/** Price per kilogram times grams, rounded half up once, in integers. */
export function costMinor(pricePerKgMinor: number | null, grams: number): number | null {
  if (pricePerKgMinor === null) return null;
  const milli = pricePerKgMinor * grams + 500;
  return (milli - (milli % 1000)) / 1000;
}

export function parsePrice(text: string, currency: Currency): number | null {
  const match = /^(\d{1,9})(?:[.,](\d{0,2}))?$/.exec(text.trim());
  if (!match) return null;
  const exponent = exponentOf(currency);
  const decimals = match[2] ?? '';
  if (decimals.length > exponent) return null;
  const minor = Number(match[1]) * 10 ** exponent + Number(decimals.padEnd(exponent, '0') || '0');
  return minor >= 1 && minor <= MAX_PRICE_MINOR ? minor : null;
}

/** Minor units as a plain decimal, for editing and CSV. Empty for no price. */
export function priceText(minor: number | null, currency: Currency): string {
  if (minor === null) return '';
  const exponent = exponentOf(currency);
  if (exponent === 0) return String(minor);
  const digits = String(minor).padStart(exponent + 1, '0');
  return `${digits.slice(0, -exponent)}.${digits.slice(-exponent)}`;
}

/** A missing price is said in words, never shown as zero. */
export const costLabel = (minor: number | null, currency: Currency): string =>
  minor === null ? 'No price' : formatMoney(minor, currency);

export function formatMoney(minor: number, currency: Currency): string {
  const [whole = '0', decimals] = priceText(minor, currency).split('.');
  const grouped = whole.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return `${TABLE[currency].symbol}${grouped}${decimals === undefined ? '' : `.${decimals}`}`;
}
