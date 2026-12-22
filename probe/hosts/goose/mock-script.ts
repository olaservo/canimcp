// With the code_execution builtin on, goose offers the model `list_functions`,
// `get_function_details` and `execute_javascript` and no MCP tool by name. The
// script calls `list_functions`, takes the fixture tool's exact name from
// goose's list, and runs a program that awaits tools.call(name, args) and
// returns the value, so the record shows what a script receives. When the
// fixture tool is offered directly, the default script calls it.
import type { Script, Decision } from '../../mock-model/script.js';
import { DONE_TEXT } from '../../mock-model/script.js';

const script: Script = (ctx, helpers): Decision | undefined => {
  if (helpers.findFixtureTool(ctx)) return undefined;
  const execute = ctx.offeredTools.find((t) => t.name === 'execute_javascript');
  const list = ctx.offeredTools.find((t) => t.name === 'list_functions');
  if (!execute || !list) return undefined;
  if (ctx.toolResults.some((r) => r.callId?.startsWith('call_probe_fixture'))) return { type: 'text', text: DONE_TEXT };

  const listed = ctx.toolResults.find((r) => r.callId?.startsWith('call_probe_list'));
  if (!listed) return { type: 'call', tool: list.name, args: {}, callId: `call_probe_list_${ctx.seq}` };

  // The list is a JSON array of { name, description }; names are <extension>__<tool>.
  const text = typeof listed.payload === 'string' ? listed.payload : JSON.stringify(listed.payload);
  const names = [...text.matchAll(/"name":\s*"([^"]+)"/g)].map((m) => m[1]);
  const name = names.find((n) => helpers.matchesFixtureTool(n, ctx.fixtureTool));
  if (!name) return { type: 'text', text: `PROBE_TOOL_NOT_OFFERED: list_functions did not list ${ctx.fixtureTool} among: ${names.join(', ')}` };
  const code = `async function run() {\n  return await tools.call(${JSON.stringify(name)}, ${JSON.stringify(ctx.toolArgs)});\n}`;
  return { type: 'call', tool: execute.name, args: { code }, callId: `call_probe_fixture_${ctx.seq}` };
};

export default script;
