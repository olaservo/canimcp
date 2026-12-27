# IBM Bob Shell

IBM’s command-line coding agent reads global and project MCP settings. Project settings take precedence for servers with the same name. In 2.2.0 the default handshake starts at 2025-11-25. Streamable HTTP also reached 2026-07-28, despite IBM’s version table. The client identified itself as mcp-use 2.4.5.

## At a glance

| | |
|---|---|
| Registry id | `ibm-bob-shell` |
| Vendor | IBM |
| Kind | host. A shipped application. A capability row is what it declares and implements. |
| Category | cli |
| Licence | closed source |
| Home | <https://bob.ibm.com/docs/shell/configuration/mcp/mcp-bobshell> |
| Wire names | not recorded |
| Prefers | `2025-11-25` |
| Speaks | `2024-10-07`, `2024-11-05`, `2025-03-26`, `2025-06-18`, `2025-11-25`, `2026-07-28` |
| Rows describe | `2026-07-28`. What differs on `2025-11-25` is listed under "On 2025-11-25" below |

## Capabilities

| Capability | Status | Known by | At |
|---|---|---|---|
| **Transports** |  |  |  |
| &nbsp;&nbsp;↳ stdio | · untested | verified | `2026-07-28` |
| &nbsp;&nbsp;↳ sse | ○ unsupported | declared | `2025-11-25` |
| &nbsp;&nbsp;↳ streamableHttp | ● full | verified | `2026-07-28` |
| **Authentication** |  |  |  |
| &nbsp;&nbsp;↳ oauth | ● full | declared | `2025-11-25` |
| &nbsp;&nbsp;↳ header | ● full | declared | `2025-11-25` |
| **Tools** | ● full | declared | `2025-11-25` |
| **Resources** | ● full | declared | `2025-11-25` |
| Prompts | — not recorded | | |
| Completions | — not recorded | | |
| Sampling | — not recorded | | |
| Elicitation | — not recorded | | |
| Roots | — not recorded | | |
| Logging | — not recorded | | |
| Instructions | — not recorded | | |
| Icons | — not recorded | | |
| JSON Schema | — not recorded | | |
| **Extensions** | | | |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/ui | — not recorded | | |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/tasks | — not recorded | | |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/skills | — not recorded | | |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/events | — not recorded | | |
| Beyond the spec | — not recorded | | |

`●` full  `◐` partial  `◇` opt-in  `○` unsupported  `·` untested  `—` not recorded  `⇧` rests on the parent capability's evidence

Not recorded means nobody has looked, which is not the same claim as unsupported. Under tools.result, full means the field reaches the model on the default conversational path, partial means it does under a condition the notes name, and unsupported means it never does.

## On 2025-11-25

When a server's newest revision is `2025-11-25`, IBM Bob Shell negotiates it and these rows differ from the table above. Every other row holds on `2025-11-25` too.

| Capability | Status | Known by | At |
|---|---|---|---|
| **Transports** |  |  |  |
| &nbsp;&nbsp;↳ stdio | ● full | verified, declared | `2025-11-25` |
| &nbsp;&nbsp;↳ streamableHttp | ● full | verified, declared | `2025-11-25` |

- **transports.streamableHttp** — The default initialized at 2025-11-25. With protocolNegotiation set to auto, error -32601 on discovery led to the same handshake.

## What the table flattens

- **transports.stdio** — With default settings the client retried initialize at 2025-11-25 after a modern-only server rejected it. No tools/list followed during startup. Other configurations remain untested.
- **transports.sse** — IBM removed the standalone HTTP+SSE transport. Use Streamable HTTP for remote servers.
- **transports.streamableHttp** — The default tried 2025-11-25 first. After error -32022 advertised 2026-07-28, the client retried with server/discover and listed tools. Set protocolNegotiation to auto to use discovery first.
- **tools** — Bob Shell discovers tools and invokes them with arguments.
- **resources** — IBM documents reading individual resources.
- **authentication.oauth** — Bob manages sign-in and token refresh for remote servers.
- **authentication.header** — Remote servers can use custom HTTP headers.

## Provenance

No source read is recorded for this client. Every claim above comes from another tier.

---

Generated from `data/clients.json` by `scripts/build-cards.js`. Edit the registry, rerun the probe or the ingest, not this file.
