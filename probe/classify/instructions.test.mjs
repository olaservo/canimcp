import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { classifyInstructions, instructionsVerdict } from '../dist/classify/instructions.js';
import { serverInstructions, STEP } from '../dist/fixtures/instructions.js';

const long = serverInstructions('long', 'server/discover');
const ask = (method) => ({ dir: 'in', message: { jsonrpc: '2.0', id: 1, method } });
const discover = [ask('server/discover'), { dir: 'out', message: { jsonrpc: '2.0', id: 1, result: { supportedVersions: ['2026-07-28'], instructions: long } } }];

function classify(wire, bodies, variant = 'long') {
  const dir = mkdtempSync(join(tmpdir(), 'canimcp-instr-'));
  try {
    writeFileSync(join(dir, 'wire.jsonl'), wire.map((l) => JSON.stringify(l)).join('\n'));
    writeFileSync(join(dir, 'model.jsonl'), bodies.map((body) => JSON.stringify({ kind: 'request', body })).join('\n'));
    return classifyInstructions(dir, variant);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

test('every line of the ladder starts at the offset its marker names', () => {
  for (const m of long.matchAll(/MARK_INSTR_DISC_(\d{5})/g)) assert.equal(m.index, Number(m[1]));
  assert.equal(long.lastIndexOf('MARK_INSTR_DISC_END'), 100 * STEP);
  assert.equal(serverInstructions('short', 'initialize').length < 250, true);
});

test('complete in the system message, with the framing before it', () => {
  const o = classify(discover, [{ messages: [{ role: 'system', content: `## probe\n${long}\ntail` }] }]);
  assert.deepEqual(o.sentIn, ['server/discover']);
  assert.equal(o.placements.length, 1);
  assert.equal(o.placements[0].where, 'system');
  assert.equal(o.placements[0].complete, true);
  assert.equal(o.placements[0].before, '## probe\n');
  assert.equal(o.placements[0].after, '\ntail');
});

test('indented lines still count as complete', () => {
  const o = classify(discover, [{ messages: [{ role: 'system', content: long.split('\n').map((l) => `    ${l}`).join('\n') }] }]);
  assert.equal(o.placements[0].complete, true);
});

test('a cut is located to within one step', () => {
  const o = classify(discover, [{ system: long.slice(0, 2048) }]);
  assert.equal(o.placements[0].lastMarkerAt, 2000);
  assert.equal(o.placements[0].complete, false);
  assert.match(instructionsVerdict(o), /cut after the marker at 2000/);
});

test('a text with its middle removed is not complete', () => {
  const o = classify(discover, [{ system: long.slice(0, 1000) + long.slice(-1000) }]);
  assert.equal(o.placements[0].complete, false);
});

test('Responses API: a namespace tool description and a tool search output', () => {
  const o = classify(discover, [
    { instructions: 'x', tools: [{ type: 'namespace', name: 'mcp__probe', description: long, tools: [] }], input: [] },
    { input: [{ type: 'tool_search_output', tools: [{ description: long.slice(0, 1000) }] }] },
  ]);
  assert.deepEqual(o.placements.map((p) => [p.where, p.complete, p.firstRequest]), [['tool-definition', true, 1], ['tool-result', false, 2]]);
});

test('sent and not forwarded, and never asked for', () => {
  assert.match(instructionsVerdict(classify(discover, [{ messages: [{ role: 'user', content: 'hi' }] }])), /did not reach the model/);
  const o = classify([], [{ messages: [] }]);
  assert.deepEqual(o.sentIn, []);
  assert.match(instructionsVerdict(o), /sent neither initialize nor server\/discover/);
  const refused = classify([{ dir: 'in', message: { id: 1, method: 'server/discover' } }, { dir: 'out', message: { id: 1, error: { code: -32022 } } }], [{ messages: [] }]);
  assert.match(instructionsVerdict(refused), /refused the client's server\/discover/);
});

test('the copy the client used is named', () => {
  const init = serverInstructions('long', 'initialize');
  const o = classify([...discover, ask('initialize'), { dir: 'out', message: { id: 2, result: { instructions: init } } }], [{ system: init }]);
  assert.deepEqual(o.sentIn, ['server/discover', 'initialize']);
  assert.equal(o.placements[0].source, 'initialize');
});

test('a removed middle is a gap, not a cut', () => {
  const o = classify(discover, [{ system: long.slice(0, 1000) + long.slice(-1000) }]);
  assert.equal(o.placements[0].gapAt, 1000);
  assert.match(instructionsVerdict(o), /text missing from the marker at 1000/);
});

test('two copies in one request are two placements, and a repeat in the next request is not a third', () => {
  const body = { tools: [{ description: long }, { description: long }] };
  assert.deepEqual(classify(discover, [body, body]).placements.map((p) => p.path), ['tools.0.description', 'tools.1.description']);
});

test('a deferred listing and a later search result are separate placements', () => {
  const first = { type: 'message', role: 'developer', content: [{ type: 'input_text', text: long.slice(0, 99) }] };
  const o = classify(discover, [{ input: [first] }, { input: [first, { type: 'tool_search_output', tools: [{ description: long }] }] }]);
  assert.deepEqual(o.placements.map((p) => [p.where, p.complete, p.firstRequest]), [['developer', false, 1], ['tool-result', true, 2]]);
  assert.match(instructionsVerdict(o), /developer message, cut after the marker at 0; in a tool result, complete \(request 2\)/);
});
