# Claude.ai

Anthropic's chat product. Closed source, so nothing here is a read. The entry joins Apify's curated record, written at 2025-06-18, to Hugging Face MCP traffic. 99.0% of its tool calls in the feed are at 2026-07-28.

## At a glance

| | |
|---|---|
| Registry id | `claude-ai` |
| Vendor | Anthropic |
| Curated declarations | [Apify’s client capability index at 2b28e97](https://github.com/apify/mcp-client-capabilities/blob/2b28e97/src/mcp_client_capabilities/mcp-clients.json) |
| Kind | host. A shipped application. A capability row is what it declares and implements. |
| Category | chat |
| Licence | closed source |
| Home | <https://claude.ai> |
| Wire names | `Anthropic/ClaudeAI`, `claude-ai` |
| Prefers | `2026-07-28` |
| Speaks | `2025-06-18`, `2025-11-25`, `2026-07-28` |
| Rows describe | `2026-07-28` and every older revision it speaks, not yet split by revision |
| In traffic | evalstate/mcp-clients, window ending 2026-12-09 (see below) |

## Capabilities

| Capability | Status | Known by | At |
|---|---|---|---|
| Transports | — not recorded | | |
| Authentication | — not recorded | | |
| **Tools** | ● full | declared | `2025-06-18` |
| **Resources** | ● full | declared | `2025-06-18` |
| **Prompts** | ● full | declared | `2025-06-18` |
| Completions | — not recorded | | |
| **Sampling** | ○ unsupported | declared | `2025-06-18` |
| **Elicitation** | ○ unsupported | declared | `2025-06-18` |
| **Roots** | ○ unsupported | declared | `2025-06-18` |
| Logging | — not recorded | | |
| Instructions | — not recorded | | |
| Icons | — not recorded | | |
| JSON Schema | — not recorded | | |
| **Extensions** | | | |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/ui | ● full | observed |  |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/tasks | ◐ partial | observed, declared | `2026-07-28` |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/skills | ◐ partial | declared |  |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/events | · untested |  |  |
| Beyond the spec | — not recorded | | |

`●` full  `◐` partial  `◇` opt-in  `○` unsupported  `·` untested  `—` not recorded  `⇧` rests on the parent capability's evidence

Not recorded means nobody has looked, which is not the same claim as unsupported. Under tools.result, full means the field reaches the model on the default conversational path, partial means it does under a condition the notes name, and unsupported means it never does.

## What the table flattens

- **tools** — Hugging Face traffic includes tool calls from this client.
- **elicitation** — Both tiers agree: Apify's record has no elicitation key, and the traffic does not declare it.
- **extensions.io.modelcontextprotocol/ui** — Declared in traffic: the HF telemetry (claude-ai) sees io.modelcontextprotocol/ui in the client capabilities. The telemetry shows the declaration, not how the view is rendered.
- **extensions.io.modelcontextprotocol/tasks** — Depends on the plan. Anthropic's announcement of 2026-11-24 says Tasks is generally available in Claude and Claude Code on Pro, Max and Ultra plans and is rolling out to Team and Enterprise organizations. It names no setting. The MCP docs extension matrix has a check for Claude (web) under Tasks. The announcement says Claude and does not name claude.ai, the desktop app or the mobile apps. The matrix row is Claude (web), and its Claude Desktop row has no check. The HF telemetry (claude-ai) sees the tasks extension declared in at most half of this client's 2026-07-28 tool calls, and the report does not give the share. No source to read, and no probe has run it.
- **extensions.io.modelcontextprotocol/skills** — Depends on the plan. Anthropic's announcement of 2026-11-24 says Skills over MCP is in public beta in Claude and Claude Code, on by default on Pro, Max and Ultra plans, available on Team plans once an admin enables it, and coming soon to Enterprise. The MCP docs extension matrix has a check for Claude (web) under Skills. The announcement says Claude and does not name claude.ai, the desktop app or the mobile apps. The matrix row is Claude (web), and its Claude Desktop row has no check. The HF telemetry records skills only from a successful skills/list call, and it has seen none from this client, which does not show the client lacks it. No source to read, and no probe has run it.
- **extensions.io.modelcontextprotocol/events** — No source to read, and the HF telemetry does not report events.

## Observed in traffic

From [evalstate’s MCP client dataset on Hugging Face](https://huggingface.co/datasets/evalstate/mcp-clients) at [`6a13a612`](https://huggingface.co/datasets/evalstate/mcp-clients/blob/6a13a612cc942d55a1cfff8b0e5e9e8d87f2755a/reports/dashboard-v1.json), report generated 2026-12-10, window 2026-10-11 to 2026-12-09. Grouped as `claude-ai` from wire names `Anthropic/ClaudeAI`. Tool calls by revision over the 30 days to 2026-12-09: `2026-07-28` 99%, `2025-11-25` 1%.

| Capability | Observed | At | Registry | Note |
|---|---|---|---|---|
| elicitation | ○ unsupported | `2026-07-28` | ○ unsupported | At most 50% of this client's 2026-07-28 tool calls in the window declared it, and the initialize-era backfill does not have it. |
| elicitation.url | ○ unsupported | `2026-07-28` | — not recorded | At most 50% of this client's 2026-07-28 tool calls in the window declared it, and the initialize-era backfill does not have it. |
| apps | ● full | ? | ● full | Set because the initialize-era backfill (2026-06-07/2026-07-26) has it, or because more than 50% of 2026-07-28 tool calls declared it; the report does not say which, so no revision is recorded. |
| tasks | ○ unsupported | `2026-07-28` | ◐ partial ≠ | At most 50% of this client's 2026-07-28 tool calls in the window declared it. |

`≠` the observed status differs from the registry's. The registry status may be about a different revision; compare the At column with the evidence above. Every row is read against the source's policy block, carried verbatim in `data/observed/hf-mcp-clients.json`.

## Where the evidence disagrees

- **extensions.io.modelcontextprotocol/tasks** — recorded as `partial`, but observed-tier evidence at `2026-07-28` says `unsupported`.
  <br>evalstate/mcp-clients 2026-09-27/2026-11-25 (2026-11-26) — At most 50% of this client's 2026-07-28 tool calls in the window declared it.
- **extensions.io.modelcontextprotocol/tasks** — recorded as `partial`, but declared-tier evidence at `?` says `full`.
  <br>modelcontextprotocol/modelcontextprotocol `f6120005` (2026-12-18) — The extension client matrix has a check for Claude (web) under Tasks, with no plan condition.
- **extensions.io.modelcontextprotocol/skills** — recorded as `partial`, but declared-tier evidence at `?` says `full`.
  <br>modelcontextprotocol/modelcontextprotocol `f6120005` (2026-12-18) — The extension client matrix has a check for Claude (web) under Skills, with no plan condition.

## Provenance

No source read is recorded for this client. Every claim above comes from another tier.

---

Generated from `data/clients.json`, `data/observed/hf-mcp-clients.json` by `scripts/build-cards.js`. Edit the registry, rerun the probe or the ingest, not this file.
