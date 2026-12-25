// n8n's agent library, @n8n/agents, with the settings n8n gives its Agents
// (packages/cli/src/modules/agents/json-config/from-json-config.ts): MCP servers added with
// deferred: true and tool deferral in tool-catalog mode. The n8n server itself does not run,
// so these configs are of kind harness.
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { existsSync, readFileSync } from 'node:fs';
import { runCommand, ensureDir, findFinalText, type HostAdapter, type RunContext, type RunResult } from '../../lib/hosts.js';

const here = dirname(fileURLToPath(import.meta.url));
const hostDir = resolve(here, '../../../hosts/n8n');

const adapter: HostAdapter = {
  id: 'n8n',
  title: 'n8n (@n8n/agents)',
  mockScript: 'mock-script.js',
  configs: [
    { name: 'tool-catalog', kind: 'harness', description: 'agent.mcp(client, { deferred: true }) and toolDeferral({ mode: tool-catalog }), as n8n builds an Agent. openai provider on a custom base URL.', modelApi: 'chat' },
    { name: 'not-deferred', kind: 'harness', description: 'The same agent with agent.mcp(client) and no tool deferral.', modelApi: 'chat' },
  ],
  async version() {
    const p = resolve(hostDir, 'node_modules/@n8n/agents/package.json');
    if (!existsSync(p)) return { missing: 'run npm install --ignore-scripts in probe/hosts/n8n' };
    return { version: `agents-${(JSON.parse(readFileSync(p, 'utf8')) as { version: string }).version}`, detail: 'the @n8n/agents version in n8n 3.7.6' };
  },
  async run(ctx: RunContext): Promise<RunResult> {
    const cwd = ensureDir(resolve(ctx.tmpDir, 'workspace'));
    const env = {
      ...process.env,
      PROBE_MOCK_URL: ctx.mockUrl,
      PROBE_PROMPT: ctx.prompt,
      PROBE_CONFIG: ctx.config.name,
      PROBE_SERVER_URL: ctx.serverUrl ?? '',
      PROBE_SERVER_COMMAND: JSON.stringify(ctx.serverCommand),
    };
    const r = await runCommand(process.execPath, [resolve(hostDir, 'agent.mjs')], { cwd, env, timeoutMs: ctx.timeoutMs });
    return { ...r, finalText: findFinalText(r.stdout) ?? findFinalText(r.stderr) };
  },
};

export default adapter;
