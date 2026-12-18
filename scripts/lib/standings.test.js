import test from 'node:test';
import assert from 'node:assert/strict';
import { buildStandings } from './standings.js';

test('ties share rank, and unknowns, opt-ins and ineligible rows earn no points', () => {
  const revision = '2026-07-28';
  const subjects = ['a', 'b', 'c', 'probe'].map((id) => ({ id, title: id, registry: id !== 'probe', revision }));
  const row = (id, definitionKind, statuses, lifecycle) => ({
    id, definitionKind, lifecycle, subjects: Object.fromEntries(Object.entries(statuses).map(([key, status]) => [key, { status }])),
  });
  const standings = buildStandings({ revision, subjects, capabilities: [
    row('tools', 'protocol', { a: 'full', b: 'partial', c: 'opt-in' }),
    row('apps', 'extension', { a: 'untested', b: 'full', c: 'unsupported' }),
    row('resources', 'protocol', { b: undefined }),
    row('vendor', 'vendor', { c: 'full' }),
    row('bonus', 'client-behavior', { c: 'full' }),
    row('historical', 'historical', { c: 'full' }),
    row('removed', 'protocol', { c: 'full' }, { removedIn: revision }),
    row('future', 'protocol', { c: 'full' }, { introducedIn: '2027-01-01' }),
  ] });
  assert.deepEqual(standings.eligibleCapabilities, ['tools', 'apps', 'resources']);
  assert.deepEqual(standings.clients.map((c) => [c.id, c.rank, c.fullCapabilities]),
    [['a', 1, ['tools']], ['b', 1, ['apps']], ['c', 3, []]]);
  assert.deepEqual(standings.clients[2].counts, { full: 0, partial: 0, 'opt-in': 1, unsupported: 1, unknown: 1 });
  assert.deepEqual(standings.clients.map((c) => c.counts.unknown), [2, 1, 1]);
});
