// eve never lists a connection tool to the model. Every MCP tool is deferred
// behind eve__search and eve__tool. The script searches for the fixture tool,
// calls eve__tool with `<connection>__<tool>`, then ends with text.
import type { Script, Decision } from '../../mock-model/script.js';
import { DONE_TEXT } from '../../mock-model/script.js';

const CONNECTION = 'probe';

const script: Script = (ctx, helpers): Decision | undefined => {
  // A client that lists the fixture tool directly takes the default path.
  if (helpers.findFixtureTool(ctx)) return undefined;
  if (!ctx.offeredTools.some((t) => t.name === 'eve__tool')) return undefined;
  const callId = `call_probe_${ctx.seq}`;
  const search = ctx.offeredTools.some((t) => t.name === 'eve__search');
  const step = ctx.toolResults.length + (search ? 0 : 1);
  if (step === 0) return { type: 'call', tool: 'eve__search', args: { query: ctx.fixtureTool }, callId };
  if (step === 1) return { type: 'call', tool: 'eve__tool', args: { name: `${CONNECTION}__${ctx.fixtureTool}`, input: ctx.toolArgs }, callId };
  return { type: 'text', text: DONE_TEXT };
};

export default script;
