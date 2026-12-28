// Turns one run's captures into a probe observation: which markers reached
// the model, in what order, how often, in what form, plus any placeholder,
// and whether the tool was offered to the model at all.
import { readFileSync, existsSync } from 'node:fs';
import { MARK, fixtureById, type Fixture } from '../fixtures/tool-results.js';
import { matchesFixtureTool } from '../mock-model/script.js';
import { probePrompt } from '../lib/hosts.js';

export type MarkerKey = keyof typeof MARK;

export interface MarkerHit {
  marker: MarkerKey;
  count: number;
  /** Character offset of the first hit inside the serialized payload. */
  firstIndex: number;
}

export type PayloadForm = 'text' | 'json' | 'envelope' | 'blocks' | 'empty' | 'unknown';

export interface ToolResultObservation {
  type: 'tools.result';
  fixture: string;
  /** How the client sent the result to the model: the provider API it used. */
  api?: 'chat' | 'responses' | 'anthropic' | 'gemini';
  /** Was a tool matching the fixture offered in any model request? */
  toolOffered: boolean;
  /** The tool name as the client offered it. */
  offeredAs?: string;
  /**
   * Indirect and renamed routes only: who named the fixture tool to the model. `client`: a model request named it
   * (a catalog, a search result) before the mock's first call that names it. `mock`: only the mock's script did.
   */
  toolNamedBy?: 'client' | 'mock';
  /** Did the client call the tool on the wire? */
  toolCalled: boolean;
  /** Did a result of the fixture call reach the model? */
  resultSentToModel: boolean;
  /** Tool results reached the model but none carries the fixture call's id, so no payload was classified. */
  uncorrelated?: boolean;
  /** The tool result payload as the client put it in the model request, serialized. Truncated past 4000 chars. */
  payloadExcerpt?: string;
  payloadBytes?: number;
  form: PayloadForm;
  /** Markers found in the payload, in order of first appearance. */
  markers: MarkerHit[];
  /** Explicit values that have no fixture marker in Responses output blocks. */
  emptyContent?: boolean;
  emptyStructuredContent?: '{}' | 'null';
  /** The start and end markers belong to different fields across a truncation. */
  largeFragments?: boolean;
  /** The payload text when no marker reached the model, which is where placeholders show up. */
  placeholder?: string;
  /** Image data reached the model as an image part of the provider API, as text, or not at all. */
  image?: 'image-part' | 'base64-text' | 'absent';
  /** The image is absent and the payload mentions an image: the text the client put in its place. */
  imageNotice?: string;
  /** The protocol revision the client negotiated with the fixture server, as seen on the wire. */
  negotiatedRevision?: string;
  /** Which server path served the fixture. */
  serverMode: 'sdk' | 'mcpserver' | 'raw';
  /** The result as the fixture server sent it, when the capture has it. */
  sentResult?: unknown;
  /** Did the server send the fixture unchanged? */
  sentUnchanged?: boolean;
  /** The payload is a client or SDK error message, not the fixture's fields. Markers inside it are the rejected value echoed back. */
  clientError?: boolean;
  /** Free-form notes the classifier adds when it sees something odd. */
  notes: string[];
  /** The client's final text, when the capture has it. */
  finalText?: string;
}

interface WireLine {
  dir: 'in' | 'out' | 'error';
  mode?: string;
  message?: unknown;
  revision?: string;
  http?: { headers?: Record<string, string>; status?: number };
}

interface ModelLine {
  kind: 'request' | 'response' | 'decision';
  seq: number;
  api?: 'chat' | 'responses' | 'anthropic' | 'gemini';
  offeredTools?: string[];
  toolResults?: Array<{ callId?: string; payload: unknown; path: string }>;
  body?: Record<string, unknown>;
  decision?: {
    type: 'call' | 'text' | 'item';
    tool?: string;
    callId?: string;
    args?: Record<string, unknown>;
    item?: { type: string; name?: string };
  };
}

/** Error prefixes a client or SDK puts in front of a rejected result. Only consulted on the fixtures the SDK may reject. */
const CLIENT_ERROR = /validation error|Invalid structured content|Invalid result for tools\/call|Error executing|Failed to call_tool|Unexpected error during MCP tool execution|MCP error -32|Tool execution failed|Failed to parse server response|Structured content does not match|failed:|"error"\s*:/i;
const SDK_REJECTABLE = new Set(['schema_mismatch', 'sc_string', 'sc_null', 'no_content_key', 'empty_object']);

/** Text-like provider blocks (Anthropic text, Responses input_text, chat parts) joined into one string, or undefined. */
function blocksText(payload: unknown): string | undefined {
  if (!Array.isArray(payload) || payload.length === 0) return undefined;
  const texts: string[] = [];
  for (const p of payload) {
    if (typeof p === 'string') texts.push(p);
    else if (p && typeof p === 'object' && typeof (p as { text?: unknown }).text === 'string' && /^(text|input_text|output_text)$/.test(String((p as { type?: unknown }).type))) texts.push((p as { text: string }).text);
    else return undefined;
  }
  return texts.join('\n');
}

/** A client-added prefix such as codex's "Wall time: … Output:" line, when the rest of the text is JSON. */
function splitHeader(text: string): { header: string; json: unknown } | undefined {
  // The header itself may contain brackets (fx: "[Tool images were retained but not sent ...]"),
  // so try each opening bracket in the first 400 characters until the remainder parses.
  const re = /[[{]/g;
  let m: RegExpExecArray | null;
  let attempts = 0;
  while ((m = re.exec(text)) && m.index <= 400 && attempts < 12) {
    attempts++;
    if (m.index === 0) continue;
    try {
      return { header: text.slice(0, m.index).trim(), json: JSON.parse(text.slice(m.index)) };
    } catch {
      // try the next bracket
    }
  }
  return undefined;
}

function readJsonl<T>(path: string): T[] {
  if (!existsSync(path)) return [];
  return readFileSync(path, 'utf8')
    .split('\n')
    .filter((l) => l.trim())
    .map((l) => JSON.parse(l) as T);
}

function serialize(payload: unknown): string {
  return typeof payload === 'string' ? payload : JSON.stringify(payload);
}

function deepEqual(a: unknown, b: unknown): boolean {
  return JSON.stringify(sortKeys(a)) === JSON.stringify(sortKeys(b));
}

function sortKeys(v: unknown): unknown {
  if (Array.isArray(v)) return v.map(sortKeys);
  if (v && typeof v === 'object') {
    const out: Record<string, unknown> = {};
    for (const k of Object.keys(v as Record<string, unknown>).sort()) out[k] = sortKeys((v as Record<string, unknown>)[k]);
    return out;
  }
  return v;
}

/** Classify how the payload carries the fixture's fields. */
function formOf(payload: unknown, fixture: Fixture): PayloadForm {
  if (payload === undefined || payload === null || payload === '' || (Array.isArray(payload) && payload.length === 0)) return 'empty';
  // Provider-native block arrays (Anthropic content, chat content parts).
  if (Array.isArray(payload)) {
    const texts = payload.filter((p) => p && typeof p === 'object' && (p as { type?: string }).type === 'text');
    if (texts.length === payload.length && texts.length === 1) return formOf((texts[0] as { text?: unknown }).text, fixture);
    return 'blocks';
  }
  let value: unknown = payload;
  if (typeof payload === 'string') {
    try {
      value = JSON.parse(payload);
    } catch {
      return 'text';
    }
  }
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    const obj = value as Record<string, unknown>;
    const hasEnvelopeKeys = 'content' in obj || 'structuredContent' in obj || 'isError' in obj;
    if (hasEnvelopeKeys) return 'envelope';
    // Nested envelopes such as fx's {server, tool, result: {content, ...}}.
    for (const v of Object.values(obj)) {
      if (v && typeof v === 'object' && !Array.isArray(v)) {
        const inner = v as Record<string, unknown>;
        if ('content' in inner || 'structuredContent' in inner) return 'envelope';
      }
    }
    if (fixture.result.structuredContent !== undefined && deepEqual(value, fixture.result.structuredContent)) return 'json';
    return 'json';
  }
  if (Array.isArray(value)) return 'json';
  return typeof payload === 'string' ? 'text' : 'json';
}

// Responses can carry a printed result object or one input_text block per
// field. An empty object, array or null has no fixture marker to count.
function emptyResponseFields(payload: unknown, fixtureId: string, form: PayloadForm, markers: MarkerHit[]) {
  const fields: Pick<ToolResultObservation, 'emptyContent' | 'emptyStructuredContent'> = {};
  if (!Array.isArray(payload)) return fields;
  for (const part of payload) {
    if (part?.type !== 'input_text' || typeof part.text !== 'string') continue;
    if (fixtureId === 'sc_empty' && part.text.trim() === '{}' && markers.some((m) => m.marker === 'content')) {
      fields.emptyStructuredContent = '{}';
    }
    if (form !== 'envelope') continue;
    let obj: Record<string, unknown>;
    try { obj = JSON.parse(part.text); } catch { continue; }
    if (!obj || typeof obj !== 'object') continue;
    if (Array.isArray(obj.content) && obj.content.length === 0) fields.emptyContent = true;
    if (obj.structuredContent === null) fields.emptyStructuredContent = 'null';
    if (deepEqual(obj.structuredContent, {})) fields.emptyStructuredContent = '{}';
  }
  return fields;
}

function countMarkers(text: string): MarkerHit[] {
  const hits: MarkerHit[] = [];
  for (const key of Object.keys(MARK) as MarkerKey[]) {
    const marker = MARK[key];
    let count = 0;
    let idx = text.indexOf(marker);
    const first = idx;
    while (idx >= 0) {
      count++;
      idx = text.indexOf(marker, idx + marker.length);
    }
    if (count > 0) hits.push({ marker: key, count, firstIndex: first });
  }
  return hits.sort((a, b) => a.firstIndex - b.firstIndex);
}

/** A provider image part that holds the fixture image: Anthropic image, chat image_url, Responses input_image, Gemini inlineData. */
function isImagePart(v: unknown): boolean {
  if (!v || typeof v !== 'object' || Array.isArray(v)) return false;
  const o = v as Record<string, unknown>;
  const typed = /^(image|image_url|input_image)$/.test(String(o.type));
  const inline = o.inlineData ?? o.inline_data;
  return (typed && JSON.stringify(o).includes(MARK.image)) || (!!inline && JSON.stringify(inline).includes(MARK.image));
}

function hasImagePart(v: unknown): boolean {
  if (Array.isArray(v)) return v.some(hasImagePart);
  if (!v || typeof v !== 'object') return false;
  return isImagePart(v) || Object.values(v as Record<string, unknown>).some(hasImagePart);
}

function imageDelivery(body: Record<string, unknown> | undefined, serialized: string, payload: unknown): ToolResultObservation['image'] {
  // A provider image block inside the tool result payload (Anthropic tool_result content, chat image_url parts).
  if (Array.isArray(payload) ? payload.some(isImagePart) : isImagePart(payload)) return 'image-part';
  if (serialized.includes(MARK.image)) return 'base64-text';
  if (!JSON.stringify(body ?? {}).includes(MARK.image)) return 'absent';
  // The data is elsewhere in the request: an image part if a provider image block holds it, text otherwise.
  return hasImagePart(body) ? 'image-part' : 'base64-text';
}

/** Does text name the fixture tool, as registered or with its separators and case changed (deepagents: probeProbeAppOnly)? */
function namesTool(text: string, tool: string): boolean {
  if (text.includes(tool)) return true;
  const bare = tool.replace(/_/g, '').toLowerCase();
  return text.split(/[^A-Za-z0-9_]+/).some((w) => w.replace(/_/g, '').toLowerCase().includes(bare));
}

/** The stretch of a payload that mentions an image, when the image itself is not in it. */
const IMAGE_FILE = /MEDIA:[^\s"]+\.(?:png|jpe?g|gif|webp)\b|[^\s":]+\.(?:png|jpe?g|gif|webp)\b/i;

/** A path to an image file when the payload has one, else the text around a mention of an image. */
function imageMention(text: string): string | undefined {
  return IMAGE_FILE.exec(text)?.[0] ?? /[^\n"[\]{}]{0,120}\bimages?\b[^\n"[\]{}]{0,120}/i.exec(text)?.[0].trim();
}

/** `bridgeTools` are the adapter's declared bridge tools: the only tools through which a mock call counts as reaching the fixture tool indirectly. */
export function classify(runDir: string, fixtureId: string, serverMode: ToolResultObservation['serverMode'], finalText?: string, bridgeTools: string[] = []): ToolResultObservation {
  const fixture = fixtureById(fixtureId);
  const wire = readJsonl<WireLine>(`${runDir}/wire.jsonl`);
  const rawModel = readJsonl<ModelLine>(`${runDir}/model.jsonl`);
  const notes: string[] = [];

  // Wire side: was the tool called, what revision, what did the server send.
  let toolCalled = false;
  let fixtureCalled = false;
  let negotiatedRevision: string | undefined;
  let sentResult: unknown;
  // Requests awaiting a reply, by JSON-RPC id. A later session reuses ids, so the latest request owns the id.
  const pending = new Map<string, unknown>();
  for (const line of wire) {
    // HTTP captures hold batches and SSE frames as arrays; stdio captures hold one message.
    const messages = Array.isArray(line.message) ? (line.message as unknown[]) : [line.message];
    for (const msg of messages) {
      const m = msg as Record<string, unknown> | undefined;
      if (!m || typeof m !== 'object') continue;
      if (line.dir === 'in' && m.method === 'tools/call') {
        toolCalled = true;
        if ((m.params as { name?: string } | undefined)?.name === fixture.tool) fixtureCalled = true;
      }
      if (line.dir === 'in' && typeof m.method === 'string' && m.id !== undefined) pending.set(String(m.id), m.method);
      // The result the server sent for the fixture tool: the reply to a tools/call.
      if (line.dir === 'out' && m.method === undefined && m.id !== undefined && pending.has(String(m.id))) {
        if (pending.get(String(m.id)) === 'tools/call' && 'result' in m) sentResult = m.result;
        pending.delete(String(m.id));
      }
      if (line.dir === 'in' && m.method === 'initialize') {
        const p = (m.params ?? {}) as Record<string, unknown>;
        if (typeof p.protocolVersion === 'string') negotiatedRevision = negotiatedRevision ?? `requested:${p.protocolVersion}`;
      }
      if (line.dir === 'out' && m.result && typeof m.result === 'object' && 'protocolVersion' in (m.result as object)) {
        negotiatedRevision = String((m.result as Record<string, unknown>).protocolVersion);
      }
      const meta = ((m.params ?? {}) as Record<string, unknown>)._meta as Record<string, unknown> | undefined;
      if (line.dir === 'in' && meta && typeof meta['io.modelcontextprotocol/protocolVersion'] === 'string') {
        negotiatedRevision = meta['io.modelcontextprotocol/protocolVersion'] as string;
      }
    }
    if (line.dir === 'out' && line.revision && !negotiatedRevision) negotiatedRevision = line.revision;
  }
  let sentUnchanged: boolean | undefined;
  if (sentResult !== undefined) {
    const stripped = { ...(sentResult as Record<string, unknown>) };
    delete stripped.resultType;
    if (stripped._meta && typeof stripped._meta === 'object') {
      const meta = { ...(stripped._meta as Record<string, unknown>) };
      delete meta['io.modelcontextprotocol/serverInfo'];
      if (Object.keys(meta).length === 0) delete stripped._meta;
      else stripped._meta = meta;
    }
    sentUnchanged = deepEqual(stripped, fixture.result);
    if (!sentUnchanged) notes.push('server sent a reshaped result; compare sentResult with the fixture');
  }

  // Codex uses Responses custom tools for both discovery and execution. Only
  // normalize the marked fixture call, and only if it reached the MCP server.
  // An exec that just looks up the name or tries a hidden tool is not a call.
  const model = rawModel.map((line): ModelLine => {
    const d = line.decision;
    if (!fixtureCalled || line.kind !== 'decision' || d?.type !== 'item' || d.item?.type !== 'custom_tool_call'
        || !d.item.name || !bridgeTools.includes(d.item.name) || !/^call_probe_fixture_\d+$/.test(d.callId ?? '')) return line;
    return { ...line, decision: { type: 'call', tool: d.item.name, callId: d.callId } };
  });

  // Model side.
  const requests = model.filter((l) => l.kind === 'request' && (l.api === 'chat' || l.api === 'responses' || l.api === 'anthropic' || l.api === 'gemini'));
  let toolOffered = false;
  let offeredAs: string | undefined;
  let api: ModelLine['api'];
  for (const r of requests) {
    api = api ?? r.api;
    for (const name of r.offeredTools ?? []) {
      if (matchesFixtureTool(name, fixture.tool)) {
        toolOffered = true;
        offeredAs = offeredAs ?? name;
      }
    }
  }
  // Indirect routes: the model never sees the fixture tool by name but reaches it through a
  // script or bridge tool (pi codemode, opencode execute, eve__tool, deepagents js_eval), or the
  // client hashes the name (crewAI). The mock's decision line records what it called and with what.
  const calls = model.filter((l) => l.kind === 'decision' && l.decision?.type === 'call' && l.decision.tool);
  const isFixtureCall = (l: ModelLine) => (l.decision!.callId ?? '').startsWith('call_probe_fixture');
  // Only a call to one of the adapter's bridge tools counts. Other calls quote the fixture name too: a search, cline's closing summary.
  const named = calls.filter((l) => {
    const d = l.decision!;
    if (matchesFixtureTool(d.tool as string, fixture.tool) || !bridgeTools.includes(d.tool as string)) return false;
    return JSON.stringify(d.args ?? {}).includes(fixture.tool) || isFixtureCall(l);
  });
  // A bridge that also searches (fx toolbox) names the fixture in both calls; the script marks the one that runs it.
  const bridged = named.some(isFixtureCall) ? named.filter(isFixtureCall) : named;
  let renamed: ModelLine | undefined;
  if (!toolOffered && bridged.length > 0) {
    toolOffered = true;
    offeredAs = `${bridged[0].decision!.tool} (indirect: ${fixture.tool})`;
    notes.push('fixture tool reached through another tool, not offered to the model by name');
  } else if (!toolOffered && toolCalled && calls.length > 0) {
    // The call reached the server, so the model had a way to it even if the client died before the result came back.
    toolOffered = true;
    renamed = calls[calls.length - 1];
    offeredAs = `${renamed.decision!.tool} (renamed)`;
    const cameBack = requests.some((r) => (r.toolResults ?? []).length > 0);
    notes.push(`tool offered under a name the matcher did not recognise; the mock called it and ${cameBack ? 'a result came back' : 'the call reached the server'}`);
  }
  // The runner's prompt names the tool in every run, so it does not count as the client naming it.
  let toolNamedBy: ToolResultObservation['toolNamedBy'];
  if (renamed || offeredAs?.includes('(indirect: ')) {
    const prompt = probePrompt(fixture.tool);
    toolNamedBy = 'mock';
    for (const l of model) {
      if (l.kind === 'decision' && l.decision?.type === 'call' && (l === renamed || bridged.includes(l) || namesTool(JSON.stringify(l.decision.args ?? {}), fixture.tool))) break;
      if (l.kind === 'request' && namesTool(JSON.stringify(l.body ?? {}).split(prompt).join(''), fixture.tool)) {
        toolNamedBy = 'client';
        break;
      }
    }
  }
  // The calls the mock issued for the fixture tool. Warm-up and search calls are not evidence.
  const fixtureCallIds = new Set(
    calls
      .filter((l) => l.decision!.callId && (matchesFixtureTool(l.decision!.tool as string, fixture.tool) || bridged.includes(l) || l === renamed))
      .map((l) => l.decision!.callId as string)
  );
  const ofFixture = (r: ModelLine) => (r.toolResults ?? []).filter((t) => t.callId && fixtureCallIds.has(t.callId));
  // A later request (a title or compaction turn) may carry other results, so take the last one that holds the fixture call's.
  const withResults = requests.filter((r) => ofFixture(r).length > 0);
  let last = withResults[withResults.length - 1];
  const uncorrelated = withResults.length === 0 && fixtureCallIds.size > 0 && requests.some((r) => (r.toolResults ?? []).length > 0);
  if (uncorrelated) notes.push('tool results reached the model but none carries the id of the fixture call; no payload classified');
  // Hosts without a model (the SDK reference clients) write what callTool returned instead.
  if (requests.length === 0 && existsSync(`${runDir}/host-result.json`)) {
    const host = JSON.parse(readFileSync(`${runDir}/host-result.json`, 'utf8')) as Record<string, unknown>;
    notes.push('host-level result: what the SDK client returned, no model involved');
    toolOffered = host.toolOffered === true;
    offeredAs = toolOffered ? fixture.tool : undefined;
    if (typeof host.negotiatedVersion === 'string') negotiatedRevision = host.negotiatedVersion;
    if (host.callError) notes.push(`callTool threw: ${String(host.callError).slice(0, 300)}`);
    if (host.connectError) notes.push(`connect threw: ${String(host.connectError).slice(0, 300)}`);
    if (host.result !== undefined) {
      last = { kind: 'request', seq: 0, toolResults: [{ payload: host.result, path: 'callTool()' }] };
      withResults.push(last);
    }
  } else if (requests.length === 0) notes.push('no model request was captured');
  if (withResults.length === 0 && toolCalled && !uncorrelated) notes.push('tool was called on the wire but no tool result reached the model');

  let form: PayloadForm = 'unknown';
  let markers: MarkerHit[] = [];
  let payloadExcerpt: string | undefined;
  let payloadBytes: number | undefined;
  let placeholder: string | undefined;
  let clientError: boolean | undefined;
  let image: ToolResultObservation['image'];
  let imageNotice: string | undefined;
  const details: Pick<ToolResultObservation, 'emptyContent' | 'emptyStructuredContent' | 'largeFragments'> = {};
  if (last) {
    // The host-level result has no call id; every model request here was picked for holding the fixture call's results.
    const results = ofFixture(last).length > 0 ? ofFixture(last) : (last.toolResults ?? []);
    const payloads = results.map((t) => t.payload);
    const payload = payloads.length === 1 ? payloads[0] : payloads;
    const serialized = serialize(payload);
    payloadBytes = Buffer.byteLength(serialized);
    payloadExcerpt = serialized.length > 4000 ? serialized.slice(0, 2000) + ` ... [${serialized.length - 4000} chars omitted] ... ` + serialized.slice(-2000) : serialized;
    form = formOf(payload, fixture);
    // Provider block arrays that are all text: classify the joined text instead.
    const joined = blocksText(payload);
    if (joined !== undefined) {
      form = formOf(joined, fixture);
      notes.push(`${(payload as unknown[]).length} text block(s) joined for classification`);
    }
    const asText = joined ?? (typeof payload === 'string' ? payload : undefined);
    if (asText !== undefined && form === 'text') {
      const split = splitHeader(asText);
      if (split) {
        form = formOf(JSON.stringify(split.json), fixture);
        notes.push(`client prefixed the payload with a header: ${JSON.stringify(split.header.slice(0, 120))}`);
      }
    }
    markers = countMarkers(serialized);
    if (api === 'responses' && joined !== undefined) {
      Object.assign(details, emptyResponseFields(payload, fixture.id, form, markers));
    }
    // The large fixture repeats both boundary markers in each field. A cut
    // can leave content's start and the final issue's end far apart.
    if (fixture.id === 'large' && asText?.includes(MARK.content) && !asText.includes(MARK.sc)) {
      const issues = (fixture.result.structuredContent as { issues: unknown[] }).issues;
      const tail = asText.indexOf(JSON.stringify(issues.at(-1)));
      if (tail > asText.indexOf(MARK.content) && asText.includes(MARK.largeStart)
          && markers.find((m) => m.marker === 'largeEnd')?.count === 1) details.largeFragments = true;
    }
    if (SDK_REJECTABLE.has(fixture.id) && CLIENT_ERROR.test(serialized.slice(0, 600))) {
      clientError = true;
      placeholder = serialized.slice(0, 500);
      if (markers.length) notes.push('markers appear inside an error message that echoes the rejected value; the field itself did not reach the model');
    }
    if (markers.length === 0) placeholder = serialized.slice(0, 500);
    if (fixture.id === 'with_image') {
      image = imageDelivery(last.body, serialized, payload);
      // The tool's own name ends in "image".
      if (image === 'absent') imageNotice = imageMention(serialized.split(fixture.tool).join(''));
    }
    if (payloads.length > 1) notes.push(`${payloads.length} tool results in one request`);
  }

  return {
    type: 'tools.result',
    fixture: fixture.id,
    api,
    toolOffered,
    offeredAs,
    ...(toolNamedBy ? { toolNamedBy } : {}),
    toolCalled,
    resultSentToModel: withResults.length > 0,
    ...(uncorrelated ? { uncorrelated } : {}),
    payloadExcerpt,
    payloadBytes,
    form,
    markers,
    ...details,
    placeholder,
    clientError,
    image,
    ...(imageNotice ? { imageNotice } : {}),
    negotiatedRevision,
    serverMode,
    sentResult: sentResult !== undefined && JSON.stringify(sentResult).length < 4000 ? sentResult : sentResult !== undefined ? '<large; see wire.jsonl>' : undefined,
    sentUnchanged,
    notes,
    finalText,
  };
}

/** What the large scenario asks: did the payload arrive whole, and if not, where was it cut. */
function largeFact(o: ToolResultObservation, to: string): string {
  const at = (k: MarkerKey) => o.markers.find((m) => m.marker === k);
  const start = at('largeStart');
  const end = at('largeEnd');
  if (o.largeFragments) return `; large result cut in the middle: ${o.payloadBytes} bytes ${to}`;
  if (!start && !end) return '';
  const result = fixtureById('large').result as { content: Array<{ text: string }>; structuredContent: unknown };
  const sent = { content: result.content[0].text, sc: JSON.stringify(result.structuredContent) };
  let cut: string;
  if (!end || end.count < (start?.count ?? 0)) cut = 'cut at the end';
  else if (!start || start.count < end.count) cut = 'cut at the start';
  else {
    // Whole when the first field's two markers are at least as far apart as in the fixture.
    const first = o.markers.find((m) => m.marker === 'content' || m.marker === 'sc')?.marker === 'sc' ? sent.sc : sent.content;
    cut = end.firstIndex - start.firstIndex >= first.indexOf(MARK.largeEnd) - first.indexOf(MARK.largeStart) ? 'intact' : 'cut in the middle';
  }
  const sizes = [at('content') && `content text is ${Buffer.byteLength(sent.content)} bytes`, at('sc') && `structuredContent is ${Buffer.byteLength(sent.sc)} bytes`].filter(Boolean);
  return `; large result ${cut}: ${o.payloadBytes} bytes ${to}${sizes.length ? ` (the fixture's ${sizes.join(', ')})` : ''}`;
}

/** The fact the scenario asks about beyond which field won, for the three fixtures that ask one. */
function scenarioFact(o: ToolResultObservation): string {
  if (!o.toolCalled || !o.resultSentToModel || o.clientError) return '';
  // Host-level runs have no model: the result went to the SDK's caller.
  const host = o.api === undefined;
  if (o.fixture === 'large') return largeFact(o, host ? 'returned to the host' : 'reached the model');
  if (o.fixture === 'audience_user') return `; user-only block ${o.markers.some((m) => m.marker === 'user') ? 'reached' : 'did not reach'} the ${host ? 'host' : 'model'}`;
  if (o.fixture !== 'with_image' || !o.image) return '';
  if (host) return o.image === 'absent' ? '; image missing from the result' : '; image in the result as base64';
  if (o.image === 'absent') {
    if (!o.imageNotice) return '; image dropped';
    return IMAGE_FILE.test(o.imageNotice) ? '; image saved to a file and the model got its path' : '; image replaced by a notice';
  }
  return `; image reached the model as ${o.image === 'image-part' ? 'an image part' : 'base64 text'}`;
}

/** On an indirect route: whether the client named the tool to the model or only the mock did. */
function routeFact(o: ToolResultObservation): string {
  if (!o.toolNamedBy) return '';
  const through = (o.offeredAs ?? '').split(' (')[0];
  return o.toolNamedBy === 'client'
    ? `; called through ${through}, the client named the tool to the model outside the tool list`
    : `; called through ${through}, the client did not name the tool to the model and the mock supplied the name`;
}

/** A one-line reading of the observation, in the glyphs the clients page uses. The reading comes first: build-cards.js picks the glyph from how the line starts. */
export function verdict(o: ToolResultObservation): string {
  return reading(o) + scenarioFact(o) + routeFact(o);
}

function reading(o: ToolResultObservation): string {
  if (!o.toolCalled) return o.toolOffered ? 'tool offered but never called' : 'tool not offered to the model';
  if (o.uncorrelated) return 'inconclusive: tool results reached the model but none could be matched to the fixture call';
  if (!o.resultSentToModel) return 'result never sent to the model';
  if (o.clientError) return `"…" client error text, no fixture field: ${JSON.stringify((o.placeholder ?? '').slice(0, 80))}`;
  const has = (k: MarkerKey) => o.markers.some((m) => m.marker === k);
  const count = (k: MarkerKey) => o.markers.find((m) => m.marker === k)?.count ?? 0;
  if (o.fixture === 'mirror') {
    // The text is an exact copy of the JSON, so the marker cannot say which field it came from. Count and form can.
    const n = count('sc');
    if (o.form === 'envelope') return `⟨…⟩ envelope (payload ${n}x)`;
    if (n === 0) return o.placeholder !== undefined ? `"…" no marker reached the model; payload: ${JSON.stringify(o.placeholder.slice(0, 80))}` : 'no marker reached the model';
    return `payload ${n === 1 ? 'once' : n + 'x'} (as ${o.form})`;
  }
  const metaNote = o.fixture.includes('meta') ? (has('meta') ? ', _meta reached the model' : ', _meta did not reach the model') : '';
  if (o.largeFragments) return '[…] and {…} (start of content and end of structuredContent)';
  if (o.form === 'envelope') {
    const content = o.emptyContent ? '[]' : `${count('content')}x`;
    const structured = o.emptyStructuredContent ?? `${count('sc')}x`;
    return `⟨…⟩ envelope (content ${content}, structuredContent ${structured}${metaNote})`;
  }
  if (o.emptyStructuredContent && has('content')) return `[…] and {…} (content ${count('content')}x, structuredContent ${o.emptyStructuredContent}, as ${o.form})`;
  if (has('content') && has('sc')) return `[…] and {…} (content ${count('content')}x, structuredContent ${count('sc')}x, as ${o.form}${metaNote})`;
  if (has('sc')) return `{…} structuredContent only (${count('sc')}x, as ${o.form}${metaNote})`;
  if (has('content')) return `[…] content only (${count('content')}x, as ${o.form}${metaNote})`;
  if (o.placeholder !== undefined) return `"…" no marker reached the model; payload: ${JSON.stringify(o.placeholder.slice(0, 80))}`;
  return 'no marker reached the model';
}
