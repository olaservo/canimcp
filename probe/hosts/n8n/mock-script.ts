// In tool-catalog mode the model has find_tools and call_tool. The script looks
// the fixture tool up, calls it through call_tool by the name the lookup gives,
// then ends with text. Otherwise the default path applies.
import type { Script, Decision } from '../../mock-model/script.js';
import { DONE_TEXT } from '../../mock-model/script.js';

const script: Script = (ctx): Decision | undefined => {
  if (!ctx.offeredTools.some((t) => t.name === 'find_tools')) return undefined;
  const callId = `call_probe_${ctx.seq}`;
  if (ctx.toolResults.length === 0) return { type: 'call', tool: 'find_tools', args: { query: ctx.fixtureTool }, callId };
  if (ctx.toolResults.length > 1) return { type: 'text', text: DONE_TEXT };
  const name = JSON.stringify(ctx.toolResults[0]?.payload).match(new RegExp(`\\w*${ctx.fixtureTool}`))?.[0];
  if (!name) return { type: 'text', text: `PROBE_TOOL_NOT_OFFERED: find_tools did not return ${ctx.fixtureTool}` };
  return { type: 'call', tool: 'call_tool', args: { tool: name, arguments: ctx.toolArgs }, callId };
};

export default script;
