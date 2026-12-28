// libfx's createMcpAdapter over the official TypeScript client, driven by
// createFxAgent on a custom Chat Completions provider. Needs the libfx package
// installed in this directory; Linux and macOS only.
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { existsSync, readFileSync } from 'node:fs';
import { runCommand, ensureDir, findFinalText, type HostAdapter, type RunContext, type RunResult } from '../../lib/hosts.js';

const here = dirname(fileURLToPath(import.meta.url));
const hostDir = resolve(here, '../../../hosts/libfx');

const adapter: HostAdapter = {
  id: 'libfx',
  title: 'libfx (fx JavaScript adapter)',
  platforms: ['linux', 'darwin'],
  configs: [{ name: 'default', kind: 'default', description: 'createMcpAdapter(client) tools on createFxAgent with a custom provider.', modelApi: 'chat' }],
  async version() {
    const p = resolve(hostDir, 'node_modules/libfx/package.json');
    if (!existsSync(p)) return { missing: 'run npm install in probe/hosts/libfx' };
    const pkg = JSON.parse(readFileSync(p, 'utf8')) as { version: string };
    const sdk = JSON.parse(readFileSync(resolve(hostDir, 'node_modules/@modelcontextprotocol/client/package.json'), 'utf8')) as { version: string };
    return { version: pkg.version, detail: `npm libfx with @modelcontextprotocol/client ${sdk.version}` };
  },
  async run(ctx: RunContext): Promise<RunResult> {
    const cwd = ensureDir(resolve(ctx.tmpDir, 'workspace'));
    const env = {
      ...process.env,
      PROBE_MOCK_URL: ctx.mockUrl.replace('127.0.0.1', 'localhost'),
      PROBE_PROMPT: ctx.prompt,
      PROBE_SERVER_URL: ctx.serverUrl ?? '',
      PROBE_SERVER_COMMAND: JSON.stringify(ctx.serverCommand),
    };
    const r = await runCommand(process.execPath, [resolve(hostDir, 'agent.mjs')], { cwd, env, timeoutMs: ctx.timeoutMs });
    return { ...r, finalText: findFinalText(r.stdout) ?? findFinalText(r.stderr) };
  },
};

export default adapter;
