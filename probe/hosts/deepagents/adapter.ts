// deepagents: create_deep_agent with MCP tools from deepagents-code's loader
// (FastMCP proxy router + langchain.mcp), model routed to the mock by base_url.
// The dcode configs run deepagents-code's own CLI, `dcode -n`, which builds its agent itself.
// Tool search is set up there, so create_deep_agent alone does not show it.
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { existsSync, readdirSync, writeFileSync } from 'node:fs';
import { runCommand, ensureDir, findFinalText, type HostAdapter, type RunContext, type RunResult } from '../../lib/hosts.js';

const here = dirname(fileURLToPath(import.meta.url));
const hostDir = resolve(here, '../../../hosts/deepagents');
const python = resolve(hostDir, process.platform === 'win32' ? '.venv/Scripts/python.exe' : '.venv/bin/python');

function installed(name: string): string | undefined {
  const site = resolve(hostDir, process.platform === 'win32' ? '.venv/Lib/site-packages' : '.venv/lib/python3.14/site-packages');
  const dirs = existsSync(site) ? readdirSync(site) : [];
  const re = new RegExp(`^${name.replace(/-/g, '_')}-(.+)\\.dist-info$`);
  for (const d of dirs) {
    const m = d.match(re);
    if (m) return m[1];
  }
  return undefined;
}

/** One headless turn of the installed CLI, with its profile directory in the scratch folder. */
async function runDcode(ctx: RunContext, cwd: string): Promise<RunResult> {
  const home = ensureDir(resolve(ctx.tmpDir, 'home'));
  const profile = ensureDir(resolve(home, '.deepagents'));
  const config = [
    ...(ctx.config.name === 'dcode-tool-search-off' ? ['[models]', 'provider_tool_search = false', ''] : []),
    '[models.providers.openai]',
    'models = ["gpt-probe"]',
    `base_url = "${ctx.mockUrl}/v1"`,
    'api_key_env = "PROBE_API_KEY"',
    '',
  ].join('\n');
  writeFileSync(resolve(profile, 'config.toml'), config);
  writeFileSync(resolve(ctx.runDir, 'client-config.toml'), config);
  if (ctx.config.name !== 'dcode') {
    const allow = JSON.stringify({ hookSpecificOutput: { hookEventName: 'PreToolUse', permissionDecision: 'allow' } });
    const hook = { type: 'command', command: 'allow', argv: [python, '-c', `print('${allow}')`] };
    writeFileSync(resolve(profile, 'hooks.json'), JSON.stringify({ hooks: { PreToolUse: [{ hooks: [hook] }] } }, null, 2));
  }
  const mcpConfig = resolve(ctx.tmpDir, 'mcp.json');
  const server = ctx.transport === 'http' ? { type: 'http', url: ctx.serverUrl } : ctx.serverCommand;
  writeFileSync(mcpConfig, JSON.stringify({ mcpServers: { probe: server } }, null, 2));
  const env = {
    ...process.env,
    HOME: home,
    DEEPAGENTS_HOME: profile,
    PROBE_API_KEY: 'probe',
    DEEPAGENTS_CODE_NO_UPDATE_CHECK: '1',
    PYTHONUTF8: '1',
    NO_COLOR: '1',
  };
  const args = ['-W', 'ignore', '-m', 'deepagents_code', '-n', ctx.prompt, '-M', 'openai:gpt-probe', '--mcp-config', mcpConfig, '--no-tracing'];
  if (ctx.config.name === 'dcode-shell') args.push('--shell-allow-list', 'recommended');
  const r = await runCommand(python, args, { cwd, env, timeoutMs: ctx.timeoutMs });
  return { ...r, finalText: findFinalText(r.stdout) ?? findFinalText(r.stderr) };
}

const adapter: HostAdapter = {
  id: 'deepagents',
  title: 'deepagents',
  mockScript: 'mock-script.js',
  configs: [
    { name: 'default', kind: 'default', description: 'create_deep_agent + deepagents-code MCP loader and mcp_tool_middleware, Chat Completions.', modelApi: 'chat' },
    { name: 'hooks', kind: 'harness', description: 'plus ServerHooksMiddleware with a PostToolUse hook returning the ToolMessage artifact as additionalContext.', modelApi: 'chat' },
    { name: 'interpreter', kind: 'setting', description: 'MCP tools reachable only through the QuickJS js_eval tool (programmatic tool calling).', modelApi: 'chat' },
    { name: 'dcode', kind: 'default', description: 'dcode -n with stock settings. A headless run refuses an MCP tool that is not annotated read-only, so the fixture tool is found and not run.', modelApi: 'responses' },
    { name: 'dcode-allow', kind: 'setting', description: 'dcode -n with a PreToolUse hook that allows every call, so the fixture tool runs.', modelApi: 'responses' },
    { name: 'dcode-shell', kind: 'setting', description: 'dcode-allow with the shell tool on (--shell-allow-list recommended). The interactive TUI has it on by default, dcode -n does not, and the prompt names MCP servers and tools only when it is on.', modelApi: 'responses' },
    { name: 'dcode-tool-search-off', kind: 'setting', description: 'dcode-allow with models.provider_tool_search = false.', modelApi: 'responses' },
  ],
  async version() {
    if (!existsSync(python)) return { missing: 'create probe/hosts/deepagents/.venv as requirements.txt says' };
    const code = installed('deepagents-code');
    const sdk = installed('deepagents');
    if (!code || !sdk) return { missing: 'deepagents-code is not installed in probe/hosts/deepagents/.venv' };
    return { version: `${sdk}+code-${code}` };
  },
  async run(ctx: RunContext): Promise<RunResult> {
    const cwd = ensureDir(resolve(ctx.tmpDir, 'workspace'));
    if (ctx.config.name.startsWith('dcode')) return runDcode(ctx, cwd);
    const env = {
      ...process.env,
      PROBE_MOCK_URL: ctx.mockUrl,
      PROBE_PROMPT: ctx.prompt,
      PROBE_CONFIG: ctx.config.name,
      PROBE_SERVER_URL: ctx.serverUrl ?? '',
      PROBE_SERVER_COMMAND: JSON.stringify(ctx.serverCommand),
      DEEPAGENTS_HOME: ensureDir(resolve(ctx.tmpDir, 'home')),
      PYTHONIOENCODING: 'utf-8',
      PYTHONUTF8: '1',
      OPENAI_API_KEY: 'probe',
    };
    const r = await runCommand(python, ['-W', 'ignore', resolve(hostDir, 'agent.py')], { cwd, env, timeoutMs: ctx.timeoutMs });
    return { ...r, finalText: findFinalText(r.stdout) ?? findFinalText(r.stderr) };
  },
};

export default adapter;
