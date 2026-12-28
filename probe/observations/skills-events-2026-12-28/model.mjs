// Only use a name returned by eve's search and a path shown in the skill.
export default function script(ctx) {
  const has = (tool) => ctx.offeredTools.some((t) => t.name === tool);
  const call = (tool, args) => ({ type: 'call', tool, args, callId: 'call_handbook_' + ctx.seq });
  const result = (i) => JSON.stringify(ctx.toolResults[i]?.payload ?? '');
  if (!ctx.toolResults.length && has('eve__search')) return call('eve__search', { query: 'release-check' });
  const first = ctx.toolResults[0]?.payload;
  const listing = typeof first === 'string' ? JSON.parse(first) : first;
  const name = listing?.results?.find((item) => item.skill === 'probe__release-check')?.skill;
  if (name && has('eve__skill')) {
    if (ctx.toolResults.length === 1) return call('eve__skill', { name });
    if (ctx.toolResults.length === 2 && result(1).includes('checklist.md')) {
      return call('eve__skill', { name, path: 'checklist.md' });
    }
  }
  return { type: 'text', text: 'PROBE_DONE' };
}
