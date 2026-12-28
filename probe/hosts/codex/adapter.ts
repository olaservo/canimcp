// Codex CLI through `codex exec` with a custom model provider on the Responses API.
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { existsSync, writeFileSync, readFileSync } from 'node:fs';
import { runCommand, binaryVersion, ensureDir, slash, findFinalText, type HostAdapter, type RunContext, type RunResult } from '../../lib/hosts.js';

const here = dirname(fileURLToPath(import.meta.url));
const hostDir = resolve(here, '../../../hosts/codex');
// The npm package's launcher picks the platform binary. Running it through
// node keeps the prompt as one argument on Windows, which a shell would split.
const launcher = resolve(hostDir, 'node_modules/@openai/codex/bin/codex.js');
const bin = process.env.PROBE_CODEX_BIN ?? launcher;
const invoke = (args: string[]) => (bin === launcher ? { command: process.execPath, args: [launcher, ...args] } : { command: bin, args });

function tomlString(s: string): string {
  return JSON.stringify(s);
}

const adapter: HostAdapter = {
  id: 'codex',
  title: 'Codex CLI',
  mockScript: 'mock-script.js',
  bridgeTools: ['exec'],
  configs: [
    { name: 'default', kind: 'default', description: 'Stock settings. In the 0.174.0-alpha.7 captures a stdio server gets server/discover at 2026-07-28 first, then initialize at 2025-06-18 if it answers method not found, and a Streamable HTTP server gets initialize at 2025-06-18.', modelApi: 'responses' },
    {
      name: 'mcp-2026-07-28', kind: 'setting',
      description:
        'features.mcp_2026_07_28 = true (also passed as --enable): discover-first, 2026-07-28 preferred. In the 0.174.0-alpha.7 captures it changes the Streamable HTTP handshake only: a stdio server gets server/discover at 2026-07-28 first with the flag and without it.',
      modelApi: 'responses',
    },
    {
      name: 'mcp-2026-07-28-stdio-opt-in', kind: 'setting',
      description: 'The feature flag plus CODEX_MCP_PROTOCOL_VERSION = "2026-07-28" in the stdio server\'s env table. Stdio only; over HTTP it is the same as mcp-2026-07-28. In the 0.174.0-alpha.7 captures its stdio handshake is the same as under default.',
      modelApi: 'responses',
    },
    {
      name: 'stdio-opt-in-no-flag', kind: 'setting',
      description: 'CODEX_MCP_PROTOCOL_VERSION = "2026-07-28" in the stdio server\'s env table with the feature flag off. Stdio only; over HTTP it is the same as default. In the 0.174.0-alpha.7 captures its stdio handshake is the same as under default.',
      modelApi: 'responses',
    },
    {
      name: 'mixed-output', kind: 'setting', flags: 'mcp_direct_call_mixed_output',
      description: 'Codex CLI 0.180.0 exposes mcp_direct_call_mixed_output in codex features list as under development and off by default. Enable it for direct calls with the probe model.',
      modelApi: 'responses',
    },
    // gpt-probe is not in Codex's model catalog, so the configs above get its fallback metadata, which lists MCP tools directly.
    {
      name: 'model-gpt-5.5', kind: 'setting',
      description: 'model = "gpt-5.5", sent to the mock. Codex reads the model\'s catalog entry: MCP tools are deferred and found through the tool_search tool.',
      modelApi: 'responses',
    },
    {
      name: 'model-gpt-6.3-astra', kind: 'setting',
      description: 'model = "gpt-6.3-astra", sent to the mock. The catalog entry sets code_mode_only, as for most of Codex\'s models: MCP tools are deferred and reached from JavaScript in the exec tool.',
      modelApi: 'responses',
    },
    // No Chat Completions config: at 0.169.0-alpha.3 `wire_api = "chat"` fails config loading
    // ("no longer supported", openai/codex discussion 7782). Codex speaks the Responses API only.
  ],
  async version() {
    if (!existsSync(bin)) return { missing: `${bin} not found; run npm install in probe/hosts/codex` };
    if (bin !== launcher) return binaryVersion('PROBE_CODEX_BIN', bin);
    const v = invoke(['--version']);
    const r = await runCommand(v.command, v.args, { timeoutMs: 30000 });
    const pkg = JSON.parse(readFileSync(resolve(hostDir, 'node_modules/@openai/codex/package.json'), 'utf8')) as { version: string };
    return { version: pkg.version, detail: r.stdout.trim() };
  },
  async run(ctx: RunContext): Promise<RunResult> {
    const home = ensureDir(resolve(ctx.tmpDir, 'codex-home'));
    const cwd = ensureDir(resolve(ctx.tmpDir, 'workspace'));
    const wireApi = ctx.config.name === 'chat-completions' ? 'chat' : 'responses';
    const server =
      ctx.transport === 'http'
        ? `url = ${tomlString(ctx.serverUrl as string)}`
        : `command = ${tomlString(ctx.serverCommand.command)}\nargs = [${ctx.serverCommand.args.map(tomlString).join(', ')}]`;
    const flagOn = ctx.config.name === 'mcp-2026-07-28' || ctx.config.name === 'mcp-2026-07-28-stdio-opt-in';
    const feature = flagOn ? 'mcp_2026_07_28' : ctx.config.name === 'mixed-output' ? 'mcp_direct_call_mixed_output' : undefined;
    const stdioOptIn = ctx.transport === 'stdio' && (ctx.config.name === 'mcp-2026-07-28-stdio-opt-in' || ctx.config.name === 'stdio-opt-in-no-flag');
    const config = [
      `model = ${tomlString(ctx.config.name.startsWith('model-') ? ctx.config.name.slice('model-'.length) : 'gpt-probe')}`,
      'model_provider = "probe"',
      'approval_policy = "never"',
      'sandbox_mode = "danger-full-access"',
      '',
      '[model_providers.probe]',
      'name = "probe"',
      `base_url = ${tomlString(`${ctx.mockUrl}/v1`)}`,
      'env_key = "PROBE_API_KEY"',
      `wire_api = "${wireApi}"`,
      '',
      '[mcp_servers.probe]',
      server,
      'startup_timeout_sec = 60',
      'tool_timeout_sec = 60',
      '',
      ...(stdioOptIn ? ['[mcp_servers.probe.env]', 'CODEX_MCP_PROTOCOL_VERSION = "2026-07-28"', ''] : []),
      ...(feature ? ['[features]', `${feature} = true`] : []),
      '',
    ].join('\n');
    writeFileSync(resolve(home, 'config.toml'), config);
    writeFileSync(resolve(ctx.runDir, 'client-config.toml'), config);

    const enable = feature ? ['--enable', feature] : [];
    const cmd = invoke(['exec', ...enable, '--skip-git-repo-check', '--ephemeral', '--json', '--dangerously-bypass-approvals-and-sandbox', '-C', slash(cwd), ctx.prompt]);
    const r = await runCommand(cmd.command, cmd.args, {
      cwd,
      env: { ...process.env, CODEX_HOME: home, PROBE_API_KEY: 'probe', NO_COLOR: '1' },
      timeoutMs: ctx.timeoutMs,
    });
    return { ...r, finalText: findFinalText(r.stdout) ?? findFinalText(r.stderr) };
  },
};

export default adapter;
