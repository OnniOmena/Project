// KFC joulukalenteri: opens doors 1..today (December), up to 3 tries each,
// only while the site itself still allows it. Run on https://kfcpeli.fi/ while signed in.
(async () => {
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const now = new Date();
  const today = now.getMonth() === 11 ? Math.min(now.getDate(), 24) : 0;
  const results = [];
  const closeModal = async () => {
    const m = document.querySelector('.modal.show');
    if (!m) return;
    const back = [...m.querySelectorAll('button')].find(b => /kalenteriin/i.test(b.textContent + b.getAttribute('aria-label')));
    (back || m.querySelector('.btn-close'))?.click();
    for (let i = 0; i < 20 && document.querySelector('.modal.show'); i++) await sleep(250);
    await sleep(800);
  };
  const waitModal = async () => {
    for (let i = 0; i < 60; i++) {
      const m = document.querySelector('.modal.show');
      if (m && m.innerText.trim().length > 20 && !/RAVINTOLAT/.test(m.innerText)) return m;
      await sleep(250);
    }
    return null;
  };
  await closeModal();
  for (let day = 1; day <= today; day++) {
    for (let attempt = 1; attempt <= 3; attempt++) {
      const btn = document.querySelector(`[aria-label="Calendar day ${day}"]`);
      if (!btn || btn.disabled || /day-played/.test(btn.textContent)) break;
      btn.click();
      const m = await waitModal();
      const text = m ? m.innerText.split('\n').filter(Boolean)[0] : '(no result shown)';
      results.push({ day, attempt, result: text });
      console.log(`Luukku ${day}, yritys ${attempt}: ${text}`);
      await closeModal();
      await sleep(1000);
      if (!m) break;
    }
  }
  const wins = results.filter(r => !/Ei voittoa/i.test(r.result));
  console.table(results);
  alert(`Avattu ${results.length} kertaa luukuista 1–${today}.\n` +
        (wins.length ? `Muuta kuin "Ei voittoa":\n` + wins.map(w => `Luukku ${w.day}: ${w.result}`).join('\n')
                     : 'Kaikki: Ei voittoa.') +
        `\n(Tarkemmat tulokset konsolissa.)`);
})();
