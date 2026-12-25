// With progressive disclosure the model has list_mcp_tools and load_tool. The
// script lists, loads the fixture tool, calls it once it is declared, then ends
// with text. Other configs take the default path.
import type { Script, Decision } from '../../mock-model/script.js';
import { DONE_TEXT } from '../../mock-model/script.js';

const script: Script = (ctx, helpers): Decision | undefined => {
  const load = ctx.offeredTools.find((t) => t.name.endsWith('load_tool') && !t.name.endsWith('unload_tool'));
  const list = ctx.offeredTools.find((t) => t.name.endsWith('list_mcp_tools'));
  if (!load || !list) return undefined;
  const done = (step: string) => ctx.toolResults.some((r) => r.callId?.startsWith(`call_probe_${step}`));
  if (done('fixture')) return { type: 'text', text: DONE_TEXT };
  const fixture = helpers.findFixtureTool(ctx);
  if (fixture) return { type: 'call', tool: fixture.name, args: ctx.toolArgs, callId: `call_probe_fixture_${ctx.seq}` };
  if (!done('list')) return { type: 'call', tool: list.name, args: {}, callId: `call_probe_list_${ctx.seq}` };
  if (!done('load')) return { type: 'call', tool: load.name, args: { tool: ctx.fixtureTool }, callId: `call_probe_load_${ctx.seq}` };
  return { type: 'text', text: `PROBE_TOOL_NOT_OFFERED: ${ctx.fixtureTool} was not declared after load_tool` };
};

export default script;
