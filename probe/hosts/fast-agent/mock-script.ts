// With programmatic tool calling on, fast-agent offers the model one `exec_sandbox` tool and
// defines each MCP tool as a Python function inside it. Its description says a function whose
// signature is known can be called without a search, so the script awaits the fixture function
// and prints the value. When the fixture tool is offered directly the default script applies.
import type { Script, Decision } from '../../mock-model/script.js';
import { DONE_TEXT } from '../../mock-model/script.js';

const script: Script = (ctx, helpers): Decision | undefined => {
  if (helpers.findFixtureTool(ctx)) return undefined;
  const sandbox = ctx.offeredTools.find((t) => t.name === 'exec_sandbox');
  if (!sandbox) return undefined;
  if (ctx.toolResults.some((r) => r.callId?.startsWith('call_probe_fixture'))) return { type: 'text', text: DONE_TEXT };
  return { type: 'call', tool: sandbox.name, args: { code: `r = await probe__${ctx.fixtureTool}()\nprint(r)` }, callId: `call_probe_fixture_${ctx.seq}` };
};

export default script;
