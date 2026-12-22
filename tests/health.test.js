import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { validateMember } from '../src/health/validate.js';

describe('health member validation', () => {
  it('accepts a valid member payload', () => {
    const result = validateMember({
      fullName: 'Samira Test',
      age: 34,
      planCode: 'STANDARD',
    });

    assert.equal(result.valid, true);
    assert.deepEqual(result.errors, []);
  });

  it('rejects an empty fullName and unknown planCode', () => {
    const result = validateMember({
      fullName: '   ',
      age: 29,
      planCode: 'GOLD',
    });

    assert.equal(result.valid, false);
    assert.equal(result.errors.length, 2);
  });

  it('rejects member age above 120', () => {
    const result = validateMember({
      fullName: 'Alex Example',
      age: 130,
      planCode: 'BASIC',
    });

    assert.equal(result.valid, false);
    assert.ok(result.errors.some((msg) => msg.includes('age')));
  });

  it('rejects negative member age', () => {
    const result = validateMember({
      fullName: 'Jordan Example',
      age: -5,
      planCode: 'BASIC',
    });

    assert.equal(result.valid, false);
    assert.ok(result.errors.some((msg) => msg.includes('age')));
  });

  it('accepts newborn member with age 0', () => {
    const result = validateMember({
      fullName: 'Baby Example',
      age: 0,
      planCode: 'BASIC',
    });

    assert.equal(result.valid, true);
    assert.deepEqual(result.errors, []);
  });
});
