# esanad-sandbox

Small Node.js 20+ Express sandbox for motor, health, and renewal policy helpers using only synthetic test data.

## Scripts

- `npm start` — Start the Express server
- `npm test` — Run tests via `node --test`
- `npm run lint` — Syntax-check all `src/` files via `node --check`

## Open Support Tickets

### TICKET-101: Motor premium wrong for vehicles older than 10 years
- **Area:** `src/motor/premium.js`
- **Reported by:** Fake Underwriting Desk (`underwriting@example.test`)
- **Symptom:** Quotes for vehicles older than 10 years (e.g., 12 years old) are calculated with the `1.15x` multiplier instead of the required `1.35x` older-vehicle surcharge.
- **Expected:** Vehicles with `vehicleAgeYears > 10` must use a `1.35` multiplier (e.g., base rate `1000` -> `1350`).

### TICKET-102: Health member validation accepts negative ages
- **Area:** `src/health/validate.js`
- **Reported by:** Fake Enrollment Ops (`ops@example.test`)
- **Symptom:** Submitting a member payload with a negative `age` (e.g., `-5`) returns `{ valid: true, errors: [] }`.
- **Expected:** Negative ages must fail validation (`valid: false`) with an age error message.

### TICKET-103: Policy renewal date off by one day at month end
- **Area:** `src/renewal/dates.js`
- **Reported by:** Fake Policy Billing (`billing@example.test`)
- **Symptom:** Renewing a month-end policy into a shorter month overflows by one day into the next month (e.g., `2025-03-31` + 1 month returns `2025-05-01` instead of `2025-04-30`; `2024-02-29` + 12 months returns `2025-03-01` instead of `2025-02-28`).
- **Expected:** Renewal dates must clamp to the last valid day of the target month (`2025-04-30` and `2025-02-28`).
