// A PROBE_*_BIN override must report the version of the binary it names, not
// the npm install's. Run after `npm run build`: the adapters come from dist/.
import assert from 'node:assert/strict';
import test from 'node:test';
import { binaryVersion, versionIn } from '../dist/lib/hosts.js';

test('a version is read out of a --version line', () => {
  assert.equal(versionIn('codex-cli 0.174.0-alpha.7\n'), '0.174.0-alpha.7');
  assert.equal(versionIn('opencode v0.0.0-82d8fc5'), '0.0.0-82d8fc5');
  assert.equal(versionIn('1.8.0\r\n'), '1.8.0');
  assert.equal(versionIn('Hermes Agent v0.23.0+689.ga9ff979 (2026.11.1)'), '0.23.0+689.ga9ff979');
  assert.equal(versionIn('usage: tool [options]'), undefined);
  assert.equal(versionIn(''), undefined);
});

test('a binary that prints no version is reported, not given the npm version', async () => {
  const r = await binaryVersion('PROBE_X_BIN', 'canimcp-no-such-binary');
  assert.match(r.missing, /^PROBE_X_BIN=canimcp-no-such-binary printed no version for --version/);
});

// node stands in for the client: its --version is not any client's npm version.
for (const [client, variable] of [['codex', 'PROBE_CODEX_BIN'], ['pi', 'PROBE_PI_BIN'], ['opencode', 'PROBE_OPENCODE_BIN'], ['cline', 'PROBE_CLINE_BIN']]) {
  test(`${client}: ${variable} reports the version of the binary it names`, async () => {
    process.env[variable] = process.execPath;
    const { default: adapter } = await import(`../dist/hosts/${client}/adapter.js`);
    assert.deepEqual(await adapter.version(), { version: process.versions.node, detail: process.version });
  });
}
