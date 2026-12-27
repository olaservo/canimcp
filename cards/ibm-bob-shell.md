# IBM Bob Shell

IBM’s command-line coding agent reads global and project MCP settings. Project settings take precedence for servers with the same name. IBM lists support through 2025-11-25 and explicitly excludes 2026-07-28. These claims come from IBM’s documentation.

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
| Speaks | `2024-10-07`, `2024-11-05`, `2025-03-26`, `2025-06-18`, `2025-11-25` |
| Rows describe | `2025-11-25`, the newest revision it speaks |

## Capabilities

| Capability | Status | Known by | At |
|---|---|---|---|
| **Transports** |  |  |  |
| &nbsp;&nbsp;↳ stdio | ● full | declared | `2025-11-25` |
| &nbsp;&nbsp;↳ sse | ○ unsupported | declared | `2025-11-25` |
| &nbsp;&nbsp;↳ streamableHttp | ● full | declared | `2025-11-25` |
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

## What the table flattens

- **transports.sse** — IBM removed the standalone HTTP+SSE transport. Use Streamable HTTP for remote servers.
- **tools** — Bob Shell discovers tools and invokes them with arguments.
- **resources** — IBM documents reading individual resources.
- **authentication.oauth** — Bob manages sign-in and token refresh for remote servers.
- **authentication.header** — Remote servers can use custom HTTP headers.

## Provenance

No source read is recorded for this client. Every claim above comes from another tier.

---

Generated from `data/clients.json` by `scripts/build-cards.js`. Edit the registry, rerun the probe or the ingest, not this file.
