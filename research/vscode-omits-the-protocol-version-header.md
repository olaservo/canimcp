---
id: vscode-omits-the-protocol-version-header
title: VS Code sends no MCP-Protocol-Version header on Streamable HTTP requests
kind: idiosyncrasy
summary: VS Code's reviewed Streamable HTTP transport omits MCP-Protocol-Version after initialization. The client also accepts the server's returned protocolVersion without checking it.
capabilities:
  - transports.streamableHttp
  - protocol.protocolVersionHeader
clients:
  - vscode
specVersions:
  - 2025-06-18
  - 2025-11-25
specAssessments:
  - finding: At c7aacae9, a source read found that VS Code omits MCP-Protocol-Version on Streamable HTTP requests to the MCP endpoint after initialization.
    level: MUST
    outcome: not-met
    clauses:
      - https://modelcontextprotocol.io/specification/2025-06-18/basic/transports#protocol-version-header
      - https://modelcontextprotocol.io/specification/2025-11-25/basic/transports#protocol-version-header
    evidence: https://github.com/microsoft/vscode/blob/c7aacae906429c6fb3a57f575331aacb114b4f94/src/vs/workbench/api/common/extHostMcp.ts
sources:
  - url: https://github.com/microsoft/vscode
    title: extHostMcp.ts, McpHTTPHandle._sendStreamableHttp
    commit: c7aacae9
    path: src/vs/workbench/api/common/extHostMcp.ts:McpHTTPHandle._sendStreamableHttp
    date: 2026-12-06
  - url: https://github.com/microsoft/vscode
    title: extHostMcp.ts, _fetchWithAuthRetry, the only place the header is set
    commit: c7aacae9
    path: src/vs/workbench/api/common/extHostMcp.ts:McpHTTPHandle._fetchWithAuthRetry
    date: 2026-12-06
  - url: https://github.com/microsoft/vscode
    title: mcpServerRequestHandler.ts, initialize and the stored reply
    commit: c7aacae9
    path: src/vs/workbench/contrib/mcp/common/mcpServerRequestHandler.ts:McpServerRequestHandler.create
    date: 2026-12-06
  - url: https://modelcontextprotocol.io/specification/2025-11-25/basic/transports
    title: Streamable HTTP, protocol version header
    date: 2026-11-20
status: current
lastVerified: 2026-12-06
---

# VS Code sends no MCP-Protocol-Version header on Streamable HTTP requests

The 2025-06-18 and 2025-11-25 transports require a client using HTTP to send `MCP-Protocol-Version` on every request after initialization. The header should carry the negotiated version. A server that receives no header should assume 2025-03-26 only if it has no other way to identify the version.

At `8e900494` the only code that sets the header is `_fetchWithAuthRetry` in `src/vs/workbench/api/common/extHostMcp.ts`. It builds `{ 'MCP-Protocol-Version': MCP.LATEST_PROTOCOL_VERSION }` for the protected resource and authorization server metadata fetches made after a 401 or 403. `_sendStreamableHttp` sends the configured headers, `Content-Type`, `Accept` and `Mcp-Session-Id`. The GET backchannel adds `Accept` and `Last-Event-ID`, and the DELETE on close adds `Mcp-Session-Id`. A case-insensitive search of `src` for `mcp-protocol-version` outside tests finds only those two lines.

The client sends `protocolVersion: "2025-11-25"` in `initialize` and stores the server's reply without comparing versions. A server that answers with an older revision is used as if nothing changed.

A server that gates 2025-06-18 or later behaviour on the header sees VS Code as a 2025-03-26 client on every request after `initialize`, while the `initialize` body says 2025-11-25. Servers that only read the body are unaffected. This was read from source and not observed against a server.
