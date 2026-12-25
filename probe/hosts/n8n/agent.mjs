// One @n8n/agents turn against the fixture server, model routed to the mock.
// Runs with the pinned package installed in this directory.
import { Agent, McpClient } from '@n8n/agents';

const serverUrl = process.env.PROBE_SERVER_URL || undefined;
const serverCommand = JSON.parse(process.env.PROBE_SERVER_COMMAND);
const deferred = process.env.PROBE_CONFIG === 'tool-catalog';

const client = new McpClient([{ name: 'probe', ...(serverUrl ? { url: serverUrl } : { command: serverCommand.command, args: serverCommand.args }) }]);
const agent = new Agent('probe-agent')
  .model({ id: 'openai/gpt-probe', apiKey: 'probe', baseURL: `${process.env.PROBE_MOCK_URL}/v1` })
  .instructions('You call the tool you are asked to call, then report its output.');
if (deferred) agent.mcp(client, { deferred: true }).toolDeferral({ mode: 'tool-catalog' });
else agent.mcp(client);

let exitCode = 0;
try {
  const result = await agent.generate(process.env.PROBE_PROMPT);
  if (result.error) throw result.error;
  console.log(result.messages.flatMap((m) => m.content ?? []).filter((c) => c.type === 'text').map((c) => c.text).join('\n'));
} catch (e) {
  exitCode = 1;
  console.error(`PROBE_AGENT_ERROR: ${e && e.stack ? e.stack : String(e)}`);
} finally {
  await client.close().catch(() => undefined);
}
process.exit(exitCode);
