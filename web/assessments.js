// The server-rendered list includes every assessed finding. Filters are shareable.
const form = document.querySelector('#assessment-filters');
const table = document.querySelector('main table');
if (form && table) {
  const level = form.elements.namedItem('level');
  const outcome = form.elements.namedItem('assessment');
  const url = new URL(location.href);
  for (const field of [level, outcome]) {
    const value = url.searchParams.get(field.name);
    if (Array.from(field.options).some((o) => o.value === value)) field.value = value;
  }
  function filter() {
    let count = 0;
    for (const row of table.tBodies[0].rows) {
      row.hidden = (level.value !== '' && row.cells[0].textContent.trim() !== level.value)
        || (outcome.value !== '' && row.cells[1].textContent.trim() !== outcome.selectedOptions[0].textContent);
      if (!row.hidden) count++;
    }
    form.querySelector('[role="status"]').textContent = count ? count + (count === 1 ? ' finding' : ' findings') : 'No matching findings.';
  }
  form.addEventListener('change', () => {
    for (const field of [level, outcome]) {
      if (field.value) url.searchParams.set(field.name, field.value);
      else url.searchParams.delete(field.name);
    }
    history.replaceState(null, '', url);
    filter();
  });
  form.addEventListener('submit', (e) => e.preventDefault());
  form.hidden = false;
  filter();
}
