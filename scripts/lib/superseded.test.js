import { test } from 'node:test';
import assert from 'node:assert/strict';
import { compareVersions, splitSuperseded } from './superseded.js';

const row = (scenario, clientVersion, run = { transport: 'stdio', eraPolicy: 'both' }, config = 'default') => ({ scenario, clientVersion, run, config });

test('versions compare by number, and an unreleased build sorts before a release', () => {
  assert.ok(compareVersions('0.11.0', '0.9.2') > 0);
  assert.ok(compareVersions('0.0.0-82d8fc5', '2.4.5') < 0);
  assert.ok(compareVersions('0.23.0+689.ga9ff979', '1.0.8') < 0);
  assert.equal(compareVersions('2.6.7', '2.6.7'), 0);
});

test('a run repeated on a newer version is superseded, whatever the order', () => {
  const rows = [row('a', '2.6.7'), row('a', '2.4.5')];
  const { current, superseded } = splitSuperseded(rows);
  assert.deepEqual(current.map((r) => r.clientVersion), ['2.6.7']);
  assert.deepEqual(superseded.map((r) => r.clientVersion), ['2.4.5']);
});

test('a run the newer version did not repeat stays', () => {
  const http = { transport: 'http', eraPolicy: 'both' };
  const rows = [row('a', '1.0.0'), row('b', '2.0.0'), row('a', '2.0.0', http), row('a', '2.0.0', undefined, 'other')];
  assert.equal(splitSuperseded(rows).superseded.length, 0);
});

test('conformance runs at different spec versions are different runs', () => {
  const at = (specVersion) => ({ transport: 'http', specVersion });
  assert.equal(splitSuperseded([row('c', '1.0.0', at('2025-11-25')), row('c', '2.0.0', at('2026-07-28'))]).superseded.length, 0);
});
