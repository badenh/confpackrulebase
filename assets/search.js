(() => {
  const input = document.getElementById('search');
  const panel = document.getElementById('search-results');
  if (!input || !panel) return;
  let idx = null;
  const load = async () => {
    if (idx) return idx;
    const r = await fetch('/search.json');
    idx = await r.json();
    return idx;
  };
  const render = (hits) => {
    if (!hits.length) { panel.hidden = true; panel.innerHTML = ''; return; }
    panel.hidden = false;
    panel.innerHTML = hits.slice(0, 20).map(h =>
      `<a href="${h.url}">${h.title}<span class="type">${h.type}</span></a>`
    ).join('');
  };
  let debounce;
  input.addEventListener('input', async () => {
    clearTimeout(debounce);
    debounce = setTimeout(async () => {
      const q = input.value.trim().toLowerCase();
      if (!q) { panel.hidden = true; return; }
      const data = await load();
      const hits = data.filter(d => d.haystack.includes(q));
      render(hits);
    }, 80);
  });
  document.addEventListener('click', (e) => {
    if (!panel.contains(e.target) && e.target !== input) panel.hidden = true;
  });
  input.addEventListener('focus', () => { if (input.value) panel.hidden = false; });
})();
