import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import Ajv2020 from 'ajv/dist/2020.js';
import addFormats from 'ajv-formats';
import { capabilityNodes, entryAt, extensionAliases } from './capabilities.js';

const read = path => JSON.parse(readFileSync(new URL('../../' + path, import.meta.url), 'utf8'));
const spec = read('data/spec-versions.json');
const aliases = extensionAliases(spec);
const ajv = new Ajv2020({ strict: false });
addFormats(ajv);
const valid = ajv.compile(read('schema/mcp-client-registry.schema.json'));
const client = { title: 'Example', url: 'https://example.org', protocolVersions: ['2025-11-25', '2026-07-28'] };
const check = fields => valid({ example: { ...client, ...fields } });

test('OAuth supports legacy flags and individually sourced verdicts', () => {
  const oauth = feature => check({ authentication: { oauth: { status: 'full', dynamicRegistration: feature } } });
  assert.ok(oauth(true));
  assert.ok(oauth(false));
  assert.ok(oauth({ status: 'untested' }));
  assert.ok(!oauth({ notes: 'No verdict' }));
  assert.ok(!oauth({ status: 'unknown' }));
  assert.ok(!oauth({ status: 'full', typo: true }));
});

test('App and protocol rows keep their own verdicts and reject unknown fields', () => {
  const ui = 'io.modelcontextprotocol/ui';
  const app = { status: 'full', visibility: { status: 'untested' }, resourceUri: { status: 'full' } };
  const protocol = { serverDiscover: { status: 'partial' } };
  const entry = { ...client, extensions: { [ui]: app }, protocol,
    byProtocolVersion: { '2025-11-25': { protocol: { serverDiscover: { status: 'untested' } } } } };
  assert.ok(check(entry), JSON.stringify(valid.errors));
  const rows = v => Object.fromEntries(capabilityNodes(entryAt(entry, v).entry, aliases).map(({ id, node }) => [id, node.status]));
  assert.equal(rows('2026-07-28')['apps.visibility'], 'untested');
  assert.equal(rows('2026-07-28')['apps.resourceUri'], 'full');
  assert.equal(rows('2026-07-28')['protocol.serverDiscover'], 'partial');
  assert.equal(rows('2025-11-25')['protocol.serverDiscover'], 'untested');
  assert.ok(!check({ extensions: { [ui]: { ...app, misspelled: { status: 'full' } } } }));
  assert.ok(!check({ protocol: { discover: { status: 'untested' } } }));
});
