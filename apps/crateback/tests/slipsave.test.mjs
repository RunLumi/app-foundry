import test, { beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import { register } from 'node:module';
import { decodeSlips, encodeSlips, KEEP_SLIP_DAYS } from '../src/domain/slipsave.ts';
import { EMPTY_SLIP, setCount } from '../src/domain/door.ts';
import { addDays, dayOf } from '../src/domain/days.ts';
import { MAX_COUNT } from '../src/domain/types.ts';
import { phone, reset } from './support/native.mjs';
import { book2, TODAY } from './kit.mjs';

register('./support/hooks.mjs', import.meta.url);

const slip = (lines, note = '', day = TODAY) => ({ lines, note, day });
const slips = (entries) => new Map(entries);
const decode = (text, today = TODAY) => decodeSlips(text, book2(), today);
const stored = (text) => JSON.parse(text).slips;

const SAMPLE = slips([
  [
    'cafe',
    slip({ milk: { out: 3, back: 1, lost: 0 }, bread: { out: 0, back: 2, lost: 1 } }, 'back door'),
  ],
  ['deli', slip({ bread: { out: 0, back: 2, lost: 0 } })],
]);

test('a slip survives a round trip through the stored text', () => {
  assert.deepEqual(decode(encodeSlips(SAMPLE)), SAMPLE);
});

test('the stored text is versioned and keyed by customer', () => {
  const parsed = JSON.parse(encodeSlips(SAMPLE));
  assert.equal(parsed.v, 1);
  assert.deepEqual(Object.keys(parsed.slips).sort(), ['cafe', 'deli']);
  assert.deepEqual(parsed.slips.deli, {
    lines: { bread: { out: 0, back: 2, lost: 0 } },
    note: '',
    day: TODAY,
  });
});

test('a slip with nothing counted and no note is not saved', () => {
  const text = encodeSlips(
    slips([
      ['cafe', EMPTY_SLIP],
      ['deli', slip({}, 'gate code 42')],
      ['ghost-but-empty', slip({ milk: { out: 0, back: 0, lost: 0 } })],
    ]),
  );
  assert.deepEqual(Object.keys(stored(text)), ['deli']);
});

test('a customer who is no longer in the book is dropped', () => {
  const text = JSON.stringify({
    v: 1,
    slips: {
      ghost: { lines: { milk: { out: 2, back: 0, lost: 0 } }, note: '', day: TODAY },
      cafe: { lines: { milk: { out: 2, back: 0, lost: 0 } }, note: '', day: TODAY },
    },
  });
  assert.deepEqual([...decode(text).keys()], ['cafe']);
});

test('a line for a crate type the book does not have is dropped', () => {
  const text = JSON.stringify({
    v: 1,
    slips: {
      cafe: {
        lines: {
          milk: { out: 2, back: 0, lost: 0 },
          keg: { out: 5, back: 0, lost: 0 },
        },
        note: '',
        day: TODAY,
      },
      deli: { lines: { keg: { out: 5, back: 0, lost: 0 } }, note: '', day: TODAY },
    },
  });
  const decoded = decode(text);
  assert.deepEqual(Object.keys(decoded.get('cafe').lines), ['milk']);
  assert.equal(decoded.has('deli'), false, 'a slip with only unknown types has nothing left');
});

test('counts are clamped: negative, huge, fractional and not numbers', () => {
  const text = JSON.stringify({
    v: 1,
    slips: {
      cafe: {
        lines: {
          milk: { out: -5, back: 1e12, lost: 'three' },
          bread: { out: 2.9, back: null, lost: 0 },
        },
        note: '',
        day: TODAY,
      },
    },
  });
  const lines = decode(text).get('cafe').lines;
  assert.deepEqual(lines.milk, { out: 0, back: MAX_COUNT, lost: 0 });
  assert.deepEqual(lines.bread, { out: 2, back: 0, lost: 0 });
});

for (const [what, text] of [
  ['bad JSON', '{not json'],
  ['null', 'null'],
  ['an array', '[]'],
  ['a missing text', null],
  ['no text', undefined],
  ['a newer version', '{"v":2,"slips":{}}'],
  ['no version', '{"slips":{}}'],
  ['slips that are not an object', '{"v":1,"slips":[]}'],
  ['slips that are null', '{"v":1,"slips":null}'],
]) {
  test(`${what} gives no slips and does not throw`, () => {
    assert.equal(decode(text).size, 0);
  });
}

test('a slip that is not an object is skipped; the others are kept', () => {
  const text = JSON.stringify({
    v: 1,
    slips: {
      cafe: 'oops',
      deli: { lines: { bread: { out: 1, back: 0, lost: 0 } }, note: '', day: TODAY },
    },
  });
  assert.deepEqual([...decode(text).keys()], ['deli']);
});

test('a slip from 8 days ago is dropped, one from 7 days ago is kept', () => {
  assert.equal(KEEP_SLIP_DAYS, 7);
  const text = encodeSlips(
    slips([
      ['cafe', slip({ milk: { out: 1, back: 0, lost: 0 } }, '', addDays(TODAY, -8))],
      ['deli', slip({ milk: { out: 1, back: 0, lost: 0 } }, '', addDays(TODAY, -7))],
    ]),
  );
  assert.deepEqual([...decode(text).keys()], ['deli']);
});

test('a slip dated after today is dropped', () => {
  const text = encodeSlips(
    slips([['cafe', slip({ milk: { out: 1, back: 0, lost: 0 } }, '', addDays(TODAY, 1))]]),
  );
  assert.equal(decode(text).size, 0);
});

test('a day that is not a real calendar day is read as no day', () => {
  const text = JSON.stringify({
    v: 1,
    slips: {
      cafe: { lines: { milk: { out: 1, back: 0, lost: 0 } }, note: '', day: '2026-02-30' },
    },
  });
  assert.equal(decode(text).get('cafe').day, null);
});

test('a note that is not text is read as empty, and the counts are kept', () => {
  const text = JSON.stringify({
    v: 1,
    slips: {
      cafe: { lines: { milk: { out: 2, back: 0, lost: 0 } }, note: 42, day: TODAY },
      deli: { lines: {}, note: 42, day: TODAY },
    },
  });
  const decoded = decode(text);
  assert.equal(decoded.get('cafe').note, '');
  assert.equal(decoded.has('deli'), false, 'a slip with neither counts nor a note is dropped');
});

test('a long note is cut to the note limit (200 characters)', () => {
  const text = JSON.stringify({
    v: 1,
    slips: { cafe: { lines: {}, note: 'x'.repeat(600), day: TODAY } },
  });
  assert.equal(decode(text).get('cafe').note.length, 200);
});

test('a count made with setCount survives encoding', () => {
  const counted = setCount(EMPTY_SLIP, 'milk', 'out', 3);
  assert.equal(decode(encodeSlips(slips([['cafe', counted]]))).get('cafe').lines.milk.out, 3);
});

// The store and the slips keep the text on the phone. These run the real modules over the native stand-ins.

let copy = 0;
/** The app as after a cold start: a fresh copy of the slips module, over the same stored phone. */
async function restart() {
  copy += 1;
  return import(`../src/slips.ts?restart=${copy}`);
}

/** A fresh phone with the table the app creates on first open. The store keeps its handle, so the table must exist. */
beforeEach(() => {
  reset();
  phone.file.exec('CREATE TABLE IF NOT EXISTS parts (key TEXT PRIMARY KEY NOT NULL, text TEXT NOT NULL)');
});

test('the slips text is kept beside the book, which still loads', async () => {
  const store = await import('../src/store.ts');
  store.load();
  assert.equal(store.readSlipsText(), null);
  assert.equal(store.commit({ book: book2() }), true);
  store.writeSlipsText('{"v":1,"slips":{}}');
  assert.equal(store.readSlipsText(), '{"v":1,"slips":{}}');
  store.load();
  assert.equal(store.getSnapshot().status, 'ready');
  assert.equal(store.getSnapshot().book.customers.length, 2);
  assert.equal(store.getSnapshot().aside, false, 'the slips row is not set aside');
  assert.equal(store.getSnapshot().failure, null);
});

test('a phone that refuses the write keeps the old text and does not throw', async () => {
  const store = await import('../src/store.ts');
  store.load();
  store.writeSlipsText('first');
  phone.writesLeft = 0;
  assert.doesNotThrow(() => store.writeSlipsText('second'));
  assert.equal(store.readSlipsText(), 'first');
});

test('a counted slip is saved on every change and comes back after a restart', async () => {
  const store = await import('../src/store.ts');
  store.load();
  store.commit({ book: book2() });
  const live = await import('../src/slips.ts');
  live.updateSlip('cafe', (s) => setCount(s, 'milk', 'out', 3));
  live.updateSlip('cafe', (s) => ({ ...s, note: 'back door' }));
  live.updateSlip('deli', (s) => setCount(s, 'bread', 'back', 2));
  live.dropSlip('deli');
  const after = await restart();
  assert.equal(after.slipOf('cafe').lines.milk, undefined, 'nothing is open before a restore');
  after.restoreSlips(book2(), dayOf(new Date()));
  assert.equal(after.slipOf('cafe').lines.milk.out, 3);
  assert.equal(after.slipOf('cafe').day, dayOf(new Date()));
  assert.equal(after.slipOf('deli').day, null, 'a dropped slip is not brought back');
  assert.equal(after.slipOf('cafe').note, 'back door');
  assert.equal(after.slipOf('deli').lines.bread, undefined);
});

test('dropping every slip empties what is saved', async () => {
  const store = await import('../src/store.ts');
  store.load();
  const live = await import('../src/slips.ts');
  live.updateSlip('cafe', (s) => setCount(s, 'milk', 'out', 3));
  live.dropAllSlips();
  const after = await restart();
  after.restoreSlips(book2(), dayOf(new Date()));
  assert.equal(after.slipOf('cafe').lines.milk, undefined);
});
