import { test } from 'node:test';
import assert from 'node:assert/strict';
import { addMonths, byYear, compare, payment, principalShare, schedule, summarize, validInput } from '../src/core/loan.ts';

const base = { principal: 2_000_000, rate: 7_000, months: 60, extra: 0, lump: 0, lumpAt: 12, start: { y: 2027, m: 2 } };
const sum = (rows, k) => rows.reduce((a, r) => a + r[k], 0);

test('payment matches the standard annuity figures', () => {
  assert.equal(payment(2_000_000, 7_000, 60), 39_602); // $20,000 at 7% for 5 years: $396.02
  assert.equal(payment(20_000_000, 6_500, 360), 126_414); // $200,000 at 6.5% for 30 years: $1,264.14
  assert.equal(payment(1_200_000, 0, 12), 100_000); // no interest: principal / months
  assert.equal(payment(0, 7_000, 60), 0);
});

test('a plain loan takes exactly its term and repays exactly the principal', () => {
  for (const x of [base, { ...base, principal: 20_000_000, rate: 6_500, months: 360 }, { ...base, rate: 0, principal: 1_000_001, months: 7 }, { ...base, months: 1 }]) {
    const rows = schedule(x);
    assert.equal(rows.length, x.months);
    assert.equal(sum(rows, 'principal') + sum(rows, 'extra'), x.principal);
    assert.equal(rows.at(-1).balance, 0);
    assert.equal(sum(rows, 'extra'), 0, 'no extra when none was planned');
    for (const r of rows) assert.equal(r.paid, r.interest + r.principal + r.extra);
    const s = summarize(x);
    assert.equal(s.totalPaid, x.principal + s.totalInterest);
    assert.equal(s.interestSaved, 0);
    assert.equal(s.monthsSaved, 0);
  }
});

test('30-year mortgage total interest is in the expected range', () => {
  const s = summarize({ ...base, principal: 20_000_000, rate: 6_500, months: 360 });
  // 360 × 1,264.14 − 200,000 = 255,090.40; the last payment absorbs rounding, so within a few dollars.
  assert.ok(Math.abs(s.totalInterest - 25_509_040) < 1_000, String(s.totalInterest));
  assert.deepEqual(s.payoff, { y: 2057, m: 1 });
});

test('extra payments end the loan early and save interest', () => {
  const plain = summarize(base);
  const rows = schedule({ ...base, extra: 10_000 });
  const s = summarize({ ...base, extra: 10_000 });
  assert.ok(s.count < 60);
  assert.equal(s.monthsSaved, 60 - s.count);
  assert.equal(s.interestSaved, plain.totalInterest - s.totalInterest);
  assert.ok(s.interestSaved > 0);
  assert.equal(sum(rows, 'principal') + sum(rows, 'extra'), base.principal);
  assert.ok(rows.every((r) => r.extra <= 10_000));
});

test('a one-time extra lands on its payment only', () => {
  const rows = schedule({ ...base, lump: 500_000, lumpAt: 12 });
  assert.equal(rows[11].extra, 500_000);
  assert.ok(rows.filter((r, i) => i !== 11 && i !== rows.length - 1).every((r) => r.extra === 0));
  assert.equal(sum(rows, 'principal') + sum(rows, 'extra'), base.principal);
  // After the term, a lump is ignored.
  assert.equal(summarize({ ...base, lump: 500_000, lumpAt: 61 }).monthsSaved, 0);
});

test('an extra larger than the balance pays it off and no more', () => {
  const rows = schedule({ ...base, lump: 99_999_999, lumpAt: 3 });
  assert.equal(rows.length, 3);
  assert.equal(rows[2].balance, 0);
  assert.equal(sum(rows, 'principal') + sum(rows, 'extra'), base.principal);
});

test('nothing borrowed means no schedule', () => {
  const s = summarize({ ...base, principal: 0 });
  assert.equal(s.count, 0);
  assert.equal(s.payoff, null);
  assert.equal(principalShare(s, 0), 1);
});

test('months roll over years', () => {
  assert.deepEqual(addMonths({ y: 2027, m: 11 }, 3), { y: 2028, m: 2 });
  assert.deepEqual(addMonths({ y: 2027, m: 1 }, 0), { y: 2027, m: 1 });
  assert.deepEqual(addMonths({ y: 2027, m: 12 }, 12), { y: 2028, m: 12 });
});

test('year totals add up to the schedule', () => {
  const rows = schedule(base);
  const years = byYear(rows);
  assert.equal(years[0].y, 2027);
  assert.equal(years.length, 6); // Feb 2027 … Jan 2032
  assert.equal(years.reduce((a, y) => a + y.interest, 0), sum(rows, 'interest'));
  assert.equal(years.at(-1).balance, 0);
});

test('compare picks the cheaper loan', () => {
  const c = compare(base, { ...base, months: 36 });
  assert.equal(c.cheaper, 'b');
  assert.equal(c.lowerPayment, 'a');
  assert.equal(c.interestGap, c.a.totalInterest - c.b.totalInterest);
  assert.equal(compare(base, base).cheaper, 'same');
});

test('validation keeps numbers whole and in range', () => {
  assert.ok(validInput(base));
  assert.ok(!validInput({ ...base, principal: 1.5 }));
  assert.ok(!validInput({ ...base, months: 0 }));
  assert.ok(!validInput({ ...base, months: 601 }));
  assert.ok(!validInput({ ...base, rate: 100_000 }));
  assert.ok(!validInput({ ...base, start: { y: 2027, m: 13 } }));
  assert.ok(!validInput({ ...base, extra: -1 }));
});

test('high rates and long terms stay exact', () => {
  const x = { ...base, principal: 99_999_999_999, rate: 99_999, months: 600 };
  const rows = schedule(x);
  assert.equal(rows.length, 600);
  assert.equal(sum(rows, 'principal'), x.principal);
  assert.ok(rows.every((r) => Number.isSafeInteger(r.paid) && r.principal >= 0));
});
