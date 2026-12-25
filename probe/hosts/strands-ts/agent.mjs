// One Strands (TypeScript) agent turn against the fixture server, model routed to the mock.
// Runs with the pinned packages installed in this directory.
import { Agent, McpClient } from '@strands-agents/sdk';
import { OpenAIModel } from '@strands-agents/sdk/models/openai';
import { AnthropicModel } from '@strands-agents/sdk/models/anthropic';
import { StdioClientTransport } from '@modelcontextprotocol/client/stdio';
import { StreamableHTTPClientTransport } from '@modelcontextprotocol/client';

const mockUrl = process.env.PROBE_MOCK_URL;
const config = process.env.PROBE_CONFIG ?? 'typescript';
const serverUrl = process.env.PROBE_SERVER_URL || undefined;
const serverCommand = JSON.parse(process.env.PROBE_SERVER_COMMAND);

const probe = new McpClient({
  transport: () => (serverUrl ? new StreamableHTTPClientTransport(new URL(serverUrl)) : new StdioClientTransport({ command: serverCommand.command, args: serverCommand.args })),
});
const model =
  config === 'typescript-deferred-anthropic'
    ? new AnthropicModel({ modelId: 'claude-haiku-5-5', apiKey: 'probe', maxTokens: 1024, clientConfig: { baseURL: mockUrl } })
    : new OpenAIModel({ api: 'chat', modelId: 'gpt-probe', apiKey: 'probe', clientConfig: { baseURL: `${mockUrl}/v1` } });

let exitCode = 0;
const agent = new Agent({
  model,
  tools: [probe],
  systemPrompt: 'You call the tool you are asked to call, then report its output.',
  printer: false,
  ...(config.startsWith('typescript-deferred') ? { contextManager: { strategies: ['deferredToolLoading'] } } : {}),
});
try {
  const result = await agent.invoke(process.env.PROBE_PROMPT);
  console.log(String(result));
} catch (e) {
  exitCode = 1;
  console.error(`PROBE_AGENT_ERROR: ${e && e.stack ? e.stack : String(e)}`);
} finally {
  await agent.shutdown().catch(() => undefined);
}
process.exit(exitCode);
