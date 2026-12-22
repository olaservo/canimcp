import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { classifyExtension, extensionVerdict } from '../dist/classify/extension.js';

const caps = (extensions) => ({ 'io.modelcontextprotocol/protocolVersion': '2026-07-28', 'io.modelcontextprotocol/clientCapabilities': { extensions } });
const inn = (method, params = {}, extensions = {}) => ({ dir: 'in', message: { jsonrpc: '2.0', id: 1, method, params: { ...params, _meta: caps(extensions) } } });
const out = (message) => ({ dir: 'out', message: { jsonrpc: '2.0', ...message } });
const TASKS = { 'io.modelcontextprotocol/tasks': {} };
const EVENTS = { 'io.modelcontextprotocol/events': {} };
const DONE = { id: 1, result: { taskId: 't', status: 'completed', resultType: 'complete', result: { content: [] } } };

function classify(target, wire, model, host) {
  const dir = mkdtempSync(join(tmpdir(), 'canimcp-ext-'));
  try {
    writeFileSync(join(dir, 'wire.jsonl'), wire.map((l) => JSON.stringify(l)).join('\n'));
    if (model) writeFileSync(join(dir, 'model.jsonl'), model.map((l) => JSON.stringify({ kind: 'request', ...l })).join('\n'));
    if (host) writeFileSync(join(dir, 'host-result.json'), JSON.stringify(host));
    return classifyExtension(dir, target);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

test('tasks: polled to completion, result in the tool result', () => {
  const o = classify('tasks', [inn('tools/call', {}, TASKS), out({ id: 1, result: { taskId: 't', status: 'working', resultType: 'task' } }), inn('tasks/get', {}, TASKS), inn('tasks/get', {}, TASKS), out(DONE)], [{ toolResults: [{ payload: 'MARK_CONTENT_7f3a' }], body: { m: 'MARK_CONTENT_7f3a' } }]);
  assert.equal(o.declared, true);
  assert.deepEqual(o.methods, { 'tasks/get': 2 });
  assert.deepEqual(o.received, { task: 1 });
  assert.equal(o.payloadReachedModel, true);
  assert.equal(o.payloadAs, 'tool');
});

test('tasks: an ordinary result to a client that did not declare tasks is not a task result', () => {
  const o = classify('tasks', [inn('tools/call'), out({ id: 1, result: { content: [] } })], [{ toolResults: [{ payload: 'MARK_CONTENT_7f3a' }], body: {} }]);
  assert.equal(o.declared, false);
  assert.equal(o.payloadReachedModel, false);
  assert.equal(o.notes.length, 1);
  assert.equal(extensionVerdict(o), 'not declared; client sent no tasks method; the server answered the call without a task');
});

test('tasks: a client that forwards only structuredContent still delivered the result', () => {
  const o = classify('tasks', [inn('tools/call', {}, TASKS), inn('tasks/get', {}, TASKS), out(DONE)], [{ toolResults: [{ payload: '{"issues":[{"title":"MARK_SC_91be"}]}' }], body: {} }]);
  assert.equal(o.payloadReachedModel, true);
  assert.equal(o.payloadAs, 'tool');
});

test('events push: the event in a user message', () => {
  const o = classify('events-push', [inn('events/list', {}, EVENTS), inn('events/stream', {}, EVENTS), out({ method: 'notifications/events/active', params: {} }), out({ method: 'notifications/events/event', params: {} })], [{ toolResults: [], body: { messages: [{ role: 'user', content: 'MARK_EVENT_c62b' }] } }]);
  assert.deepEqual(o.methods, { 'events/list': 1, 'events/stream': 1 });
  assert.equal(o.payloadAs, 'message');
  assert.match(extensionVerdict(o), /the event reached the model in a message/);
});

test('events: declared and never used', () => {
  const o = classify('events-push', [inn('tools/call', {}, EVENTS)], [{ toolResults: [], body: {} }]);
  assert.equal(o.declared, true);
  assert.deepEqual(o.methods, {});
  assert.equal(extensionVerdict(o), 'declared; client sent no events method; the server sent no event');
});

test('a host with no model is read from its host result', () => {
  const o = classify('events-poll', [inn('events/poll', {}, EVENTS), out({ id: 1, result: { events: [{ eventId: 'e' }] } })], undefined, { event: { data: { title: 'MARK_EVENT_c62b' } } });
  assert.equal(o.payloadReachedModel, undefined);
  assert.equal(o.payloadReachedHost, true);
  assert.match(extensionVerdict(o), /the event was returned to the host/);
});

test('apps: declaration settings from initialize, and the view read', () => {
  const settings = { mimeTypes: ['text/html;profile=mcp-app'] };
  const o = classify('apps', [{ dir: 'in', message: { id: 0, method: 'initialize', params: { protocolVersion: '2025-11-25', capabilities: { extensions: { 'io.modelcontextprotocol/ui': settings } } } } }, { dir: 'in', message: { id: 1, method: 'resources/read', params: { uri: 'ui://probe/dashboard' } } }], [{ body: {} }]);
  assert.deepEqual(o.declaredSettings, settings);
  assert.deepEqual(o.methods, { 'resources/read': 1 });
  assert.equal(o.payloadReachedModel, undefined);
});
