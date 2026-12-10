// Run from probe/ inside the probe image with the release binary installed.
import { mkdirSync, writeFileSync, existsSync, mkdtempSync } from 'node:fs';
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

// Imported by the probe's stock mock model. Keep the session active for at
// least a minute after the initial change, across several model requests.
let calls = 0;
export default function select(ctx) {
    const tool = ctx.offeredTools.find(t => t.name.endsWith('catalog_flip'));
    if (!tool) return;
    if (calls === 3) return { type: 'text', text: 'Catalog observation complete' };
    calls++;
    return { type: 'call', tool: tool.name, args: {}, callId: 'catalog_' + calls,
        delayMs: calls === 1 ? 0 : 31000 };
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
        writeFileSync(join(capture, 'run.json'), JSON.stringify({ build: await goose.version(), transport: 'stdio',
            config: 'default', durationMs: result.durationMs, exitCode: result.exitCode, timedOut: result.timedOut }, null, 2) + '\n');
    } finally { killTree(mock); }
}
if (resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await run(process.argv[2]);
