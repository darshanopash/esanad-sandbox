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
 * Calculates a motor insurance premium from base rate, vehicle age, and claim history.
 *
 * @param {{ baseRate: number, vehicleAgeYears: number, claimsCount?: number }} params
 * @returns {number}
 */
export function calculateMotorPremium({ baseRate, vehicleAgeYears, claimsCount = 0 }) {
  if (typeof baseRate !== 'number' || !Number.isFinite(baseRate) || baseRate <= 0) {
    throw new RangeError('baseRate must be a positive finite number');
  }
  if (!Number.isInteger(claimsCount) || claimsCount < 0) {
    throw new RangeError('claimsCount must be a non-negative integer');
  }

  const ageMultiplier = getAgeMultiplier(vehicleAgeYears);
  const claimsMultiplier = 1 + claimsCount * 0.1;

  return Math.round(baseRate * ageMultiplier * claimsMultiplier * 100) / 100;
}
