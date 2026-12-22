// A client page lists each run once, at the newest version that made it. A version that
// ran only some scenarios does not replace the rest, so rows are compared run by run.

/** Version numbers compared part by part. A build at an unreleased commit is 0.0.0-<commit>, so it sorts first. */
export function compareVersions(a, b) {
  const parts = (v) => String(v).split(/[-+]/)[0].split('.').map((n) => Number(n) || 0);
  const [x, y] = [parts(a), parts(b)];
  for (let i = 0; i < Math.max(x.length, y.length); i++) if ((x[i] ?? 0) !== (y[i] ?? 0)) return (x[i] ?? 0) - (y[i] ?? 0);
  return 0;
}

// Conformance runs name their spec version, probe runs their transport and era policy.
const runKey = (r) => [r.scenario, r.config, r.run?.transport ?? '', r.run?.eraPolicy ?? '', r.run?.specVersion ?? ''].join('|');

/** Splits rows into the newest version's of each run, and those a newer version repeated. */
export function splitSuperseded(rows) {
  const newest = new Map();
  for (const r of rows) {
    const k = runKey(r);
    if (!newest.has(k) || compareVersions(r.clientVersion, newest.get(k)) > 0) newest.set(k, r.clientVersion);
  }
  const old = (r) => compareVersions(r.clientVersion, newest.get(runKey(r))) < 0;
  return { current: rows.filter((r) => !old(r)), superseded: rows.filter(old) };
}
