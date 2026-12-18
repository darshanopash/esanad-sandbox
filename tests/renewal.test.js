import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { calculateRenewalDate } from '../src/renewal/dates.js';

describe('policy renewal date calculation', () => {
  it('calculates annual renewal date for mid-month dates', () => {
    assert.equal(calculateRenewalDate('2025-05-15', 12), '2026-05-15');
  });

  it('calculates monthly renewal date for mid-month dates', () => {
    assert.equal(calculateRenewalDate('2025-01-15', 1), '2025-02-15');
  });

  it('rejects invalid calendar date strings', () => {
    assert.throws(() => calculateRenewalDate('2025-02-30'), RangeError);
  });

  it('clamps renewal date to last day of target month at month end', () => {
    assert.equal(calculateRenewalDate('2025-03-31', 1), '2025-04-30');
    assert.equal(calculateRenewalDate('2024-02-29', 12), '2025-02-28');
  });
});
