const scoring = 'Each current MCP protocol or official extension row with recorded full support earns one point. Equal scores share a rank.';

export function buildStandings(index) {
  const eligible = index.capabilities.filter((cap) =>
    ['protocol', 'extension'].includes(cap.definitionKind)
    && (!cap.lifecycle?.introducedIn || cap.lifecycle.introducedIn <= index.revision)
    && (!cap.lifecycle?.removedIn || cap.lifecycle.removedIn > index.revision));
  const clients = index.subjects.filter((s) => s.registry).map(({ id, title, kind, revision, page }) => {
    const counts = { full: 0, partial: 0, 'opt-in': 0, unsupported: 0, unknown: 0 };
    const fullCapabilities = [];
    for (const cap of eligible) {
      const status = cap.subjects[id]?.status;
      const bucket = !status || status === 'untested' ? 'unknown' : status;
      if (!Object.hasOwn(counts, bucket)) throw new Error('Unknown support status ' + status + ' for ' + id);
      counts[bucket]++;
      if (status === 'full') fullCapabilities.push(cap.id);
    }
    return { id, title, kind, revision, page, counts, fullCapabilities };
  });
  clients.sort((a, b) => b.counts.full - a.counts.full || a.title.localeCompare(b.title) || a.id.localeCompare(b.id));
  for (const [i, client] of clients.entries()) {
    const previous = clients[i - 1];
    client.rank = previous?.counts.full === client.counts.full ? previous.rank : i + 1;
  }
  const coverage = `These standings cover only the ${clients.length} clients in the CanIMCP registry. Coverage leans toward open-source clients because we can check their code directly.`;
  return { revision: index.revision, coverage, scoring, eligibleCapabilities: eligible.map((cap) => cap.id), clients };
}

export function standingsPage({ revision, coverage, scoring, eligibleCapabilities, clients }) {
  const lines = [
    '# Client standings', '', coverage, '',
    `${scoring} The [full matrix](/capabilities/) has ${eligibleCapabilities.length} eligible rows for the ${revision} baseline.`, '',
    'Select a full-support count to see the features behind it. The revision column shows which protocol version the client can negotiate with this baseline.', '',
    '| Rank | Client | Full | Partial | Opt-in | Unsupported | Unknown | Kind | Revision |',
    '|---:|---|---:|---:|---:|---:|---:|---|---|',
  ];
  for (const { rank, id, title, kind, revision: negotiated, counts } of clients) {
    lines.push(`| ${rank} | [${title}](/clients/${id}) | [**${counts.full}**](#score-${id}) | ${counts.partial} | ${counts['opt-in']} | ${counts.unsupported} | ${counts.unknown} | ${kind} | ${negotiated} |`);
  }
  lines.push('', '## How the scores work', '',
    'Each eligible matrix row counts once, including separately tracked subfeatures. Deprecated features count while they remain in the protocol. Historical features, vendor extensions and client-specific behavior fall outside the score.', '',
    'Partial and opt-in support are shown separately. Unknown covers untested rows, missing records and evidence without a registry verdict. A client with many unknowns may support more features than its score shows.', '',
    'The counts use the registry verdict on the revision each client negotiates. A full verdict may come from a source read, a probe, traffic or a declaration. Each feature link opens its evidence in Pocket tester.', '',
    '[Download standings and eligible rows as JSON](/data/standings.json)', '', '## Features behind each score', '');
  for (const { id, title, fullCapabilities } of clients) {
    lines.push(`<a id="score-${id}"></a>`, '', `### ${title}`, '');
    const links = fullCapabilities.map((capability) => {
      const params = new URLSearchParams({ compare: id, client: id, capability });
      return `[\`${capability}\`](/capabilities/?${params})`;
    });
    lines.push(links.length ? links.join(' · ') : 'No eligible feature has full support recorded.', '');
  }
  return lines.join('\n');
}
