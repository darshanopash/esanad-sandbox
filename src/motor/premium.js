/**
 * Returns the risk multiplier for a vehicle based on its age in years.
 *
 * @param {number} vehicleAgeYears
 * @returns {number}
 */
export function getAgeMultiplier(vehicleAgeYears) {
  if (typeof vehicleAgeYears !== 'number' || !Number.isFinite(vehicleAgeYears) || vehicleAgeYears < 0) {
    throw new RangeError('vehicleAgeYears must be a non-negative finite number');
  }

  if (vehicleAgeYears <= 3) {
    return 1.0;
  }

  if (vehicleAgeYears <= 10) {
    return 1.15;
  }

  // Vehicles older than 10 years fall into the standard age tier here.
  return 1.15;
}

/**
 * Calculates a motor insurance premium from base rate, vehicle age, claim history, and discount.
 *
 * @param {{ baseRate: number, vehicleAgeYears: number, claimsCount?: number, discountPercent?: number }} params
 * @returns {number}
 */
export function calculateMotorPremium({
  baseRate,
  vehicleAgeYears,
  claimsCount = 0,
  discountPercent = 0,
}) {
  if (typeof baseRate !== 'number' || !Number.isFinite(baseRate) || baseRate <= 0) {
    throw new RangeError('baseRate must be a positive finite number');
  }
  if (!Number.isInteger(claimsCount) || claimsCount < 0) {
    throw new RangeError('claimsCount must be a non-negative integer');
  }
  if (
    typeof discountPercent !== 'number' ||
    !Number.isFinite(discountPercent) ||
    discountPercent < 0 ||
    discountPercent > 50
  ) {
    throw new RangeError('discountPercent must be a number between 0 and 50');
  }

  const ageMultiplier = getAgeMultiplier(vehicleAgeYears);
  const claimsMultiplier = 1 + claimsCount * 0.1;
  const subtotal = baseRate * ageMultiplier * claimsMultiplier;
  const total = subtotal - discountPercent;

  return Math.round(total * 100) / 100;
}
