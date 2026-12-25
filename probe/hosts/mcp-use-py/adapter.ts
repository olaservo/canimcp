// mcp-use (Python): an MCPAgent on a LangChain ChatOpenAI, model routed to the mock by base URL.
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { existsSync } from 'node:fs';
import { runCommand, ensureDir, findFinalText, type HostAdapter, type RunContext, type RunResult } from '../../lib/hosts.js';

const here = dirname(fileURLToPath(import.meta.url));
const hostDir = resolve(here, '../../../hosts/mcp-use-py');
const python = resolve(hostDir, '.venv', process.platform === 'win32' ? 'Scripts/python.exe' : 'bin/python');

const adapter: HostAdapter = {
  id: 'mcp-use-py',
  title: 'mcp-use (Python)',
  mockScript: 'mock-script.js',
  // The card lists these beside the TypeScript adapter's configs, so the names carry the language.
  configs: [
    { name: 'python', kind: 'default', description: 'MCPAgent + MCPClient, ChatOpenAI on Chat Completions.', modelApi: 'chat' },
    { name: 'python-server-manager', kind: 'setting', description: 'use_server_manager=True with the [search] extra: the model searches with search_mcp_tools, then connects to the server that has the tool.', modelApi: 'chat' },
  ],
  async version() {
    if (!existsSync(python)) return { missing: 'create probe/hosts/mcp-use-py/.venv as requirements.txt says' };
    const r = await runCommand(python, ['-c', 'import importlib.metadata as m; print(m.version("mcp-use"))'], { timeoutMs: 30000 });
    const version = r.stdout.trim();
    return version ? { version } : { missing: `could not read the installed version: ${r.stderr.trim()}` };
  },
  async run(ctx: RunContext): Promise<RunResult> {
    const cwd = ensureDir(resolve(ctx.tmpDir, 'workspace'));
    const env = {
      ...process.env,
      HOME: ensureDir(resolve(ctx.tmpDir, 'home')),
      MCP_USE_ANONYMIZED_TELEMETRY: 'false',
      FASTEMBED_CACHE_PATH: resolve(hostDir, 'models'),
      HF_HUB_OFFLINE: '1',
      PYTHONUTF8: '1',
      PROBE_MOCK_URL: ctx.mockUrl,
      PROBE_PROMPT: ctx.prompt,
      PROBE_CONFIG: ctx.config.name,
      PROBE_SERVER_URL: ctx.serverUrl ?? '',
      PROBE_SERVER_COMMAND: JSON.stringify(ctx.serverCommand),
    };
    const r = await runCommand(python, [resolve(hostDir, 'agent.py')], { cwd, env, timeoutMs: ctx.timeoutMs });
    return { ...r, finalText: findFinalText(r.stdout) ?? findFinalText(r.stderr) };
  },
};

export default adapter;
