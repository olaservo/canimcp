// Takes a closed-source client's own prompt text out of model.jsonl before it is classified
// or committed. Tool names, lengths, the probe's prompt, tool results and every paragraph that
// names the fixture server's tools stay. The rest becomes a note with its length.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';

type Json = Record<string, unknown>;

/** The fixture server's tools as clients name them, and the markers in their definitions. */
const PROBE_TEXT = /mcp__probe|aux_lookup_\d|MARK_|mark_tschema_/;

const note = (chars: number) => `<withheld: ${chars} characters of the client's own text>`;

export function withholdText(text: string, prompt: string): string {
  if (text === prompt) return text;
  const out: string[] = [];
  let held = 0;
  const flush = () => {
    if (held) out.push(note(held));
    held = 0;
  };
  for (const paragraph of text.split('\n\n')) {
    if (PROBE_TEXT.test(paragraph) || paragraph === prompt) {
      flush();
      out.push(paragraph);
    } else held += paragraph.length;
  }
  flush();
  return out.join('\n\n');
}

function withholdBlock(block: Json, prompt: string): Json {
  return block.type === 'text' && typeof block.text === 'string' ? { ...block, text: withholdText(block.text, prompt) } : block;
}

function withholdContent(content: unknown, prompt: string): unknown {
  if (typeof content === 'string') return withholdText(content, prompt);
  return Array.isArray(content) ? content.map((b) => withholdBlock(b as Json, prompt)) : content;
}

/** An Anthropic Messages request body without the client's own text. */
export function withholdBody(body: Json, prompt: string): Json {
  const out: Json = { ...body };
  if (out.system !== undefined) out.system = withholdContent(out.system, prompt);
  if (Array.isArray(out.messages)) {
    out.messages = (out.messages as Json[]).map((m) => (m.role === 'assistant' ? m : { ...m, content: withholdContent(m.content, prompt) }));
  }
  if (Array.isArray(out.tools)) {
    out.tools = (out.tools as Json[]).map((t) =>
      PROBE_TEXT.test(String(t.name))
        ? t
        : { ...t, description: note(String(t.description ?? '').length), input_schema: { withheld: `${JSON.stringify(t.input_schema ?? {}).length} characters` } }
    );
  }
  // Device, account and session ids.
  if (out.metadata !== undefined) out.metadata = '<withheld>';
  return out;
}

export function withholdClientText(runDir: string, prompt: string): void {
  const path = `${runDir}/model.jsonl`;
  if (!existsSync(path)) return;
  const lines = readFileSync(path, 'utf8')
    .split('\n')
    .filter((l) => l.trim())
    .map((l) => {
      const line = JSON.parse(l) as Json;
      if (line.kind !== 'request' || !line.body) return l;
      const body = line.body as Json;
      return JSON.stringify({ ...line, bodyChars: JSON.stringify(body).length, body: withholdBody(body, prompt) });
    });
  writeFileSync(path, lines.join('\n') + '\n');
}
