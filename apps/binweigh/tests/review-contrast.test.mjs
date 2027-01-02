import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { contrastRatio } from '../src/domain/contrast.ts';
import { REASONS } from '../src/domain/reasons.ts';
import { askForReview, recordSaved, EMPTY_REVIEW_STATE } from '../src/domain/review.ts';
import { PALETTES } from '../src/ui/palette.ts';
import { noon } from './kit.mjs';

const save = (state, day) => recordSaved(state, noon(day).getTime());

test('review needs three saves on three different days', () => {
  let state = EMPTY_REVIEW_STATE;
  for (let i = 0; i < 5; i += 1) state = save(state, '2027-01-01');
  assert.equal(askForReview(state, '1.0.0', noon('2027-01-01').getTime()), false);
  state = save(save(state, '2027-01-02'), '2027-01-03');
  assert.equal(askForReview(state, '1.0.0', noon('2027-01-03').getTime()), true);
});

test('one attempt per version and per 120 days', () => {
  let state = ['2027-01-01', '2027-01-02', '2027-01-03'].reduce(save, EMPTY_REVIEW_STATE);
  state = { ...state, attemptAt: noon('2027-01-03').getTime(), attemptVersion: '1.0.0' };
  assert.equal(
    askForReview(save(state, '2027-06-01'), '1.0.0', noon('2027-06-01').getTime()),
    false,
  );
  assert.equal(
    askForReview(save(state, '2027-02-01'), '1.1.0', noon('2027-02-01').getTime()),
    false,
  );
  assert.equal(
    askForReview(save(state, '2027-06-01'), '1.1.0', noon('2027-06-01').getTime()),
    true,
  );
});

test('ratios follow WCAG', () => {
  assert.equal(Math.round(contrastRatio('#000000', '#FFFFFF')), 21);
  assert.equal(contrastRatio('#777777', '#777777'), 1);
  assert.throws(() => contrastRatio('red', '#FFFFFF'), RangeError);
});

test('every text and graphic pair meets AA', () => {
  for (const [scheme, c] of Object.entries(PALETTES)) {
    for (const ground of [c.paper, c.raised]) {
      for (const ink of [c.ink, c.soft, c.accent])
        assert.ok(contrastRatio(ink, ground) >= 4.5, `${scheme} ${ink} on ${ground}`);
      for (const reason of REASONS)
        assert.ok(
          contrastRatio(c.reasons[reason], ground) >= 3,
          `${scheme} ${reason} on ${ground}`,
        );
    }
    assert.ok(contrastRatio(c.onAccent, c.accent) >= 4.5, `${scheme} accent ink`);
    assert.ok(contrastRatio(c.paper, c.ink) >= 4.5, `${scheme} selected chip`);
  }
});

test('the palette is the one written in DESIGN.md', () => {
  const design = readFileSync(new URL('../DESIGN.md', import.meta.url), 'utf8');
  for (const { reasons, ...colors } of Object.values(PALETTES)) {
    const used = [...Object.values(colors), ...Object.values(reasons)];
    for (const hex of used.filter((h) => !['#FFFFFF', '#15171A'].includes(h)))
      assert.ok(design.includes(hex), hex);
  }
});
