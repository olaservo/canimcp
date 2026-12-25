// Recomputes record.json and the per-client index for every run under
// runs/ from the captures on disk, without rerunning any client. Use it
// after a classifier change.
//
//   node dist/scripts/reclassify.js [--runs runs]
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { resolve, dirname, join, relative } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { classify, verdict } from '../classify/classify.js';
import { classifyNegotiation, negotiationVerdict } from '../classify/negotiation.js';
import { classifyExtension, extensionVerdict, type ExtensionTarget } from '../classify/extension.js';
import { classifyInstructions, instructionsVerdict } from '../classify/instructions.js';
import { classifyDiscovery, discoveryVerdict } from '../classify/discovery.js';
import type { DiscoveryVariant } from '../fixtures/discovery.js';
import type { InstructionsVariant } from '../fixtures/instructions.js';
import { arg } from '../lib/capture.js';
import type { HostAdapter } from '../lib/hosts.js';

const here = dirname(fileURLToPath(import.meta.url));
const probeRoot = resolve(here, '../..');
const runsRoot = resolve(probeRoot, arg('runs', 'runs'));

function* recordFiles(dir: string): Generator<string> {
  for (const d of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, d.name);
    if (d.isDirectory()) yield* recordFiles(p);
    else if (d.name === 'record.json') yield p;
  }
}

// The adapter declares the bridge tools the classifier accepts as an indirect route.
const bridgeTools = new Map<string, string[] | undefined>();
async function bridgeToolsOf(client: string): Promise<string[] | undefined> {
  if (!bridgeTools.has(client)) {
    const { default: adapter } = (await import(pathToFileURL(resolve(here, '../hosts', client, 'adapter.js')).href)) as { default: HostAdapter };
    bridgeTools.set(client, adapter.bridgeTools);
  }
  return bridgeTools.get(client);
}

const byIndex = new Map<string, Map<string, unknown>>();
let n = 0;
for (const file of recordFiles(runsRoot)) {
  const record = JSON.parse(readFileSync(file, 'utf8')) as {
    client: string;
    scenario: string;
    evidence: { config: string; observation: { type: string; fixture: string; serverMode: 'sdk' | 'mcpserver' | 'raw'; finalText?: string; forcedReply?: string; target?: ExtensionTarget; variant?: InstructionsVariant | DiscoveryVariant }; note: string; at?: string; artifact: string };
    run: { eraPolicy: string; transport: string };
  };
  const runDir = dirname(file);
  record.evidence.artifact = relative(resolve(probeRoot, '..'), runDir).replace(/\\/g, '/');
  const previous = record.evidence.observation;
  const observation = previous.type === 'tools.discovery' ? classifyDiscovery(runDir, previous.variant as DiscoveryVariant) : previous.type === 'instructions' ? classifyInstructions(runDir, previous.variant as InstructionsVariant) : previous.type === 'extension' ? classifyExtension(runDir, previous.target as ExtensionTarget) : previous.type === 'protocol.negotiation' ? classifyNegotiation(runDir, previous.forcedReply) : classify(runDir, previous.fixture, previous.serverMode, previous.finalText, await bridgeToolsOf(record.client));
  record.evidence.observation = observation as unknown as typeof record.evidence.observation;
  record.evidence.note = observation.type === 'tools.discovery' ? discoveryVerdict(observation) : observation.type === 'instructions' ? instructionsVerdict(observation) : observation.type === 'extension' ? extensionVerdict(observation) : observation.type === 'protocol.negotiation' ? negotiationVerdict(observation) : verdict(observation);
  const at = observation.negotiatedRevision && !observation.negotiatedRevision.startsWith('requested:') ? observation.negotiatedRevision : undefined;
  if (at) record.evidence.at = at;
  else delete record.evidence.at;
  writeFileSync(file, JSON.stringify(record, null, 2));
  n++;
  // runs/<client@version>/<config>/<era-transport>/<scenario>/record.json
  const clientDir = resolve(runDir, '../../..');
  const indexPath = join(clientDir, 'index.json');
  const map = byIndex.get(indexPath) ?? new Map<string, unknown>();
  map.set(`${record.scenario}|${record.evidence.config}|${record.run.eraPolicy}|${record.run.transport}`, record);
  byIndex.set(indexPath, map);
  console.log(`${record.client.padEnd(14)} ${record.evidence.config.padEnd(16)} ${record.scenario.padEnd(34)} ${record.evidence.note}`);
}
for (const [indexPath, map] of byIndex) {
  const existing: Array<{ scenario: string; evidence: { config: string }; run: { eraPolicy: string; transport: string } }> = existsSync(indexPath) ? JSON.parse(readFileSync(indexPath, 'utf8')) : [];
  // Keep the index's own order, so a rerun on another file system changes only the records that changed.
  const ordered = new Map<string, unknown>();
  for (const r of existing) {
    const k = `${r.scenario}|${r.evidence.config}|${r.run.eraPolicy}|${r.run.transport}`;
    ordered.set(k, map.get(k) ?? r);
  }
  for (const [k, r] of map) if (!ordered.has(k)) ordered.set(k, r);
  writeFileSync(indexPath, JSON.stringify([...ordered.values()], null, 2));
}
console.log(`reclassified ${n} records`);
