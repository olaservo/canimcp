---
id: deepagents-talon-bounds-mcp-http-timeouts
title: deepagents-talon caps MCP HTTP timeouts and does not follow redirects
kind: nuance
summary: deepagents-talon, the second MCP surface in the deepagents monorepo, caps remote MCP connections at 15 s to connect and 90 s per read, follows no redirects, and gives each server 30 s to list its tools. The registry rows describe deepagents-code.
capabilities:
  - transports.streamableHttp
  - transports.sse
clients:
  - deepagents
specVersions:
  - 2025-11-25
sources:
  - url: https://github.com/langchain-ai/deepagents
    title: libs/talon/deepagents_talon/mcp.py, _mcp_http_client and the timeout constants
    commit: e81a51f7
    path: libs/talon/deepagents_talon/mcp.py:_mcp_http_client,_clamp_timeout
    date: 2026-12-18
  - url: https://github.com/langchain-ai/deepagents
    title: libs/talon/deepagents_talon/mcp.py, load_mcp_tools
    commit: e81a51f7
    path: libs/talon/deepagents_talon/mcp.py:load_mcp_tools
    date: 2026-12-18
status: current
lastVerified: 2026-12-18
---

# deepagents-talon caps MCP HTTP timeouts and does not follow redirects

Read at `e81a51f7`. The same code is at the `deepagents-talon==0.1.3` tag, and `_mcp_http_client` is absent at `deepagents-talon==0.1.2`.

deepagents-talon loads MCP tools through `langchain.mcp`'s `MCPAdapter`. For a server reached over Streamable HTTP or SSE it replaces the transport's HTTP client factory with `_mcp_http_client`.

- Connect, write and pool timeouts are capped at 15 seconds (`_MCP_CONNECT_TIMEOUT_SECONDS`).
- The read timeout is capped at 90 seconds (`_MCP_READ_TIMEOUT_SECONDS`). The same figure is passed as `sse_read_timeout`.
- A timeout the transport asks for is kept when it is shorter than the cap.
- `follow_redirects` is `False`.
- `load_mcp_tools` runs each server's `list_tools` under a 30 second `asyncio.timeout` (`_MCP_LOAD_TIMEOUT_SECONDS`).

deepagents-code sets none of these. The registry's deepagents rows describe deepagents-code.
