// Claude Code through `claude -p`, with ANTHROPIC_BASE_URL at the mock and its home and
// config directory in the run's scratch folder. No model is named, so the run uses the one
// Claude Code picks for an API key, and with it the tool search default for that model.
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { runCommand, binaryVersion, ensureDir, findFinalText, type HostAdapter, type RunContext, type RunResult } from '../../lib/hosts.js';

const here = dirname(fileURLToPath(import.meta.url));
const hostDir = resolve(here, '../../../hosts/claude-code');
const platformPkg = `@anthropic-ai/claude-code-${process.platform}-${process.arch}`;
const bin = process.env.PROBE_CLAUDE_CODE_BIN ?? resolve(hostDir, 'node_modules', platformPkg, process.platform === 'win32' ? 'claude.exe' : 'claude');

const TOOL_SEARCH: Record<string, string> = { 'tool-search-off': 'false', 'tool-search-auto': 'auto', 'tool-search-auto-1': 'auto:1' };

const adapter: HostAdapter = {
  id: 'claude-code',
  title: 'Claude Code',
  mockScript: 'mock-script.js',
  withholdClientText: true,
  configs: [
    { name: 'default', kind: 'default', description: 'claude -p with an API key and no model named. ENABLE_TOOL_SEARCH is unset, so MCP tools are deferred.', modelApi: 'anthropic' },
    { name: 'tool-search-off', kind: 'setting', description: 'ENABLE_TOOL_SEARCH=false: every MCP tool is loaded up front.', modelApi: 'anthropic' },
    { name: 'tool-search-auto', kind: 'setting', description: 'ENABLE_TOOL_SEARCH=auto: MCP tools are deferred once their definitions reach 10% of the context window.', modelApi: 'anthropic' },
    { name: 'tool-search-auto-1', kind: 'setting', description: 'ENABLE_TOOL_SEARCH=auto:1: the same with the threshold at 1%, which falls between the two discovery scenarios.', modelApi: 'anthropic' },
  ],
  async version() {
    if (!existsSync(bin)) return { missing: `${bin} not found; run npm install in probe/hosts/claude-code` };
    if (process.env.PROBE_CLAUDE_CODE_BIN) return binaryVersion('PROBE_CLAUDE_CODE_BIN', bin);
    const pkg = JSON.parse(readFileSync(resolve(hostDir, 'node_modules/@anthropic-ai/claude-code/package.json'), 'utf8')) as { version: string };
    const r = await runCommand(bin, ['--version'], { timeoutMs: 30000 });
    return { version: pkg.version, detail: r.stdout.trim() || r.stderr.trim() };
  },
  async run(ctx: RunContext): Promise<RunResult> {
    const home = ensureDir(resolve(ctx.tmpDir, 'home'));
    const cwd = ensureDir(resolve(ctx.tmpDir, 'workspace'));
    const server = ctx.transport === 'http' ? { type: 'http', url: ctx.serverUrl } : { type: 'stdio', command: ctx.serverCommand.command, args: ctx.serverCommand.args };
    const mcp = { mcpServers: { probe: server } };
    const mcpPath = resolve(ctx.tmpDir, 'mcp.json');
    writeFileSync(mcpPath, JSON.stringify(mcp, null, 2));

    // Nothing of the operator's Claude Code session or account reaches the run.
    const env: NodeJS.ProcessEnv = Object.fromEntries(Object.entries(process.env).filter(([k]) => !/^(?:CLAUDE|ANTHROPIC|ENABLE_TOOL_SEARCH)/.test(k)));
    const settings: NodeJS.ProcessEnv = {
      CLAUDE_CODE_DISABLE_NONESSENTIAL_TRAFFIC: '1',
      ...(TOOL_SEARCH[ctx.config.name] ? { ENABLE_TOOL_SEARCH: TOOL_SEARCH[ctx.config.name] } : {}),
    };
    Object.assign(env, settings, {
      HOME: home,
      USERPROFILE: home,
      CLAUDE_CONFIG_DIR: ensureDir(resolve(home, '.claude')),
      ANTHROPIC_BASE_URL: ctx.mockUrl,
      ANTHROPIC_API_KEY: 'probe',
      NO_COLOR: '1',
    });
    writeFileSync(resolve(ctx.runDir, 'client-config.json'), JSON.stringify({ 'mcp.json': mcp, env: settings }, null, 2));

    const args = ['-p', ctx.prompt, '--mcp-config', mcpPath, '--strict-mcp-config', '--allowedTools', `mcp__probe__${ctx.fixture.tool}`, '--output-format', 'json'];
    const r = await runCommand(bin, args, { cwd, env, timeoutMs: ctx.timeoutMs });
    return { ...r, finalText: findFinalText(r.stdout) ?? findFinalText(r.stderr) };
  },
};

export default adapter;
