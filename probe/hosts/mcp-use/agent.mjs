// One mcp-use agent turn against the fixture server, model routed to the mock.
// Runs with the pinned packages installed in this directory.
import { ChatOpenAI } from '@langchain/openai';
import { MCPAgent } from '@mcp-use/agent';
import { MCPAgent as LangChainMCPAgent } from '@mcp-use/agent/langchain';
import { MCPClient } from '@mcp-use/client';

const config = process.env.PROBE_CONFIG ?? 'default';
const baseURL = `${process.env.PROBE_MOCK_URL}/v1`;
const serverUrl = process.env.PROBE_SERVER_URL || undefined;
const serverCommand = JSON.parse(process.env.PROBE_SERVER_COMMAND);

const client = new MCPClient({ mcpServers: { probe: serverUrl ? { url: serverUrl } : { command: serverCommand.command, args: serverCommand.args } } });
const agent =
  config === 'default'
    ? new MCPAgent({ llm: { provider: 'openai-compatible', model: 'gpt-probe', apiKey: 'probe', baseUrl: baseURL }, client })
    : new LangChainMCPAgent({
        llm: new ChatOpenAI({ model: 'gpt-probe', apiKey: 'probe', configuration: { baseURL } }),
        client,
        maxSteps: 6,
        useServerManager: config === 'langchain-server-manager',
      });

let exitCode = 0;
try {
  await agent.initialize();
  console.log(await agent.run({ prompt: process.env.PROBE_PROMPT }));
} catch (e) {
  exitCode = 1;
  console.error(`PROBE_AGENT_ERROR: ${e && e.stack ? e.stack : String(e)}`);
} finally {
  await agent.close().catch(() => undefined);
}
process.exit(exitCode);
