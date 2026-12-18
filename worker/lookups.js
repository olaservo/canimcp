import { evidenceUrl } from '../scripts/lib/data-sources.js';
import { capabilityNodes, effectiveRevision, entryAt } from '../scripts/lib/capabilities.js';

// A few common questions have names quite different from their wire fields.
const phrases = new Map(Object.entries({
  'url elicitation': 'elicitation.url',
  'ask the user to open a url': 'elicitation.url',
  'open a url': 'elicitation.url',
  'form elicitation': 'elicitation.form',
  'structured output': 'tools.result.structuredContent',
  'structured tool output': 'tools.result.structuredContent',
  'structured content': 'tools.result.structuredContent',
  'tool result images': 'tools.result.media',
  'streamable http': 'transports.streamableHttp',
  'server sent events': 'transports.sse',
  'oauth': 'authentication.oauth',
}));

const normalize = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '');
const below = (id, parent) => id === parent || id.startsWith(parent + '.');

export function resolveName(input, items, label) {
  const canonical = items.find((item) => item.id === input);
  if (canonical) return canonical;
  const key = normalize(input);
  const names = (item) => [item.id, item.title, ...(item.names ?? [])].filter(Boolean).map(normalize);
  const exact = key ? items.filter((item) => names(item).includes(key)) : [];
  if (exact.length === 1) return exact[0];
  const choices = exact.length ? exact : items.filter((item) => key && names(item).some((name) => name.includes(key)));
  const hint = choices.slice(0, 8).map((item) => item.id).join(', ');
  const catalog = { capability: 'list_capabilities', client: 'list_clients', 'probe client': '/data/verified/index.json' }[label];
  return { error: hint ? `Choose a ${label} for "${input}": ${hint}.` : `Unknown ${label} "${input}". Use ${catalog} for IDs.` };
}

export function resolveCapability(input, index) {
  const alias = phrases.get(input.trim().toLowerCase()) ?? input;
  return resolveName(alias, index.capabilities, 'capability');
}

/**
 * The page path for `/capabilities/<capability id>`, with or without `.md` or `.html`,
 * or null when the path names no capability by an id that differs from its slug.
 */
export function capabilityPagePath(pathname, capabilities) {
  const prefix = '/capabilities/';
  if (!pathname.startsWith(prefix)) return null;
  let rest;
  try { rest = decodeURIComponent(pathname.slice(prefix.length)); } catch { return null; }
  for (const ext of ['', '.md', '.html']) {
    if (!rest.endsWith(ext)) continue;
    const id = rest.slice(0, rest.length - ext.length);
    const hit = capabilities.find((c) => c.id === id);
    if (hit && hit.slug !== id) return `${prefix}${hit.slug}${ext === '.md' ? ext : ''}`;
  }
  return null;
}

function parentsOf(nodes, capability) {
  return nodes.filter(({ id }) => capability !== id && below(capability, id))
    .sort((a, b) => b.id.length - a.id.length);
}

function parentContext(parents) {
  const context = parents.filter((p) => p.node.notes).map((p) => ({ capability: p.id, notes: p.node.notes }));
  return context.length ? context : undefined;
}

// Keep parent evidence explicitly scoped. Its status may describe a broader claim.
export function singleAnswer(nodes, hit, client, revision, research, snapshot, repo) {
  const byId = new Map(nodes.map((n) => [n.id, n.node]));
  const node = byId.get(hit.id);
  const lifecycle = hit.introducedIn && revision < hit.introducedIn ? { introducedIn: hit.introducedIn, predatesFeature: true } : {};
  if (!node) return { capability: hit.id, status: 'not-recorded', ...lifecycle, page: hit.page };
  const parents = parentsOf(nodes, hit.id);
  const evidenceAt = node.evidence?.length ? { id: hit.id, node } : parents.find((p) => p.node.evidence?.length);
  const evidence = evidenceAt?.node.evidence ?? [];
  const noteIds = new Set([...(node.research ?? []), ...parents.flatMap((p) => p.node.research ?? [])]);
  const notes = research.filter((n) => n.clients.includes(client) && n.status !== 'superseded'
    && (!n.specVersions?.length || n.specVersions.includes(revision))
    && (noteIds.has(n.id) || (n.clients.length === 1 && n.capabilities.some((id) => below(hit.id, id)))));
  // Multiple symbols at a single cited revision share a citation in the summary.
  const citations = new Map();
  for (const { tier, at, source, date, commit, url, status } of evidence) {
    const citation = { tier, at, source, date, commit, url: evidenceUrl({ source, url, commit }), status };
    citations.set(JSON.stringify(citation), citation);
  }
  return {
    capability: hit.id, status: node.status, notes: node.notes, ...lifecycle,
    context: parentContext(parents),
    ...(evidenceAt && evidenceAt.id !== hit.id && { inheritsFrom: evidenceAt.id }),
    evidence: [...citations.values()],
    research: notes.map((n) => ({ summary: n.summary, status: n.status, page: snapshot ? `${repo}/blob/${snapshot}/research/${n.id}.md` : n.page })),
    page: hit.page,
  };
}

// A short checklist for a target set. Keep the first capability's status separate
// from the additional requirements, and distinguish missing data from a negative.
export function compareTargets(records, targets, revision, registry, aliases) {
  const columns = records.map((r) => ({
    record: r,
    baseline: new Map(r.clients.map((c) => [c.id, c])),
    overrides: new Map((r.byRevision?.[revision] ?? []).map((c) => [c.id, c])),
  }));
  return targets.map((target) => {
    const at = target.registry ? effectiveRevision(target, revision) : undefined;
    const entry = target.registry && entryAt(registry[target.id], revision)?.entry;
    const nodes = entry ? capabilityNodes(entry, aliases) : [];
    const checks = columns.map(({ record, baseline, overrides }) => {
      const row = overrides.get(target.id) ?? baseline.get(target.id);
      const page = record.page;
      if (at === null) return { coverage: 'no-common-revision', page };
      if (!row && at && record.lifecycle?.introducedIn > at) return { coverage: 'predates-feature', page };
      if (!row) return { coverage: 'not-recorded', page };
      return { coverage: row.status ? 'recorded' : 'evidence-only', status: row.status, notes: row.notes,
        context: parentContext(parentsOf(nodes, record.capability)),
        predatesFeature: at && record.lifecycle?.introducedIn > at ? true : undefined,
        tiers: row.tiers, disagreements: row.disagreements, page };
    });
    const [first, ...extra] = checks;
    return {
      id: target.id, title: target.title, kind: target.kind, page: target.page,
      revision: at ?? undefined, recordedPerRevision: target.recordedPerRevision,
      coverage: first.coverage, status: first.status, notes: first.notes, context: first.context, predatesFeature: first.predatesFeature,
      tiers: first.tiers ?? [], disagreements: first.disagreements ?? [],
      ...(extra.length && { requirements: Object.fromEntries(extra.map((check, i) => [records[i + 1].capability, check])) }),
    };
  });
}
