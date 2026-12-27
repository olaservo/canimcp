# IBM Bob connection negotiation

A server owner deciding whether to keep the legacy handshake needs to know whether Bob can list tools on a 2026-07-28-only endpoint. These are startup captures from Linux x64, 2026-12-27 UTC. Each cell links to the unmodified JSON-RPC log for one endpoint.

| Fixture and client setting | [Bob Shell 2.2.0](https://www.npmjs.com/package/@ibm/bob/v/2.2.0) | [Bob IDE 2.4.0](https://bob.ibm.com/download/) |
| --- | --- | --- |
| Both revisions, HTTP, default | [2025-11-25](shell/default-http/wire.jsonl) | [2025-11-25](ide/default-http/wire.jsonl) |
| Both revisions, stdio, default | [2025-11-25](shell/default-stdio/wire.jsonl) | [2025-11-25](ide/default-stdio/wire.jsonl) |
| Modern only, HTTP, default | [2025 rejected, then 2026](shell/modern-http/wire.jsonl) | [2025 rejected, then 2026](ide/modern-http/wire.jsonl) |
| Modern only, stdio, default | [Repeated 2025, no list](shell/modern-stdio/wire.jsonl) | [Repeated 2025, no list](ide/modern-stdio/wire.jsonl) |
| Both revisions, HTTP, auto | [2026-07-28](shell/auto-http/wire.jsonl) | [2026-07-28](ide/auto-http/wire.jsonl) |
| Modern only, HTTP, auto | [2026-07-28](shell/auto-modern-http/wire.jsonl) | [2026-07-28](ide/auto-modern-http/wire.jsonl) |
| Discovery unavailable, HTTP, auto | [2026 then 2025](shell/fallback-http/wire.jsonl) | [2026 then 2025](ide/fallback-http/wire.jsonl) |

1. The defaults sent initialize at 2025-11-25. A modern-only HTTP server returned HTTP 400 with JSON-RPC error -32022 listing 2026-07-28. Both clients then sent server/discover and tools/list at that revision. With the same error over stdio neither reached tools/list during startup.
2. With protocolNegotiation set to auto, both HTTP clients sent server/discover first and listed tools at 2026-07-28. After -32601 both initialized at 2025-11-25 and listed tools.
3. Both identify as mcp-use 2.4.5 on the wire. The launch process identifies each client. Neither capture establishes which app produced unrelated mcp-use traffic.
4. The [release announcement](https://bob.ibm.com/blog/september-2026-release/) describes support omitted from the [Shell](https://bob.ibm.com/docs/shell/configuration/mcp/mcp-bobshell) and [IDE](https://bob.ibm.com/docs/ide/configuration/mcp/understanding-mcp) version tables. Only negotiation and listing were exercised. No sign-in, model prompt, agent conversation, tool invocation or OAuth flow took place.

## Reproduction

Use Node 24.23.0 and the compiled [CanIMCP fixture](https://github.com/olaservo/canimcp/blob/be0584bcc90d276993856a397233b752f9ec317f/probe/server/fixture-server.ts) and [classifier](https://github.com/olaservo/canimcp/blob/be0584bcc90d276993856a397233b752f9ec317f/probe/classify/negotiation.ts). The raw-jsonrpc.js and fixture-server.js build SHA-256 digests were 84f1dc8069ccd2907cc50ee7d3ea0b83587d711bd9b53a3a375027b5e66d6631 and b63fa72a4521980d8aa3ffd49bfbc255fc666f9bbc0882179e64cf451b438bf4.

Use separate temporary profiles and empty workspaces. Register the endpoints together in each client's global MCP settings. Run node dist/server/fixture-server.js --fixture summary_and_data --mode raw --transport http --port PORT --capture DIRECTORY per HTTP endpoint, bound to loopback at /mcp. Set type to streamable-http and omit protocolNegotiation unless the table says auto. For stdio put the same command in the server entry with --transport stdio and omit --port. Add --era modern for modern-only fixtures or --discover-not-found for discovery unavailable. Use a separate capture directory per entry.

Launch bob chat (commit ec137e856) in a pseudo-terminal and Bob IDE (Linux amd64 deb 1.143.1+bob2.4.0, SHA-256 450cbce9b5c0aca9cdf0f7d78dcbd5fc61bcda63c4cdad900a645155aa1b141b) with headless Ozone and GPU disabled, each in a private D-Bus session. The extracted IDE used the system Chrome sandbox helper. Observe startup for about 15 seconds for Shell and 20 seconds for IDE. Run classifyNegotiation on each directory and compare the request order, version metadata and follow-ups to the wire.
