// A control host for the conformance bridge (conformance/bridge/host-bridge.mjs):
// the official TypeScript SDK client with a minimal agent loop on the mock model
// (host.ts). Compared with the SDK's own everything-client on the same scenarios,
// a check that differs beyond the handlers this host leaves out (elicitation,
// MRTR input, auth) points at the bridge or the mock model. Not a registry client.
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readFileSync } from 'node:fs';
import { runCommand, type HostAdapter, type RunContext, type RunResult } from '../../lib/hosts.js';

const here = dirname(fileURLToPath(import.meta.url));

const adapter: HostAdapter = {
  id: 'sdk-host',
  title: 'TypeScript SDK host (bridge control)',
  configs: [
    { name: 'auto', kind: 'harness', description: 'versionNegotiation mode auto: server/discover first, initialize fallback.', modelApi: 'chat' },
    { name: 'legacy', kind: 'harness', description: 'versionNegotiation mode legacy: the initialize handshake only.', modelApi: 'chat' },
  ],
  async version() {
    const pkg = JSON.parse(readFileSync(resolve(here, '../../../node_modules/@modelcontextprotocol/client/package.json'), 'utf8')) as { version: string };
    return { version: pkg.version };
  },
  async run(ctx: RunContext): Promise<RunResult> {
    const env = {
      ...process.env,
      PROBE_MOCK_URL: ctx.mockUrl,
      PROBE_PROMPT: ctx.prompt,
      PROBE_NEGOTIATION: ctx.config.name,
      PROBE_SERVER_URL: ctx.serverUrl ?? '',
      PROBE_SERVER_COMMAND: JSON.stringify(ctx.serverCommand),
    };
    const r = await runCommand(process.execPath, [resolve(here, 'host.js')], { env, timeoutMs: ctx.timeoutMs, cwd: ctx.tmpDir });
    return { ...r, finalText: r.stdout.trim().split('\n').pop() };
  },
};
export default adapter;
