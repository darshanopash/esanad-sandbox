import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { calculateMotorPremium, getAgeMultiplier } from '../src/motor/premium.js';

describe('motor premium calculation', () => {
  it('applies 1.0x multiplier for vehicles 3 years old or newer', () => {
    assert.equal(getAgeMultiplier(2), 1.0);
    assert.equal(calculateMotorPremium({ baseRate: 1000, vehicleAgeYears: 3 }), 1000);
  });

  it('applies 1.15x multiplier for vehicles between 4 and 10 years old', () => {
    assert.equal(getAgeMultiplier(7), 1.15);
    assert.equal(calculateMotorPremium({ baseRate: 1000, vehicleAgeYears: 10 }), 1150);
  });

  it('adds 10% loading per prior claim', () => {
    assert.equal(
      calculateMotorPremium({ baseRate: 1000, vehicleAgeYears: 2, claimsCount: 2 }),
      1200,
    );
  });

  it('applies 1.35x multiplier for vehicles older than 10 years', () => {
    assert.equal(getAgeMultiplier(12), 1.35);
    assert.equal(calculateMotorPremium({ baseRate: 1000, vehicleAgeYears: 12 }), 1350);
  });

  it('applies discountPercent as a percentage discount', () => {
    assert.equal(
      calculateMotorPremium({ baseRate: 1000, vehicleAgeYears: 2, discountPercent: 10 }),
      900,
    );
  });
});
