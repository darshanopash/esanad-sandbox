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
  </style>
</head>
<body>
  <h1>Motor Policy Renewal</h1>
  <section aria-labelledby="renewal-info">
    <h2 id="renewal-info">Renewal information</h2>
    <p>Motor policies run for a fixed term and must be renewed before the renewal date to keep cover active.
       Enter your policy start date to see when it is due for renewal.</p>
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
