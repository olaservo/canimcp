// A minimal agent loop on the official TypeScript SDK client: list the server's
// tools, offer them to the model over Chat Completions as probe__<name>, call the
// ones the model asks for, hand back the results, and stop when the model answers
// with text. Only the SDK's defaults: no elicitation, sampling or roots handlers.
import { Client, StreamableHTTPClientTransport } from '@modelcontextprotocol/client';
import { StdioClientTransport } from '@modelcontextprotocol/client/stdio';

const mockUrl = process.env.PROBE_MOCK_URL as string;
const prompt = process.env.PROBE_PROMPT ?? 'Call each of your tools once.';
const negotiation = process.env.PROBE_NEGOTIATION ?? 'auto';
const serverUrl = process.env.PROBE_SERVER_URL || undefined;
const serverCommand = JSON.parse(process.env.PROBE_SERVER_COMMAND as string) as { command: string; args: string[] };
const PREFIX = 'probe__';
const MAX_TURNS = 20;

type Message = Record<string, unknown>;

const client = new Client({ name: 'canimcp-sdk-host', version: '0.1.0' }, { versionNegotiation: { mode: negotiation === 'legacy' ? 'legacy' : 'auto' } });
const transport = serverUrl ? new StreamableHTTPClientTransport(new URL(serverUrl)) : new StdioClientTransport({ command: serverCommand.command, args: serverCommand.args, stderr: 'inherit' });

let exitCode = 0;
try {
  await client.connect(transport);
  const { tools } = await client.listTools();
  const offered = tools.map((t) => ({ type: 'function', function: { name: `${PREFIX}${t.name}`, description: t.description ?? '', parameters: t.inputSchema } }));
  const messages: Message[] = [{ role: 'user', content: prompt }];
  let final = '';
  for (let turn = 0; turn < MAX_TURNS; turn++) {
    const res = await fetch(`${mockUrl}/v1/chat/completions`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ model: 'mock', messages, tools: offered }),
    });
    const body = (await res.json()) as { choices: Array<{ message: Message & { tool_calls?: Array<{ id: string; function: { name: string; arguments: string } }> } }> };
    const message = body.choices[0].message;
    messages.push(message);
    if (!message.tool_calls?.length) {
      final = String(message.content ?? '');
      break;
    }
    for (const call of message.tool_calls) {
      let content: string;
      try {
        const result = await client.callTool({ name: call.function.name.replace(PREFIX, ''), arguments: JSON.parse(call.function.arguments || '{}') });
        content = JSON.stringify(result);
      } catch (e) {
        content = `Error: ${String(e)}`;
      }
      messages.push({ role: 'tool', tool_call_id: call.id, content });
    }
  }
  console.log(final || 'PROBE_NO_FINAL_TEXT');
} catch (e) {
  console.error(`SDK_HOST_ERROR: ${e instanceof Error ? (e.stack ?? e.message) : String(e)}`);
  exitCode = 1;
} finally {
  try {
    await client.close();
  } catch {
    // ignore
  }
}
process.exit(exitCode);
