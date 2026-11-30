(() => {
  document.querySelectorAll('.filter-input').forEach((inp) => {
    const tableId = inp.getAttribute('data-target');
    const table = document.getElementById(tableId);
    if (!table) return;
    const rows = Array.from(table.tBodies[0].rows);
    const haystacks = rows.map(r => r.textContent.toLowerCase());
    inp.addEventListener('input', () => {
      const q = inp.value.trim().toLowerCase();
      rows.forEach((r, i) => { r.hidden = q && !haystacks[i].includes(q); });
    });
  });
})();
