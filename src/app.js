import express from 'express';
import { pathToFileURL } from 'node:url';
import { calculateMotorPremium } from './motor/premium.js';
import { motorRenewalPage } from './motor/renewal-page.js';
import { validateMember } from './health/validate.js';
import { calculateRenewalDate } from './renewal/dates.js';

/**
 * Builds the Express application for the eSanad sandbox service.
 *
 * @returns {import('express').Express}
 */
export function createApp() {
  const app = express();
  app.use(express.json());

  app.get('/healthz', (_req, res) => {
    res.json({ status: 'ok' });
  });

  app.post('/api/motor/quote', (req, res) => {
    try {
      const premium = calculateMotorPremium(req.body ?? {});
      res.json({ premium });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  });

  app.get('/motor/renewal', (_req, res) => {
    res.type('html').send(motorRenewalPage);
  });

  app.post('/api/health/validate', (req, res) => {
    const result = validateMember(req.body);
    res.status(result.valid ? 200 : 400).json(result);
  });

  app.post('/api/renewal/date', (req, res) => {
    try {
      const { startDate, termMonths } = req.body ?? {};
      const renewalDate = calculateRenewalDate(startDate, termMonths);
      res.json({ renewalDate });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  });

  return app;
}

const isEntrypoint = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (isEntrypoint) {
  const port = Number(process.env.PORT) || 3000;
  createApp().listen(port, () => {
    console.log(`esanad-sandbox listening on port ${port}`);
  });
}
