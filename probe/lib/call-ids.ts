// Some clients rewrite a tool-call id before they send it back: OpenClaw drops every character
// but letters and digits, so `call_probe_fixture_1` returns as `callprobefixture1`. The scripts and
// the classifier match results to calls by id, so the mock restores the id it issued.
const bare = (id: string) => id.replace(/[^A-Za-z0-9]/g, '');

/** The issued id a client's id stands for: itself, or the one issued id with the same letters and digits. */
export function restoreCallId(id: string | undefined, issued: Iterable<string>): string | undefined {
  if (id === undefined) return undefined;
  const all = [...new Set(issued)];
  if (all.includes(id)) return id;
  const same = all.filter((x) => bare(x) === bare(id));
  return same.length === 1 ? same[0] : id;
}
