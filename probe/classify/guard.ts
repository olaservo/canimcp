// Says when a run's captures are too thin to classify. A client that crashed
// or timed out before reaching the fixture server or the mock model leaves
// captures that read as "tool not offered", which would be a verdict about
// the harness.
import { readFileSync, existsSync } from 'node:fs';

function lines(path: string): Array<Record<string, unknown>> {
  if (!existsSync(path)) return [];
  return readFileSync(path, 'utf8')
    .split('\n')
    .filter((l) => l.trim())
    .map((l) => JSON.parse(l) as Record<string, unknown>);
}

/** What the captures lack for a verified record. Empty when they can be classified. */
export function captureGaps(runDir: string, negotiation: boolean): string[] {
  const gaps: string[] = [];
  // Any client message counts: a 2026-07-28 client may send neither initialize nor server/discover.
  const reached = lines(`${runDir}/wire.jsonl`).some((l) => l.dir === 'in' && l.message !== undefined);
  if (!reached) gaps.push('the client sent the fixture server nothing');
  // The negotiation family reads the wire only, and a refused client may stop before its first model request.
  // Hosts without a model write host-result.json instead.
  const asked = lines(`${runDir}/model.jsonl`).some((l) => l.kind === 'request') || existsSync(`${runDir}/host-result.json`);
  if (!negotiation && !asked) gaps.push('no model request was captured');
  return gaps;
}
