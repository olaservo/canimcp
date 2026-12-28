import test from 'node:test';
import assert from 'node:assert/strict';
import { buildCapabilityIndex, configRows } from './capability-index.js';
import { capabilityJson, capabilityPage } from './capability-pages.js';

const origin = 'https://example.test';
const revision = '2026-07-28';
const check = (id, status) => ({ id, status });
const conformance = (checks, status) => ({ tier: 'verified', source: 'modelcontextprotocol/conformance', at: revision, config: 'default', configKind: 'default', ...(status ? { status } : {}), run: { checks } });
const probe = (note, observation = {}) => ({ tier: 'verified', source: 'canimcp-probe', at: revision, config: 'default', configKind: 'default', note, observation });

test('a scenario whose only scored checks are warnings is counted as warned, not failed', () => {
  const [row] = configRows([
    conformance([check('a', 'WARNING')]),
    conformance([check('b', 'FAILURE'), check('c', 'WARNING')]),
    conformance([check('d', 'FAILURE')]),
    conformance([check('e', 'SUCCESS'), check('f', 'WARNING')]),
    conformance([check('g', 'SUCCESS'), check('h', 'FAILURE'), check('i', 'WARNING')], 'partial'),
    conformance([check('j', 'SUCCESS')], 'full'),
  ]);
  assert.deepEqual(row.byRevision[revision], { scenarios: 6, full: 1, partial: 1, absenceOnly: 1, warned: 1, failed: 2, checks: 10, checksPassed: 3, checksWarned: 4 });
});

test('a probe row counts the runs where only the mock named the tool', () => {
  const [row] = configRows([probe('a', { toolNamedBy: 'mock' }), probe('a', { toolNamedBy: 'client' }), probe('b')]);
  assert.equal(row.mockNamed, 1);
  assert.equal(configRows([probe('b')])[0].mockNamed, undefined);
});

test('overlays respect the negotiated revision and retain clients outside the registry', () => {
  const options = {
    clients: [['newer', { title: 'Newer', protocolVersions: [revision] }]],
    verified: [{ client: 'newer', capabilities: {} }, { client: 'extra', title: 'Extra', capabilities: {} }],
    observed: [{ clients: [{ id: 'alias', registryId: 'newer' }] }],
    notes: [], probeClients: {}, origin,
    spec: { protocolVersions: [{ version: revision, status: 'current' }], capabilities: {} },
  };
  const ids = (v) => buildCapabilityIndex({ ...options, revision: v }).subjects.map(s => s.id);
  assert.deepEqual(ids('2025-06-18'), ['extra']);
  assert.deepEqual(ids(revision), ['newer', 'extra']);
});

const definition = { definition: 'What it is.', kind: 'protocol', sources: ['spec'] };
const index = buildCapabilityIndex({
  clients: [], observed: [], notes: [], probeClients: {}, origin,
  spec: { protocolVersions: [{ version: revision, status: 'current' }], capabilities: {} },
  glossary: { definitions: { 'apps.visibility': definition, 'protocol.serverDiscover': definition }, sources: { spec: { title: 'Spec', url: 'https://example.test/spec' } } },
  verified: [{
    client: 'bridged', title: 'Bridged',
    capabilities: {
      'apps.visibility': { evidence: [probe('{…} structuredContent only (1x, as json); called through execute, the client did not name the tool to the model and the mock supplied the name', { toolNamedBy: 'mock' })] },
      'protocol.serverDiscover': { evidence: [conformance([check('a', 'WARNING')]), conformance([check('b', 'SUCCESS'), check('c', 'WARNING')], 'partial')] },
    },
  }],
});
const page = (id) => capabilityPage(index.capabilities.find((c) => c.id === id), index, { origin, noteTitles: {} });

test('the conformance table shows warned scenarios and warned checks', () => {
  assert.match(page('protocol.serverDiscover'), /\| `2026-07-28` \| 1 partial, 1 warned \| 1 of 3, 2 warned \|/);
  assert.doesNotMatch(page('protocol.serverDiscover'), /\d failed/);
  const cap = index.capabilities.find((c) => c.id === 'protocol.serverDiscover');
  assert.equal(capabilityJson(cap, index, { origin }).clients[0].verified.configs[0].byRevision[revision].warned, 1);
});

test('a mock-named call on the apps.visibility page is not presented as the client offering the tool', () => {
  assert.match(page('apps.visibility'), /Bridged `default`: in the runs whose verdict says the mock supplied the name, no model request named the fixture tool\./);
  assert.match(page('apps.visibility'), /They do not show the client offering the app-only tool to the model\./);
  assert.doesNotMatch(page('protocol.serverDiscover'), /the mock supplied the name/);
});
