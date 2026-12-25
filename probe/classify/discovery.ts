// Turns one run's captures into a discovery observation: how many of the server's tools the
// model was given in each request, which parts of their definitions, and where those parts were.
import { readFileSync, existsSync } from 'node:fs';
import { EXTRA_TOOLS, PART_PATTERN, type DiscoveryVariant, type ToolPart } from '../fixtures/discovery.js';
import { placementOf, type Placement } from './instructions.js';
import { classifyNegotiation } from './negotiation.js';

type Json = Record<string, unknown>;

export interface DiscoveryPlace {
  where: Placement;
  /** How many of the extra tools have their name, description or schema here. */
  names: number;
  descriptions: number;
  schemas: number;
}

export interface DiscoveryRequest {
  /** Model request, counting from 1. */
  n: number;
  /** Extra tools the request declares as tools the model can call. */
  declared: number;
  /** How many of those are marked `defer_loading`, which asks the provider to keep them from the model until its tool search finds them. Absent when none are. */
  deferred?: number;
  /** Everything else the request declares, the client's own tools and the fixture tool. */
  otherTools: string[];
  /** Characters in the request body as JSON. */
  bodyChars: number;
  places: DiscoveryPlace[];
}

export interface DiscoveryObservation {
  type: 'tools.discovery';
  variant: DiscoveryVariant;
  /** Extra tools the server has, beside the fixture tool. */
  extraTools: number;
  /** Length of the tools array in the server's tools/list result, as JSON. Absent when the client never listed tools. */
  listedChars?: number;
  requests: DiscoveryRequest[];
  /** The fixture tool was called on the wire. */
  toolCalled: boolean;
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

/** Every string and every object key: a schema marker is a property name. */
function* texts(value: unknown, path: Array<string | number>): Generator<{ path: Array<string | number>; text: string }> {
  if (typeof value === 'string') yield { path, text: value };
  else if (Array.isArray(value)) for (const [i, v] of value.entries()) yield* texts(v, [...path, i]);
  else if (value && typeof value === 'object')
    for (const [k, v] of Object.entries(value)) {
      yield { path: [...path, k], text: k };
      yield* texts(v, [...path, k]);
    }
}

/** Names of the tools a request marks `defer_loading`, on the Messages and Responses APIs. */
function deferredNames(body: Json): string[] {
  const tools = (Array.isArray(body.tools) ? body.tools : []) as Json[];
  return tools.flatMap((t) => (Array.isArray(t.tools) ? (t.tools as Json[]) : [t])).filter((t) => t.defer_loading === true).map((t) => String(t.name));
}

const isExtra = (name: string) => new RegExp(PART_PATTERN.name.source).test(name);

export function classifyDiscovery(runDir: string, variant: DiscoveryVariant): DiscoveryObservation {
  let listedChars: number | undefined;
  let toolCalled = false;
  for (const line of readJsonl(`${runDir}/wire.jsonl`)) {
    for (const m of (Array.isArray(line.message) ? line.message : [line.message]) as Array<Json | undefined>) {
      if (!m || typeof m !== 'object') continue;
      if (line.dir === 'in' && m.method === 'tools/call' && !isExtra(String((m.params as Json | undefined)?.name))) toolCalled = true;
      const tools = line.dir === 'out' ? (m.result as Json | undefined)?.tools : undefined;
      if (Array.isArray(tools)) listedChars = JSON.stringify(tools).length;
    }
  }

  const requests: DiscoveryRequest[] = [];
  for (const line of readJsonl(`${runDir}/model.jsonl`)) {
    if (line.kind !== 'request' || !line.body) continue;
    const body = line.body as Json;
    // Hermes asks a local endpoint about its models first. Only model turns count.
    if (!body.messages && !body.input && !body.contents) continue;
    if (line.api === 'count_tokens') continue;
    const offered = ((line.offeredTools as Array<string | { name: string }> | undefined) ?? []).map((t) => (typeof t === 'string' ? t : t.name));
    const found = new Map<Placement, Record<ToolPart, Set<string>>>();
    for (const { path, text } of texts(body, [])) {
      for (const part of Object.keys(PART_PATTERN) as ToolPart[]) {
        for (const hit of text.matchAll(PART_PATTERN[part])) {
          const where = placementOf(body, path);
          if (!found.has(where)) found.set(where, { name: new Set(), description: new Set(), schema: new Set() });
          found.get(where)![part].add(hit[1] as string);
        }
      }
    }
    const deferred = new Set(deferredNames(body).filter(isExtra)).size;
    requests.push({
      n: requests.length + 1,
      declared: new Set(offered.filter(isExtra)).size,
      ...(deferred ? { deferred } : {}),
      otherTools: offered.filter((t) => !isExtra(t)),
      // lib/withhold.ts records the length before it takes text out.
      bodyChars: typeof line.bodyChars === 'number' ? line.bodyChars : JSON.stringify(body).length,
      places: [...found].map(([where, p]) => ({ where, names: p.name.size, descriptions: p.description.size, schemas: p.schema.size })),
    });
  }

  const { negotiatedRevision } = classifyNegotiation(runDir);
  return {
    type: 'tools.discovery',
    variant,
    extraTools: EXTRA_TOOLS[variant],
    ...(listedChars !== undefined ? { listedChars } : {}),
    requests,
    toolCalled,
    ...(negotiatedRevision ? { negotiatedRevision } : {}),
    notes: [],
  };
}

const LABEL: Record<Placement, string> = {
  system: 'the system prompt',
  developer: 'a developer message',
  user: 'a user message',
  assistant: 'an assistant message',
  'tool-definition': 'tool definitions',
  'tool-result': 'a tool result',
  other: 'the rest of the request',
};

/** A one-line reading of the observation. */
export function discoveryVerdict(o: DiscoveryObservation): string {
  if (o.listedChars === undefined) return 'the client never listed the tools';
  const describe = (r: DiscoveryRequest) => {
    const places = r.places.map((p) => `${LABEL[p.where]} has ${p.names} names, ${p.descriptions} descriptions, ${p.schemas} schemas`);
    return `${r.declared} of ${o.extraTools} extra tools declared${r.deferred ? ` (${r.deferred} marked defer_loading)` : ''}${places.length ? `; ${places.join('; ')}` : '; no trace of the others'}`;
  };
  // A later request is worth a mention only when it differs from the one before.
  const parts: string[] = [];
  let last = '';
  for (const r of o.requests) {
    const text = describe(r);
    if (text !== last) parts.push(`request ${r.n}: ${text}`);
    last = text;
  }
  return `${parts.join(' | ')} | fixture tool ${o.toolCalled ? 'called' : 'not called'}`;
}
