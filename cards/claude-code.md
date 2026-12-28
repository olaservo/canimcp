# Claude Code

Anthropic's coding agent for the terminal and IDEs. Closed source, so nothing here is a read. The entry joins Apify's curated record, written at 2025-06-18, to Hugging Face MCP traffic. 99.4% of its tool calls in the feed are at 2026-07-28. The two disagree on elicitation.

## At a glance

| | |
|---|---|
| Registry id | `claude-code` |
| Vendor | Anthropic |
| Curated declarations | [Apify’s client capability index at 2b28e97](https://github.com/apify/mcp-client-capabilities/blob/2b28e97/src/mcp_client_capabilities/mcp-clients.json) |
| Kind | host. A shipped application. A capability row is what it declares and implements. |
| Category | cli |
| Licence | closed source |
| Home | <https://claude.com/product/claude-code> |
| Wire names | `claude-code` |
| Prefers | `2026-07-28` |
| Speaks | `2025-03-26`, `2025-06-18`, `2025-11-25`, `2026-07-28` |
| Rows describe | `2026-07-28`. What differs on `2025-11-25`, `2025-06-18`, `2025-03-26` is listed under "On 2025-11-25" below |
| Probed | `2.1.358` (see below) |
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
| **Elicitation** | · untested | declared | `2025-06-18` |
| **Roots** | ● full | declared | `2025-06-18` |
| Logging | — not recorded | | |
| Instructions | — not recorded | | |
| Icons | — not recorded | | |
| JSON Schema | — not recorded | | |
| **Extensions** | | | |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/ui | ○ unsupported | observed | `2026-07-28` |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/tasks | ◐ partial | observed, declared | `2026-07-28` |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/skills | ◐ partial | verified, declared | `2026-07-28` |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/events | ◇ opt-in | verified, declared | `2026-07-28` |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ poll | ◇ opt-in | verified | `2026-07-28` |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ push | ◇ opt-in | verified | `2026-07-28` |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ webhook | · untested | verified, declared ⇧ | `2026-07-28` |
| **Beyond the spec** |  |  |  |
| &nbsp;&nbsp;↳ deferredToolLoading | ● full | verified, declared | `2026-07-28` |

`●` full  `◐` partial  `◇` opt-in  `○` unsupported  `·` untested  `—` not recorded  `⇧` rests on the parent capability's evidence

Not recorded means nobody has looked, which is not the same claim as unsupported. Under tools.result, full means the field reaches the model on the default conversational path, partial means it does under a condition the notes name, and unsupported means it never does.

## On 2025-11-25

When a server's newest revision is `2025-11-25`, Claude Code negotiates it and these rows differ from the table above. Every other row holds on `2025-11-25` too.

| Capability | Status | Known by | At |
|---|---|---|---|
| **Extensions** | | | |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/events | ○ unsupported | declared | `2025-11-25` |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ poll | ○ unsupported | declared ⇧ | `2025-11-25` |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ push | ○ unsupported | declared ⇧ | `2025-11-25` |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ webhook | ○ unsupported | declared ⇧ | `2025-11-25` |

- **extensions.io.modelcontextprotocol/events** — Claude Code requires a 2026-07-28 server for event subscriptions.

## On 2025-06-18

When a server's newest revision is `2025-06-18`, Claude Code negotiates it and these rows differ from the table above. Every other row holds on `2025-06-18` too.

| Capability | Status | Known by | At |
|---|---|---|---|
| **Extensions** | | | |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/events | ○ unsupported | declared | `2025-06-18` |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ poll | ○ unsupported | declared ⇧ | `2025-06-18` |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ push | ○ unsupported | declared ⇧ | `2025-06-18` |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ webhook | ○ unsupported | declared ⇧ | `2025-06-18` |

- **extensions.io.modelcontextprotocol/events** — Claude Code requires a 2026-07-28 server for event subscriptions.

## On 2025-03-26

When a server's newest revision is `2025-03-26`, Claude Code negotiates it and these rows differ from the table above. Every other row holds on `2025-03-26` too.

| Capability | Status | Known by | At |
|---|---|---|---|
| **Extensions** | | | |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/events | ○ unsupported | declared | `2025-03-26` |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ poll | ○ unsupported | declared ⇧ | `2025-03-26` |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ push | ○ unsupported | declared ⇧ | `2025-03-26` |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ webhook | ○ unsupported | declared ⇧ | `2025-03-26` |

- **extensions.io.modelcontextprotocol/events** — Claude Code requires a 2026-07-28 server for event subscriptions.

## How tool deferral works

While deferral is on. More than one value means it changes with the model, a setting, the product or the size of the catalog.

| | |
|---|---|
| Model sees first | tool names |
| Starts | always, past a size |
| Search run by | client |
| Found tool called | as an ordinary tool |

## What the table flattens

- **tools** — Hugging Face traffic includes tool calls from this client.
- **elicitation** — The tiers disagree. Apify's record has no elicitation key at 2025-06-18. Hugging Face traffic declares elicitation, with no revision recorded, and URL elicitation at 2026-07-28. Neither tier exercised it, and the source cannot be read.
- **bonusFeatures.deferredToolLoading** — On by default for Claude Opus 4, Sonnet 4, Haiku 4.5 and later (4.5 and later on Google Cloud's Agent Platform). It is off on Microsoft Foundry deployments hosted on Azure and with CLAUDE_CODE_DISABLE_EXPERIMENTAL_BETAS. The model gets every MCP tool's name in a system message and loads schemas with the ToolSearch tool. ENABLE_TOOL_SEARCH=false loads every tool up front, and auto or auto:N defers only once the definitions reach 10% or N% of the context window. alwaysLoad keeps a server's or a tool's schemas loaded. When 2.1.358 loads the tools up front under auto, the system message still says to fetch them with ToolSearch, which is not offered.
- **extensions.io.modelcontextprotocol/ui** — Not declared in traffic: the HF telemetry (claude-code) sees io.modelcontextprotocol/ui in at most half of this client's 2026-07-28 tool calls.
- **extensions.io.modelcontextprotocol/tasks** — Depends on the plan. Anthropic's announcement of 2026-11-24 says Tasks is generally available in Claude and Claude Code on Pro, Max and Ultra plans and is rolling out to Team and Enterprise organizations. It names no setting. The MCP docs extension matrix has a check for Claude Code under Tasks. The HF telemetry (claude-code) sees the tasks extension declared in at most half of this client's 2026-07-28 tool calls, and the report does not give the share. No source to read, and no probe has run it.
- **extensions.io.modelcontextprotocol/skills** — Generally available since December 18, 2026. On by default for Pro, Max and Ultra. Team and Enterprise admins can enable it. Anthropic plans to turn it on for eligible members on January 21, 2027 unless admins keep it off. Interactive Claude Code 2.1.353 declared Skills on skills/list. It read SKILL.md and a linked file with resources/read without calling skills/get. The model used the resource reader for the second file.
- **extensions.io.modelcontextprotocol/events** — Beta since 2.1.345. Set CLAUDE_CODE_EXPERIMENTAL_MCP_EVENTS=1 in an eligible local interactive session with Code Mode off. Use a configured HTTP or stdio server on 2026-07-28. Claude.ai connectors are excluded. In 2.1.353 the client advertised Events on stream and poll requests. Only the push session advertised it on server/discover.
- **extensions.io.modelcontextprotocol/events.poll** — With only polling offered, Claude Code called events/poll and followed the cursor to the next issue.
- **extensions.io.modelcontextprotocol/events.push** — With push offered, Claude Code opened events/stream and reported the issue title from notifications/events/event.
- **extensions.io.modelcontextprotocol/events.webhook** — The local probe offered push and poll separately. It did not offer webhooks.

## Verified by the probe

8 records from the live probe (`probe/`), client version `2.1.358`. Each row is one run against the instrumented fixture server with the model mocked; a tool-result verdict says which fixture fields reached the model. Glyphs: `[…]` content, `{…}` structuredContent, `⟨…⟩` the whole envelope, `"…"` a placeholder. Rows whose scenario starts with `conformance/` come from the MCP conformance suite, run through the same adapter; their verdict counts the checks. A config name is followed by its kind when the two differ: `setting` is a switch the client documents, `harness` is probe-written code that uses an API the client leaves to the application. A config that turns on the client's experimental flags names them, and what it shows is experimental behaviour of the build. OS is the system the client ran on, with runs in Docker or WSL counted as Linux. The scenario link opens the record; the raw captures sit next to a probe record, and a conformance link opens the run summary. Overlay: `data/verified/claude-code.json`.

| Scenario | Config | Run | At | Version | OS | Verdict |
|---|---|---|---|---|---|---|
| **tools** | | | | | | |
| [tools.discovery.large](../probe/runs/claude-code@2.1.358/default/both-stdio/tools.discovery.large/record.json) | default | stdio | `2026-07-28` | 2.1.358 | Linux | request 1: 0 of 100 extra tools declared; the system prompt has 100 names, 0 descriptions, 0 schemas \| fixture tool called |
| [tools.discovery.large](../probe/runs/claude-code@2.1.358/tool-search-auto/both-stdio/tools.discovery.large/record.json) | tool-search-auto (setting) | stdio | `2026-07-28` | 2.1.358 | Linux | request 1: 100 of 100 extra tools declared; the system prompt has 100 names, 0 descriptions, 0 schemas; tool definitions has 100 names, 100 descriptions, 100 schemas \| fixture tool called |
| [tools.discovery.large](../probe/runs/claude-code@2.1.358/tool-search-auto-1/both-stdio/tools.discovery.large/record.json) | tool-search-auto-1 (setting) | stdio | `2026-07-28` | 2.1.358 | Linux | request 1: 0 of 100 extra tools declared; the system prompt has 100 names, 0 descriptions, 0 schemas \| fixture tool called |
| [tools.discovery.large](../probe/runs/claude-code@2.1.358/tool-search-off/both-stdio/tools.discovery.large/record.json) | tool-search-off (setting) | stdio | `2026-07-28` | 2.1.358 | Linux | request 1: 100 of 100 extra tools declared; tool definitions has 100 names, 100 descriptions, 100 schemas \| fixture tool called |
| [tools.discovery.small](../probe/runs/claude-code@2.1.358/default/both-stdio/tools.discovery.small/record.json) | default | stdio | `2026-07-28` | 2.1.358 | Linux | request 1: 0 of 8 extra tools declared; the system prompt has 8 names, 0 descriptions, 0 schemas \| fixture tool called |
| [tools.discovery.small](../probe/runs/claude-code@2.1.358/tool-search-auto/both-stdio/tools.discovery.small/record.json) | tool-search-auto (setting) | stdio | `2026-07-28` | 2.1.358 | Linux | request 1: 8 of 8 extra tools declared; the system prompt has 8 names, 0 descriptions, 0 schemas; tool definitions has 8 names, 8 descriptions, 8 schemas \| fixture tool called |
| [tools.discovery.small](../probe/runs/claude-code@2.1.358/tool-search-auto-1/both-stdio/tools.discovery.small/record.json) | tool-search-auto-1 (setting) | stdio | `2026-07-28` | 2.1.358 | Linux | request 1: 8 of 8 extra tools declared; the system prompt has 8 names, 0 descriptions, 0 schemas; tool definitions has 8 names, 8 descriptions, 8 schemas \| fixture tool called |
| [tools.discovery.small](../probe/runs/claude-code@2.1.358/tool-search-off/both-stdio/tools.discovery.small/record.json) | tool-search-off (setting) | stdio | `2026-07-28` | 2.1.358 | Linux | request 1: 8 of 8 extra tools declared; tool definitions has 8 names, 8 descriptions, 8 schemas \| fixture tool called |

## Observed in traffic

From [evalstate’s MCP client dataset on Hugging Face](https://huggingface.co/datasets/evalstate/mcp-clients) at [`6a13a612`](https://huggingface.co/datasets/evalstate/mcp-clients/blob/6a13a612cc942d55a1cfff8b0e5e9e8d87f2755a/reports/dashboard-v1.json), report generated 2026-12-10, window 2026-10-11 to 2026-12-09. Grouped as `claude-code` from wire names `claude-code`. Tool calls by revision over the 30 days to 2026-12-09: `2026-07-28` 99.4%, `2025-11-25` 0.6%, `2025-06-18` <0.1%.

| Capability | Observed | At | Registry | Note |
|---|---|---|---|---|
| elicitation | ● full | ? | · untested ≠ | Set because the initialize-era backfill (2026-06-07/2026-07-26) has it, or because more than 50% of 2026-07-28 tool calls declared it; the report does not say which, so no revision is recorded. |
| elicitation.url | ● full | `2026-07-28` | — not recorded | More than 50% of this client's 2026-07-28 tool calls in the window declared it. |
| apps | ○ unsupported | `2026-07-28` | ○ unsupported | At most 50% of this client's 2026-07-28 tool calls in the window declared it, and the initialize-era backfill does not have it. |
| tasks | ○ unsupported | `2026-07-28` | ◐ partial ≠ | At most 50% of this client's 2026-07-28 tool calls in the window declared it. |

`≠` the observed status differs from the registry's. The registry status may be about a different revision; compare the At column with the evidence above. Every row is read against the source's policy block, carried verbatim in `data/observed/hf-mcp-clients.json`.

## Where the evidence disagrees

- **elicitation** — recorded as `untested`, but declared-tier evidence at `2025-06-18` says `unsupported`.
  <br>apify/mcp-client-capabilities `2b28e97` (2026-11-15) — No elicitation key on the claude-code record.
- **extensions.io.modelcontextprotocol/tasks** — recorded as `partial`, but observed-tier evidence at `2026-07-28` says `unsupported`.
  <br>evalstate/mcp-clients 2026-09-27/2026-11-25 (2026-11-26) — At most 50% of this client's 2026-07-28 tool calls in the window declared it.
- **extensions.io.modelcontextprotocol/tasks** — recorded as `partial`, but declared-tier evidence at `?` says `full`.
  <br>modelcontextprotocol/modelcontextprotocol `f6120005` (2026-12-18) — The extension client matrix has a check for Claude Code under Tasks, with no plan condition.
- **extensions.io.modelcontextprotocol/skills** — recorded as `partial`, but declared-tier evidence at `?` says `full`.
  <br>modelcontextprotocol/modelcontextprotocol `f6120005` (2026-12-18) — The extension client matrix has a check for Claude Code under Skills, with no plan condition.

## Provenance

No source read is recorded for this client. Every claim above comes from another tier.

---

Generated from `data/clients.json`, `data/verified/claude-code.json`, `data/observed/hf-mcp-clients.json` by `scripts/build-cards.js`. Edit the registry, rerun the probe or the ingest, not this file.
