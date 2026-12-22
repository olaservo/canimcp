// Regression tests for the classifiers, on small hand-written captures and on
// a few saved ones. Run after `npm run build`: they import from dist/.
import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { classify, verdict } from '../dist/classify/classify.js';
import { classifyNegotiation, negotiationVerdict } from '../dist/classify/negotiation.js';
import { captureGaps } from '../dist/classify/guard.js';
import { fixtureById, MARK } from '../dist/fixtures/tool-results.js';

const scratch = mkdtempSync(join(tmpdir(), 'canimcp-classify-'));
let n = 0;
function run(wire, model) {
  const dir = join(scratch, String(n++));
  mkdirSync(dir);
  writeFileSync(join(dir, 'wire.jsonl'), wire.map((x) => JSON.stringify(x)).join('\n'));
  writeFileSync(join(dir, 'model.jsonl'), model.map((x) => JSON.stringify(x)).join('\n'));
  return dir;
}

const fx = fixtureById('summary_and_data');
const rpc = (dir, message) => ({ dir, message });
const init = [
  rpc('in', { jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2025-11-25' } }),
  rpc('out', { jsonrpc: '2.0', id: 1, result: { protocolVersion: '2025-11-25' } }),
];
const call = (fixture = fx, id = 2) => [
  rpc('in', { jsonrpc: '2.0', id, method: 'tools/call', params: { name: fixture.tool, arguments: {} } }),
  rpc('out', { jsonrpc: '2.0', id, result: fixture.result }),
];
const req = (seq, toolResults, offeredTools = [fx.tool], body = {}) => ({ kind: 'request', seq, api: 'chat', offeredTools, toolResults, body });
const dec = (seq, tool = fx.tool, callId = `call_probe_${seq}`, args = {}) => ({ kind: 'decision', seq, decision: { type: 'call', tool, callId, args } });
const result = (callId, payload) => ({ callId, payload, path: 'messages[1].content' });

test('a later request with an unrelated tool result does not replace the fixture result', () => {
  const o = classify(run([...init, ...call()], [req(1, []), dec(1), req(2, [result('call_probe_1', JSON.stringify(fx.result.structuredContent))]), req(3, [result('toolu_other', '[tool output omitted]')])]), fx.id, 'sdk');
  assert.equal(verdict(o), '{…} structuredContent only (1x, as json)');
  assert.equal(o.uncorrelated, undefined);
});

test('tool results that carry no fixture call id give an inconclusive verdict', () => {
  const o = classify(run([...init, ...call()], [req(1, []), dec(1), req(2, [result('toolu_other', `x ${MARK.content}`)])]), fx.id, 'sdk');
  assert.equal(o.uncorrelated, true);
  assert.equal(o.resultSentToModel, false);
  assert.equal(o.payloadExcerpt, undefined);
  assert.deepEqual(o.markers, []);
  assert.match(verdict(o), /^inconclusive: /);
});

test('warm-up results are not classified when the fixture tool was never offered', () => {
  const o = classify(run(init, [req(1, [], ['list_mcp_resources']), dec(1, 'list_mcp_resources', 'call_probe_warmup_1'), req(2, [result('call_probe_warmup_1', '{"resources":[]}')], ['list_mcp_resources'])]), fx.id, 'sdk');
  assert.equal(verdict(o), 'tool not offered to the model');
  assert.equal(o.resultSentToModel, false);
  assert.equal(o.payloadExcerpt, undefined);
  assert.equal(o.uncorrelated, undefined);
});

test('a batched tools/call is paired with its reply', () => {
  const [inbound, outbound] = call();
  const o = classify(run([...init, rpc('in', [inbound.message]), rpc('out', [outbound.message])], [req(1, []), dec(1), req(2, [result('call_probe_1', `x ${MARK.content}`)])]), fx.id, 'sdk');
  assert.equal(o.toolCalled, true);
  assert.equal(o.sentUnchanged, true);
});

test('a tools/list reply that reuses the id of an earlier tools/call is not the sent result', () => {
  const second = [rpc('in', { jsonrpc: '2.0', id: 2, method: 'tools/list' }), rpc('out', { jsonrpc: '2.0', id: 2, result: { tools: [{ name: fx.tool }] } })];
  const o = classify(run([...init, ...call(), ...init, ...second], [req(1, []), dec(1), req(2, [result('call_probe_1', fx.result.content[0].text)])]), fx.id, 'sdk');
  assert.equal(o.sentUnchanged, true);
  assert.deepEqual(o.notes, []);
});

test('a closing call that quotes the fixture tool name is not an indirect route', () => {
  const app = fixtureById('app_only');
  const model = [req(1, [], ['read_files', 'submit_and_exit']), dec(1, 'submit_and_exit', 'call_probe_submit_1', { summary: `PROBE_TOOL_NOT_OFFERED: no tool matching ${app.tool} among 2 tools.` })];
  const o = classify(run(init, model), app.id, 'sdk');
  assert.equal(o.toolOffered, false);
  assert.equal(verdict(o), 'tool not offered to the model');
});

test('a search call that names the fixture tool is not classified with the fixture result', () => {
  const model = [
    req(1, [], ['tool_search']),
    dec(1, 'tool_search', 'call_probe_search_1', { query: fx.tool }),
    req(2, [result('call_probe_search_1', 'Loaded 1 tool.')]),
    dec(2, `mcp__probe__${fx.tool}`, 'call_probe_fixture_2'),
    req(3, [result('call_probe_search_1', 'Loaded 1 tool.'), result('call_probe_fixture_2', fx.result.content[0].text)]),
  ];
  const o = classify(run([...init, ...call()], model), fx.id, 'sdk', undefined, ['codemode']);
  assert.equal(o.payloadExcerpt, fx.result.content[0].text);
  assert.deepEqual(o.notes, []);
});

test('a call through a declared bridge tool is an indirect route', () => {
  const model = [req(1, [], ['execute']), dec(1, 'execute', 'call_probe_execute_1', { code: `return await tools.probe.${fx.tool}({});` }), req(2, [result('call_probe_execute_1', fx.result.content[0].text)], ['execute'])];
  const dir = run([...init, ...call()], model);
  const o = classify(dir, fx.id, 'sdk', undefined, ['execute']);
  assert.equal(o.offeredAs, `execute (indirect: ${fx.tool})`);
  assert.equal(verdict(o), '[…] content only (1x, as text)');
  // The same capture with no declared bridge falls back to the renamed reading, and never to "indirect".
  assert.equal(classify(dir, fx.id, 'sdk').offeredAs, 'execute (renamed)');
});

test('a bridge that searches first: the call the script marks is the fixture call', () => {
  const model = [
    req(1, [], ['toolbox']),
    dec(1, 'toolbox', 'call_probe_1', { search: fx.tool }),
    req(2, [result('call_probe_1', `found probe__${fx.tool}`)], ['toolbox']),
    dec(2, 'toolbox', 'call_probe_fixture_2', { run: `probe__${fx.tool}`, arguments: {} }),
    req(3, [result('call_probe_1', `found probe__${fx.tool}`), result('call_probe_fixture_2', fx.result.content[0].text)], ['toolbox']),
  ];
  const o = classify(run([...init, ...call()], model), fx.id, 'sdk', undefined, ['toolbox']);
  assert.equal(o.payloadExcerpt, fx.result.content[0].text);
});

test('a bridge call that reached the server with no result back was offered and called', () => {
  const scs = fixtureById('sc_string');
  const model = [req(1, [], ['js_eval']), dec(1, 'js_eval', 'call_probe_1', { code: 'await tools.probeProbeScString({})' })];
  const o = classify(run([...init, ...call(scs, 4)], model), scs.id, 'raw');
  assert.equal(o.toolOffered, true);
  assert.equal(o.offeredAs, 'js_eval (renamed)');
  assert.equal(o.toolCalled, true);
  assert.equal(verdict(o), 'result never sent to the model');
});

test('the image marker in a text field elsewhere in the request is text, not an image part', () => {
  const img = fixtureById('with_image');
  const text = img.result.content[0].text;
  const model = (body) => [req(1, [], [img.tool]), dec(1, img.tool), req(2, [result('call_probe_1', text)], [img.tool], body)];
  const asText = { messages: [{ role: 'tool', content: text }, { role: 'user', content: `debug dump: ${MARK.image}` }] };
  assert.equal(classify(run([...init, ...call(img)], model(asText)), img.id, 'sdk').image, 'base64-text');
  const asPart = { messages: [{ role: 'tool', content: text }, { role: 'user', content: [{ type: 'image_url', image_url: { url: `data:image/png;base64,${MARK.image}` } }] }] };
  assert.equal(classify(run([...init, ...call(img)], model(asPart)), img.id, 'sdk').image, 'image-part');
  assert.equal(classify(run([...init, ...call(img)], model({ messages: [{ role: 'tool', content: text }] })), img.id, 'sdk').image, 'absent');
});

test('an initialize reply the client never acted on is not a negotiated revision', () => {
  const wire = [
    rpc('in', { jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2025-11-25' } }),
    rpc('out', { jsonrpc: '2.0', id: 1, result: { protocolVersion: '2026-07-28' } }),
  ];
  const dropped = classifyNegotiation(run(wire, []), '2026-07-28');
  assert.equal(dropped.negotiatedRevision, undefined);
  assert.deepEqual(dropped.handshake[1], { dir: 'out', method: 'initialize', version: '2026-07-28' });
  assert.equal(negotiationVerdict(dropped), 'initialize at 2025-11-25 → 2026-07-28; client sent nothing further');
  const went = classifyNegotiation(run([...wire, rpc('in', { jsonrpc: '2.0', method: 'notifications/initialized' })], []), '2026-07-28');
  assert.equal(went.negotiatedRevision, '2026-07-28');
});

test('captures with no client message or no model request are refused', () => {
  assert.deepEqual(captureGaps(run([], []), false), ['the client sent the fixture server nothing', 'no model request was captured']);
  assert.deepEqual(captureGaps(run(init, []), false), ['no model request was captured']);
  assert.deepEqual(captureGaps(run([], [req(1, [])]), false), ['the client sent the fixture server nothing']);
  assert.deepEqual(captureGaps(run(init, [req(1, [])]), false), []);
  // A refused client may never ask the model, and the negotiation family reads the wire only.
  assert.deepEqual(captureGaps(run(init, []), true), []);
  // Hosts without a model write host-result.json.
  const host = run(init, []);
  writeFileSync(join(host, 'host-result.json'), '{}');
  assert.deepEqual(captureGaps(host, false), []);
});

// Saved captures of ordinary direct-tool runs: the classifier must give the record that is committed.
const runs = fileURLToPath(new URL('../runs/', import.meta.url));
const saved = [
  'strands@1.64.0+mcp-2.3.0/default/both-stdio/tools.result.summary_and_data',
  'agent-framework@1.25.0/default/both-http/tools.result.mirror',
  'codex@0.174.0-alpha.7/default/both-stdio/tools.result.with_image',
  'goose@1.62.0/anthropic/both-stdio/tools.result.structured_only',
  'mastra@mcp-2.9.0-alpha.1+core-1.83.0-alpha.1/default/both-stdio/tools.result.schema_mismatch',
  'fast-agent@0.10.53/default/both-http/protocol.initializeHandshake.echo',
];
for (const path of saved) {
  test(`saved capture classifies as recorded: ${path}`, () => {
    const dir = join(runs, path);
    const { evidence } = JSON.parse(readFileSync(join(dir, 'record.json'), 'utf8'));
    const was = evidence.observation;
    const now = was.type === 'protocol.negotiation' ? classifyNegotiation(dir, was.forcedReply) : classify(dir, was.fixture, was.serverMode, was.finalText);
    // Through JSON, as the runner writes it, so absent and undefined fields compare equal.
    assert.deepEqual(JSON.parse(JSON.stringify(now)), was);
    assert.equal(now.type === 'protocol.negotiation' ? negotiationVerdict(now) : verdict(now), evidence.note);
    assert.equal(now.negotiatedRevision, evidence.at);
  });
}
