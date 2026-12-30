import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../src/app.js';

describe('motor renewal page', () => {
  let server;
  let baseUrl;

  before(async () => {
    server = createApp().listen(0);
    await new Promise((resolve) => server.once('listening', resolve));
    baseUrl = `http://127.0.0.1:${server.address().port}`;
  });

  after(() => new Promise((resolve) => server.close(resolve)));

  it('serves the renewal information page as HTML', async () => {
    const res = await fetch(`${baseUrl}/motor/renewal`);
    assert.equal(res.status, 200);
    assert.match(res.headers.get('content-type'), /text\/html/);
    const body = await res.text();
    assert.match(body, /Motor Policy Renewal/);
    assert.match(body, /\/api\/renewal\/date/);
  });

  it('includes the under/above 5000 switch', async () => {
    const res = await fetch(`${baseUrl}/motor/renewal`);
    const body = await res.text();
    assert.match(body, /id="range-toggle"[^>]*role="switch"[^>]*aria-checked="false"/);
    assert.match(body, />Under 5000</);
    assert.match(body, />Above 5000</);
  });
});
