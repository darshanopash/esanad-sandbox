/**
 * Static HTML for the informational motor renewal page.
 * Renewal dates are looked up via POST /api/renewal/date.
 */
export const motorRenewalPage = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Motor Renewal | eSanad</title>
  <style>
    body { font-family: system-ui, sans-serif; max-width: 32rem; margin: 2rem auto; padding: 0 1rem; color: #1f2937; }
    h1 { font-size: 1.5rem; }
    section { border: 1px solid #e5e7eb; border-radius: 8px; padding: 1rem 1.25rem; }
    label { display: block; margin: 0.75rem 0 0.25rem; font-weight: 600; }
    input, select, button { font: inherit; padding: 0.4rem 0.6rem; }
    button { margin-top: 1rem; cursor: pointer; }
    #result { margin-top: 1rem; font-weight: 600; }
    .error { color: #b91c1c; }
    .range-switch { display: flex; flex-wrap: wrap; align-items: center; gap: 0.75rem; margin: 1rem 0; }
    .range-label { cursor: pointer; color: #6b7280; user-select: none; }
    .range-label.active { color: #111827; font-weight: 600; }
    .switch { position: relative; width: 3.25rem; height: 1.75rem; margin: 0; padding: 0; border: 0; border-radius: 999px; background: #2563eb; }
    .switch::after { content: ''; position: absolute; top: 0.2rem; left: 0.2rem; width: 1.35rem; height: 1.35rem; border-radius: 50%; background: #fff; transition: transform 0.15s; }
    .switch[aria-checked="true"]::after { transform: translateX(1.5rem); }
    .switch:focus-visible { outline: 2px solid #111827; outline-offset: 2px; }
  </style>
</head>
<body>
  <h1>Motor Policy Renewal</h1>
  <section aria-labelledby="renewal-info">
    <h2 id="renewal-info">Renewal information</h2>
    <p>Motor policies run for a fixed term and must be renewed before the renewal date to keep cover active.
       Enter your policy start date to see when it is due for renewal.</p>
    <div class="range-switch">
      <span id="under-5000" class="range-label active">Under 5000</span>
      <button type="button" id="range-toggle" class="switch" role="switch" aria-checked="false" aria-labelledby="above-5000"></button>
      <span id="above-5000" class="range-label">Above 5000</span>
    </div>
    <p id="range-status" role="status">Selected range: Under 5000</p>
    <form id="renewal-form">
      <label for="startDate">Policy start date</label>
      <input type="date" id="startDate" name="startDate" required>
      <label for="termMonths">Policy term</label>
      <select id="termMonths" name="termMonths">
        <option value="12" selected>12 months</option>
        <option value="6">6 months</option>
      </select>
      <div><button type="submit">Check renewal date</button></div>
    </form>
    <p id="result" role="status"></p>
  </section>
  <script>
    const rangeToggle = document.getElementById('range-toggle');
    const underLabel = document.getElementById('under-5000');
    const aboveLabel = document.getElementById('above-5000');
    const rangeStatus = document.getElementById('range-status');

    const isAbove5000 = () => rangeToggle.getAttribute('aria-checked') === 'true';
    const setRange = (above) => {
      rangeToggle.setAttribute('aria-checked', String(above));
      underLabel.classList.toggle('active', !above);
      aboveLabel.classList.toggle('active', above);
      rangeStatus.textContent = 'Selected range: ' + (above ? aboveLabel : underLabel).textContent;
    };

    rangeToggle.addEventListener('click', () => setRange(!isAbove5000()));
    underLabel.addEventListener('click', () => setRange(false));
    aboveLabel.addEventListener('click', () => setRange(true));

    const form = document.getElementById('renewal-form');
    const result = document.getElementById('result');
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      result.className = '';
      result.textContent = '';
      try {
        const res = await fetch('/api/renewal/date', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            startDate: form.startDate.value,
            termMonths: Number(form.termMonths.value),
          }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Unable to calculate renewal date');
        result.textContent = 'Renewal due on ' + data.renewalDate;
      } catch (err) {
        result.className = 'error';
        result.textContent = err.message;
      }
    });
  </script>
</body>
</html>
`;
