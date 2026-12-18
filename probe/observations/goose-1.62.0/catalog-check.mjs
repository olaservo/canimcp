// Run from probe/ inside the probe image with the release binary installed.
import assert from 'node:assert/strict';
import { mkdirSync, readFileSync, writeFileSync, existsSync, mkdtempSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import { setTimeout as wait } from 'node:timers/promises';
import { Client } from '@modelcontextprotocol/client';
import { StdioClientTransport } from '@modelcontextprotocol/client/stdio';
import goose from '../../dist/hosts/goose/adapter.js';
import { freePort, startService, killTree } from '../../dist/lib/hosts.js';

const here = dirname(fileURLToPath(import.meta.url));
const fixture = join(here, 'catalog-server.mjs');
const turnDelayMs = 31_000;
const flipResult = 'catalog_after is enabled';

// Imported by the probe's stock mock model. Keep the session active for at
// least a minute after the initial change, across several model requests.
let calls = 0;
export default function select(ctx) {
    const tool = ctx.offeredTools.find(t => t.name.endsWith('catalog_flip'));
    if (!tool) return;
    if (calls === 3) return { type: 'text', text: 'Catalog observation complete' };
    calls++;
    return { type: 'call', tool: tool.name, args: {}, callId: 'catalog_' + calls,
        delayMs: calls === 1 ? 0 : turnDelayMs };
}

function readCapture(path) {
    return readFileSync(path, 'utf8').split('\n').filter(Boolean).map(line => JSON.parse(line));
}

// Verify the exercise, then report what the client offered. A different
// catalog outcome is a measurement; a missing turn is an incomplete run.
export function observeCatalog(mode, wire, model) {
    assert.ok(mode === 'legacy' || mode === 'modern', 'Unknown Goose catalog arm');
    const requests = method => wire.filter(row => row.dir === 'in' && row.message.method === method);
    const reply = request => {
        assert.ok(request, 'Missing MCP request');
        const response = wire.slice(wire.indexOf(request) + 1).find(row =>
            row.dir === 'out' && row.message.id === request.message.id);
        assert.ok(response, `Missing reply to ${request.message.method}`);
        return response;
    };
    const revision = mode === 'legacy' ? '2025-11-25' : '2026-07-28';
    const discovery = reply(requests('server/discover')[0]);
    const flips = requests('tools/call').filter(row => row.message.params?.name === 'catalog_flip');
    assert.equal(flips.length, 3, 'Expected three catalog_flip calls');
    let handshake = discovery;
    if (mode === 'legacy') {
        assert.equal(discovery.message.error?.code, -32601, 'Expected discovery fallback');
        const initialize = requests('initialize')[0];
        assert.equal(initialize?.message.params?.protocolVersion, revision, 'Wrong initialize request');
        handshake = reply(initialize);
        assert.equal(handshake.message.result?.protocolVersion, revision, 'Wrong initialize reply');
        const initialized = requests('notifications/initialized')[0];
        assert.ok(wire.indexOf(discovery) < wire.indexOf(initialize) &&
            wire.indexOf(handshake) < wire.indexOf(initialized) && wire.indexOf(initialized) < wire.indexOf(flips[0]),
            'Goose did not finish legacy initialization before the flip');
        for (const { message } of flips) {
            const version = message.params?._meta?.['io.modelcontextprotocol/protocolVersion'];
            assert.ok(version === undefined || version === revision, 'Wrong tool-call revision');
        }
    } else {
        assert.ok(discovery.message.result?.supportedVersions?.includes(revision), 'Wrong discovery reply');
        for (const { message } of flips) {
            assert.equal(message.params?._meta?.['io.modelcontextprotocol/protocolVersion'], revision, 'Wrong tool-call revision');
        }
    }
    assert.equal(handshake.message.result?.capabilities?.tools?.listChanged, true, 'Missing listChanged capability');
    const firstList = reply(requests('tools/list')[0]);
    assert.deepEqual(firstList.message.result?.tools?.map(tool => tool.name), ['catalog_flip'], 'Wrong initial catalog');
    assert.ok(wire.indexOf(handshake) < wire.indexOf(firstList) && wire.indexOf(firstList) < wire.indexOf(flips[0]),
        'Expected a handshake and initial listing before the first flip');

    const modelTurns = model.filter(row => row.kind === 'request' && row.api === 'chat' && Array.isArray(row.offeredTools));
    const initial = modelTurns.find(row => row.offeredTools.includes('probe__catalog_flip') && !row.toolResults?.length);
    assert.ok(initial && Date.parse(initial.t) <= Date.parse(flips[0].t), 'Missing initial model tool listing');
    assert.ok(!initial.offeredTools.includes('probe__catalog_after'), 'Added tool already offered initially');
    let previousTurn = initial;
    const offeredAfterFlip = flips.map((request, i) => {
        const response = reply(request);
        const result = response.message.result;
        assert.ok(result && !result.isError && result.content?.some(block => block.type === 'text' && block.text === flipResult),
            'catalog_flip did not succeed');
        const turn = modelTurns.find(row => row.toolResults?.some(item => item.callId === `catalog_${i + 1}` && item.payload === flipResult));
        assert.ok(turn && modelTurns.indexOf(turn) > modelTurns.indexOf(previousTurn) &&
            Date.parse(turn.t) >= Date.parse(response.t), `Missing model turn after flip ${i + 1}`);
        previousTurn = turn;
        return turn.offeredTools.includes('probe__catalog_after');
    });
    const observationMs = Date.parse(previousTurn.t) - Date.parse(reply(flips[0]).t);
    assert.ok(observationMs >= 2 * turnDelayMs, 'Catalog observation window was too short');
    return { revision, observationMs, offeredAfterFlip };
}

async function run(mode) {
    const capture = join(here, mode);
    if (existsSync(capture)) throw new Error('Use an empty capture directory: ' + capture);
    mkdirSync(capture);
    if (mode === 'control') {
        const client = new Client({ name: 'sdk-control', version: '2.4.0' }, { versionNegotiation: { mode: 'auto' } });
        let notified = false;
        client.setNotificationHandler('notifications/tools/list_changed', () => { notified = true; });
        try {
            await client.connect(new StdioClientTransport({ command: process.execPath, args: [fixture, 'modern', capture] }));
            const sub = await client.listen({ toolsListChanged: true });
            if (!sub.honoredFilter.toolsListChanged) throw new Error('Subscription filter was not accepted');
            const before = await client.listTools();
            await client.callTool({ name: 'catalog_flip' });
            for (let i = 0; i < 100 && !notified; i++) await wait(25);
            const after = await client.listTools();
            if (!notified || before.tools.some(t => t.name === 'catalog_after') || !after.tools.some(t => t.name === 'catalog_after')) {
                throw new Error('SDK control failed');
            }
            await sub.close();
        } finally { await client.close(); }
        return;
    }
    if (!['modern', 'legacy'].includes(mode)) throw new Error('Expected modern, legacy or control');
    const mockPort = await freePort();
    const mock = await startService(process.execPath, [resolve('dist/mock-model/server.js'), '--port', String(mockPort),
        '--capture', capture, '--tool', 'catalog_flip', '--script', fileURLToPath(import.meta.url)], /mock-model listening/,
        { logPath: join(capture, 'mock-model.log') });
    try {
        const result = await goose.run({
            tmpDir: mkdtempSync(join(tmpdir(), 'catalog-')), runDir: capture, config: goose.configs[0],
            transport: 'stdio', mockUrl: 'http://127.0.0.1:' + mockPort,
            serverCommand: { command: process.execPath, args: [fixture, mode, capture] },
            timeoutMs: 115000, prompt: 'Use catalog_flip to inspect the server catalog.'
        });
        if (result.exitCode !== 0 || result.timedOut) {
            throw new Error('Goose failed: ' + result.stderr.slice(-600));
        }
        const observation = observeCatalog(mode, readCapture(join(capture, 'wire.jsonl')), readCapture(join(capture, 'model.jsonl')));
        writeFileSync(join(capture, 'run.json'), JSON.stringify({ build: await goose.version(), transport: 'stdio',
            config: 'default', durationMs: result.durationMs, exitCode: result.exitCode, timedOut: result.timedOut, observation }, null, 2) + '\n');
    } finally { killTree(mock); }
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await run(process.argv[2]);
