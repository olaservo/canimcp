// Turns one run's captures into an instructions observation: which results carried the server's
// instructions, whether the text reached the model, where in the request, and where it was cut.
import { readFileSync, existsSync } from 'node:fs';
import { MARKER_PATTERN, STEP, sourceOfTag, type InstructionsSource, type InstructionsVariant } from '../fixtures/instructions.js';
import { classifyNegotiation } from './negotiation.js';

type Json = Record<string, unknown>;

/** system, developer, user, assistant: a message with that role, or the API's own system field. tool-definition: in the tool list. tool-result: in a tool's output. */
export type Placement = 'system' | 'developer' | 'user' | 'assistant' | 'tool-definition' | 'tool-result' | 'other';

export interface InstructionsPlacement {
  where: Placement;
  /** Path of the string in the first request body that held it. */
  path: string;
  /** Which result's copy of the text this is. */
  source: InstructionsSource;
  /** Offset of the last marker present. The next one, 100 characters on, is missing unless `complete`. */
  lastMarkerAt: number;
  /** Every marker the server sent is present, the end marker included. The text between markers is not compared. */
  complete: boolean;
  /** Offset of the first missing marker, when a later one is present: text was taken out of the middle or the start. */
  gapAt?: number;
  /** First model request that held it, counting model requests from 1. */
  firstRequest: number;
  /** Up to 300 characters before the first marker: the client's own framing. */
  before: string;
  /** Up to 200 characters after the last marker's line. */
  after: string;
}

export interface InstructionsObservation {
  type: 'instructions';
  variant: InstructionsVariant;
  /** initialize and server/discover requests the client sent, by first appearance. */
  asked: InstructionsSource[];
  /** Results on the wire that carried instructions. */
  sentIn: InstructionsSource[];
  /** Length of the text the server sent. */
  sentChars?: number;
  reachedModel: boolean;
  /** One entry per string in a model request that held the text, by first appearance. The same string in a later request is not listed again. */
  placements: InstructionsPlacement[];
  modelRequests: number;
  /** How many of the model requests held any of the text. */
  requestsWithText: number;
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

function* strings(value: unknown, path: Array<string | number>): Generator<{ path: Array<string | number>; text: string }> {
  if (typeof value === 'string') yield { path, text: value };
  else if (Array.isArray(value)) for (const [i, v] of value.entries()) yield* strings(v, [...path, i]);
  else if (value && typeof value === 'object') for (const [k, v] of Object.entries(value)) yield* strings(v, [...path, k]);
}

/** Where in a Chat Completions, Responses, Anthropic or Gemini request body a string sits. */
export function placementOf(body: Json, path: Array<string | number>): Placement {
  const [root, index] = path;
  if (root === 'tools') return 'tool-definition';
  if (root === 'system' || root === 'instructions' || root === 'systemInstruction' || root === 'system_instruction') return 'system';
  if ((root === 'messages' || root === 'input' || root === 'contents') && typeof index === 'number') {
    const item = (body[root] as Json[])[index] as Json;
    const part = path[2] === 'content' && typeof path[3] === 'number' ? ((item.content as Json[])[path[3]] as Json) : undefined;
    if (item.role === 'tool' || /_output$/.test(String(item.type ?? '')) || part?.type === 'tool_result') return 'tool-result';
    if (path[2] === 'tools') return 'tool-definition';
    if (/_call$/.test(String(item.type ?? ''))) return 'assistant';
    if (['system', 'developer', 'user', 'assistant'].includes(String(item.role))) return item.role as Placement;
  }
  return 'other';
}

export function classifyInstructions(runDir: string, variant: InstructionsVariant): InstructionsObservation {
  const asked: InstructionsSource[] = [];
  const sentIn: InstructionsSource[] = [];
  const sentOffsets: Partial<Record<InstructionsSource, number[]>> = {};
  let sentChars: number | undefined;
  let toolCalled = false;
  for (const line of readJsonl(`${runDir}/wire.jsonl`)) {
    for (const m of (Array.isArray(line.message) ? line.message : [line.message]) as Array<Json | undefined>) {
      if (!m || typeof m !== 'object') continue;
      if (line.dir === 'in' && m.method === 'tools/call') toolCalled = true;
      if (line.dir === 'in' && (m.method === 'initialize' || m.method === 'server/discover') && !asked.includes(m.method)) asked.push(m.method);
      const text = line.dir === 'out' ? (m.result as Json | undefined)?.instructions : undefined;
      if (typeof text !== 'string') continue;
      sentChars = text.length;
      const markers = [...text.matchAll(MARKER_PATTERN)];
      const tag = markers[0]?.[1];
      const source = tag ? sourceOfTag(tag) : undefined;
      if (!source) continue;
      sentOffsets[source] = markers.filter((h) => h[2] !== 'END').map((h) => Number(h[2]));
      if (!sentIn.includes(source)) sentIn.push(source);
    }
  }

  const placements: InstructionsPlacement[] = [];
  const seen = new Set<string>();
  let requestsWithText = 0;
  const requests = readJsonl(`${runDir}/model.jsonl`).filter((l) => l.kind === 'request' && l.body);
  for (const [n, request] of requests.entries()) {
    const body = request.body as Json;
    let held = false;
    const inThisRequest = new Map<string, number>();
    for (const { path, text } of strings(body, [])) {
      const hits = [...text.matchAll(MARKER_PATTERN)];
      for (const tag of new Set(hits.map((h) => h[1] as string))) {
        held = true;
        const own = hits.filter((h) => h[1] === tag);
        const offsets = own.filter((h) => h[2] !== 'END').map((h) => Number(h[2]));
        const lastMarkerAt = offsets.length ? Math.max(...offsets) : 0;
        const where = placementOf(body, path);
        const source = sourceOfTag(tag);
        const hasEnd = own.some((h) => h[2] === 'END');
        const missing = (sentOffsets[source] ?? []).find((n) => !offsets.includes(n));
        const complete = hasEnd && missing === undefined;
        const gapAt = missing !== undefined && (hasEnd || missing < lastMarkerAt) ? missing : undefined;
        const kind = `${where}|${source}|${lastMarkerAt}|${complete}|${gapAt}`;
        const nth = (inThisRequest.get(kind) ?? 0) + 1;
        inThisRequest.set(kind, nth);
        const key = `${kind}|${nth}`;
        if (seen.has(key)) continue;
        seen.add(key);
        const first = own[0]!.index;
        const last = own[own.length - 1]!;
        const end = last[2] === 'END' ? last.index + last[0].length : Math.min(text.length, last.index + STEP);
        placements.push({ where, path: path.join('.'), source, lastMarkerAt, complete, ...(gapAt !== undefined ? { gapAt } : {}), firstRequest: n + 1, before: text.slice(Math.max(0, first - 300), first), after: text.slice(end, end + 200) });
      }
    }
    if (held) requestsWithText++;
  }

  const { negotiatedRevision } = classifyNegotiation(runDir);
  return {
    type: 'instructions',
    variant,
    asked,
    sentIn,
    ...(sentChars !== undefined ? { sentChars } : {}),
    reachedModel: placements.length > 0,
    placements,
    modelRequests: requests.length,
    requestsWithText,
    toolCalled,
    ...(negotiatedRevision ? { negotiatedRevision } : {}),
    notes: [],
  };
}

const LABEL: Record<Placement, string> = {
  system: 'in the system prompt',
  developer: 'in a developer message',
  user: 'in a user message',
  assistant: 'in an assistant message',
  'tool-definition': 'in a tool definition',
  'tool-result': 'in a tool result',
  other: 'elsewhere in the request',
};

/** A one-line reading of the observation. */
export function instructionsVerdict(o: InstructionsObservation): string {
  if (!o.asked.length) return 'the client sent neither initialize nor server/discover, so it got no instructions';
  if (!o.sentIn.length) return `the server refused the client's ${o.asked.join(' and ')}, so it got no instructions`;
  const got = `sent in the ${o.sentIn.join(' and ')} result`;
  if (!o.reachedModel) return `${got}; did not reach the model`;
  const places = o.placements.map((p) => `${LABEL[p.where]}, ${p.complete ? 'complete' : p.gapAt !== undefined ? `with text missing from the marker at ${p.gapAt}` : `cut after the marker at ${p.lastMarkerAt}`}${p.firstRequest > 1 && p.where === 'tool-result' ? ` (request ${p.firstRequest})` : ''}`);
  return `${got}; reached the model ${[...new Set(places)].join('; ')}; ${o.requestsWithText} of ${o.modelRequests} model requests`;
}
