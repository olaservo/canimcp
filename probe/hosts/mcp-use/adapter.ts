// mcp-use (TypeScript): the package's own MCPAgent, or the one in @mcp-use/agent/langchain, model
// routed to the mock by base URL.
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { existsSync, readFileSync } from 'node:fs';
import { runCommand, ensureDir, findFinalText, type HostAdapter, type RunContext, type RunResult } from '../../lib/hosts.js';

const here = dirname(fileURLToPath(import.meta.url));
const hostDir = resolve(here, '../../../hosts/mcp-use');

const adapter: HostAdapter = {
  id: 'mcp-use',
  title: 'mcp-use (TypeScript)',
  mockScript: 'mock-script.js',
  configs: [
    { name: 'default', kind: 'default', description: 'MCPAgent from @mcp-use/agent + MCPClient, openai-compatible provider (Chat Completions).', modelApi: 'chat' },
    { name: 'langchain', kind: 'setting', description: 'MCPAgent from @mcp-use/agent/langchain on a LangChain ChatOpenAI.', modelApi: 'chat' },
    { name: 'langchain-server-manager', kind: 'setting', description: 'langchain with useServerManager: true, an option only that agent has. The model connects to a server to get its tools.', modelApi: 'chat' },
  ],
  async version() {
    const p = resolve(hostDir, 'node_modules/@mcp-use/agent/package.json');
    if (!existsSync(p)) return { missing: 'run npm install in probe/hosts/mcp-use' };
    return { version: (JSON.parse(readFileSync(p, 'utf8')) as { version: string }).version };
  },
  async run(ctx: RunContext): Promise<RunResult> {
    const cwd = ensureDir(resolve(ctx.tmpDir, 'workspace'));
    const env = {
      ...process.env,
      HOME: ensureDir(resolve(ctx.tmpDir, 'home')),
      MCP_USE_ANONYMIZED_TELEMETRY: 'false',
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
