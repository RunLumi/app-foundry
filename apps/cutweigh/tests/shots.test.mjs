import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { demoPath } from '../src/core/demoPath.ts';
import { sampleTests } from '../src/domain/sample.ts';
import { TODAY } from './kit.mjs';

const read = (name) =>
  JSON.parse(readFileSync(new URL(`../store/${name}`, import.meta.url), 'utf8'));
const source = (name) => readFileSync(new URL(`../${name}`, import.meta.url), 'utf8');

const TEST_IDS = new Set(sampleTests(TODAY).map((t) => t.id));

test('demoPath opens a path only in a screenshot build on iOS', () => {
  assert.equal(demoPath('1', 'ios', '/test?id=sample-0'), '/test?id=sample-0');
  assert.equal(demoPath(undefined, 'ios', '/test?id=sample-0'), null, 'store build');
  assert.equal(demoPath('', 'ios', '/settings'), null);
  assert.equal(demoPath('0', 'ios', '/settings'), null);
  assert.equal(demoPath('1', 'android', '/settings'), null);
  assert.equal(demoPath('1', 'ios', '/'), null, 'the book is already open');
  assert.equal(demoPath('1', 'ios', undefined), null);
  assert.equal(demoPath('1', 'ios', 7), null);
  assert.equal(demoPath('1', 'ios', 'settings'), null);
  assert.equal(demoPath('1', 'ios', '//elsewhere.example/x'), null);
  assert.equal(demoPath('1', 'ios', 'https://elsewhere.example'), null);
});

test('shots.json: six shots with unique names, one path each, and the caption languages', () => {
  const shots = read('shots.json');
  assert.equal(shots.length, 6);
  assert.equal(new Set(shots.map((s) => s.name)).size, shots.length);
  for (const shot of shots) {
    assert.equal(demoPath('1', 'ios', shot.path), shot.path === '/' ? null : shot.path, shot.name);
    assert.ok(['light', 'dark'].includes(shot.appearance), shot.name);
    assert.equal(typeof shot.waitMs, 'number', shot.name);
  }
});

test('every shot path names a real screen file in app/', () => {
  for (const shot of read('shots.json')) {
    const route = shot.path.split('?')[0];
    const file = route === '/' ? 'index' : route.slice(1);
    assert.ok(existsSync(new URL(`../app/${file}.tsx`, import.meta.url)), shot.path);
  }
});

test('every id in a shot path is a sample test', () => {
  for (const shot of read('shots.json')) {
    const id = new URLSearchParams(shot.path.split('?')[1] ?? '').get('id');
    if (id !== null) assert.ok(TEST_IDS.has(id), `${shot.name}: ${id}`);
  }
});

test('every shot has an English caption of at most 45 characters', () => {
  for (const shot of read('shots.json')) {
    const en = shot.caption.en;
    assert.equal(typeof en, 'string', shot.name);
    assert.ok(en.length > 0 && en.length <= 45, `${shot.name}: ${en.length}`);
  }
});

test('the demo route hook checks the build variable before it reads the launch argument', () => {
  const hook = source('src/demoRoute.ts');
  const guard = hook.indexOf("process.env.EXPO_PUBLIC_DEMO_SEED !== '1'");
  const launchArg = hook.indexOf("Settings.get('DemoRoute')");
  assert.ok(guard >= 0, 'guard present');
  assert.ok(launchArg > guard, 'guard comes before Settings.get');
  assert.match(source('app/_layout.tsx'), /^\s*useDemoRoute\(\);$/m);
});

test('every item key in a shot path is an item of the sample book', async () => {
  const { itemKey } = await import('../src/domain/items.ts');
  const keys = new Set(sampleTests(TODAY).map((t) => itemKey(t.item)));
  for (const shot of read('shots.json')) {
    const key = new URLSearchParams(shot.path.split('?')[1] ?? '').get('key');
    if (key !== null) assert.ok(keys.has(key), `${shot.name}: ${key}`);
  }
});
