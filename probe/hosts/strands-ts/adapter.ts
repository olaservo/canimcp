// Strands Agents (TypeScript): an Agent with an McpClient, model routed to the mock by base URL.
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { existsSync, readFileSync } from 'node:fs';
import { runCommand, ensureDir, findFinalText, type HostAdapter, type RunContext, type RunResult } from '../../lib/hosts.js';

const here = dirname(fileURLToPath(import.meta.url));
const hostDir = resolve(here, '../../../hosts/strands-ts');

const adapter: HostAdapter = {
  id: 'strands-ts',
  title: 'Strands Agents (TypeScript)',
  mockScript: 'mock-script.js',
  // The card lists these beside the Python adapter's configs, so the names carry the language.
  configs: [
    { name: 'typescript', kind: 'default', description: 'Agent + McpClient, OpenAIModel on Chat Completions, no context manager.', modelApi: 'chat' },
    { name: 'typescript-deferred', kind: 'setting', description: "contextManager strategies: ['deferredToolLoading'], OpenAIModel on Chat Completions: stubs and the SDK's search_tools.", modelApi: 'chat' },
    { name: 'typescript-deferred-anthropic', kind: 'setting', description: "contextManager strategies: ['deferredToolLoading'], AnthropicModel with a model that has Claude's hosted tool search. The mock does not run a search.", modelApi: 'anthropic' },
  ],
  async version() {
    const p = resolve(hostDir, 'node_modules/@strands-agents/sdk/package.json');
    if (!existsSync(p)) return { missing: 'run npm install in probe/hosts/strands-ts' };
    return { version: (JSON.parse(readFileSync(p, 'utf8')) as { version: string }).version };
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
