import test from 'node:test';
import assert from 'node:assert/strict';
import { matrixCell, matrixGroups, matrixPage, matrixTableHtml } from './capability-pages.js';

const origin = 'https://example.test';
const revision = '2026-07-28';
const cap = (id, subjects = {}) => ({ id, slug: id.replace(/\./g, '-'), definition: `What ${id} is`, subjects });
const index = {
  revision,
  subjects: [
    { id: 'a', title: 'A & B', registry: true, revision, recordedPerRevision: true, page: `${origin}/clients/a` },
    { id: 'old', title: 'Old', registry: true, revision: '2025-11-25', recordedPerRevision: true, page: `${origin}/clients/old` },
  ],
  capabilities: [
    cap('tools', { a: { status: 'full', tiers: ['read', 'verified'] }, old: { status: 'partial', tiers: [], revisionRecord: true } }),
    cap('jsonSchema', { a: { tiers: ['observed'] } }),
    cap('tools.listChanged', { a: { status: 'mystery', tiers: [] } }),
  ],
};

test('rows group under their top-level capability in first-seen order', () => {
  assert.deepEqual(matrixGroups(index.capabilities).map((g) => [g.key, g.label, g.capabilities.map((c) => c.id)]),
    [['tools', 'Tools', ['tools', 'tools.listChanged']], ['jsonSchema', 'Json schema', ['jsonSchema']]]);
});

test('a cell has a status class, a mark and tier letters', () => {
  assert.deepEqual(matrixCell({ status: 'full', tiers: ['read', 'verified'] }), { kind: 'full', mark: '●', tiers: 'RV', dagger: false, text: '● RV' });
  assert.deepEqual(matrixCell({ status: 'partial', tiers: [], revisionRecord: true }), { kind: 'partial', mark: '◐', tiers: '', dagger: true, text: '◐  †' });
  assert.equal(matrixCell({ tiers: ['observed'] }).text, '□ O');
  assert.equal(matrixCell({ status: 'mystery', tiers: [] }).kind, 'none');
  assert.equal(matrixCell(undefined).kind, 'empty');
  assert.equal(matrixCell({ tiers: [] }).text, '');
});

test('the HTML table carries the marks, labels and group headings', () => {
  const html = matrixTableHtml(index, { origin });
  assert.equal(html.match(/<tbody>/g).length, 2);
  assert.match(html, /<th scope="rowgroup" colspan="4"><button type="button" aria-expanded="true" disabled>Tools <span>2<\/span>/);
  assert.match(html, /<td class="s-full"><button [^>]*data-mark="● RV" aria-label="A &amp; B, tools: Full\. Known from: source read, verified\."[^>]*><span class="mark">●<\/span><span class="status-word"> Full<\/span><span class="tiers">RV<\/span>/);
  assert.match(html, /aria-label="Old, tools: Partial\. From the client's record for this revision\."/);
  assert.match(html, /<td class="s-none"><button [^>]*data-mark="□ O"/);
  assert.match(html, /<td class="s-empty"><button [^>]*data-mark="" aria-label="Old, jsonSchema: Not recorded\."[^>]*><span class="mark">—<\/span>/);
  assert.match(html, /<th><a href="\/clients\/old">Old<\/a> \*<\/th>/);
  assert.match(html, /<code>tools\.<wbr>listChanged<\/code>/);
  assert.doesNotMatch(html, /\n\n/);
});

test('the Markdown matrix is one table per group', () => {
  const md = matrixPage(index, { origin });
  const tables = md.split('\n### ').slice(1);
  assert.deepEqual(tables.map((t) => t.split('\n')[0]), ['Tools', 'Json schema']);
  for (const t of tables) {
    const rows = t.split('\n').filter((l) => l.startsWith('|'));
    assert.equal(rows[1], '|---|---|---|---|');
    for (const row of rows.filter((r, i) => i !== 1)) assert.equal(row.split(' | ').length, 4, row);
  }
  assert.match(md, /\| \[`tools`\]\(\/capabilities\/tools\) \|  \| ● RV \| ◐  † \|/);
});
