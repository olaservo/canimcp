import test from 'node:test';
import assert from 'node:assert/strict';
import { capabilityPagePath, compareTargets, resolveCapability, resolveName, singleAnswer } from './lookups.js';

test('resolve a named capability and ask which client when the surface is ambiguous', () => {
  const hit = { id: 'elicitation.url' };
  assert.equal(resolveCapability('URL elicitation', { capabilities: [hit] }), hit);
  const choices = [{ id: 'claude-ai', title: 'Claude.ai' }, { id: 'claude-code', title: 'Claude Code' }];
  assert.match(resolveName('Claude', choices, 'client').error, /claude-ai, claude-code/);
  assert.equal(resolveName('Claude Code', choices, 'client'), choices[1]);
});

test('child answers retain the parent condition, disagreement, and relevant citations', () => {
  const nodes = [
    { id: 'elicitation', node: { notes: 'Requires an active tool call.', research: ['relevant'], evidence: [
      { tier: 'read', source: 'upstream', commit: '123abc' },
      { tier: 'declared', source: 'prior inventory', status: 'unsupported', at: '2025-03-26' },
    ] } },
    { id: 'elicitation.url', node: { status: 'full', notes: 'Declares form only.' } },
  ];
  const related = { id: 'relevant', clients: ['example', 'peer'], capabilities: ['elicitation'], status: 'current', summary: 'Confirmed on the wire.' };
  const research = [related, { ...related, id: 'peer-only', summary: 'A different host.' },
    { ...related, id: 'outdated', clients: ['example'], specVersions: ['2024-11-05'] }];
  const answer = singleAnswer(nodes, { id: 'elicitation.url', page: '/feature' }, 'example', '2026-07-28', research, 'abcd', 'https://example.org');
  assert.equal(answer.status, 'full');
  assert.equal(answer.inheritsFrom, 'elicitation');
  assert.equal(answer.context[0].notes, nodes[0].node.notes);
  assert.equal(answer.evidence[1].status, 'unsupported');
  assert.deepEqual(answer.research.map((n) => n.page), ['https://example.org/blob/abcd/research/relevant.md']);
});

test('a target checklist joins the negotiated rows and keeps evidence gaps distinct', () => {
  const revision = '2025-11-25';
  const host = { id: 'host', registry: true, protocolVersions: [revision, '2026-07-28'] };
  const later = { id: 'later', registry: true, protocolVersions: ['2026-07-28'] };
  const observed = { id: 'wire-only', registry: false };
  const row = { id: 'host', status: 'full', tiers: ['read'], disagreements: [] };
  const primary = { capability: 'tools', clients: [row], page: '/tools', byRevision: { [revision]: [{ ...row, status: 'partial' }] } };
  const second = { capability: 'tasks', lifecycle: { introducedIn: '2026-07-28' }, clients: [{ id: 'wire-only', tiers: ['observed'] }], page: '/tasks' };
  const gap = { capability: 'resources', clients: [], page: '/resources' };
  const result = compareTargets([primary, second, gap], [host, later, observed], revision, { host, later }, {});
  assert.equal(result[0].status, 'partial');
  assert.equal(result[0].requirements.tasks.coverage, 'predates-feature');
  assert.equal(result[0].requirements.resources.coverage, 'not-recorded');
  assert.equal(result[1].coverage, 'no-common-revision');
  assert.equal(result[2].requirements.tasks.coverage, 'evidence-only');
});

test('a capability id in a page path maps to its slug page, keeping .md', () => {
  const capabilities = [
    { id: 'tools', slug: 'tools' },
    { id: 'tools.result.structuredContent', slug: 'tools-result-structuredContent' },
    { id: 'extensions.io.modelcontextprotocol/ui', slug: 'extensions-io-modelcontextprotocol-ui' },
  ];
  const at = (path) => capabilityPagePath(path, capabilities);
  assert.equal(at('/capabilities/tools.result.structuredContent'), '/capabilities/tools-result-structuredContent');
  assert.equal(at('/capabilities/tools.result.structuredContent.md'), '/capabilities/tools-result-structuredContent.md');
  assert.equal(at('/capabilities/tools.result.structuredContent.html'), '/capabilities/tools-result-structuredContent');
  assert.equal(at('/capabilities/extensions.io.modelcontextprotocol/ui.md'), '/capabilities/extensions-io-modelcontextprotocol-ui.md');
  assert.equal(at('/capabilities/extensions.io.modelcontextprotocol%2Fui'), '/capabilities/extensions-io-modelcontextprotocol-ui');
  for (const path of ['/capabilities/tools', '/capabilities/tools-result-structuredContent', '/capabilities/llms.txt', '/capabilities/no.such.id', '/clients/tools.result', '/capabilities/%E0%A4%A']) {
    assert.equal(at(path), null);
  }
});
