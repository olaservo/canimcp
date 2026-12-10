#!/usr/bin/env node
// Run from the repo root.
//   node .claude/skills/probe-client/runs.mjs plan <client>
//     prints one runner argument line per config, era and transport the client's earlier runs cover,
//     with the union of their scenarios across every earlier version.
//   node .claude/skills/probe-client/runs.mjs compare <client> <old-capture-key> <new-capture-key>
//     compares the record notes of two versions, run by run.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const [cmd, client, oldV, newV] = process.argv.slice(2);
const runsDir = join('probe', 'runs');
if (!client || !['plan', 'compare'].includes(cmd)) {
  console.error('usage: runs.mjs plan <client> | runs.mjs compare <client> <old-capture-key> <new-capture-key>');
  process.exit(2);
}

function records(version) {
  const file = join(runsDir, `${client}@${version}`, 'index.json');
  if (!existsSync(file)) throw new Error(`${file} not found`);
  const map = new Map();
  for (const r of JSON.parse(readFileSync(file, 'utf8'))) {
    const [, , , config, eraTransport, scenario] = r.evidence.artifact.split('/');
    map.set(`${config} ${eraTransport} ${scenario}`, r.evidence.note);
  }
  return map;
}

function platforms(version) {
  const index = JSON.parse(readFileSync(join(runsDir, `${client}@${version}`, 'index.json'), 'utf8'));
  return [...new Set(index.map((r) => r.evidence.platform ?? 'not recorded'))].join(', ');
}

if (cmd === 'plan') {
  const versions = readdirSync(runsDir).filter((d) => d.startsWith(`${client}@`)).map((d) => d.slice(client.length + 1));
  if (!versions.length) throw new Error(`no earlier runs for ${client} under ${runsDir}`);
  const groups = new Map();
  for (const v of versions) {
    for (const key of records(v).keys()) {
      const [config, eraTransport, scenario] = key.split(' ');
      const g = `${config} ${eraTransport}`;
      if (!groups.has(g)) groups.set(g, new Set());
      groups.get(g).add(scenario);
    }
  }
  console.error(`earlier versions: ${versions.join(', ')}`);
  for (const [g, scenarios] of [...groups].sort()) {
    const [config, eraTransport] = g.split(' ');
    const [era, transport] = eraTransport.split('-');
    console.log(`--client ${client} --config ${config} --era ${era} --transport ${transport} --scenarios ${[...scenarios].sort().join(',')}`);
  }
} else {
  if (!oldV || !newV) throw new Error('compare needs the old and new capture keys (including any build suffix)');
  const before = records(oldV);
  const after = records(newV);
  console.log(`${oldV} ran on ${platforms(oldV)}. ${newV} ran on ${platforms(newV)}.`);
  let same = 0;
  for (const [key, note] of after) {
    if (!before.has(key)) console.log(`NEW      ${key}\n         ${note}`);
    else if (before.get(key) !== note) console.log(`CHANGED  ${key}\n  was    ${before.get(key)}\n  now    ${note}`);
    else same++;
  }
  for (const key of before.keys()) if (!after.has(key)) console.log(`NOT RUN  ${key}`);
  console.log(`${same} runs gave the same note.`);
}
