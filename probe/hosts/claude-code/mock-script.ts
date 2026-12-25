// With tool search on, Claude Code gives the model a ToolSearch tool and the names of the MCP
// tools. The script loads the fixture tool by its exact name, then calls it. A tool sent with
// defer_loading is not in the model's context until a search returns it.
import type { Script, Decision } from '../../mock-model/script.js';
import { DONE_TEXT } from '../../mock-model/script.js';

const script: Script = (ctx, helpers): Decision | undefined => {
  if (ctx.toolResults.some((r) => r.callId?.startsWith('call_probe_fixture'))) return { type: 'text', text: DONE_TEXT };
  const fixture = helpers.findFixtureTool(ctx);
  const search = ctx.offeredTools.find((t) => t.name === 'ToolSearch');
  const searched = ctx.toolResults.some((r) => r.callId?.startsWith('call_probe_search'));
  const sent = ((ctx.body.tools as Array<Record<string, unknown>> | undefined) ?? []).find((t) => t.name === fixture?.name);
  if (fixture && (searched || !sent?.defer_loading)) return { type: 'call', tool: fixture.name, args: ctx.toolArgs, callId: `call_probe_fixture_${ctx.seq}` };
  if (search && !searched) return { type: 'call', tool: search.name, args: { query: `select:mcp__probe__${ctx.fixtureTool}`, max_results: 5 }, callId: `call_probe_search_${ctx.seq}` };
  return undefined;
};

export default script;
