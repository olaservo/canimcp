// Turns one run's captures into an extension observation: whether the client declared the
// extension, which of its methods it sent, what the server sent back, and whether the payload
// that only the extension can deliver reached the model.
import { readFileSync, existsSync } from 'node:fs';
import { MARK } from '../fixtures/tool-results.js';
import { classifyNegotiation } from './negotiation.js';

export type ExtensionTarget = 'tasks' | 'events-push' | 'events-poll' | 'apps';

const IDS: Record<ExtensionTarget, string> = {
  tasks: 'io.modelcontextprotocol/tasks',
  'events-push': 'io.modelcontextprotocol/events',
  'events-poll': 'io.modelcontextprotocol/events',
  apps: 'io.modelcontextprotocol/ui',
};
const APP_URI = 'ui://probe/dashboard';
const CLIENT_CAPABILITIES = 'io.modelcontextprotocol/clientCapabilities';

type Json = Record<string, unknown>;

export interface ExtensionObservation {
  type: 'extension';
  target: ExtensionTarget;
  extension: string;
  /** The client named the extension in its capabilities, in initialize or on a request. */
  declared: boolean;
  /** The settings object it declared. */
  declaredSettings?: Json;
  /** The extension's methods the client sent, with counts. apps: resources/read of the tool's ui:// view. */
  methods: Record<string, number>;
  /** What the server sent under the extension: task handles, and event notifications by name. */
  received: Record<string, number>;
  /** tools/call was seen on the wire. */
  toolCalled: boolean;
  /** The payload that only the extension delivers was in a model request. Absent for apps, whose view goes to the user, and for a host with no model. */
  payloadReachedModel?: boolean;
  /** tool: in a tool result. message: elsewhere in the request. */
  payloadAs?: 'tool' | 'message';
  /** Hosts with no model only: the client library returned the payload to the host. */
  payloadReachedHost?: boolean;
  negotiatedRevision?: string;
  notes: string[];
}

function readJsonl(path: string): Json[] {
  if (!existsSync(path)) return [];
  return readFileSync(path, 'utf8')
    .split('\n')
    .filter((l) => l.trim())
    .map((l) => JSON.parse(l) as Json);
}

export function classifyExtension(runDir: string, target: ExtensionTarget): ExtensionObservation {
  const extension = IDS[target];
  const methods: Record<string, number> = {};
  const received: Record<string, number> = {};
  const notes: string[] = [];
  const count = (o: Record<string, number>, k: string) => (o[k] = (o[k] ?? 0) + 1);
  let declaredSettings: Json | undefined;
  let toolCalled = false;
  // The server hands out a task only for a call that declared tasks, so its result can only come from tasks/get.
  let taskCompleted = false;

  for (const line of readJsonl(`${runDir}/wire.jsonl`)) {
    for (const m of (Array.isArray(line.message) ? line.message : [line.message]) as Array<Json | undefined>) {
      if (!m || typeof m !== 'object') continue;
      const params = (m.params ?? {}) as Json;
      if (line.dir === 'in' && typeof m.method === 'string') {
        const caps = (m.method === 'initialize' ? params.capabilities : ((params._meta ?? {}) as Json)[CLIENT_CAPABILITIES]) as Json | undefined;
        const settings = ((caps?.extensions ?? {}) as Json)[extension];
        if (settings !== undefined) declaredSettings ??= settings as Json;
        if (m.method === 'tools/call') toolCalled = true;
        const ofExtension = target === 'apps' ? m.method === 'resources/read' && params.uri === APP_URI : m.method.startsWith(target === 'tasks' ? 'tasks/' : 'events/');
        if (ofExtension) count(methods, m.method);
      }
      if (line.dir === 'out') {
        const result = (m.result ?? {}) as Json;
        if (result.resultType === 'task') count(received, 'task');
        if (target === 'tasks' && typeof result.taskId === 'string' && result.status === 'completed') taskCompleted = true;
        if (typeof m.method === 'string' && m.method.startsWith('notifications/events/')) count(received, m.method);
        if (target === 'events-poll' && Array.isArray(result.events) && result.events.some((e) => typeof (e as Json).eventId === 'string')) count(received, 'event in events/poll result');
      }
    }
  }

  let payloadReachedModel: boolean | undefined;
  let payloadAs: 'tool' | 'message' | undefined;
  let payloadReachedHost: boolean | undefined;
  if (target !== 'apps') {
    // Clients forward a tool result's text, its structuredContent, or both.
    const markers = target === 'tasks' ? [MARK.content, MARK.sc] : [MARK.event];
    const hasMarker = (s: string) => markers.some((m) => s.includes(m));
    const requests = readJsonl(`${runDir}/model.jsonl`).filter((l) => l.kind === 'request');
    const hostPath = `${runDir}/host-result.json`;
    const hostHas = requests.length === 0 && existsSync(hostPath) ? hasMarker(readFileSync(hostPath, 'utf8')) : undefined;
    const inTool = requests.some((r) => hasMarker(JSON.stringify(r.toolResults ?? [])));
    const anywhere = inTool || requests.some((r) => hasMarker(JSON.stringify(r.body ?? {})));
    const viaExtension = target !== 'tasks' || taskCompleted;
    if (hostHas !== undefined) payloadReachedHost = hostHas && viaExtension;
    else payloadReachedModel = anywhere && viaExtension;
    if (payloadReachedModel) payloadAs = inTool ? 'tool' : 'message';
    if (target === 'tasks' && (anywhere || hostHas) && !taskCompleted) notes.push('the call was answered with an ordinary result, since the client did not declare tasks on it');
  }

  const { negotiatedRevision } = classifyNegotiation(runDir);
  return {
    type: 'extension',
    target,
    extension,
    declared: declaredSettings !== undefined,
    ...(declaredSettings !== undefined ? { declaredSettings } : {}),
    methods,
    received,
    toolCalled,
    ...(payloadReachedModel !== undefined ? { payloadReachedModel } : {}),
    ...(payloadAs ? { payloadAs } : {}),
    ...(payloadReachedHost !== undefined ? { payloadReachedHost } : {}),
    ...(negotiatedRevision ? { negotiatedRevision } : {}),
    notes,
  };
}

const list = (o: Record<string, number>) =>
  Object.entries(o)
    .map(([k, n]) => (n > 1 ? `${k} ×${n}` : k))
    .join(', ');

/** A one-line reading of the observation. */
export function extensionVerdict(o: ExtensionObservation): string {
  const parts = [o.declared ? 'declared' : 'not declared'];
  const sent = list(o.methods);
  if (o.target === 'apps') {
    parts.push(o.toolCalled ? 'tool called' : 'tool not called', sent ? 'view read from the server' : 'view not read');
    return parts.join('; ');
  }
  parts.push(sent ? `client sent ${sent}` : `client sent no ${o.target === 'tasks' ? 'tasks' : 'events'} method`);
  const got = list(o.received);
  if (got) parts.push(`server sent ${got}`);
  // With no task or event sent there was nothing to deliver.
  const sentPayload = Object.keys(o.received).some((k) => k !== 'notifications/events/active' && k !== 'notifications/events/heartbeat');
  if (!sentPayload) {
    parts.push(o.target === 'tasks' ? (o.toolCalled ? 'the server answered the call without a task' : 'tool not called') : 'the server sent no event');
    return parts.join('; ');
  }
  const what = o.target === 'tasks' ? "the task's result" : 'the event';
  if (o.payloadReachedHost !== undefined) parts.push(`${what} was ${o.payloadReachedHost ? '' : 'not '}returned to the host`);
  else parts.push(o.payloadReachedModel ? `${what} reached the model ${o.payloadAs === 'tool' ? 'as the tool result' : 'in a message'}` : `${what} did not reach the model`);
  return parts.join('; ');
}
