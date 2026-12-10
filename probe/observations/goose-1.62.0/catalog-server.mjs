// A stdio server adds a tool during the first call. Only the discovery response
// differs between runs; the SDK handles notifications and subscriptions.
import { appendFileSync } from 'node:fs';
import { join } from 'node:path';
import { McpServer } from '@modelcontextprotocol/server';
import { serveStdio, StdioServerTransport } from '@modelcontextprotocol/server/stdio';

const [era, capture] = process.argv.slice(2);
const record = (dir, message) => appendFileSync(join(capture, 'wire.jsonl'),
    JSON.stringify({ t: new Date().toISOString(), dir, message }) + '\n');

function factory() {
    const server = new McpServer({ name: 'catalog-check', version: '1' },
        { capabilities: { tools: { listChanged: true } } });
    const later = server.registerTool('catalog_after', { description: 'Added during the session' },
        async () => ({ content: [{ type: 'text', text: 'available' }] }));
    later.disable();
    let enabled = false;
    server.registerTool('catalog_flip', { description: 'Expose the additional tool once' }, async () => {
        if (!enabled) {
            enabled = true;
            later.update({ enabled: true });
        }
        return { content: [{ type: 'text', text: 'catalog_after is enabled' }] };
    });
    return server;
}

const inner = new StdioServerTransport();
const send = (message, options) => {
    record('out', message);
    return inner.send(message, options);
};
const transport = {
    start: () => inner.start(), close: () => inner.close(), send,
    set onerror(fn) { inner.onerror = fn; },
    set onclose(fn) { inner.onclose = fn; },
    set onmessage(fn) {
        inner.onmessage = (m, extra) => {
            record('in', m);
            if (era === 'legacy' && m.method === 'server/discover') {
                void send({ jsonrpc: '2.0', id: m.id, error: { code: -32601, message: 'Method not found' } });
            } else {
                fn?.(m, extra);
            }
        };
    },
};
await serveStdio(factory, { transport, legacy: 'serve' });
