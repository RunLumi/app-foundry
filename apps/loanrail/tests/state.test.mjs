import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseState, serialize } from '../src/core/parse.ts';
import { readBackup, toBackup } from '../src/core/backup.ts';
import { loansCsv, money, percent, scheduleCsv, cell } from '../src/core/csv.ts';
import { schedule } from '../src/core/loan.ts';
import { cleanName, deleteLoan, matchingLoan, openLoan, saveLoan } from '../src/core/loans.ts';
import { MAX_LOANS, defaultInput, emptyState } from '../src/core/types.ts';

const NOW = Date.UTC(2027, 0, 2, 12);
const input = { principal: 2_500_000, rate: 5_900, months: 48, extra: 5_000, lump: 0, lumpAt: 12, start: { y: 2027, m: 3 } };

test('default loan starts next month, and December rolls to January', () => {
  assert.deepEqual(defaultInput(new Date(2027, 0, 15).getTime()).start, { y: 2027, m: 2 });
  assert.deepEqual(defaultInput(new Date(2027, 11, 15).getTime()).start, { y: 2028, m: 1 });
});

test('state round-trips', () => {
  const saved = saveLoan({ ...emptyState(NOW), draft: input }, '  Car   loan ', 'a', NOW);
  assert.ok(saved.ok);
  const back = parseState(serialize(saved.state), NOW);
  assert.ok(back.ok);
  assert.equal(back.dropped, 0);
  assert.deepEqual(back.state, saved.state);
  assert.equal(back.state.loans[0].name, 'Car loan');
});

test('damaged records are dropped one by one; foreign text is refused', () => {
  const good = { id: 'a', name: 'Car', input, savedAt: NOW };
  const raw = JSON.stringify({ v: 1, draft: { ...input, months: 0 }, loans: [good, { ...good, id: 'b', input: { ...input, rate: -1 } }, good, 'x'], prefs: { termUnit: 'months' } });
  const p = parseState(raw, NOW);
  assert.ok(p.ok);
  assert.equal(p.state.loans.length, 1);
  assert.equal(p.dropped, 3);
  assert.deepEqual(p.state.draft, defaultInput(NOW), 'bad draft falls back to the default');
  assert.equal(p.state.prefs.termUnit, 'months');
  assert.equal(parseState('not json', NOW).ok, false);
  assert.equal(parseState('{"v":2}', NOW).ok, false);
  assert.equal(parseState(null, NOW).ok, true);
});

test('backup is strict', () => {
  const s = saveLoan({ ...emptyState(NOW), draft: input }, 'Car', 'a', NOW);
  assert.ok(s.ok);
  const file = toBackup(s.state, NOW);
  const back = readBackup(file, NOW);
  assert.ok(back.ok);
  assert.deepEqual(back.state, s.state);
  const broken = JSON.parse(file);
  broken.state.loans[0].input.months = 0;
  assert.equal(readBackup(JSON.stringify(broken), NOW).ok, false);
  assert.equal(readBackup(JSON.stringify({ ...JSON.parse(file), app: 'rollstone' }), NOW).ok, false);
  assert.equal(readBackup('{', NOW).ok, false);
});

test('saving, updating, opening and deleting loans', () => {
  let st = { ...emptyState(NOW), draft: input };
  assert.deepEqual(saveLoan(st, '   ', 'x', NOW), { ok: false, reason: 'name' });
  const r = saveLoan(st, 'Car', 'a', NOW);
  assert.ok(r.ok);
  st = r.state;
  assert.equal(matchingLoan(st)?.id, 'a');
  st = { ...st, draft: { ...input, rate: 4_900 } };
  assert.equal(matchingLoan(st), null);
  st = openLoan(st, 'a');
  assert.equal(st.draft.rate, 5_900, 'opening puts the saved figures back');
  assert.equal(openLoan(st, 'missing'), st);
  st = deleteLoan(st, 'a');
  assert.equal(st.loans.length, 0);
  assert.equal(cleanName('x'.repeat(60)).length, 40);
  const full = { ...st, loans: Array.from({ length: MAX_LOANS }, (_, i) => ({ id: String(i), name: 'L', input, savedAt: NOW })) };
  assert.deepEqual(saveLoan(full, 'One more', 'z', NOW), { ok: false, reason: 'full' });
});

test('CSV: exact money, safe cells', () => {
  assert.equal(money(123_456), '1234.56');
  assert.equal(money(5), '0.05');
  assert.equal(percent(6_500), '6.5');
  assert.equal(percent(7_000), '7');
  assert.equal(percent(6_125), '6.125');
  assert.equal(cell('=SUM(A1)'), "'=SUM(A1)");
  assert.equal(cell('a,b'), '"a,b"');
  const heads = { n: '#', month: 'Month', paid: 'Paid', interest: 'Interest', principal: 'Principal', extra: 'Extra', balance: 'Balance' };
  const text = scheduleCsv(schedule(input), heads);
  const lines = text.trimEnd().split('\r\n');
  assert.ok(lines[0].startsWith('\uFEFF#,Month'));
  assert.ok(lines[1].startsWith('1,2027-03,'));
  assert.ok(lines.at(-1).endsWith(',0.00'));
  const lh = { name: 'Name', amount: 'Amount', rate: 'Rate', months: 'Months', first: 'First', extra: 'Extra', payment: 'Payment', interest: 'Interest', total: 'Total', payoff: 'Payoff' };
  const loans = loansCsv([{ id: 'a', name: '+Boat', input, savedAt: NOW }], lh).trim().split('\r\n');
  assert.equal(loans.length, 2);
  assert.ok(loans[1].startsWith("'+Boat,25000.00,5.9,48,2027-03,50.00,"));
});
