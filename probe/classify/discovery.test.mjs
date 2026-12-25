import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { classifyDiscovery, discoveryVerdict } from '../dist/classify/discovery.js';
import { extraTools } from '../dist/fixtures/discovery.js';

const fixture = { name: 'probe_summary_and_data', description: 'x', inputSchema: { type: 'object' } };

function run(variant, bodies, called = true) {
  const dir = mkdtempSync(join(tmpdir(), 'discovery-'));
  try {
    const wire = [{ dir: 'out', message: { jsonrpc: '2.0', id: 1, result: { tools: [...extraTools(variant), fixture] } } }];
    if (called) wire.push({ dir: 'in', message: { jsonrpc: '2.0', id: 2, method: 'tools/call', params: { name: fixture.name } } });
    writeFileSync(join(dir, 'wire.jsonl'), wire.map((l) => JSON.stringify(l)).join('\n'));
    writeFileSync(join(dir, 'model.jsonl'), bodies.map((body) => JSON.stringify({ kind: 'request', offeredTools: (body.tools ?? []).map((t) => t.function.name), body })).join('\n'));
    return classifyDiscovery(dir, variant);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}
const chat = (tools) => tools.map((t) => ({ type: 'function', function: { name: t.name, description: t.description, parameters: t.inputSchema } }));

test('all tools declared: every part is in the tool definitions', () => {
  const o = run('small', [{ messages: [{ role: 'user', content: 'hi' }], tools: chat([...extraTools('small'), fixture]) }]);
  assert.equal(o.requests[0].declared, 8);
  assert.deepEqual(o.requests[0].places, [{ where: 'tool-definition', names: 8, descriptions: 8, schemas: 8 }]);
  assert.deepEqual(o.requests[0].otherTools, [fixture.name]);
  assert.equal(o.toolCalled, true);
});

test('names listed in the system prompt are not declared tools', () => {
  const names = extraTools('large').map((t) => t.name).join('\n');
  const o = run('large', [{ messages: [{ role: 'system', content: names }], tools: chat([{ name: 'tool_search', description: 'find tools' }]) }], false);
  assert.equal(o.requests[0].declared, 0);
  assert.deepEqual(o.requests[0].places, [{ where: 'system', names: 100, descriptions: 0, schemas: 0 }]);
  assert.match(discoveryVerdict(o), /0 of 100 extra tools declared; the system prompt has 100 names, 0 descriptions, 0 schemas \| fixture tool not called/);
});

test('a listing inside another tool\'s description is in the tool definitions and not declared', () => {
  const names = extraTools('small').map((t) => t.name).join(', ');
  const o = run('small', [{ messages: [], tools: chat([{ name: 'tool_search', description: `Tools: ${names}` }]) }]);
  assert.equal(o.requests[0].declared, 0);
  assert.deepEqual(o.requests[0].places, [{ where: 'tool-definition', names: 8, descriptions: 0, schemas: 0 }]);
});

test('a request that is not a model turn is not counted', () => {
  const o = run('small', [{}, { model: 'gpt-probe' }, { messages: [], tools: chat(extraTools('small')) }]);
  assert.equal(o.requests.length, 1);
  assert.equal(o.requests[0].declared, 8);
});

test('small is under 8,192 bytes of definitions and large is over', () => {
  assert.ok(JSON.stringify([...extraTools('small'), fixture]).length < 8192);
  assert.ok(JSON.stringify(extraTools('large')).length > 8192);
});
