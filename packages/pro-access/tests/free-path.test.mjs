import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { assertPlan, cacheFromStore, canAddAsset, resolveEntitlement } from '../src/entitlement.ts';

const plan = assertPlan({
  monthlyProductId: 'test.monthly',
  annualProductId: 'test.annual',
  freeAssetLimit: 1,
});

test('an offline first launch permits the first asset without a store response', () => {
  const access = resolveEntitlement(plan, null, null, 100);
  assert.equal(access.isPro, false);
  assert.equal(canAddAsset(plan, 0, access.isPro).allowed, true);
  assert.equal(canAddAsset(plan, 1, access.isPro).allowed, false);
});

test('paid offline access survives until expiry and can be restored after lapse', () => {
  const active = [{ productId: plan.annualProductId, isActive: true, expiresAt: 200 }];
  const cache = cacheFromStore(plan, active, 100);
  const before = resolveEntitlement(plan, null, cache, 199);
  assert.equal(canAddAsset(plan, 3, before.isPro).allowed, true);
  const expired = resolveEntitlement(plan, null, cache, 200);
  assert.equal(canAddAsset(plan, 3, expired.isPro).allowed, false);
  assert.equal(canAddAsset(plan, 0, expired.isPro).allowed, true);
  const renewed = resolveEntitlement(plan, [{ ...active[0], expiresAt: 400 }], cache, 300);
  assert.equal(canAddAsset(plan, 3, renewed.isPro).allowed, true);
});
