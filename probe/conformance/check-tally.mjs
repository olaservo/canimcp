// Counts one set of scored conformance checks. A WARNING is its own outcome:
// the suite neither passed the check nor failed it.
export function tally(checks) {
  const ids = (status) => checks.filter((c) => c.status === status).map((c) => c.id);
  return { total: checks.length, passed: ids('SUCCESS').length, failed: ids('FAILURE'), warned: ids('WARNING') };
}

/** The counts as an evidence note states them. */
export function tallyText(t) {
  return `${t.passed}/${t.total} checks pass` + (t.failed.length ? `; failed ${t.failed.join(', ')}` : '') + (t.warned.length ? `; warned ${t.warned.join(', ')}` : '');
}
