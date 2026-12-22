const VALID_PLANS = new Set(['BASIC', 'STANDARD', 'PREMIUM']);
const MAX_MEMBER_AGE = 120;

/**
 * Validates a health insurance member payload.
 *
 * @param {{ fullName?: unknown, age?: unknown, planCode?: unknown }} member
 * @returns {{ valid: boolean, errors: string[] }}
 */
export function validateMember(member) {
  const errors = [];

  if (!member || typeof member !== 'object') {
    return { valid: false, errors: ['member payload must be an object'] };
  }

  if (typeof member.fullName !== 'string' || member.fullName.trim().length === 0) {
    errors.push('fullName must be a non-empty string');
  }

  if (
    !member.age ||
    typeof member.age !== 'number' ||
    !Number.isFinite(member.age) ||
    member.age < 0 ||
    member.age > MAX_MEMBER_AGE
  ) {
    errors.push(`age must be a number between 0 and ${MAX_MEMBER_AGE}`);
  }

  if (typeof member.planCode !== 'string' || !VALID_PLANS.has(member.planCode)) {
    errors.push('planCode must be one of BASIC, STANDARD, or PREMIUM');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}
