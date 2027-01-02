/** Small hand-made ledgers with sums that can be checked on paper. */
import { EMPTY_LEDGER } from '../src/domain/ledger.ts';

/** Local noon on a day key, so no test depends on the machine's time zone. */
export const noon = (day, hour = 12) => {
  const [y, m, d] = day.split('-').map(Number);
  return new Date(y, m - 1, d, hour, 0, 0);
};

export const item = (id, name = id, price = 1000, over = {}) => ({
  id,
  name,
  pricePerKgMinor: price,
  createdAt: 1,
  archived: false,
  ...over,
});

let n = 0;
export const discard = (day, over = {}) => ({
  id: `d${(n += 1)}`,
  itemId: 'bread',
  grams: 500,
  reason: 'overmade',
  costMinor: 500,
  at: noon(day).getTime(),
  day,
  ...over,
});

export const ledger = (discards = [], over = {}) => ({
  ...EMPTY_LEDGER,
  items: [item('bread', 'Bread'), item('milk', 'Milk', 200)],
  discards,
  ...over,
});
