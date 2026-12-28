// Run with the pinned release installed in hosts/eve and a built probe.
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { freePort, runCommand, startService, killTree } from '../../dist/lib/hosts.js';

const here = fileURLToPath(new URL('.', import.meta.url));
const root = resolve(here, '../..');
const version = JSON.parse(readFileSync(resolve(root, 'hosts/eve/node_modules/eve/package.json'), 'utf8')).version;
const [config, dest] = process.argv.slice(2);
if (!['default', 'skills', 'skills-no-discovery'].includes(config) || !dest) throw new Error('Pass default, skills or skills-no-discovery and a new output directory');
const out = resolve(dest);
mkdirSync(out);
const logPath = resolve(out, 'server.log');
const server = await startService(process.execPath, [resolve(here, 'fixture.mjs'), resolve(out, 'wire.jsonl'), 'http'],
  /http:\/\/127\.0\.0\.1:\d+\/mcp/, { logPath });
let mock;
try {
  const port = await freePort();
  mock = await startService(process.execPath, [resolve(root, 'dist/mock-model/server.js'), '--port', String(port),
    '--capture', out, '--tool', 'release-check', '--script', resolve(here, 'model.mjs')],
    /mock-model listening/, { logPath: resolve(out, 'mock.log') });
  const prompt = 'Find the release-check skill and load its staging checklist.';
  const client = await runCommand(process.execPath, [resolve(root, 'hosts/eve/agent.mjs')], {
    timeoutMs: 90000,
    env: { ...process.env, PROBE_PROMPT: prompt, PROBE_CONFIG: config, PROBE_APP_DIR: resolve(out, 'app'),
      PROBE_SERVER_URL: readFileSync(logPath, 'utf8').trim(), PROBE_MOCK_URL: 'http://127.0.0.1:' + port },
  });
  if (client.timedOut || client.exitCode !== 0 || !client.stdout.includes('PROBE_DONE')) {
    throw new Error('eve did not finish the turn. ' + client.stderr.slice(-1200));
  }
  writeFileSync(resolve(out, 'run.json'), JSON.stringify({
    client: 'eve', version, config, prompt, platform: process.platform, node: process.version,
    transport: 'http', model: 'local Chat Completions mock', date: new Date().toISOString(),
  }, null, 2) + '\n');
} finally {
  if (mock) killTree(mock);
  killTree(server);
}
