// Run from the repository root with Node >=22.15 and --experimental-strip-types.
// Exercise the real repository SQL. Only the Expo connection and Metro resolution are adapted.
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { test } from 'node:test';
import { canAddAsset, resolveEntitlement } from '../../packages/pro-access/src/entitlement.ts';
import { vessel, oil, entry } from '../../apps/hullledger/tests/fixtures.mjs';

const date = '2026-12-01';
const cases = {
  acrefolio: {
    start: db => db.saveSystem({ id: 's1', name: 'Tank', kind: 'septic', intervalMonths: 36, dueOverride: null, notes: '' }),
    write: (db, id, note) => db.saveEntry({ id, note, date, systemId: 's1', work: 'pumped', contractor: '', costMinor: null }),
    read: db => db.listEntries('s1'),
  },
  rigatlas: {
    async start(db) {
      await db.saveRig({ id: 'r1', name: 'Van', kind: 'camperVan', distanceUnit: 'km', notes: '' });
      await db.saveComponent({ id: 'c1', rigId: 'r1', name: 'Pump', kind: 'other', intervalMonths: null,
        intervalDistance: null, intervalHours: null, hourMeter: 'generator', manualRef: '', notes: '' });
    },
    write: (db, id, note) => db.saveEntry({ id, note, date, componentId: 'c1', odometer: null, hours: null,
      performer: 'diy', shop: '', costMinor: null, manualRef: '' }),
    read: async db => (await db.loadAll()).entries,
  },
  hullledger: {
    async start(db) {
      await db.saveVessel(vessel);
      await db.saveServiceItem(oil);
    },
    write: (db, id, note) => db.saveEntry(entry(id, oil.id, date, null, { note }), vessel.id),
    read: async db => (await db.loadAll()).entries,
  },
  certoak: {
    start: db => db.saveCertification({ id: 'c1', issuer: 'Example', name: 'Analyst', credentialId: 'ABC',
      earnedOn: '2025-01-01', annualMinQuarters: 80, feeDue: null, feeMinor: null, notes: '' },
      { id: 'y1', certId: 'c1', start: '2025-01-01', end: '2027-12-31', requiredQuarters: 480, closedOn: null }),
    write: (db, id, note) => db.saveEntry({ id, note, date, certId: 'c1', cycleId: 'y1', title: 'Workshop',
      provider: '', category: 'training', quarters: 4, evidence: '', status: 'logged' }),
    read: db => db.listEntries(),
  },
  scalerota: {
    start: db => db.saveAnimal({ id: 'a1', name: 'Mango', species: 'Ball python', morph: '', sex: 'female',
      sinceDate: null, enclosure: '', feedIntervalDays: 10, notes: '' }),
    write: (db, id, note) => db.saveEvent({ id, note, date, loggedAt: 1000, animalId: 'a1', kind: 'weight',
      grams: 400, lengthMm: null }),
    read: db => db.listEvents(),
  },
};

function connection(sql) {
  return {
    execAsync: async query => sql.exec(query),
    runAsync: async (query, params = []) => sql.prepare(query).run(...params),
    getFirstAsync: async (query, params = []) => sql.prepare(query).get(...params) ?? null,
    getAllAsync: async (query, params = []) => sql.prepare(query).all(...params),
    async withExclusiveTransactionAsync(work) {
      sql.exec('BEGIN EXCLUSIVE');
      try {
        await work(this);
        sql.exec('COMMIT');
      } catch (error) {
        sql.exec('ROLLBACK');
        throw error;
      }
    },
  };
}

let open;
export async function openDatabaseAsync(name) {
  return open(name);
}

for (const [app, flow] of Object.entries(cases)) {
  test(app + ' keeps editable offline history across two reopens', async t => {
    const directory = mkdtempSync(join(tmpdir(), 'free-history-'));
    let sql;
    open = name => connection(sql = new DatabaseSync(join(directory, name)));
    const hooks = registerHooks({
      resolve(specifier, context, next) {
        if (specifier === 'expo-sqlite') return { shortCircuit: true, url: import.meta.url };
        if (specifier === '../domain') return next('../domain/index.ts', context);
        return next(/^\.\.\/domain\/\w+$/.test(specifier) ? specifier + '.ts' : specifier, context);
      },
    });
    t.after(() => {
      hooks.deregister();
      sql?.close();
      rmSync(directory, { recursive: true, force: true });
    });
    const root = '../../apps/' + app + '/src/';
    const source = readFileSync(new URL(root + 'state/AppState.tsx', import.meta.url), 'utf8');
    const plan = { freeAssetLimit: Number(source.match(/freeAssetLimit:\s*(\d+)/)?.[1]) };
    const access = resolveEntitlement(plan, null, null, Date.now());
    assert.equal(access.isPro, false);
    assert.equal(canAddAsset(plan, 0, access.isPro).allowed, true);
    const launch = n => import(root + 'data/repository.ts?launch=' + n);
    const first = await launch(1);
    await flow.start(first);
    for (let i = 0; i < 25; i++) await flow.write(first, 'e' + i, 'original');
    sql.close();
    const second = await launch(2);
    assert.equal((await flow.read(second)).length, 25);
    await flow.write(second, 'e1', 'corrected');
    sql.close();
    const records = await flow.read(await launch(3));
    assert.equal(records.length, 25);
    assert.equal(records.find(row => row.id === 'e1').note, 'corrected');
  });
}
