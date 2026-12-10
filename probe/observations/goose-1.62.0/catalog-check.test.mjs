import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { observeCatalog } from './catalog-check.mjs';

function captures(arm) {
    const read = name => readFileSync(new URL(`./${arm}/${name}.jsonl`, import.meta.url), 'utf8')
        .trimEnd().split('\n').map(line => JSON.parse(line));
    return { wire: read('wire'), model: read('model') };
}

for (const arm of ['legacy', 'modern']) {
    test(`reports tool visibility for the complete ${arm} capture`, () => {
        const { wire, model } = captures(arm);
        const result = observeCatalog(arm, wire, model);
        assert.deepEqual(result.offeredAfterFlip, Array(3).fill(arm === 'legacy'));
        assert.ok(result.observationMs >= 62_000);
    });
}

test('rejects a run where the mock completed without the fixture tool', () => {
    const { wire, model } = captures('modern');
    const noCalls = wire.filter(row => row.message.method !== 'tools/call');
    assert.throws(() => observeCatalog('modern', noCalls, model), /three catalog_flip calls/);
});

test('rejects a failed first flip even when later turns have results', () => {
    const { wire, model } = captures('legacy');
    const firstCall = wire.find(row => row.message.method === 'tools/call');
    const response = wire.find(row => row.dir === 'out' && row.message.id === firstCall.message.id);
    response.message.result.isError = true;
    assert.throws(() => observeCatalog('legacy', wire, model), /did not succeed/);
});

test('requires the requested protocol and distinct model turns after the flip', () => {
    const { wire, model } = captures('modern');
    assert.throws(() => observeCatalog('legacy', wire, model), /discovery fallback/);
    const lastRequest = model.findLast(row => row.kind === 'request');
    assert.throws(() => observeCatalog('modern', wire, model.filter(row => row !== lastRequest)), /Missing model turn/);
});

test('rejects a complete sequence replayed without the observation interval', () => {
    const { wire, model } = captures('modern');
    for (const row of [...wire, ...model]) row.t = '2026-01-01T00:00:00.000Z';
    assert.throws(() => observeCatalog('modern', wire, model), /window was too short/);
});

test('reports changed tool visibility without treating it as an incomplete run', () => {
    const { wire, model } = captures('modern');
    model.findLast(row => row.kind === 'request').offeredTools.push('probe__catalog_after');
    assert.deepEqual(observeCatalog('modern', wire, model).offeredAfterFlip, [false, false, true]);
});
