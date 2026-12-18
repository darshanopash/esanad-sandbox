const ISO_DATE_RE = /^(\d{4})-(\d{2})-(\d{2})$/;

/**
 * Parses an ISO calendar date string (YYYY-MM-DD) into a UTC Date instance.
 *
 * @param {string} dateStr
 * @returns {Date}
 */
function parseIsoDate(dateStr) {
  if (typeof dateStr !== 'string') {
    throw new TypeError('startDate must be a YYYY-MM-DD string');
  }

  const match = ISO_DATE_RE.exec(dateStr);
  if (!match) {
    throw new RangeError('startDate must match YYYY-MM-DD');
  }

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const parsed = new Date(Date.UTC(year, month - 1, day));

  if (
    parsed.getUTCFullYear() !== year ||
    parsed.getUTCMonth() !== month - 1 ||
    parsed.getUTCDate() !== day
  ) {
    throw new RangeError(`Invalid calendar date: ${dateStr}`);
  }

  return parsed;
}

/**
 * Calculates the policy renewal date for a given start date and term in months.
 *
 * @param {string} startDate
 * @param {number} [termMonths=12]
 * @returns {string}
 */
export function calculateRenewalDate(startDate, termMonths = 12) {
  if (!Number.isInteger(termMonths) || termMonths <= 0) {
    throw new RangeError('termMonths must be a positive integer');
  }

  const date = parseIsoDate(startDate);
  const targetMonthIndex = date.getUTCFullYear() * 12 + date.getUTCMonth() + termMonths;
  const targetYear = Math.floor(targetMonthIndex / 12);
  const targetMonth = targetMonthIndex % 12;
  const lastDayOfTargetMonth = new Date(Date.UTC(targetYear, targetMonth + 1, 0)).getUTCDate();
  const clampedDay = Math.min(date.getUTCDate(), lastDayOfTargetMonth);

  return new Date(Date.UTC(targetYear, targetMonth, clampedDay)).toISOString().slice(0, 10);
}
