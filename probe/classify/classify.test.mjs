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
import { probePrompt } from '../dist/lib/hosts.js';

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
  assert.equal(verdict(o), '[…] content only (1x, as text); called through execute, the client did not name the tool to the model and the mock supplied the name');
  // The same capture with no declared bridge falls back to the renamed reading, and never to "indirect".
  assert.equal(classify(dir, fx.id, 'sdk').offeredAs, 'execute (renamed)');
});

test('an indirect route says whether the client named the tool or only the mock did', () => {
  const app = fixtureById('app_only');
  const prompt = { role: 'user', content: probePrompt(app.tool) };
  const through = (system) => {
    const body = { messages: [{ role: 'system', content: system }, prompt] };
    const model = [req(1, [], ['execute'], body), dec(1, 'execute', 'call_probe_execute_1', { code: `return await tools.probe.${app.tool}({});` }), req(2, [result('call_probe_execute_1', JSON.stringify(app.result.structuredContent))], ['execute'], body)];
    return classify(run([...init, ...call(app)], model), app.id, 'sdk', undefined, ['execute']);
  };
  // The prompt names the tool in every run, and the second request echoes the mock's own call.
  const unlisted = through('- probe (1 tool, none shown)');
  assert.equal(unlisted.toolOffered, true);
  assert.equal(unlisted.toolNamedBy, 'mock');
  assert.equal(verdict(unlisted), '{…} structuredContent only (1x, as json); called through execute, the client did not name the tool to the model and the mock supplied the name');
  const listed = through(`- probe (1 tool)\n  - tools.probe.${app.tool}(): Promise<unknown>`);
  assert.equal(listed.toolNamedBy, 'client');
  assert.equal(verdict(listed), '{…} structuredContent only (1x, as json); called through execute, the client named the tool to the model outside the tool list');
  // deepagents lists the tool in camel case and the mock calls it under that name.
  const camel = [req(1, [], ['js_eval'], { messages: [{ role: 'system', content: 'tools.probeProbeAppOnly(input): Promise<unknown>' }, prompt] }), dec(1, 'js_eval', 'call_probe_1', { code: 'await tools.probeProbeAppOnly({})' })];
  assert.equal(classify(run([...init, ...call(app)], camel), app.id, 'sdk').toolNamedBy, 'client');
  // A tool in the tool list is not an indirect route.
  assert.equal(classify(run([...init, ...call()], [req(1, []), dec(1), req(2, [result('call_probe_1', fx.result.content[0].text)])]), fx.id, 'sdk').toolNamedBy, undefined);
});

const customExec = (seq, callId) => ({
  kind: 'decision', seq,
  decision: { type: 'item', callId, item: { type: 'custom_tool_call', name: 'exec', input: fx.tool } },
});

test('Responses exec matches the fixture id without counting its earlier search result', () => {
  const search = result('call_probe_search_1', MARK.content);
  const dir = run([...init, ...call()], [
    req(1, [], ['exec']), customExec(1, search.callId),
    req(2, [search], ['exec'], { found: fx.tool }), customExec(2, 'call_probe_fixture_2'),
    req(3, [search, result('call_probe_fixture_2', MARK.sc)], ['exec']),
  ]);
  const o = classify(dir, fx.id, 'sdk', undefined, ['exec']);
  assert.equal(o.resultSentToModel, true);
  assert.equal(o.toolNamedBy, 'client');
  assert.equal(o.payloadExcerpt, MARK.sc);
  assert.equal(classify(dir, fx.id, 'sdk').resultSentToModel, false);
});

test('a search or a failed custom call with no wire call cannot supply a fixture result', () => {
  for (const [wire, id] of [[init, 'call_probe_fixture_2'], [[...init, ...call()], 'call_probe_search_1']]) {
    const dir = run(wire, [req(1, [], ['exec']), customExec(1, id), req(2, [result(id, MARK.sc)], ['exec'])]);
    const o = classify(dir, fx.id, 'sdk', undefined, ['exec']);
    assert.equal(o.resultSentToModel, false);
    assert.equal(o.toolOffered, false);
  }
});

test('a custom fixture id cannot turn an unrelated wire call into a result', () => {
  const dir = run([...init, ...call(fixtureById('mirror'))], [
    req(1, [], ['exec']), customExec(1, 'call_probe_fixture_1'),
    req(2, [result('call_probe_fixture_1', MARK.sc)], ['exec']),
  ]);
  assert.equal(classify(dir, fx.id, 'sdk', undefined, ['exec']).resultSentToModel, false);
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
  assert.equal(verdict(o), 'result never sent to the model; called through js_eval, the client did not name the tool to the model and the mock supplied the name');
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

// One direct call of a fixture tool whose result reached the model as `payload`.
const reached = (fixture, payload, body) => classify(run([...init, ...call(fixture)], [req(1, [], [fixture.tool]), dec(1, fixture.tool), req(2, [result('call_probe_1', payload)], [fixture.tool], body)]), fixture.id, 'sdk');

test('the large verdict says whether the payload arrived whole and where it was cut', () => {
  const large = fixtureById('large');
  const text = large.result.content[0].text;
  const sc = JSON.stringify(large.result.structuredContent);
  assert.equal(verdict(reached(large, text)), '[…] content only (1x, as text); large result intact: 40996 bytes reached the model (the fixture\'s content text is 40996 bytes)');
  assert.equal(verdict(reached(large, `${text.slice(0, 2000)} [truncated]`)), '[…] content only (1x, as text); large result cut at the end: 2012 bytes reached the model (the fixture\'s content text is 40996 bytes)');
  assert.equal(verdict(reached(large, `${sc.slice(0, 3000)}...${sc.slice(-3000)}`)), '{…} structuredContent only (1x, as text); large result cut in the middle: 6003 bytes reached the model (the fixture\'s structuredContent is 58543 bytes)');
  // A wrapper around a whole field does not make it cut, and a missing field is not a cut.
  assert.match(verdict(reached(large, JSON.stringify(large.result))), /large result intact: 99599 bytes reached the model \(the fixture's content text is 40996 bytes, structuredContent is 58543 bytes\)$/);
  assert.match(verdict(reached(large, JSON.stringify({ result: { content: large.result.content }, truncated: true }))), /large result intact: /);
  assert.equal(verdict(reached(large, 'Host tool result exceeded the configured limit')), '"…" no marker reached the model; payload: "Host tool result exceeded the configured limit"');
});

test('a content prefix and the last structured issue do not make an intact field', () => {
  const large = fixtureById('large');
  const clipped = large.result.content[0].text.slice(0, -40) + ' ... ' + JSON.stringify(large.result.structuredContent).slice(-160);
  assert.match(verdict(reached(large, clipped)), /start of content and end of structuredContent.*cut in the middle/);
});

test('Responses output distinguishes empty fields from missing fields', () => {
  function read(id, ...texts) {
    const fixture = fixtureById(id);
    const blocks = texts.map((text) => ({ type: 'input_text', text }));
    const request = (seq, results) => ({ ...req(seq, results, [fixture.tool]), api: 'responses' });
    const model = [request(1, []), dec(1, fixture.tool), request(2, [result('call_probe_1', blocks)])];
    return verdict(classify(run([...init, ...call(fixture)], model), id, 'sdk'));
  }
  assert.match(read('sc_empty', 'Output:', '{}', MARK.content), /content 1x, structuredContent \{\}/);
  assert.match(read('sc_empty', 'Output:', 'text with {} inside ' + MARK.content), /content only/);
  assert.match(read('sc_empty', 'Output:', JSON.stringify(fixtureById('sc_empty').result)), /structuredContent \{\}/);
  assert.match(read('sc_null', 'Output:', JSON.stringify(fixtureById('sc_null').result)), /structuredContent null/);
  assert.match(read('empty_object', 'Output:', '{"content":[]}'), /content \[\]/);
});

test('the audience verdict says whether the user-only block reached the model', () => {
  const aud = fixtureById('audience_user');
  assert.equal(verdict(reached(aud, aud.result.content.map((c) => c.text).join('\n'))), '[…] content only (1x, as text); user-only block reached the model');
  assert.equal(verdict(reached(aud, aud.result.content[1].text)), '[…] content only (1x, as text); user-only block did not reach the model');
});

test('the image verdict gives the image outcome', () => {
  const img = fixtureById('with_image');
  const text = img.result.content[0].text;
  const part = [{ type: 'text', text }, { type: 'image_url', image_url: { url: `data:image/png;base64,${MARK.image}` } }];
  assert.equal(verdict(reached(img, part)), '[…] content only (1x, as blocks); image reached the model as an image part');
  assert.equal(verdict(reached(img, JSON.stringify(img.result))), '⟨…⟩ envelope (content 1x, structuredContent 1x); image reached the model as base64 text');
  const dropped = reached(img, text);
  assert.equal(dropped.imageNotice, undefined);
  assert.equal(verdict(dropped), '[…] content only (1x, as text); image dropped');
  const noticed = reached(img, `${text}\n[image: image/png]`);
  assert.equal(noticed.image, 'absent');
  assert.equal(noticed.imageNotice, 'image: image/png');
  assert.equal(verdict(noticed), '[…] content only (1x, as text); image replaced by a notice');
  const saved = reached(img, `${text}\nMEDIA:/tmp/cache/images/img_1.png`);
  assert.equal(saved.imageNotice, 'MEDIA:/tmp/cache/images/img_1.png');
  assert.equal(verdict(saved), '[…] content only (1x, as text); image saved to a file and the model got its path');
  // A payload that only echoes the tool's name, which ends in "image", has no notice.
  assert.equal(reached(img, `<result source="${img.tool}">${text}</result>`).imageNotice, undefined);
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

// Saved captures, direct and through a bridge tool: the classifier must give the record that is committed.
const runs = fileURLToPath(new URL('../runs/', import.meta.url));
const saved = [
  ['pi@1.5.0/codemode/both-stdio/tools.result.large', ['codemode']],
  ['codex@0.180.0/model-gpt-6.3-astra/both-stdio/tools.result.large', ['exec']],
  ['codex@0.180.0/model-gpt-6.3-astra/both-http/tools.result.sc_empty', ['exec']],
  'codex@0.180.0/mixed-output/both-stdio/tools.result.sc_empty',
  ['codex@0.180.0/model-gpt-6.3-astra/both-stdio/tools.result.summary_and_data', ['exec']],
  'strands@1.64.0+mcp-2.3.0/default/both-stdio/tools.result.summary_and_data',
  'agent-framework@1.25.0/default/both-http/tools.result.mirror',
  'codex@0.174.0-alpha.7/default/both-stdio/tools.result.with_image',
  'goose@1.62.0/anthropic/both-stdio/tools.result.structured_only',
  'mastra@mcp-2.9.0-alpha.1+core-1.83.0-alpha.1/default/both-stdio/tools.result.schema_mismatch',
  'fast-agent@0.10.53/default/both-http/protocol.initializeHandshake.echo',
  ['eve@1.0.0-rc.6/default/both-http/tools.result.app_only', ['eve__tool']],
  ['opencode@0.0.0-82d8fc5/default/both-stdio/tools.result.app_only', ['execute']],
  ['opencode@2.4.5/default/both-stdio/tools.result.large', ['execute']],
  ['hermes-agent@0.23.0+689.ga9ff979/default/both-stdio/tools.result.with_image', ['tool_call']],
  ['deepagents@0.7.34+code-0.2.5/interpreter/both-stdio/tools.result.audience_user', undefined],
];
for (const [path, bridgeTools] of saved.map((s) => (Array.isArray(s) ? s : [s]))) {
  test(`saved capture classifies as recorded: ${path}`, () => {
    const dir = join(runs, path);
    const { evidence } = JSON.parse(readFileSync(join(dir, 'record.json'), 'utf8'));
    const was = evidence.observation;
    const now = was.type === 'protocol.negotiation' ? classifyNegotiation(dir, was.forcedReply) : classify(dir, was.fixture, was.serverMode, was.finalText, bridgeTools);
    // Through JSON, as the runner writes it, so absent and undefined fields compare equal.
    assert.deepEqual(JSON.parse(JSON.stringify(now)), was);
    assert.equal(now.type === 'protocol.negotiation' ? negotiationVerdict(now) : verdict(now), evidence.note);
    assert.equal(now.negotiatedRevision, evidence.at);
  });
}
