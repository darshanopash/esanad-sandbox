<div align="center">

# 🛡️ eSanad Sandbox

**A lightweight Express sandbox for motor, health, and renewal policy helpers.**

![Node.js](https://img.shields.io/badge/Node.js-20%2B-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-4-000000?style=for-the-badge&logo=express&logoColor=white)
![Tests](https://img.shields.io/badge/Tests-node%3Atest-F05032?style=for-the-badge)
![Data](https://img.shields.io/badge/Data-Synthetic-2563EB?style=for-the-badge)

[Features](#-features) · [Getting Started](#-getting-started) · [API](#-api-reference) · [Scripts](#-scripts) · [Structure](#-project-structure) · [Support Tickets](#-open-support-tickets)

</div>

---

> [!NOTE]
> This project uses only synthetic test data.

## ✨ Features

| Area | Module | What it does |
| --- | --- | --- |
| 🚗 **Motor** | `src/motor/premium.js` | Calculates a premium from the base rate, vehicle age, and claim history. |
| 🏥 **Health** | `src/health/validate.js` | Validates a member's name, age, and plan code. |
| 📅 **Renewal** | `src/renewal/dates.js` | Calculates the next policy renewal date from a start date and term. |

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) **20 or later**
- npm

### Installation

```bash
git clone https://github.com/darshanopash/esanad-sandbox.git
cd esanad-sandbox
npm install
```

### Run the server

```bash
npm start
```

The server listens on port `3000` by default. Set `PORT` to use a different port:

```bash
PORT=4000 npm start
```

Check that it is running:

```bash
curl http://localhost:3000/healthz
```

```json
{ "status": "ok" }
```

## 🔌 API Reference

| Method | Endpoint | Request body | Success response |
| --- | --- | --- | --- |
| `GET` | `/healthz` | — | `{ "status": "ok" }` |
| `POST` | `/api/motor/quote` | `baseRate`, `vehicleAgeYears`, `claimsCount` *(optional, default `0`)* | `{ "premium": number }` |
| `POST` | `/api/health/validate` | `fullName`, `age`, `planCode` | `{ "valid": true, "errors": [] }` |
| `POST` | `/api/renewal/date` | `startDate`, `termMonths` *(optional, default `12`)* | `{ "renewalDate": "YYYY-MM-DD" }` |

Invalid requests return HTTP `400`. Motor and renewal errors use `{ "error": "message" }`. Health validation errors use `{ "valid": false, "errors": ["message"] }`.

<details>
<summary><b>🚗 Motor quote example</b></summary>

```bash
curl -X POST http://localhost:3000/api/motor/quote \
  -H "Content-Type: application/json" \
  -d '{"baseRate": 1000, "vehicleAgeYears": 2, "claimsCount": 1}'
```

```json
{ "premium": 1100 }
```

The premium is `baseRate × age multiplier × claims multiplier`, rounded to two decimals. Each claim adds `0.1` to the claims multiplier.

</details>

<details>
<summary><b>🏥 Health validation example</b></summary>

```bash
curl -X POST http://localhost:3000/api/health/validate \
  -H "Content-Type: application/json" \
  -d '{"fullName": "Test Member", "age": 30, "planCode": "STANDARD"}'
```

```json
{ "valid": true, "errors": [] }
```

`planCode` must be `BASIC`, `STANDARD`, or `PREMIUM`. `age` must be a finite number no greater than `120`.

</details>

<details>
<summary><b>📅 Renewal date example</b></summary>

```bash
curl -X POST http://localhost:3000/api/renewal/date \
  -H "Content-Type: application/json" \
  -d '{"startDate": "2025-01-15", "termMonths": 12}'
```

```json
{ "renewalDate": "2026-01-15" }
```

`startDate` must be a valid `YYYY-MM-DD` date, and `termMonths` must be a positive integer.

</details>

## 🔧 Scripts

| Command | Description |
| --- | --- |
| `npm start` | Start the Express server |
| `npm test` | Run tests via `node --test` |
| `npm run lint` | Syntax-check all `src/` files via `node --check` |

## 📁 Project Structure

```text
esanad-sandbox/
├── src/
│   ├── app.js              # Express app and API routes
│   ├── motor/premium.js    # Motor premium calculation
│   ├── health/validate.js  # Health member validation
│   └── renewal/dates.js    # Policy renewal dates
├── tests/
│   ├── motor.test.js
│   ├── health.test.js
│   └── renewal.test.js
├── package.json
└── README.md
```

## 🎫 Open Support Tickets

| Ticket | Area | Summary |
| --- | --- | --- |
| [TICKET-101](#ticket-101-motor-premium-wrong-for-vehicles-older-than-10-years) | `src/motor/premium.js` | Motor premium wrong for vehicles older than 10 years |
| [TICKET-102](#ticket-102-health-member-validation-accepts-negative-ages) | `src/health/validate.js` | Health member validation accepts negative ages |
| [TICKET-103](#ticket-103-policy-renewal-date-off-by-one-day-at-month-end) | `src/renewal/dates.js` | Policy renewal date off by one day at month end |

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

---

<div align="center">
  <sub>eSanad Sandbox · Built for insurance policy calculations and validations</sub>
</div>
