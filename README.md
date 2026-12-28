# esanad-sandbox

Small Node.js 20+ Express sandbox for motor, health, and renewal policy helpers using only synthetic test data.

## Requirements

- Node.js `>=20`
- npm

## Getting Started

```bash
npm install
npm start
```

The server listens on `PORT` (default `3000`).

## Scripts

- `npm start` — Start the Express server (`src/app.js`)
- `npm test` — Run tests in `tests/` via `node --test`
- `npm run lint` — Syntax-check all `src/` files via `node --check`

## Project Structure

```
src/
  app.js               Express app (createApp) and server entrypoint
  motor/premium.js     Motor premium calculation (getAgeMultiplier, calculateMotorPremium)
  health/validate.js   Health member validation (validateMember)
  renewal/dates.js     Policy renewal date calculation (calculateRenewalDate)
tests/
  motor.test.js
  health.test.js
  renewal.test.js
```

## API

All `POST` endpoints accept a JSON body.

| Method | Path | Body | Success response |
| --- | --- | --- | --- |
| `GET` | `/healthz` | — | `{ "status": "ok" }` |
| `POST` | `/api/motor/quote` | `{ "baseRate": 1000, "vehicleAgeYears": 5, "claimsCount": 0 }` | `{ "premium": 1150 }` |
| `POST` | `/api/health/validate` | `{ "fullName": "Test User", "age": 30, "planCode": "BASIC" }` | `{ "valid": true, "errors": [] }` |
| `POST` | `/api/renewal/date` | `{ "startDate": "2025-01-15", "termMonths": 12 }` | `{ "renewalDate": "2026-01-15" }` |

Invalid input returns HTTP `400`. The motor and renewal endpoints return `{ "error": "<message>" }`; the health endpoint returns `{ "valid": false, "errors": [...] }`.

### Business Rules

- **Motor premium:** `baseRate × ageMultiplier × (1 + 0.1 × claimsCount)`, rounded to 2 decimals. Age multiplier: `1.0` for 0–3 years, `1.15` for 4–10 years, `1.35` for more than 10 years (see TICKET-101).
- **Health member:** `fullName` must be a non-empty string, `age` a number from 0 to 120 (see TICKET-102), and `planCode` one of `BASIC`, `STANDARD`, `PREMIUM`.
- **Renewal date:** `startDate` must be a valid `YYYY-MM-DD` date and `termMonths` a positive integer (default `12`). Month-end dates clamp to the last day of the target month (see TICKET-103).

## Test Status

`npm test` currently runs 12 tests: 9 pass and 3 fail. The 3 failures correspond to the open tickets below.

## Open Support Tickets

### TICKET-101: Motor premium wrong for vehicles older than 10 years
- **Status:** Open
- **Area:** `src/motor/premium.js`
- **Reported by:** Fake Underwriting Desk (`underwriting@example.test`)
- **Symptom:** Quotes for vehicles older than 10 years (e.g., 12 years old) are calculated with the `1.15x` multiplier instead of the required `1.35x` older-vehicle surcharge.
- **Expected:** Vehicles with `vehicleAgeYears > 10` must use a `1.35` multiplier (e.g., base rate `1000` -> `1350`).

### TICKET-102: Health member validation accepts negative ages
- **Status:** Open
- **Area:** `src/health/validate.js`
- **Reported by:** Fake Enrollment Ops (`ops@example.test`)
- **Symptom:** Submitting a member payload with a negative `age` (e.g., `-5`) returns `{ valid: true, errors: [] }`.
- **Expected:** Negative ages must fail validation (`valid: false`) with an age error message.

### TICKET-103: Policy renewal date off by one day at month end
- **Status:** Open
- **Area:** `src/renewal/dates.js`
- **Reported by:** Fake Policy Billing (`billing@example.test`)
- **Symptom:** Renewing a month-end policy into a shorter month overflows by one day into the next month (e.g., `2025-03-31` + 1 month returns `2025-05-01` instead of `2025-04-30`; `2024-02-29` + 12 months returns `2025-03-01` instead of `2025-02-28`).
- **Expected:** Renewal dates must clamp to the last valid day of the target month (`2025-04-30` and `2025-02-28`).
