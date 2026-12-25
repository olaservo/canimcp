// deepagents `interpreter` config: the MCP tools are reachable only through
// the QuickJS js_eval tool as tools.<camelCase>(). When the fixture tool is
// not offered directly but js_eval is, call it with code that awaits the
// bridged tool.
//
// The dcode configs keep MCP tools behind search_tools and call_tool. The
// script searches for the fixture tool, takes its full name from the result
// and runs it with call_tool. Every other config falls through to the default
// script.
import type { Script, ScriptContext, Decision } from '../../mock-model/script.js';
import { DONE_TEXT } from '../../mock-model/script.js';

function camel(name: string): string {
  const parts = name.split(/[^A-Za-z0-9]+/).filter(Boolean);
  return parts.map((p, i) => (i === 0 ? p.toLowerCase() : p[0].toUpperCase() + p.slice(1).toLowerCase())).join('');
}

function searchStep(ctx: ScriptContext): Decision {
  const result = (prefix: string) => ctx.toolResults.find((r) => r.callId?.startsWith(prefix));
  if (result('call_probe_fixture')) return { type: 'text', text: DONE_TEXT };
  const found = result('call_probe_search');
  if (!found) return { type: 'call', tool: 'search_tools', args: { query: ctx.fixtureTool.replace(/_/g, ' ') }, callId: `call_probe_search_${ctx.seq}` };
  const name = JSON.stringify(found.payload).match(new RegExp(`[A-Za-z0-9_-]*${ctx.fixtureTool}`))?.[0];
  if (!name) return { type: 'text', text: `PROBE_TOOL_NOT_OFFERED: search_tools did not return ${ctx.fixtureTool}` };
  return { type: 'call', tool: 'call_tool', args: { name, arguments: ctx.toolArgs }, callId: `call_probe_fixture_${ctx.seq}` };
}

const script: Script = (ctx, helpers): Decision | undefined => {
  if (helpers.findFixtureTool(ctx)) return undefined;
  if (['search_tools', 'call_tool'].every((n) => ctx.offeredTools.some((t) => t.name === n))) return searchStep(ctx);
  const evalTool = ctx.offeredTools.find((t) => t.name === 'js_eval');
  if (!evalTool || ctx.toolResults.length > 0) return undefined;
  const fn = camel(`probe_${ctx.fixtureTool}`);
  return { type: 'call', tool: evalTool.name, args: { code: `await tools.${fn}({})` }, callId: `call_probe_${ctx.seq}` };
};

export default script;
