// codex exec starts its first turn while MCP servers are still listing
// tools, so the first model request may carry no MCP tool. When that
// happens the script calls a cheap built-in (list_mcp_resources) to spend a
// round trip; the next request carries the probe tool and the default
// script takes over.
//
// Codex defers MCP tools for the models it knows. With tool_search in the
// list the script searches, then calls the namespace the result names. With
// only exec it prints the tool's ALL_TOOLS entry, which is how the exec
// description says to find a deferred tool, then calls it from a second exec.
import type { Script, ScriptContext, Decision } from '../../mock-model/script.js';
import { DONE_TEXT } from '../../mock-model/script.js';

const WARMUP_TOOLS = ['list_mcp_resources', 'list_mcp_resource_templates'];

const has = (ctx: ScriptContext, prefix: string) => ctx.toolResults.some((r) => r.callId?.startsWith(prefix));

/** The namespace that holds the fixture tool in a tool_search result. */
function foundNamespace(ctx: ScriptContext): { namespace: string; name: string } | undefined {
  for (const r of ctx.toolResults) {
    if (!r.callId?.startsWith('call_probe_search') || !Array.isArray(r.payload)) continue;
    for (const ns of r.payload as Array<{ name?: string; tools?: Array<{ name?: string }> }>) {
      const tool = ns.tools?.find((t) => t.name?.includes(ctx.fixtureTool));
      if (ns.name && tool?.name) return { namespace: ns.name, name: tool.name };
    }
  }
  return undefined;
}

function searchStep(ctx: ScriptContext): Decision {
  if (has(ctx, 'call_probe_fixture')) return { type: 'text', text: DONE_TEXT };
  const found = foundNamespace(ctx);
  if (found) return { type: 'call', tool: found.name, namespace: found.namespace, args: ctx.toolArgs, callId: `call_probe_fixture_${ctx.seq}` };
  if (has(ctx, 'call_probe_search')) return { type: 'text', text: `PROBE_TOOL_NOT_OFFERED: tool_search did not return ${ctx.fixtureTool}` };
  return { type: 'item', callId: `call_probe_search_${ctx.seq}`, item: { type: 'tool_search_call', execution: 'client', arguments: { query: ctx.fixtureTool.replace(/_/g, ' '), limit: 8 } } };
}

function execStep(ctx: ScriptContext): Decision {
  if (has(ctx, 'call_probe_fixture')) return { type: 'text', text: DONE_TEXT };
  const searched = has(ctx, 'call_probe_search');
  const find = `ALL_TOOLS.find((t) => t.name.includes(${JSON.stringify(ctx.fixtureTool)}))`;
  const input = searched
    ? `text(await tools[${find}.name](${JSON.stringify(ctx.toolArgs)}));`
    : `for (let i = 0; i < 40 && !${find}; i++) await new Promise((r) => setTimeout(r, 250));\ntext(${find} ?? 'not found');`;
  return { type: 'item', callId: `call_probe_${searched ? 'fixture' : 'search'}_${ctx.seq}`, item: { type: 'custom_tool_call', name: 'exec', input } };
}

const script: Script = (ctx, helpers): Decision | undefined => {
  const fixture = helpers.findFixtureTool(ctx);
  if (fixture) {
    // A result from the fixture tool itself ends the turn; a warm-up result does not.
    const fixtureResult = ctx.toolResults.find((r) => r.callId?.startsWith('call_probe_fixture'));
    if (fixtureResult) return { type: 'text', text: DONE_TEXT };
    return { type: 'call', tool: fixture.name, namespace: fixture.namespace, args: ctx.toolArgs, callId: `call_probe_fixture_${ctx.seq}` };
  }
  if (ctx.offeredTools.some((t) => t.name === 'tool_search')) return searchStep(ctx);
  if (ctx.offeredTools.some((t) => t.name === 'exec')) return execStep(ctx);
  const warmups = ctx.toolResults.filter((r) => r.callId?.startsWith('call_probe_warmup')).length;
  if (warmups < 3) {
    const warm = ctx.offeredTools.find((t) => WARMUP_TOOLS.includes(t.name));
    if (warm) return { type: 'call', tool: warm.name, args: {}, callId: `call_probe_warmup_${ctx.seq}`, delayMs: 1500 };
  }
  return { type: 'text', text: `PROBE_TOOL_NOT_OFFERED: after ${warmups} warm-up calls no tool matching ${ctx.fixtureTool}; offered: ${ctx.offeredTools.map((t) => t.name).join(', ')}` };
};

export default script;
