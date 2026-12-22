// Server side of the extension scenarios, for the raw server. Tasks and Events exist on
// 2026-07-28 only, so every method here answers on a request that carries that revision's envelope.
import { MARK } from '../fixtures/tool-results.js';

type Json = Record<string, unknown>;

export const TASKS = 'io.modelcontextprotocol/tasks';
export const EVENTS = 'io.modelcontextprotocol/events';
export const APPS = 'io.modelcontextprotocol/ui';
export const EVENT_NAME = 'probe.issue_opened';
const CLIENT_CAPABILITIES = 'io.modelcontextprotocol/clientCapabilities';
const SUBSCRIPTION_ID = 'io.modelcontextprotocol/subscriptionId';
const HEARTBEAT_MS = 5000;

/** tasks: tools/call answers with a task. events-push, events-poll: one event type offering that mode alone. */
export type ExtensionMode = 'tasks' | 'events-push' | 'events-poll';

/** Sends notifications until the returned function is called. */
export type Stream = (send: (message: Json) => void) => () => void;

export type ExtensionReply = { result: Json } | { error: { code: number; message: string } } | { stream: Stream };

export class ExtensionServer {
  private polls = new Map<string, number>();
  private tasks = 0;

  constructor(
    private readonly mode: ExtensionMode,
    private readonly toolResult: Json
  ) {}

  capabilities(): Json {
    return { [this.mode === 'tasks' ? TASKS : EVENTS]: {} };
  }

  /** A task for tools/call, when the request's own capabilities declare the extension. A server may not send one otherwise. */
  createTask(params: Json): Json | undefined {
    if (this.mode !== 'tasks') return undefined;
    const meta = (params._meta ?? {}) as Json;
    const caps = (meta[CLIENT_CAPABILITIES] ?? {}) as Json;
    if (!((caps.extensions ?? {}) as Json)[TASKS]) return undefined;
    const taskId = `probe-task-${++this.tasks}`;
    this.polls.set(taskId, 0);
    return { ...this.task(taskId, 'working'), resultType: 'task' };
  }

  /** undefined: not an extension method this mode serves. */
  handle(method: string, params: Json, id: string | number | undefined): ExtensionReply | undefined {
    if (this.mode === 'tasks') {
      if (!['tasks/get', 'tasks/update', 'tasks/cancel'].includes(method)) return undefined;
      const taskId = String(params.taskId);
      const seen = this.polls.get(taskId);
      if (seen === undefined) return { error: { code: -32602, message: `Unknown task: ${taskId}` } };
      if (method !== 'tasks/get') return { result: {} };
      // The first poll finds the task still working, so a client that asks once and stops shows it.
      this.polls.set(taskId, seen + 1);
      return { result: seen === 0 ? this.task(taskId, 'working') : { ...this.task(taskId, 'completed'), result: { ...this.toolResult, resultType: 'complete' } } };
    }
    const delivery = this.mode === 'events-push' ? 'push' : 'poll';
    if (method === 'events/list') {
      return {
        result: {
          events: [
            {
              name: EVENT_NAME,
              description: 'An issue was opened.',
              delivery: [delivery],
              inputSchema: { type: 'object', properties: {}, additionalProperties: false },
              payloadSchema: { type: 'object', properties: { title: { type: 'string' } }, required: ['title'] },
            },
          ],
        },
      };
    }
    if (method === 'events/poll' && delivery === 'poll') {
      // No cursor means "from now": the event happens after that first poll.
      const cursor = params.cursor;
      if (cursor === undefined || cursor === null) return { result: { events: [], cursor: 'c0', nextPollMs: 500 } };
      return { result: { events: cursor === 'c0' ? [this.event('c1')] : [], cursor: 'c1', nextPollMs: 500 } };
    }
    if (method === 'events/stream' && delivery === 'push') {
      const _meta = { [SUBSCRIPTION_ID]: id };
      const note = (name: string, rest: Json): Json => ({ jsonrpc: '2.0', method: `notifications/events/${name}`, params: { ...rest, _meta } });
      return {
        stream: (send) => {
          const resumed = params.cursor === 'c1';
          send(note('active', { cursor: resumed ? 'c1' : 'c0', heartbeatMs: HEARTBEAT_MS }));
          const event = resumed ? undefined : setTimeout(() => send(note('event', this.event('c1'))), 300);
          const beat = setInterval(() => send(note('heartbeat', { cursor: 'c1' })), HEARTBEAT_MS);
          return () => {
            clearTimeout(event);
            clearInterval(beat);
          };
        },
      };
    }
    return undefined;
  }

  private task(taskId: string, status: 'working' | 'completed'): Json {
    const now = new Date().toISOString();
    return { taskId, status, createdAt: now, lastUpdatedAt: now, ttlMs: 60000, pollIntervalMs: 200 };
  }

  private event(cursor: string): Json {
    return { eventId: 'probe-event-1', name: EVENT_NAME, timestamp: new Date().toISOString(), data: { title: `Issue opened ${MARK.event}` }, cursor };
  }
}
