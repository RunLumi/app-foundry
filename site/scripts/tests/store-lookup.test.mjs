// An app on sale must get its App Store link even when nobody has written its App Store ID into eas.json.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { lookupUrl, resultFor } from '../store-lookup.mjs';

const json = (path) => JSON.parse(readFileSync(new URL(`../../${path}`, import.meta.url), 'utf8'));
const catalog = json('src/data/catalog.json');
const facts = json('src/data/store-facts.json');

test('the lookup asks for every app, with or without an App Store ID', () => {
  const apps = [...catalog, { id: 'demo', bundleId: 'app.example.demo', ascAppId: null }];
  const asked = new URL(lookupUrl(apps)).searchParams.get('bundleId').split(',');
  assert.deepEqual(
    asked,
    apps.map((app) => app.bundleId),
  );
  assert.ok(asked.length <= 200, 'Apple answers for at most 200 apps at a time');
});

test('a result belongs to the app with the same bundle ID', () => {
  const app = { id: 'demo', bundleId: 'app.example.demo', ascAppId: null };
  const mine = { trackId: 2, bundleId: 'app.example.demo' };
  assert.equal(resultFor(app, [{ trackId: 1, bundleId: 'app.example.demo2' }, mine]), mine);
  assert.equal(resultFor(app, []), undefined);
});

// On sale in the US App Store on 2027-01-01, while their pages said "not available to download yet".
for (const id of [
  'borderbook',
  'furrowlot',
  'hatchpar',
  'parentlog',
  'pricerung',
  'skeinlot',
  'swapscale',
  'wingcall',
]) {
  test(`${id} links to the App Store`, () => {
    assert.match(facts[id]?.storeUrl ?? '', /^https:\/\/apps\.apple\.com\/us\/app\/id\d+$/);
    assert.ok(facts[id].shots.length > 0, 'its store pictures are on the page');
  });
}
