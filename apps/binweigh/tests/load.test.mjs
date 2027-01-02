/** The load path reads only. A file it cannot understand stays byte for byte as it was. */
import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { MAX_BACKUP_CHARS, writeBackup } from '../src/domain/backup.ts';
import { loadFrom } from '../src/domain/load.ts';
import { discard, ledger, noon } from './kit.mjs';

const book = ledger([discard('2027-01-01')]);
const saved = writeBackup(book, noon('2027-01-02'));

function withFiles(files, run) {
  const dir = mkdtempSync(join(tmpdir(), 'binweigh-'));
  try {
    for (const [name, text] of Object.entries(files)) writeFileSync(join(dir, name), text);
    const read = (name) => {
      const path = join(dir, name);
      return existsSync(path) ? readFileSync(path, 'utf8') : null;
    };
    const load = () => loadFrom({ main: () => read('main'), temp: () => read('temp') });
    run(load, read);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

test('the read limit is at least 64 MB of text', () => {
  assert.ok(MAX_BACKUP_CHARS >= 64 * 1024 * 1024);
});

test('a good file loads, and no file at all is an empty log', () => {
  withFiles({ main: saved }, (load) => assert.deepEqual(load(), { status: 'ok', ledger: book }));
  withFiles({ temp: saved }, (load) => assert.deepEqual(load(), { status: 'ok', ledger: book }));
  withFiles({}, (load) => assert.equal(load().ledger.discards.length, 0));
});

test('an unreadable or oversized file is left unchanged and reported', () => {
  const oversized = saved + ' '.repeat(MAX_BACKUP_CHARS);
  for (const name of ['main', 'temp'])
    for (const text of ['{"cut', '', oversized])
      withFiles({ [name]: text }, (load, read) => {
        assert.deepEqual(load(), { status: 'unreadable' });
        assert.ok(read(name) === text);
      });
});

test('a read that throws is unreadable, not empty', () => {
  const broken = () => {
    throw new Error('io');
  };
  assert.deepEqual(loadFrom({ main: broken, temp: () => null }), { status: 'unreadable' });
});
