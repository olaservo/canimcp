// One server-side skill for a release engineer looking up the staging workflow.
// The optional stdio event uses the same server implementation as the runner.
import { createHash } from 'node:crypto';
import { appendFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { createInterface } from 'node:readline';
import { ExtensionServer } from '../../dist/server/extensions.js';

const [log, mode] = process.argv.slice(2);
if (!log) throw new Error('Pass a wire log path and optionally http or events-push/events-poll');
const info = { name: 'release-handbook', version: '1.0.0' };
const frontmatter = { name: 'release-check', description: 'Find the staging checkout procedure.' };
const files = {
  'SKILL.md': '---\nname: release-check\ndescription: Find the staging checkout procedure.\n---\n\nUse the staging checklist in checklist.md. Its reference is CATALOG_7bf4.\n',
  'checklist.md': 'Staging checklist CHECK_81de. Confirm that the service reports the release version.\n',
};
const uri = (path) => 'skill://release-check/' + path;
const resources = Object.entries(files).map(([path, body]) => ({
  uri: uri(path), size: Buffer.byteLength(body), digest: 'sha256:' + createHash('sha256').update(body).digest('hex'),
}));
const skill = { uri: uri('SKILL.md'), frontmatter, resources };
const events = ['events-push', 'events-poll'].includes(mode) ? new ExtensionServer(mode, {}) : undefined;
const prefix = 'io.modelcontextprotocol/';
const capabilities = { resources: {}, extensions: { [prefix + 'skills']: {}, ...events?.capabilities() } };
const record = (dir, message) => appendFileSync(log, JSON.stringify({ dir, message }) + '\n');

function handle(request, send) {
  const { id, method, params = {} } = request;
  record('in', request);
  if (id === undefined) return;
  const modern = method === 'server/discover' || params._meta?.[prefix + 'protocolVersion'] === '2026-07-28';
  const ok = (data, cache = false) => {
    const extra = modern ? { resultType: 'complete', _meta: { [prefix + 'serverInfo']: info },
      ...(cache ? { ttlMs: 0, cacheScope: 'private' } : {}) } : {};
    send({ jsonrpc: '2.0', id, result: { ...data, ...extra } });
  };
  const error = (code, message) => send({ jsonrpc: '2.0', id, error: { code, message } });
  switch (method) {
    case 'server/discover': return ok({ supportedVersions: ['2026-07-28'], capabilities }, true);
    case 'initialize': return ok({ protocolVersion: '2025-11-25', capabilities, serverInfo: info });
    case 'ping': return ok({});
    case 'skills/list': return ok({ skills: [skill] }, true);
    case 'skills/get': return params.uri === skill.uri ? ok({ skill }, true) : error(-32602, 'Unknown skill');
    case 'resources/list': return ok({ resources: [] }, true);
    case 'resources/templates/list': return ok({ resourceTemplates: [] }, true);
    case 'resources/read': {
      const path = Object.keys(files).find((name) => uri(name) === params.uri);
      if (!path) return error(-32002, 'Unknown resource');
      return ok({ contents: [{ uri: params.uri, mimeType: 'text/markdown', text: files[path] }] }, true);
    }
    default: {
      if (modern && events && method.startsWith('events/')) {
        const reply = events.handle(method, params, id);
        if (reply?.result) return ok(reply.result, method === 'events/list');
        if (reply?.stream) return reply.stream(send);
      }
      return error(-32601, 'Method not found');
    }
  }
}

if (mode === 'http') {
  const server = createServer(async (req, res) => {
    if (req.method !== 'POST' || req.url !== '/mcp') return res.writeHead(405).end();
    let body = '';
    for await (const chunk of req) body += chunk;
    const message = JSON.parse(body);
    handle(message, (reply) => {
      record('out', reply);
      res.writeHead(200, { 'Content-Type': 'application/json' }).end(JSON.stringify(reply));
    });
    if (message.id === undefined) res.writeHead(202).end();
  });
  server.listen(0, '127.0.0.1', () => console.log('http://127.0.0.1:' + server.address().port + '/mcp'));
} else {
  const input = createInterface({ input: process.stdin });
  input.on('line', (line) => handle(JSON.parse(line), (reply) => {
    record('out', reply);
    process.stdout.write(JSON.stringify(reply) + '\n');
  }));
  input.on('close', () => process.exit(0));
}
