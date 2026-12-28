// Only fixed labels, counts and booleans leave the capture directory.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import assert from 'node:assert/strict';

const root = process.argv[2];
const rows = (dir, name) => readFileSync(join(root, dir, name + '.jsonl'), 'utf8').trim().split('\n').map(line => JSON.parse(line));
const files = ['SKILL.md', 'checklist.md'];
const markers = ['CATALOG_7bf4', 'CHECK_81de'];
const title = 'Issue opened MARK_EVENT_c62b';
const prefix = 'io.modelcontextprotocol/';
const has = (value, marker) => JSON.stringify(value).includes(marker);

function wire(dir, version, protocol) {
  const log = rows(dir, 'wire');
  const sent = log.filter(x => x.dir === 'in').map(x => x.message);
  const received = log.filter(x => x.dir === 'out').map(x => x.message);
  const first = sent[0].params;
  const client = first.clientInfo ?? first._meta[prefix + 'clientInfo'];
  assert(client.version === version && client.name === (dir.startsWith('eve-') ? 'eve' : 'claude-code'));
  assert((first.protocolVersion ?? first._meta[prefix + 'protocolVersion']) === protocol);
  assert(!received.some(m => m.error));
  const calls = method => sent.filter(m => m.method === method);
  const count = method => calls(method).length;
  const reads = calls('resources/read');
  if (reads.length) {
    assert(reads.length === 2 && count('skills/list') > 0);
    for (const [i, request] of reads.entries()) {
      assert(request.params.uri === 'skill://release-check/' + files[i]);
      assert(received.some(m => m.id === request.id && m.result && has(m.result, markers[i])));
    }
  }
  const summary = { 'skills/list': count('skills/list'), 'skills/get': count('skills/get'), 'resources/read': reads.length };
  return { sent, received, calls, count, summary };
}

const results = [];
for (const version of ['1.28.0', '1.29.0']) {
  for (const config of ['default', 'skills', 'skills-no-discovery']) {
    const dir = 'eve-' + version + '-' + config + '/run';
    const legacy = config === 'skills-no-discovery';
    const enabled = config !== 'default';
    const protocol = legacy ? '2025-11-25' : '2026-07-28';
    const { sent, summary } = wire(dir, version, protocol);
    const first = sent[0].params;
    assert(Object.keys(first.capabilities ?? first._meta[prefix + 'clientCapabilities']).length === 0);
    const expected = legacy ? ['initialize', 'notifications/initialized'] : ['server/discover'];
    if (enabled) expected.push('skills/list', 'skills/get', 'resources/read', 'skills/get', 'resources/read');
    assert(sent.map(m => m.method).join() === expected.join());
    const model = rows(dir, 'model');
    const requests = model.filter(m => m.kind === 'request');
    const tools = model.filter(m => m.kind === 'decision' && m.decision.type === 'call').map(m => m.decision.tool);
    assert(tools.join() === (enabled ? 'eve__search,eve__skill,eve__skill' : 'eve__search'));
    assert(requests[0].offeredTools.includes('eve__skill') === enabled);
    const items = requests.at(-1).toolResults;
    assert(has(items[0], 'probe__release-check') === enabled);
    const matched = markers.map((marker, i) => has(items[i + 1]?.payload ?? '', marker));
    assert(matched.every(ok => ok === enabled));
    results.push({ client: 'eve', version, config, protocol, ...summary, bothMarkersInModelResults: matched.every(Boolean) });
  }
}

for (const [dir, config] of [['cc1', 'events-push'], ['cc2', 'events-poll']]) {
  const version = '2.1.353';
  const protocol = '2026-07-28';
  const { received, count, calls, summary } = wire(dir, version, protocol);
  const push = config === 'events-push';
  const declared = (method, extension) => calls(method).some(m =>
    Object.hasOwn(m.params._meta[prefix + 'clientCapabilities'].extensions, prefix + extension));
  assert(declared('server/discover', 'events') === push);
  assert(declared(push ? 'events/stream' : 'events/poll', 'events'));
  assert(declared('skills/list', 'skills'));
  const delivery = received.filter(m => has(m, title));
  assert(count('events/list') > 0 && delivery.length === 1);
  if (push) {
    assert(count('events/stream') === 1 && count('events/poll') === 0);
    assert(delivery[0].method === 'notifications/events/event');
    assert(count('resources/read') === 2 && count('skills/get') === 0);
  } else {
    const polls = calls('events/poll');
    assert(count('events/stream') === 0 && polls.length >= 2);
    assert(polls[1].params.cursor === 'c0' && polls[1].id === delivery[0].id);
  }
  const answer = rows(dir, 'trace').filter(m => m.role === 'assistant' && m.part === 'text').at(-1).text;
  assert(answer.includes(title));
  const both = markers.every(marker => answer.includes(marker));
  assert(both === push);
  results.push({ client: 'claude-code', version, config, protocol, ...summary,
    'events/list': count('events/list'), 'events/stream': count('events/stream'), 'events/poll': count('events/poll'),
    titleInAnswer: true, bothMarkersInAnswer: both });
}
console.log(JSON.stringify(results, null, 2));
