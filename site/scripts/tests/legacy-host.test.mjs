// The Worker sends the old host tiniapps.runlumi.app to runlumi.app/apps (src/worker.ts).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { legacyRedirect } from '../../src/lib/legacy-host.ts';

test('pages of the old host move below /apps, once', () => {
  const moves = {
    'https://tiniapps.runlumi.app/': 'https://runlumi.app/apps/',
    'https://tiniapps.runlumi.app/stillbell/': 'https://runlumi.app/apps/stillbell/',
    'https://tiniapps.runlumi.app/apps': 'https://runlumi.app/apps',
    'https://tiniapps.runlumi.app/apps/privacy/?a=1&b=2':
      'https://runlumi.app/apps/privacy/?a=1&b=2',
    'https://tiniapps.runlumi.app/appstore/': 'https://runlumi.app/apps/appstore/',
  };
  for (const [from, to] of Object.entries(moves)) assert.equal(legacyRedirect(from), to);
});

test('runlumi.app itself is never redirected', () => {
  assert.equal(legacyRedirect('https://runlumi.app/apps/stillbell/'), null);
  assert.equal(legacyRedirect('https://runlumi.app/apps/?host=tiniapps.runlumi.app'), null);
});

test('the Worker keeps its name, domain, routes and assets binding', () => {
  const config = readFileSync(new URL('../../cloudflare.config.ts', import.meta.url), 'utf8');
  for (const part of [
    "name: 'tiniapps'",
    "entrypoint: './src/worker.ts'",
    "domains: ['tiniapps.runlumi.app']",
    "pattern: 'runlumi.app/apps', zone: 'runlumi.app'",
    "pattern: 'runlumi.app/apps/*', zone: 'runlumi.app'",
    'ASSETS: bindings.assets()',
    'workersDev: false',
  ]) {
    assert.ok(config.includes(part), part);
  }
});
