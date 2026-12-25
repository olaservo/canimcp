// With the server manager the model has search_mcp_tools and tools to list and
// connect to servers. The script searches, connects to the probe server, calls
// the fixture tool once it is declared, then ends with text.
import type { Script, Decision } from '../../mock-model/script.js';
import { DONE_TEXT } from '../../mock-model/script.js';

const script: Script = (ctx, helpers): Decision | undefined => {
  if (!ctx.offeredTools.some((t) => t.name === 'search_mcp_tools')) return undefined;
  const done = (step: string) => ctx.toolResults.some((r) => r.callId?.startsWith(`call_probe_${step}`));
  if (done('fixture')) return { type: 'text', text: DONE_TEXT };
  if (!done('search')) return { type: 'call', tool: 'search_mcp_tools', args: { query: ctx.fixtureTool }, callId: `call_probe_search_${ctx.seq}` };
  const fixture = helpers.findFixtureTool(ctx);
  if (fixture) return { type: 'call', tool: fixture.name, args: ctx.toolArgs, callId: `call_probe_fixture_${ctx.seq}` };
  if (!done('connect')) return { type: 'call', tool: 'connect_to_mcp_server', args: { server_name: 'probe' }, callId: `call_probe_connect_${ctx.seq}` };
  return { type: 'text', text: `PROBE_TOOL_NOT_OFFERED: ${ctx.fixtureTool} was not declared after connecting` };
};

export default script;
