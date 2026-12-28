# ChatGPT

OpenAI's chat product. Closed source, so nothing here is a read. The entry joins Apify's curated record, written at 2025-06-18, to Hugging Face MCP traffic. Its tool calls in the feed are split: 83.9% at 2026-07-28, 16.1% at 2025-11-25. Apify's record is under the wire name ChatGPT. The traffic is under openai-mcp, which the feed labels OpenAI ChatGPT, and that label is what joins the two.

## At a glance

| | |
|---|---|
| Registry id | `chatgpt` |
| Vendor | OpenAI |
| Curated declarations | [Apify’s client capability index at 2b28e97](https://github.com/apify/mcp-client-capabilities/blob/2b28e97/src/mcp_client_capabilities/mcp-clients.json) |
| Kind | host. A shipped application. A capability row is what it declares and implements. |
| Category | chat |
| Licence | closed source |
| Home | <https://chatgpt.com> |
| Wire names | `openai-mcp`, `ChatGPT` |
| Speaks | `2025-06-18`, `2025-11-25`, `2026-07-28` |
| Rows describe | `2026-07-28` and every older revision it speaks, not yet split by revision |
| In traffic | evalstate/mcp-clients, window ending 2026-12-09 (see below) |

## Capabilities

| Capability | Status | Known by | At |
|---|---|---|---|
| Transports | — not recorded | | |
| Authentication | — not recorded | | |
| **Tools** | ● full | declared | `2025-06-18` |
| **Resources** | ○ unsupported | declared | `2025-06-18` |
| **Prompts** | ○ unsupported | declared | `2025-06-18` |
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
| &nbsp;&nbsp;↳ io.modelcontextprotocol/tasks | ○ unsupported | observed | `2026-07-28` |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/skills | · untested |  |  |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/events | ◐ partial | declared |  |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ poll | ○ unsupported | declared |  |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ push | ○ unsupported | declared |  |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ webhook | ◐ partial | declared |  |
| Beyond the spec | — not recorded | | |

`●` full  `◐` partial  `◇` opt-in  `○` unsupported  `·` untested  `—` not recorded  `⇧` rests on the parent capability's evidence

Not recorded means nobody has looked, which is not the same claim as unsupported. Under tools.result, full means the field reaches the model on the default conversational path, partial means it does under a condition the notes name, and unsupported means it never does.

## What the table flattens

- **tools** — Hugging Face traffic includes tool calls from this client.
- **elicitation** — Both tiers agree: Apify's record has no elicitation key, and the traffic does not declare it.
- **extensions.io.modelcontextprotocol/ui** — Declared in traffic: the HF telemetry (openai) sees io.modelcontextprotocol/ui in the client capabilities. The telemetry shows the declaration, not how the view is rendered.
- **extensions.io.modelcontextprotocol/tasks** — Not declared in traffic: the HF telemetry (openai) sees the tasks extension in at most half of this client's 2026-07-28 tool calls. No source to read.
- **extensions.io.modelcontextprotocol/skills** — No source to read. The HF telemetry records skills only from a successful skills/list call, and it has seen none from this client, which does not show the client lacks it.
- **extensions.io.modelcontextprotocol/events** — Webhook delivery for eligible cloud tasks in ChatGPT web and desktop conversations and for dots. Workspace controls apply. The guide excludes polling, streaming and the gap and terminated control notifications. It does not specify what the client advertises. No live subscription was tested.
- **extensions.io.modelcontextprotocol/events.poll** — The ChatGPT plugin integration excludes polling.
- **extensions.io.modelcontextprotocol/events.push** — The ChatGPT plugin integration excludes streaming.
- **extensions.io.modelcontextprotocol/events.webhook** — ChatGPT supplies the HTTPS callback with events/subscribe, echoes the server’s verification challenge and accepts signed deliveries.

## Observed in traffic

From [evalstate’s MCP client dataset on Hugging Face](https://huggingface.co/datasets/evalstate/mcp-clients) at [`6a13a612`](https://huggingface.co/datasets/evalstate/mcp-clients/blob/6a13a612cc942d55a1cfff8b0e5e9e8d87f2755a/reports/dashboard-v1.json), report generated 2026-12-10, window 2026-10-11 to 2026-12-09. Grouped as `openai` from wire names `openai-mcp`. Tool calls by revision over the 30 days to 2026-12-09: `2026-07-28` 83.9%, `2025-11-25` 16.1%, `2025-03-26` <0.1%.

| Capability | Observed | At | Registry | Note |
|---|---|---|---|---|
| elicitation | ○ unsupported | `2026-07-28` | ○ unsupported | At most 50% of this client's 2026-07-28 tool calls in the window declared it, and the initialize-era backfill does not have it. |
| elicitation.url | ○ unsupported | `2026-07-28` | — not recorded | At most 50% of this client's 2026-07-28 tool calls in the window declared it, and the initialize-era backfill does not have it. |
| apps | ● full | ? | ● full | Set because the initialize-era backfill (2026-06-07/2026-07-26) has it, or because more than 50% of 2026-07-28 tool calls declared it; the report does not say which, so no revision is recorded. |
| tasks | ○ unsupported | `2026-07-28` | ○ unsupported | At most 50% of this client's 2026-07-28 tool calls in the window declared it. |

`≠` the observed status differs from the registry's. The registry status may be about a different revision; compare the At column with the evidence above. Every row is read against the source's policy block, carried verbatim in `data/observed/hf-mcp-clients.json`.

## Provenance

No source read is recorded for this client. Every claim above comes from another tier.

---

Generated from `data/clients.json`, `data/observed/hf-mcp-clients.json` by `scripts/build-cards.js`. Edit the registry, rerun the probe or the ingest, not this file.
