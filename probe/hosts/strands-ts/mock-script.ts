// With the deferredToolLoading preset the model has stubs and search_tools. The
// script searches for the fixture tool, calls it, then ends with text. Where the
// provider searches (no search_tools in the request) it takes the default path.
import type { Script, Decision } from '../../mock-model/script.js';
import { DONE_TEXT } from '../../mock-model/script.js';

const script: Script = (ctx, helpers): Decision | undefined => {
  if (!ctx.offeredTools.some((t) => t.name === 'search_tools')) return undefined;
  const done = (step: string) => ctx.toolResults.some((r) => r.callId?.startsWith(`call_probe_${step}`));
  if (done('fixture')) return { type: 'text', text: DONE_TEXT };
  if (!done('search')) return { type: 'call', tool: 'search_tools', args: { query: ctx.fixtureTool }, callId: `call_probe_search_${ctx.seq}` };
  const fixture = helpers.findFixtureTool(ctx);
  if (fixture) return { type: 'call', tool: fixture.name, args: ctx.toolArgs, callId: `call_probe_fixture_${ctx.seq}` };
  return { type: 'text', text: `PROBE_TOOL_NOT_OFFERED: ${ctx.fixtureTool} was not declared after the search` };
};

export default script;
