"""One mcp-use agent turn against the fixture server, model routed to the mock."""

import asyncio
import json
import os
import sys
import traceback

from langchain_openai import ChatOpenAI
from mcp_use import MCPAgent, MCPClient

server_url = os.environ.get("PROBE_SERVER_URL") or None
command = json.loads(os.environ["PROBE_SERVER_COMMAND"])
server = {"url": server_url} if server_url else {"command": command["command"], "args": command["args"]}


async def main() -> int:
    client = MCPClient.from_dict({"mcpServers": {"probe": server}})
    llm = ChatOpenAI(model="gpt-probe", api_key="probe", base_url=f"{os.environ['PROBE_MOCK_URL']}/v1")
    manager = os.environ.get("PROBE_CONFIG") == "python-server-manager"
    agent = MCPAgent(llm=llm, client=client, max_steps=8, use_server_manager=manager)
    try:
        print(await agent.run(os.environ["PROBE_PROMPT"]))
        return 0
    except Exception:
        print("PROBE_AGENT_ERROR: " + traceback.format_exc(), file=sys.stderr)
        return 1
    finally:
        await client.close_all_sessions()


sys.exit(asyncio.run(main()))
