// With ToolSearchProcessor the model has search_tools and load_tool. The script
// searches for the fixture tool, loads the name the search quotes, calls the
// tool once it is declared, then ends with text. Other configs take the default path.
import type { Script, Decision } from '../../mock-model/script.js';
import { DONE_TEXT } from '../../mock-model/script.js';

const script: Script = (ctx, helpers): Decision | undefined => {
  if (!ctx.offeredTools.some((t) => t.name === 'search_tools')) return undefined;
  const done = (step: string) => ctx.toolResults.some((r) => r.callId?.startsWith(`call_probe_${step}`));
  if (done('fixture')) return { type: 'text', text: DONE_TEXT };
  const fixture = helpers.findFixtureTool(ctx);
  if (fixture) return { type: 'call', tool: fixture.name, args: ctx.toolArgs, callId: `call_probe_fixture_${ctx.seq}` };
  if (!done('search')) return { type: 'call', tool: 'search_tools', args: { query: ctx.fixtureTool }, callId: `call_probe_search_${ctx.seq}` };
  const found = JSON.stringify(ctx.toolResults.map((r) => r.payload)).match(new RegExp(`\\w*${ctx.fixtureTool}`))?.[0];
  if (found && !done('load') && ctx.offeredTools.some((t) => t.name === 'load_tool')) {
    return { type: 'call', tool: 'load_tool', args: { toolName: found }, callId: `call_probe_load_${ctx.seq}` };
  }
  return { type: 'text', text: `PROBE_TOOL_NOT_OFFERED: ${ctx.fixtureTool} was not declared after the search` };
};

export default script;
