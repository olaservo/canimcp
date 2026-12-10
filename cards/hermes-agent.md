# Hermes Agent

Python agent CLI, desktop app and gateway from Nous Research. The second client here on the mcp Python SDK and the counterpart to fast-agent on it: same library. Since 60c82ecbb0 (canary builds from 2026-12-04, not in stable v0.23.6) the default protocol: auto sends server/discover at 2026-07-28 first and falls back to initialize. Earlier releases lead with initialize and probe server/discover only when a server rejects it. One MCP client serves every surface.

## At a glance

| | |
|---|---|
| Registry id | `hermes-agent` |
| Vendor | Nous Research |
| Kind | host. A shipped application. A capability row is what it declares and implements. |
| Category | cli |
| Platforms | windows, macos, linux |
| Licence | MIT |
| Source | <https://github.com/NousResearch/hermes-agent> |
| Home | <https://github.com/NousResearch/hermes-agent> |
| Wire names | `hermes-agent`, `hermes-probe`, `hermes` |
| SDK | `mcp` 2.3.0 · declares `==2.3.0` · official Python SDK · unpatched |
| Prefers | `2026-07-28` |
| Speaks | `2024-11-05`, `2025-03-26`, `2025-06-18`, `2025-11-25`, `2026-07-28` |
| Rows describe | `2026-07-28` and every older revision it speaks, not yet split by revision |
| Source last updated | 2026-12-06 |
| Last read | 2026-12-06 |
| Probed | `0.23.0+689.ga9ff979` (see below) |

## Capabilities

| Capability | Status | Known by | At |
|---|---|---|---|
| **Transports** |  |  |  |
| &nbsp;&nbsp;↳ stdio | ● full | read | `2025-11-25` |
| &nbsp;&nbsp;↳ streamableHttp | ● full | read | `2025-11-25` |
| &nbsp;&nbsp;↳ sse | ● full | read | `2025-11-25` |
| **Authentication** |  |  |  |
| &nbsp;&nbsp;↳ oauth | ● full | read | `2025-11-25` |
| &nbsp;&nbsp;↳ headers | ● full | read | `2025-11-25` |
| **Tools** | ● full | read | `2025-11-25` |
| &nbsp;&nbsp;↳ listChanged | ● full | read | `2025-11-25` |
| &nbsp;&nbsp;↳ result | ● full | read | `2025-11-25` |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ content | ● full | read ⇧ | `2025-11-25` |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ structuredContent | ◐ partial | read ⇧ | `2025-11-25` |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ _meta | ◐ partial | read ⇧ | `2025-11-25` |
| **Resources** | ● full | read | `2025-11-25` |
| &nbsp;&nbsp;↳ listChanged | ○ unsupported | read | `2025-11-25` |
| &nbsp;&nbsp;↳ subscribe | ○ unsupported | read | `2025-11-25` |
| **Prompts** | ● full | read | `2025-11-25` |
| &nbsp;&nbsp;↳ listChanged | ○ unsupported | read | `2025-11-25` |
| **Completions** | ○ unsupported | read | `2025-11-25` |
| **Sampling** | ● full | read, declared | `2025-11-25` |
| &nbsp;&nbsp;↳ tools | ◇ opt-in | read, declared | `2025-11-25` |
| **Elicitation** | ◐ partial | read, declared | `2025-11-25` |
| &nbsp;&nbsp;↳ form | ● full | read, declared | `2025-11-25` |
| &nbsp;&nbsp;↳ url | ○ unsupported | read, declared | `2025-11-25` |
| **Roots** | ○ unsupported | read, declared | `2025-11-25` |
| **Logging** | ◐ partial | read | `2025-11-25` |
| **Instructions** | ○ unsupported | read | `2025-11-25` |
| Icons | — not recorded | | |
| JSON Schema | — not recorded | | |
| **Extensions** | | | |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/ui | ○ unsupported | read | `2026-07-28` |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/tasks | ○ unsupported | read | `2025-11-25` |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/skills | ○ unsupported | read | `2026-07-28` |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/events | ◇ opt-in | read | `2025-11-25` |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ webhook | ◇ opt-in | read ⇧ | `2025-11-25` |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ poll | ○ unsupported | read ⇧ | `2025-11-25` |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ push | ○ unsupported | read ⇧ | `2025-11-25` |
| **Beyond the spec** |  |  |  |
| &nbsp;&nbsp;↳ modelInitiatedResourceRead | ● full | read | `2025-11-25` |
| &nbsp;&nbsp;↳ toolDescriptionScrubbing | ◐ partial | read | `2025-11-25` |
| &nbsp;&nbsp;↳ deferredToolLoading | ● full | read | `2025-11-25` |
| &nbsp;&nbsp;↳ resultSpillover | ● full | read | `2025-11-25` |
| &nbsp;&nbsp;↳ sessionRecovery | ● full | read | `2025-11-25` |
| &nbsp;&nbsp;↳ nonMcpEndpointDetection | ● full | read | `2025-11-25` |
| &nbsp;&nbsp;↳ trustTiers | ● full | read | `2025-11-25` |
| &nbsp;&nbsp;↳ declaredToolCosts | ● full | read | `2025-11-25` |
| &nbsp;&nbsp;↳ lazyServerStart | ● full | read | `2025-11-25` |

`●` full  `◐` partial  `◇` opt-in  `○` unsupported  `·` untested  `—` not recorded  `⇧` rests on the parent capability's evidence

Not recorded means nobody has looked, which is not the same claim as unsupported. Under tools.result, full means the field reaches the model on the default conversational path, partial means it does under a condition the notes name, and unsupported means it never does.

## What the table flattens

- **transports.stdio** — The SDK's stdio_client. Spawned process groups are registered with a shared parent-death supervisor and a spawn ledger, and on Windows Hermes first puts itself in a kill-on-close job object, so a hard kill of Hermes does not leave children running. Server stderr goes to a shared log file, orphans from earlier attempts are reaped before each spawn, and a session can be recycled on idle_timeout_seconds or max_lifetime_seconds. npx, uvx and pipx packages get an OSV malware check before spawn, which fails open on timeout. The handshake is bounded by connect_timeout inside the coroutine.
- **transports.streamableHttp** — The default for a server configured with a url. Hermes imports the SDK's streamable_http_client and builds its own httpx client, which adds a 10 MiB body cap, proxy settings from the environment and the OS, and optional mTLS client certificates. With protocol: auto, the default, the first request is server/discover at 2026-07-28. It falls back to initialize when discover is answered with an error or the SDK's 10 s discover timeout passes, but not when Hermes' own connect timeout (60 s) expires or header credentials were rejected with a 401 or 403. With protocol: legacy or handshake the MCP-Protocol-Version header is seeded from the handshake-era constant.
- **transports.sse** — Selected by transport: sse, and also used as a fallback. When the first Streamable HTTP connect is rejected with 400, 405, 406 or 411, or with the SDK's -32603 "Server returned an error response", Hermes retries over SSE and keeps SSE for later reconnects. The fallback does not fire on a timeout, an auth error, a reconnect after a working session, or with strict_redirect_headers, which SSE refuses at connect.
- **authentication.oauth** — Opt-in through auth: oauth on the server entry, on the SDK's OAuthClientProvider. Since v0.23.6 a url server without auth: oauth that answers 401 on a tool call returns a needs_reauth error naming hermes mcp login, which runs OAuth for that entry and saves auth: oauth. By default the client_id is Hermes' Client ID Metadata Document URL when the server supports CIMD, else RFC 7591 dynamic registration with application_type native. Tokens persist per server, are reloaded when another process refreshes them, and are bound to the issuer. An RFC 8628 device flow runs only on request, through hermes mcp login --flow device or oauth.flow: device. The web dashboard can receive the browser callback in place of a loopback listener.
- **authentication.headers** — Arbitrary headers per server entry, plus an optional identity_header carrying a static value or the active Hermes profile name. Authorization is always dropped on a cross-origin redirect, and strict_redirect_headers drops every configured header there.
- **tools** — Paginated: a shared helper follows nextCursor across up to 50 pages for tools, resources and prompts, holding the server's RPC lock, and reads SEP-2549 cache hints from the first page. tools/list is sent only when the server advertised tools. Registered names are mcp__<server>__<tool>, clamped to 64 characters with a hash suffix. Tool descriptions are checked against ten prompt-injection patterns, which log a warning and block nothing.
- **tools.listChanged** — A message_handler on the session watches notifications/tools/list_changed and schedules a background refresh, kept strongly referenced so it is not garbage-collected mid-flight. The refresh re-paginates under the RPC lock and deregisters only the names that went away.
- **tools.result** — Both fields reach the model in one JSON string unless the text mirrors the JSON. Over 2,000,000 serialized characters the structured value is replaced by a head-and-tail truncated string.
- **tools.result.content** — Text blocks joined with newlines under a result key in a JSON string.
- **tools.result.structuredContent** — Appended as a structuredContent key unless a text block is an exact JSON copy of it, in which case the copy is dropped. With empty content it becomes the result value. Ignored on isError.
- **tools.result._meta** — Application keys ride along as a _meta key; protocol-reserved keys are stripped.
- **resources** — Reachable by the model, not only listed. Hermes materializes per-server mcp__<server>__list_resources and mcp__<server>__read_resource tools, registered only when the server's own capabilities advertised resources, and suppressible with tools.resources on the server entry. ResourceLink results are rewritten to point at the same server's read_resource tool. A server tool whose name normalises to the same name wins over the utility.
- **resources.listChanged** — notifications/resources/list_changed is matched and logged at debug level as ignored. The utility tools query the server on every call, so nothing cached goes stale. The August entry recorded this as full; the same ignore branch was already there at a24c12d1.
- **resources.subscribe** — Nothing calls resources/subscribe. Hermes learns about resource changes only from the list-changed notification.
- **prompts** — Same shape as resources: per-server mcp__<server>__list_prompts and mcp__<server>__get_prompt tools, gated on the server having advertised prompts and suppressible with tools.prompts.
- **prompts.listChanged** — notifications/prompts/list_changed is matched and logged at debug level as ignored. The August entry recorded this as full; the same ignore branch was already there at a24c12d1.
- **completions** — No completion/complete call anywhere. Neither prompt arguments nor resource template variables get server-side completion.
- **sampling** — Declared and served by default: sampling.enabled defaults to true on the server entry. Requests are rate-limited, ten a minute by default, audited to the log with model and token counts, and a failure is returned as ErrorData. A docstring records sampling as deprecated upstream under SEP-2577.
- **sampling.tools** — Opt-in per server through expose_client_tools, off by default. Server-sent tools are forwarded to the model and CreateMessageResultWithTools is returned whatever the setting. At a24c12d1 the sub-capability was always declared.
- **elicitation** — Declared and served by default: elicitation.enabled defaults to true. Hermes passes only an elicitation callback, and mcp 2.3.0 turns any callback into a declaration of both form and url modes. Form requests are asked on the agent's clarify surface, with the approval prompt as fallback, and accept, decline and error counts are tracked per server.
- **elicitation.form** — When the tool call that triggered the request runs on a surface with a clarify callback (CLI, TUI, Desktop, messaging) and a user can answer, Hermes asks for each schema field, validates answers by type, re-asks a wrong answer up to twice, and returns the values as content. Otherwise it falls back to a yes/no consent prompt. On accept, that fallback fills content only for a form with no required fields, a single required boolean, or a single required enum offering allow_once, and declines any other form. A request outside a tool call, such as during resources/read or prompts/get, takes the fallback. A timeout or exception still fails closed. Through 9dcf7714, accept returned empty content.
- **elicitation.url** — URL-mode requests are declined with a log line. The url capability is declared anyway, because the SDK declares it whenever an elicitation callback is set. The August entry recorded this as full; the decline was already there at a24c12d1.
- **roots** — No list_roots_callback is passed at either session construction site and no roots handler exists anywhere in the client, so nothing is declared and roots/list is never answered. Hermes is the second client read here that does not reach the SDK roots.listChanged problem at all, for the same reason as OpenClaw: it never opts in.
- **logging** — Receives but does not steer. A logging_callback routes notifications/message into Hermes' own logging, tagged with the server name, mapping MCP levels onto Python ones and truncating a single payload at 2000 characters so a chatty or broken server cannot flood the log. The docstring records that without it the SDK's default callback discards them, so server-side warnings during a tool call were invisible, and credits the fix as a port of an opencode change. Nothing calls logging/setLevel, so the server's default verbosity is whatever it chooses.
- **instructions** — The instructions field of the negotiation result is never read. Only capabilities is consumed, to gate the resource and prompt utility tools.
- **bonusFeatures.modelInitiatedResourceRead** — The model can read a resource with no user in the loop, through the per-server read_resource tool, provided the server advertised resources.
- **bonusFeatures.toolDescriptionScrubbing** — Ten regexes check every MCP tool description for prompt-injection patterns and log a warning; the text reaches the model unchanged. What is removed is Unicode tag characters and bidi embedding, override and isolate controls. The August entry called the regex pass scrubbing; it was warn-only then too.
- **bonusFeatures.deferredToolLoading** — MCP tools are removed from the model-visible tool array by default and replaced with a tool_search, tool_describe and tool_call bridge, with a catalog listing embedded in the bridge's description under a token budget that degrades through five fixed forms rather than truncating. Core Hermes tools are deferred only when named in a curated list.
- **bonusFeatures.resultSpillover** — An MCP result past 50,000 characters, configurable through tool_budget.mcp_result_size_chars and tighter than the 100,000 generic default, is written to a spillover file and replaced in context by a block naming its size, path and a read_file recovery line. A single result is hard-capped at 2,000,000 characters with a head and tail split around an omission notice.
- **bonusFeatures.sessionRecovery** — Expired HTTP sessions are detected and the transport reconnected. The call is retried once only for tools annotated readOnlyHint: true on a trust: full server; any other tool gets the transport healed and an outcome_uncertain error instead of a replay. A connect-failure cooldown keeps a dead server from being retried in a tight loop, and a parked server first probes after 300 seconds, doubling after each failed revival up to 3600. A stdio server marked single_instance that fails its initial connect attempts parks with no timed probe until an explicit reconnect.
- **bonusFeatures.nonMcpEndpointDetection** — A URL that answers HEAD or GET with a content type outside the MCP media types is POSTed a hand-written minimal initialize frame at 2025-03-26, naming itself hermes-probe, before Hermes raises NonMcpEndpointError. The check is skipped for SSE, OAuth servers and any server that has connected before.
- **bonusFeatures.trustTiers** — Each server entry takes trust: full, the default, or untrusted, and an unrecognised value is treated as untrusted. On an untrusted server every tool call needs approval, and a server-declared readOnlyHint is ignored there. An approval can be remembered per server and tool. A call with no recorded tier re-reads config and fails closed to untrusted. Before 7dc5d2355a (canary builds from 2026-12-04, not in stable v0.23.6) a tool annotated readOnlyHint: true ran without approval.
- **bonusFeatures.declaredToolCosts** — A server entry can declare per-tool costs, single figures or ranges, through tool_costs, plus a per-chat spend_limit. The approval prompt names the cost and the chat's running total, counted at the top of each range, and a call that would pass the limit needs an explicit yes even on a trust: full server. The figures come from client config, not from the server.
- **bonusFeatures.lazyServerStart** — With lazy: true on a server entry, Hermes registers the server's tools from an on-disk schema cache without starting the server, and connects on first use. Entries are keyed by server name and a fingerprint of the connection config, are written after each live registration, and expire on the SEP-2549 ttlMs from tools/list. Entries without a TTL never expire, and a missing or stale entry falls back to a normal connect.
- **extensions.io.modelcontextprotocol/events** — Opt-in per server with events: true. Implements webhook delivery from the experimental Triggers & Events extension: events/list, events/subscribe with a webhook URL and secret, and events/unsubscribe, exposed to the model as three utility tools. Subscribing always asks the user, and the gateway verifies Standard Webhooks signatures on delivery. Poll and push delivery are not implemented, and nothing is declared in the client capabilities.
- **extensions.io.modelcontextprotocol/events.webhook** — events/subscribe with a webhook URL and secret, behind events: true per server. The gateway verifies Standard Webhooks signatures.
- **extensions.io.modelcontextprotocol/tasks** — No tasks methods referenced anywhere in the client.
- **extensions.io.modelcontextprotocol/ui** — Not declared and not implemented. Hermes passes no extensions to ClientSession, and nothing reads _meta.ui.resourceUri, fetches ui:// resources or hosts an app view. mcp 2.3.0 implements io.modelcontextprotocol/ui on the server side only.
- **extensions.io.modelcontextprotocol/skills** — Not declared and not implemented. Nothing sends skills/list, skills/get or resources/directory/read, and mcp 2.3.0 has no skills client. Hermes's own skills come from local directories and the skills hub. A server's skill files are reachable only through the generic list_resources and read_resource utility tools.

## Verified by the probe

143 records from the live probe (`probe/`), client version `0.23.0+689.ga9ff979`. Each row is one run against the instrumented fixture server with the model mocked; a tool-result verdict says which fixture fields reached the model. Glyphs: `[…]` content, `{…}` structuredContent, `⟨…⟩` the whole envelope, `"…"` a placeholder. Rows whose scenario starts with `conformance/` come from the MCP conformance suite, run through the same adapter; their verdict counts the checks. A config name is followed by its kind when the two differ: `setting` is a switch the client documents, `harness` is probe-written code that uses an API the client leaves to the application. A config that turns on the client's experimental flags names them, and what it shows is experimental behaviour of the build. OS is the system the client ran on, with runs in Docker or WSL counted as Linux. The scenario link opens the record; the raw captures sit next to a probe record, and a conformance link opens the run summary. Overlay: `data/verified/hermes-agent.json`.

| Scenario | Config | Run | At | Version | OS | Verdict |
|---|---|---|---|---|---|---|
| **apps.visibility** | | | | | | |
| [app_only](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/default/both-http/tools.result.app_only/record.json) | default | http | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | […] and {…} (content 1x, structuredContent 1x, as text) |
| [app_only](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/default/both-stdio/tools.result.app_only/record.json) | default | stdio | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | […] and {…} (content 1x, structuredContent 1x, as text) |
| [app_only](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/legacy/both-stdio/tools.result.app_only/record.json) | legacy (setting) | stdio | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | […] and {…} (content 1x, structuredContent 1x, as text) |
| [app_only](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/stateless/both-stdio/tools.result.app_only/record.json) | stateless (setting) | stdio | `2026-07-28` | 0.23.0+689.ga9ff979 | Windows | […] and {…} (content 1x, structuredContent 1x, as text) |
| [app_only](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/tool-search-off/both-stdio/tools.result.app_only/record.json) | tool-search-off (setting) | stdio | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | […] and {…} (content 1x, structuredContent 1x, as text) |
| **elicitation.form** | | | | | | |
| [conformance/elicitation-sep1034-client-defaults](../probe/conformance/summary/hermes-agent.json) | tool-search-off (setting) | http | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | conformance elicitation-sep1034-client-defaults at 2025-11-25: 0/6 checks pass; failed client-elicitation-sep1034-general, client-elicitation-sep1034-string-default, client-elicitation-sep1034-integer-default, client-elicitation-sep1034-number-default, client-elicitation-sep1034-enum-default, client-elicitation-sep1034-boolean-default |
| [conformance/elicitation-sep1034-client-defaults](../probe/conformance/summary/hermes-agent-stateless.json) | tool-search-off-stateless (setting) | http | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | conformance elicitation-sep1034-client-defaults at 2025-11-25: 0/6 checks pass; failed client-elicitation-sep1034-general, client-elicitation-sep1034-string-default, client-elicitation-sep1034-integer-default, client-elicitation-sep1034-number-default, client-elicitation-sep1034-enum-default, client-elicitation-sep1034-boolean-default |
| **protocol.initializeHandshake** | | | | | | |
| [conformance/initialize](../probe/conformance/summary/hermes-agent.json) | tool-search-off (setting) | http | `2025-06-18` | 0.23.0+689.ga9ff979 | Windows | conformance initialize at 2025-06-18: 1/1 checks pass |
| [conformance/initialize](../probe/conformance/summary/hermes-agent.json) | tool-search-off (setting) | http | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | conformance initialize at 2025-11-25: 1/1 checks pass |
| [conformance/initialize](../probe/conformance/summary/hermes-agent-stateless.json) | tool-search-off-stateless (setting) | http | `2025-06-18` | 0.23.0+689.ga9ff979 | Windows | conformance initialize at 2025-06-18: 1/1 checks pass |
| [conformance/initialize](../probe/conformance/summary/hermes-agent-stateless.json) | tool-search-off-stateless (setting) | http | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | conformance initialize at 2025-11-25: 1/1 checks pass |
| [protocol.initializeHandshake.echo](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/default/both-http/protocol.initializeHandshake.echo/record.json) | default | http | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | initialize at 2025-11-25 → 2025-11-25; client continued at 2025-11-25 (notifications/initialized, tools/list, tools/call) |
| [protocol.initializeHandshake.echo](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/default/both-stdio/protocol.initializeHandshake.echo/record.json) | default | stdio | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | initialize at 2025-11-25 → 2025-11-25; client continued at 2025-11-25 (notifications/initialized, tools/list, tools/call) |
| [protocol.initializeHandshake.echo](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/legacy/both-http/protocol.initializeHandshake.echo/record.json) | legacy (setting) | http | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | initialize at 2025-11-25 → 2025-11-25; client continued at 2025-11-25 (notifications/initialized, tools/list, tools/call) |
| [protocol.initializeHandshake.echo](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/legacy/both-stdio/protocol.initializeHandshake.echo/record.json) | legacy (setting) | stdio | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | initialize at 2025-11-25 → 2025-11-25; client continued at 2025-11-25 (notifications/initialized, tools/list, tools/call) |
| [protocol.initializeHandshake.echo](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/stateless/both-http/protocol.initializeHandshake.echo/record.json) | stateless (setting) | http | `2026-07-28` | 0.23.0+689.ga9ff979 | Windows | server/discover at 2026-07-28 → supported 2026-07-28; client continued at 2026-07-28 (tools/list, tools/call) |
| [protocol.initializeHandshake.echo](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/stateless/both-stdio/protocol.initializeHandshake.echo/record.json) | stateless (setting) | stdio | `2026-07-28` | 0.23.0+689.ga9ff979 | Windows | server/discover at 2026-07-28 → supported 2026-07-28; client continued at 2026-07-28 (tools/list, tools/call) |
| [protocol.initializeHandshake.reply_2024_11_05](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/default/both-http/protocol.initializeHandshake.reply_2024_11_05/record.json) | default | http | `2024-11-05` | 0.23.0+689.ga9ff979 | Windows | initialize at 2025-11-25 → 2024-11-05; client continued at 2024-11-05 (notifications/initialized, tools/list, tools/call) |
| [protocol.initializeHandshake.reply_2024_11_05](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/default/both-stdio/protocol.initializeHandshake.reply_2024_11_05/record.json) | default | stdio | `2024-11-05` | 0.23.0+689.ga9ff979 | Windows | initialize at 2025-11-25 → 2024-11-05; client continued at 2024-11-05 (notifications/initialized, tools/list, tools/call) |
| [protocol.initializeHandshake.reply_2024_11_05](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/legacy/both-http/protocol.initializeHandshake.reply_2024_11_05/record.json) | legacy (setting) | http | `2024-11-05` | 0.23.0+689.ga9ff979 | Windows | initialize at 2025-11-25 → 2024-11-05; client continued at 2024-11-05 (notifications/initialized, tools/list, tools/call) |
| [protocol.initializeHandshake.reply_2024_11_05](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/legacy/both-stdio/protocol.initializeHandshake.reply_2024_11_05/record.json) | legacy (setting) | stdio | `2024-11-05` | 0.23.0+689.ga9ff979 | Windows | initialize at 2025-11-25 → 2024-11-05; client continued at 2024-11-05 (notifications/initialized, tools/list, tools/call) |
| [protocol.initializeHandshake.reply_2024_11_05](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/stateless/both-http/protocol.initializeHandshake.reply_2024_11_05/record.json) | stateless (setting) | http | `2026-07-28` | 0.23.0+689.ga9ff979 | Windows | server/discover at 2026-07-28 → supported 2026-07-28; client continued at 2026-07-28 (tools/list, tools/call) |
| [protocol.initializeHandshake.reply_2024_11_05](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/stateless/both-stdio/protocol.initializeHandshake.reply_2024_11_05/record.json) | stateless (setting) | stdio | `2026-07-28` | 0.23.0+689.ga9ff979 | Windows | server/discover at 2026-07-28 → supported 2026-07-28; client continued at 2026-07-28 (tools/list, tools/call) |
| [protocol.initializeHandshake.reply_2025_11_25](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/default/both-http/protocol.initializeHandshake.reply_2025_11_25/record.json) | default | http | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | initialize at 2025-11-25 → 2025-11-25; client continued at 2025-11-25 (notifications/initialized, tools/list, tools/call) |
| [protocol.initializeHandshake.reply_2025_11_25](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/default/both-stdio/protocol.initializeHandshake.reply_2025_11_25/record.json) | default | stdio | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | initialize at 2025-11-25 → 2025-11-25; client continued at 2025-11-25 (notifications/initialized, tools/list, tools/call) |
| [protocol.initializeHandshake.reply_2025_11_25](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/legacy/both-http/protocol.initializeHandshake.reply_2025_11_25/record.json) | legacy (setting) | http | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | initialize at 2025-11-25 → 2025-11-25; client continued at 2025-11-25 (notifications/initialized, tools/list, tools/call) |
| [protocol.initializeHandshake.reply_2025_11_25](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/legacy/both-stdio/protocol.initializeHandshake.reply_2025_11_25/record.json) | legacy (setting) | stdio | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | initialize at 2025-11-25 → 2025-11-25; client continued at 2025-11-25 (notifications/initialized, tools/list, tools/call) |
| [protocol.initializeHandshake.reply_2025_11_25](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/stateless/both-http/protocol.initializeHandshake.reply_2025_11_25/record.json) | stateless (setting) | http | `2026-07-28` | 0.23.0+689.ga9ff979 | Windows | server/discover at 2026-07-28 → supported 2026-07-28; client continued at 2026-07-28 (tools/list, tools/call) |
| [protocol.initializeHandshake.reply_2025_11_25](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/stateless/both-stdio/protocol.initializeHandshake.reply_2025_11_25/record.json) | stateless (setting) | stdio | `2026-07-28` | 0.23.0+689.ga9ff979 | Windows | server/discover at 2026-07-28 → supported 2026-07-28; client continued at 2026-07-28 (tools/list, tools/call) |
| [protocol.initializeHandshake.reply_2026_07_28](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/default/both-http/protocol.initializeHandshake.reply_2026_07_28/record.json) | default | http | `2026-07-28` | 0.23.0+689.ga9ff979 | Windows | initialize at 2025-11-25 → 2026-07-28; then server/discover at 2026-07-28 → supported 2026-07-28; client continued at 2026-07-28 (tools/list, tools/call) |
| [protocol.initializeHandshake.reply_2026_07_28](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/default/both-stdio/protocol.initializeHandshake.reply_2026_07_28/record.json) | default | stdio | `2026-07-28` | 0.23.0+689.ga9ff979 | Windows | initialize at 2025-11-25 → 2026-07-28; then server/discover at 2026-07-28 → supported 2026-07-28; client continued at 2026-07-28 (tools/list, tools/call) |
| [protocol.initializeHandshake.reply_2026_07_28](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/legacy/both-http/protocol.initializeHandshake.reply_2026_07_28/record.json) | legacy (setting) | http | `2026-07-28` | 0.23.0+689.ga9ff979 | Windows | initialize at 2025-11-25 → 2026-07-28; then initialize at 2025-11-25 → 2026-07-28; then initialize at 2025-11-25 → 2026-07-28; then initialize at 2025-11-25 → 2026-07-28; client sent nothing further |
| [protocol.initializeHandshake.reply_2026_07_28](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/legacy/both-stdio/protocol.initializeHandshake.reply_2026_07_28/record.json) | legacy (setting) | stdio | `2026-07-28` | 0.23.0+689.ga9ff979 | Windows | initialize at 2025-11-25 → 2026-07-28; then initialize at 2025-11-25 → 2026-07-28; then initialize at 2025-11-25 → 2026-07-28; then initialize at 2025-11-25 → 2026-07-28; client sent nothing further |
| [protocol.initializeHandshake.reply_2026_07_28](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/stateless/both-http/protocol.initializeHandshake.reply_2026_07_28/record.json) | stateless (setting) | http | `2026-07-28` | 0.23.0+689.ga9ff979 | Windows | server/discover at 2026-07-28 → supported 2026-07-28; client continued at 2026-07-28 (tools/list, tools/call) |
| [protocol.initializeHandshake.reply_2026_07_28](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/stateless/both-stdio/protocol.initializeHandshake.reply_2026_07_28/record.json) | stateless (setting) | stdio | `2026-07-28` | 0.23.0+689.ga9ff979 | Windows | server/discover at 2026-07-28 → supported 2026-07-28; client continued at 2026-07-28 (tools/list, tools/call) |
| **protocol.mrtr** | | | | | | |
| [conformance/sep-2322-client-request-state](../probe/conformance/summary/hermes-agent.json) | tool-search-off (setting) | http | `2026-07-28` | 0.23.0+689.ga9ff979 | Windows | conformance sep-2322-client-request-state at 2026-07-28: 0/4 checks pass; failed sep-2322-client-request-state-echoed, sep-2322-client-jsonrpc-id-different, sep-2322-client-no-state-omitted, sep-2322-client-parallel-isolation |
| [conformance/sep-2322-client-request-state](../probe/conformance/summary/hermes-agent-stateless.json) | tool-search-off-stateless (setting) | http | `2026-07-28` | 0.23.0+689.ga9ff979 | Windows | conformance sep-2322-client-request-state at 2026-07-28: 0/4 checks pass; failed sep-2322-client-request-state-echoed, sep-2322-client-jsonrpc-id-different, sep-2322-client-no-state-omitted, sep-2322-client-parallel-isolation |
| **protocol.protocolVersionHeader** | | | | | | |
| [conformance/request-metadata](../probe/conformance/summary/hermes-agent.json) | tool-search-off (setting) | http | `2026-07-28` | 0.23.0+689.ga9ff979 | Windows | conformance request-metadata at 2026-07-28: 2/2 checks pass |
| [conformance/request-metadata](../probe/conformance/summary/hermes-agent-stateless.json) | tool-search-off-stateless (setting) | http | `2026-07-28` | 0.23.0+689.ga9ff979 | Windows | conformance request-metadata at 2026-07-28: 2/2 checks pass |
| **protocol.resultType** | | | | | | |
| [conformance/sep-2322-client-request-state](../probe/conformance/summary/hermes-agent.json) | tool-search-off (setting) | http | `2026-07-28` | 0.23.0+689.ga9ff979 | Windows | conformance sep-2322-client-request-state at 2026-07-28: 1/1 checks pass; only absence checks passed, which a client that ignores the feature also passes |
| [conformance/sep-2322-client-request-state](../probe/conformance/summary/hermes-agent-stateless.json) | tool-search-off-stateless (setting) | http | `2026-07-28` | 0.23.0+689.ga9ff979 | Windows | conformance sep-2322-client-request-state at 2026-07-28: 1/1 checks pass; only absence checks passed, which a client that ignores the feature also passes |
| **protocol.serverDiscover** | | | | | | |
| [conformance/request-metadata](../probe/conformance/summary/hermes-agent.json) | tool-search-off (setting) | http | `2026-07-28` | 0.23.0+689.ga9ff979 | Windows | conformance request-metadata at 2026-07-28: 1/1 checks pass |
| [conformance/request-metadata](../probe/conformance/summary/hermes-agent-stateless.json) | tool-search-off-stateless (setting) | http | `2026-07-28` | 0.23.0+689.ga9ff979 | Windows | conformance request-metadata at 2026-07-28: 1/1 checks pass |
| [protocol.serverDiscover.method_not_found](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/default/both-http/protocol.serverDiscover.method_not_found/record.json) | default | http | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | initialize at 2025-11-25 → 2025-11-25; client continued at 2025-11-25 (notifications/initialized, tools/list, tools/call) |
| [protocol.serverDiscover.method_not_found](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/default/both-stdio/protocol.serverDiscover.method_not_found/record.json) | default | stdio | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | initialize at 2025-11-25 → 2025-11-25; client continued at 2025-11-25 (notifications/initialized, tools/list, tools/call) |
| [protocol.serverDiscover.method_not_found](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/legacy/both-http/protocol.serverDiscover.method_not_found/record.json) | legacy (setting) | http | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | initialize at 2025-11-25 → 2025-11-25; client continued at 2025-11-25 (notifications/initialized, tools/list, tools/call) |
| [protocol.serverDiscover.method_not_found](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/legacy/both-stdio/protocol.serverDiscover.method_not_found/record.json) | legacy (setting) | stdio | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | initialize at 2025-11-25 → 2025-11-25; client continued at 2025-11-25 (notifications/initialized, tools/list, tools/call) |
| [protocol.serverDiscover.method_not_found](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/stateless/both-http/protocol.serverDiscover.method_not_found/record.json) | stateless (setting) | http | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | server/discover at 2026-07-28 → error -32601; then initialize at 2025-11-25 → 2025-11-25; client continued at 2025-11-25 (notifications/initialized, tools/list, tools/call) |
| [protocol.serverDiscover.method_not_found](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/stateless/both-stdio/protocol.serverDiscover.method_not_found/record.json) | stateless (setting) | stdio | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | server/discover at 2026-07-28 → error -32601; then initialize at 2025-11-25 → 2025-11-25; client continued at 2025-11-25 (notifications/initialized, tools/list, tools/call) |
| **protocol.sseResumability** | | | | | | |
| [conformance/sse-retry](../probe/conformance/summary/hermes-agent.json) | tool-search-off (setting) | http | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | conformance sse-retry at 2025-11-25: 3/3 checks pass |
| [conformance/sse-retry](../probe/conformance/summary/hermes-agent-stateless.json) | tool-search-off-stateless (setting) | http | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | conformance sse-retry at 2025-11-25: 3/3 checks pass |
| **protocol.standardRequestHeaders** | | | | | | |
| [conformance/http-custom-headers](../probe/conformance/summary/hermes-agent.json) | tool-search-off (setting) | http | `2026-07-28` | 0.23.0+689.ga9ff979 | Windows | conformance http-custom-headers at 2026-07-28: 18/18 checks pass |
| [conformance/http-custom-headers](../probe/conformance/summary/hermes-agent-stateless.json) | tool-search-off-stateless (setting) | http | `2026-07-28` | 0.23.0+689.ga9ff979 | Windows | conformance http-custom-headers at 2026-07-28: 18/18 checks pass |
| [conformance/http-invalid-tool-headers](../probe/conformance/summary/hermes-agent.json) | tool-search-off (setting) | http | `2026-07-28` | 0.23.0+689.ga9ff979 | Windows | conformance http-invalid-tool-headers at 2026-07-28: 12/12 checks pass |
| [conformance/http-invalid-tool-headers](../probe/conformance/summary/hermes-agent-stateless.json) | tool-search-off-stateless (setting) | http | `2026-07-28` | 0.23.0+689.ga9ff979 | Windows | conformance http-invalid-tool-headers at 2026-07-28: 12/12 checks pass |
| [conformance/http-standard-headers](../probe/conformance/summary/hermes-agent.json) | tool-search-off (setting) | http | `2026-07-28` | 0.23.0+689.ga9ff979 | Windows | conformance http-standard-headers at 2026-07-28: 9/10 checks pass; failed sep-2243-client-includes-standard-headers |
| [conformance/http-standard-headers](../probe/conformance/summary/hermes-agent-stateless.json) | tool-search-off-stateless (setting) | http | `2026-07-28` | 0.23.0+689.ga9ff979 | Windows | conformance http-standard-headers at 2026-07-28: 9/9 checks pass |
| **tools** | | | | | | |
| [conformance/tools_call](../probe/conformance/summary/hermes-agent.json) | tool-search-off (setting) | http | `2025-06-18` | 0.23.0+689.ga9ff979 | Windows | conformance tools_call at 2025-06-18: 1/1 checks pass |
| [conformance/tools_call](../probe/conformance/summary/hermes-agent.json) | tool-search-off (setting) | http | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | conformance tools_call at 2025-11-25: 1/1 checks pass |
| [conformance/tools_call](../probe/conformance/summary/hermes-agent.json) | tool-search-off (setting) | http | `2026-07-28` | 0.23.0+689.ga9ff979 | Windows | conformance tools_call at 2026-07-28: 0/1 checks pass; failed tool-add-numbers |
| [conformance/tools_call](../probe/conformance/summary/hermes-agent-stateless.json) | tool-search-off-stateless (setting) | http | `2025-06-18` | 0.23.0+689.ga9ff979 | Windows | conformance tools_call at 2025-06-18: 1/1 checks pass |
| [conformance/tools_call](../probe/conformance/summary/hermes-agent-stateless.json) | tool-search-off-stateless (setting) | http | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | conformance tools_call at 2025-11-25: 1/1 checks pass |
| [conformance/tools_call](../probe/conformance/summary/hermes-agent-stateless.json) | tool-search-off-stateless (setting) | http | `2026-07-28` | 0.23.0+689.ga9ff979 | Windows | conformance tools_call at 2026-07-28: 1/1 checks pass |
| **tools.result._meta** | | | | | | |
| [meta_only](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/default/both-http/tools.result.meta_only/record.json) | default | http | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | […] content only (1x, as text, _meta reached the model) |
| [meta_only](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/default/both-stdio/tools.result.meta_only/record.json) | default | stdio | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | […] content only (1x, as text, _meta reached the model) |
| [meta_only](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/legacy/both-stdio/tools.result.meta_only/record.json) | legacy (setting) | stdio | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | […] content only (1x, as text, _meta reached the model) |
| [meta_only](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/stateless/both-stdio/tools.result.meta_only/record.json) | stateless (setting) | stdio | `2026-07-28` | 0.23.0+689.ga9ff979 | Windows | […] content only (1x, as text, _meta reached the model) |
| [meta_only](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/tool-search-off/both-stdio/tools.result.meta_only/record.json) | tool-search-off (setting) | stdio | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | […] content only (1x, as text, _meta reached the model) |
| [with_meta](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/default/both-http/tools.result.with_meta/record.json) | default | http | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | […] and {…} (content 1x, structuredContent 1x, as text, _meta reached the model) |
| [with_meta](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/default/both-stdio/tools.result.with_meta/record.json) | default | stdio | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | […] and {…} (content 1x, structuredContent 1x, as text, _meta reached the model) |
| [with_meta](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/legacy/both-stdio/tools.result.with_meta/record.json) | legacy (setting) | stdio | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | […] and {…} (content 1x, structuredContent 1x, as text, _meta reached the model) |
| [with_meta](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/stateless/both-stdio/tools.result.with_meta/record.json) | stateless (setting) | stdio | `2026-07-28` | 0.23.0+689.ga9ff979 | Windows | […] and {…} (content 1x, structuredContent 1x, as text, _meta reached the model) |
| [with_meta](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/tool-search-off/both-stdio/tools.result.with_meta/record.json) | tool-search-off (setting) | stdio | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | […] and {…} (content 1x, structuredContent 1x, as text, _meta reached the model) |
| **tools.result.audience** | | | | | | |
| [audience_user](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/default/both-http/tools.result.audience_user/record.json) | default | http | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | […] and {…} (content 1x, structuredContent 1x, as text) |
| [audience_user](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/default/both-stdio/tools.result.audience_user/record.json) | default | stdio | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | […] and {…} (content 1x, structuredContent 1x, as text) |
| [audience_user](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/legacy/both-stdio/tools.result.audience_user/record.json) | legacy (setting) | stdio | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | […] and {…} (content 1x, structuredContent 1x, as text) |
| [audience_user](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/stateless/both-stdio/tools.result.audience_user/record.json) | stateless (setting) | stdio | `2026-07-28` | 0.23.0+689.ga9ff979 | Windows | […] and {…} (content 1x, structuredContent 1x, as text) |
| [audience_user](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/tool-search-off/both-stdio/tools.result.audience_user/record.json) | tool-search-off (setting) | stdio | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | […] and {…} (content 1x, structuredContent 1x, as text) |
| **tools.result.content** | | | | | | |
| [empty_object](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/default/both-http/tools.result.empty_object/record.json) | default | http | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | "…" client error text, no fixture field: "<untrusted_tool_result source=\"mcp__probe__probe_empty_object\">\nThe following co" |
| [empty_object](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/default/both-stdio/tools.result.empty_object/record.json) | default | stdio | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | "…" client error text, no fixture field: "<untrusted_tool_result source=\"mcp__probe__probe_empty_object\">\nThe following co" |
| [empty_object](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/legacy/both-stdio/tools.result.empty_object/record.json) | legacy (setting) | stdio | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | "…" client error text, no fixture field: "<untrusted_tool_result source=\"mcp__probe__probe_empty_object\">\nThe following co" |
| [empty_object](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/stateless/both-stdio/tools.result.empty_object/record.json) | stateless (setting) | stdio | `2026-07-28` | 0.23.0+689.ga9ff979 | Windows | "…" client error text, no fixture field: "<untrusted_tool_result source=\"mcp__probe__probe_empty_object\">\nThe following co" |
| [empty_object](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/tool-search-off/both-stdio/tools.result.empty_object/record.json) | tool-search-off (setting) | stdio | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | "…" client error text, no fixture field: "<untrusted_tool_result source=\"mcp__probe__probe_empty_object\">\nThe following co" |
| [large](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/default/both-http/tools.result.large/record.json) | default | http | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | […] content only (1x, as text) |
| [large](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/default/both-stdio/tools.result.large/record.json) | default | stdio | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | […] content only (1x, as text) |
| [large](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/legacy/both-stdio/tools.result.large/record.json) | legacy (setting) | stdio | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | […] content only (1x, as text) |
| [large](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/stateless/both-stdio/tools.result.large/record.json) | stateless (setting) | stdio | `2026-07-28` | 0.23.0+689.ga9ff979 | Windows | […] content only (1x, as text) |
| [large](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/tool-search-off/both-stdio/tools.result.large/record.json) | tool-search-off (setting) | stdio | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | […] content only (1x, as text) |
| [no_content_key](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/default/both-http/tools.result.no_content_key/record.json) | default | http | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | "…" client error text, no fixture field: "<untrusted_tool_result source=\"mcp__probe__probe_no_content_key\">\nThe following " |
| [no_content_key](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/default/both-stdio/tools.result.no_content_key/record.json) | default | stdio | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | "…" client error text, no fixture field: "<untrusted_tool_result source=\"mcp__probe__probe_no_content_key\">\nThe following " |
| [no_content_key](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/legacy/both-stdio/tools.result.no_content_key/record.json) | legacy (setting) | stdio | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | "…" client error text, no fixture field: "<untrusted_tool_result source=\"mcp__probe__probe_no_content_key\">\nThe following " |
| [no_content_key](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/stateless/both-stdio/tools.result.no_content_key/record.json) | stateless (setting) | stdio | `2026-07-28` | 0.23.0+689.ga9ff979 | Windows | "…" client error text, no fixture field: "<untrusted_tool_result source=\"mcp__probe__probe_no_content_key\">\nThe following " |
| [no_content_key](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/tool-search-off/both-stdio/tools.result.no_content_key/record.json) | tool-search-off (setting) | stdio | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | "…" client error text, no fixture field: "<untrusted_tool_result source=\"mcp__probe__probe_no_content_key\">\nThe following " |
| **tools.result.isError** | | | | | | |
| [is_error](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/default/both-http/tools.result.is_error/record.json) | default | http | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | […] content only (1x, as text) |
| [is_error](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/default/both-stdio/tools.result.is_error/record.json) | default | stdio | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | […] content only (1x, as text) |
| [is_error](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/legacy/both-stdio/tools.result.is_error/record.json) | legacy (setting) | stdio | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | […] content only (1x, as text) |
| [is_error](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/stateless/both-stdio/tools.result.is_error/record.json) | stateless (setting) | stdio | `2026-07-28` | 0.23.0+689.ga9ff979 | Windows | […] content only (1x, as text) |
| [is_error](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/tool-search-off/both-stdio/tools.result.is_error/record.json) | tool-search-off (setting) | stdio | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | […] content only (1x, as text) |
| **tools.result.media** | | | | | | |
| [with_image](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/default/both-http/tools.result.with_image/record.json) | default | http | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | […] and {…} (content 1x, structuredContent 1x, as text) |
| [with_image](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/default/both-stdio/tools.result.with_image/record.json) | default | stdio | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | […] and {…} (content 1x, structuredContent 1x, as text) |
| [with_image](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/legacy/both-stdio/tools.result.with_image/record.json) | legacy (setting) | stdio | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | […] and {…} (content 1x, structuredContent 1x, as text) |
| [with_image](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/stateless/both-stdio/tools.result.with_image/record.json) | stateless (setting) | stdio | `2026-07-28` | 0.23.0+689.ga9ff979 | Windows | […] and {…} (content 1x, structuredContent 1x, as text) |
| [with_image](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/tool-search-off/both-stdio/tools.result.with_image/record.json) | tool-search-off (setting) | stdio | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | […] and {…} (content 1x, structuredContent 1x, as text) |
| **tools.result.outputSchema** | | | | | | |
| [schema_match](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/default/both-http/tools.result.schema_match/record.json) | default | http | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | […] and {…} (content 1x, structuredContent 1x, as text) |
| [schema_match](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/default/both-stdio/tools.result.schema_match/record.json) | default | stdio | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | […] and {…} (content 1x, structuredContent 1x, as text) |
| [schema_match](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/legacy/both-stdio/tools.result.schema_match/record.json) | legacy (setting) | stdio | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | […] and {…} (content 1x, structuredContent 1x, as text) |
| [schema_match](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/stateless/both-stdio/tools.result.schema_match/record.json) | stateless (setting) | stdio | `2026-07-28` | 0.23.0+689.ga9ff979 | Windows | […] and {…} (content 1x, structuredContent 1x, as text) |
| [schema_match](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/tool-search-off/both-stdio/tools.result.schema_match/record.json) | tool-search-off (setting) | stdio | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | […] and {…} (content 1x, structuredContent 1x, as text) |
| [schema_mismatch](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/default/both-http/tools.result.schema_mismatch/record.json) | default | http | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | "…" client error text, no fixture field: "<untrusted_tool_result source=\"mcp__probe__probe_schema_mismatch\">\nThe following" |
| [schema_mismatch](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/default/both-stdio/tools.result.schema_mismatch/record.json) | default | stdio | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | "…" client error text, no fixture field: "<untrusted_tool_result source=\"mcp__probe__probe_schema_mismatch\">\nThe following" |
| [schema_mismatch](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/legacy/both-stdio/tools.result.schema_mismatch/record.json) | legacy (setting) | stdio | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | "…" client error text, no fixture field: "<untrusted_tool_result source=\"mcp__probe__probe_schema_mismatch\">\nThe following" |
| [schema_mismatch](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/stateless/both-stdio/tools.result.schema_mismatch/record.json) | stateless (setting) | stdio | `2026-07-28` | 0.23.0+689.ga9ff979 | Windows | "…" client error text, no fixture field: "<untrusted_tool_result source=\"mcp__probe__probe_schema_mismatch\">\nThe following" |
| [schema_mismatch](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/tool-search-off/both-stdio/tools.result.schema_mismatch/record.json) | tool-search-off (setting) | stdio | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | "…" client error text, no fixture field: "<untrusted_tool_result source=\"mcp__probe__probe_schema_mismatch\">\nThe following" |
| **tools.result.structuredContent** | | | | | | |
| [mirror](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/default/both-http/tools.result.mirror/record.json) | default | http | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | payload once (as text) |
| [mirror](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/default/both-stdio/tools.result.mirror/record.json) | default | stdio | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | payload once (as text) |
| [mirror](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/legacy/both-stdio/tools.result.mirror/record.json) | legacy (setting) | stdio | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | payload once (as text) |
| [mirror](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/stateless/both-stdio/tools.result.mirror/record.json) | stateless (setting) | stdio | `2026-07-28` | 0.23.0+689.ga9ff979 | Windows | payload once (as text) |
| [mirror](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/tool-search-off/both-stdio/tools.result.mirror/record.json) | tool-search-off (setting) | stdio | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | payload once (as text) |
| [sc_empty](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/default/both-http/tools.result.sc_empty/record.json) | default | http | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | […] content only (1x, as text) |
| [sc_empty](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/default/both-stdio/tools.result.sc_empty/record.json) | default | stdio | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | […] content only (1x, as text) |
| [sc_empty](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/legacy/both-stdio/tools.result.sc_empty/record.json) | legacy (setting) | stdio | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | […] content only (1x, as text) |
| [sc_empty](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/stateless/both-stdio/tools.result.sc_empty/record.json) | stateless (setting) | stdio | `2026-07-28` | 0.23.0+689.ga9ff979 | Windows | […] content only (1x, as text) |
| [sc_empty](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/tool-search-off/both-stdio/tools.result.sc_empty/record.json) | tool-search-off (setting) | stdio | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | […] content only (1x, as text) |
| [sc_null](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/default/both-http/tools.result.sc_null/record.json) | default | http | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | […] content only (1x, as text) |
| [sc_null](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/default/both-stdio/tools.result.sc_null/record.json) | default | stdio | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | […] content only (1x, as text) |
| [sc_null](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/legacy/both-stdio/tools.result.sc_null/record.json) | legacy (setting) | stdio | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | […] content only (1x, as text) |
| [sc_null](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/stateless/both-stdio/tools.result.sc_null/record.json) | stateless (setting) | stdio | `2026-07-28` | 0.23.0+689.ga9ff979 | Windows | […] content only (1x, as text) |
| [sc_null](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/tool-search-off/both-stdio/tools.result.sc_null/record.json) | tool-search-off (setting) | stdio | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | […] content only (1x, as text) |
| [sc_string](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/default/both-http/tools.result.sc_string/record.json) | default | http | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | "…" client error text, no fixture field: "<untrusted_tool_result source=\"mcp__probe__probe_sc_string\">\nThe following conte" |
| [sc_string](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/default/both-stdio/tools.result.sc_string/record.json) | default | stdio | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | "…" client error text, no fixture field: "<untrusted_tool_result source=\"mcp__probe__probe_sc_string\">\nThe following conte" |
| [sc_string](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/legacy/both-stdio/tools.result.sc_string/record.json) | legacy (setting) | stdio | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | "…" client error text, no fixture field: "<untrusted_tool_result source=\"mcp__probe__probe_sc_string\">\nThe following conte" |
| [sc_string](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/stateless/both-stdio/tools.result.sc_string/record.json) | stateless (setting) | stdio | `2026-07-28` | 0.23.0+689.ga9ff979 | Windows | […] content only (1x, as text) |
| [sc_string](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/tool-search-off/both-stdio/tools.result.sc_string/record.json) | tool-search-off (setting) | stdio | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | "…" client error text, no fixture field: "<untrusted_tool_result source=\"mcp__probe__probe_sc_string\">\nThe following conte" |
| [structured_only](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/default/both-http/tools.result.structured_only/record.json) | default | http | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | {…} structuredContent only (1x, as text) |
| [structured_only](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/default/both-stdio/tools.result.structured_only/record.json) | default | stdio | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | {…} structuredContent only (1x, as text) |
| [structured_only](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/legacy/both-stdio/tools.result.structured_only/record.json) | legacy (setting) | stdio | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | {…} structuredContent only (1x, as text) |
| [structured_only](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/stateless/both-stdio/tools.result.structured_only/record.json) | stateless (setting) | stdio | `2026-07-28` | 0.23.0+689.ga9ff979 | Windows | {…} structuredContent only (1x, as text) |
| [structured_only](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/tool-search-off/both-stdio/tools.result.structured_only/record.json) | tool-search-off (setting) | stdio | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | {…} structuredContent only (1x, as text) |
| [summary_and_data](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/default/both-http/tools.result.summary_and_data/record.json) | default | http | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | […] and {…} (content 1x, structuredContent 1x, as text) |
| [summary_and_data](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/default/both-stdio/tools.result.summary_and_data/record.json) | default | stdio | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | […] and {…} (content 1x, structuredContent 1x, as text) |
| [summary_and_data](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/legacy/both-stdio/tools.result.summary_and_data/record.json) | legacy (setting) | stdio | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | […] and {…} (content 1x, structuredContent 1x, as text) |
| [summary_and_data](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/stateless/both-stdio/tools.result.summary_and_data/record.json) | stateless (setting) | stdio | `2026-07-28` | 0.23.0+689.ga9ff979 | Windows | […] and {…} (content 1x, structuredContent 1x, as text) |
| [summary_and_data](../probe/runs/hermes-agent@0.23.0+689.ga9ff979/tool-search-off/both-stdio/tools.result.summary_and_data/record.json) | tool-search-off (setting) | stdio | `2025-11-25` | 0.23.0+689.ga9ff979 | Windows | […] and {…} (content 1x, structuredContent 1x, as text) |

## Where the evidence disagrees

- **sampling.tools** — recorded as `opt-in`, but declared-tier evidence at `2025-11-25` says `unsupported`.
  <br>canimcp-probe (2026-11-08) — initialize.capabilities on the wire was {"sampling":{},"elicitation":{"form":{},"url":{}}} (wire.jsonl). No tools key under sampling.
- **elicitation** — recorded as `partial`, but declared-tier evidence at `2025-11-25` says `full`.
  <br>canimcp-probe (2026-11-08) — initialize.capabilities on the wire was {"sampling":{},"elicitation":{"form":{},"url":{}}} (wire.jsonl).
- **elicitation.form** — recorded as `full`, but read-tier evidence at `2025-11-25` says `partial`.
  <br>NousResearch/hermes-agent `ae260598` `tools/mcp/elicitation.py:ElicitationHandler` (2026-12-06)
- **elicitation.form** — recorded as `full`, but read-tier evidence at `2025-11-25` says `partial`.
  <br>NousResearch/hermes-agent `ae260598` `tools/mcp/elicitation.py:ElicitationHandler.__call__` (2026-12-06)
- **elicitation.url** — recorded as `unsupported`, but declared-tier evidence at `2025-11-25` says `full`.
  <br>canimcp-probe (2026-11-08) — initialize.capabilities on the wire was {"sampling":{},"elicitation":{"form":{},"url":{}}} (wire.jsonl).

## Research notes

- [A Hermes server configured by URL alone gets Streamable HTTP](../research/hermes-defaults-a-url-server-to-streamable-http.md) — *idiosyncrasy*. A bare URL gets Streamable HTTP. Since `a24c12d1`, Hermes falls back to SSE when the first Streamable HTTP connect is rejected with a transport-mismatch status, and keeps SSE for later reconnects. It is still the first client read here whose default is the current transport.
- [Hermes seeds MCP-Protocol-Version from the handshake era, not the newest revision](../research/hermes-seeds-the-protocol-header-from-the-handshake-version.md) — *nuance*. On HTTP, Hermes defaults `MCP-Protocol-Version` to the SDK's `LATEST_HANDSHAKE_VERSION` rather than `LATEST_PROTOCOL_VERSION`. The header has to agree with the body, and the body on that path is still an `initialize` handshake.
- [Hermes gives the model resources and prompts under a fifth set of tool names](../research/hermes-names-its-resource-tools-a-fifth-way.md) — *nuance*. Hermes materializes per-server `list_resources`, `read_resource`, `list_prompts` and `get_prompt` tools under an `mcp__<server>__` prefix. The model can read a resource, but the names match neither Codex and opencode's convention nor OpenClaw's.
- [Hermes declares URL-mode elicitation and declines every URL-mode request](../research/hermes-declares-url-elicitation-it-declines.md) — *gap*. mcp 2.3.0 declares both `form` and `url` elicitation for any callback, and the probe saw both on the wire from Hermes. Hermes declines every URL-mode request. An accepted form returned empty content through `9dcf7714` and returns the user's values at `2de9f51b`.
- [fast-agent declares roots.listChanged and never sends the notification](../research/fast-agent-never-sends-roots-list-changed.md) — *gap*. The Python SDK sets `roots.listChanged: true` whenever a client passes a roots callback, with no way to opt out. fast-agent's roots come from static config, so it never sends the notification. Two SDKs, three clients, same gap.
- [Nothing in the spec says the model can read a resource](../research/model-initiated-resource-read.md) — *in-flight*. Resources are specified as application-driven, with no guidance on whether the model itself can pull one by URI. The PR adding a SHOULD has been open and conflicted since April.
- [OpenClaw scrubs MCP tool descriptions for prompt injection, and one of its two rules does nothing](../research/openclaw-scrubs-tool-descriptions-with-three-regexes.md) — *nuance*. Server-supplied tool descriptions pass a sanitizer before reaching the model on both surfaces. It redacts two fixed phrasings of "ignore previous instructions" and truncates at 1,200 characters. Its second rule rewrites "system prompt" to itself, changing only whitespace.
- [OpenClaw handles the expired Streamable HTTP session in its own code](../research/openclaw-recovers-expired-http-sessions-without-patching-the-sdk.md) — *nuance*. A stateful server signals an expired session with HTTP 404, and the stock SDK surfaces it as a terminal error. opencode now recovers in its own code. OpenClaw detects the same condition in its own lifecycle code, on both surfaces, and refuses to replay the failed call.
- [Hermes reverses its SDK's auto mode and tries initialize before server/discover](../research/hermes-leads-with-the-legacy-handshake.md) — *nuance*. On the same mcp Python SDK as fast-agent, Hermes inverts the default. Its `protocol: auto` sends the legacy `initialize` handshake first and probes `server/discover` only when a server rejects it as modern-only. The stated reason: almost every server today is handshake-era.
- [Hermes runs one MCP client across every surface, and a second one it does not expose](../research/hermes-runs-one-mcp-client-for-every-surface.md) — *nuance*. CLI, desktop, gateway, TUI gateway, ACP adapter, cron and web all use the same `tools/mcp_tool*` client. No TypeScript SDK, and no hand-rolled client that carries a session. The one other `ClientSession` is internal, drives a computer-use server, and declares nothing.
- [Hermes never set clientInfo, so servers saw the SDK's placeholder name](../research/hermes-goes-on-the-wire-as-mcp.md) — *gap*. At `a24c12d1` Hermes passed no `client_info`, so handshakes carried the SDK placeholder `mcp` 0.1.0. At `9dcf7714` it sends `hermes-agent` with its base version, as the probe saw on the wire. Older builds still send `mcp`.
- [research/tool-results/hermes-agent-tool-result-handling.md](https://github.com/olaservo/canimcp/blob/165731077ce6fa3863b775bbd55e405a284f8788/research/tool-results/hermes-agent-tool-result-handling.md) — *tools.result*, read 2026-11-08 at `165731077ce6fa3863b775bbd55e405a284f8788` in olaservo/canimcp. The read tier for tool result handling is recorded in the linked client note; this entry summarises its note, which read the Hermes Agent source at e0754412.
- [src/mcp/client/session.py:ClientSession._build_capabilities](https://github.com/modelcontextprotocol/python-sdk/tree/v2.3.0) — *elicitation*, read 2026-11-09 at `2118f14f` in modelcontextprotocol/python-sdk.
- [src/mcp/client/session.py:ClientSession._build_capabilities](https://github.com/modelcontextprotocol/python-sdk/tree/v2.3.0) — *elicitation.url*, read 2026-11-09 at `2118f14f` in modelcontextprotocol/python-sdk.
- [src/mcp/client/session.py:ClientSession._build_capabilities](https://github.com/modelcontextprotocol/python-sdk/tree/v2.3.0) — *roots*, read 2026-11-09 at `2118f14f` in modelcontextprotocol/python-sdk. ClientSession derives the roots capability from list_roots_callback; with none passed the capability is absent.
- [mcp/client/session.py](https://pypi.org/project/mcp/2.3.0/) — *extensions.io.modelcontextprotocol/ui*, read 2026-11-26 at `?` in modelcontextprotocol/python-sdk. mcp 2.3.0 puts extensions in the client capabilities only when the caller passes them.
- [mcp/server/apps.py](https://pypi.org/project/mcp/2.3.0/) — *extensions.io.modelcontextprotocol/ui*, read 2026-11-26 at `?` in modelcontextprotocol/python-sdk. The SDK's MCP Apps module is server-side. The client package has no apps code.
- [mcp/client/session.py](https://pypi.org/project/mcp/2.3.0/) — *extensions.io.modelcontextprotocol/skills*, read 2026-11-26 at `?` in modelcontextprotocol/python-sdk. mcp 2.3.0 puts extensions in the client capabilities only when the caller passes them.

## Provenance

Read at `ae260598` on 2026-12-06, from `main` of https://github.com/NousResearch/hermes-agent.git. That commit was authored 2026-12-06.

**SDK.** mcp==2.3.0 exactly, resolving to 2.3.0 in uv.lock alongside mcp-types 2.3.0, with no [tool.uv] source override and no vendored fork. Unlike every other client read here, the SDK is not a base dependency. It is declared identically under the mcp and computer-use extras and the dev dependency group. The runtime lazy install the August read found is gone: tools/lazy_deps.py is now a retired shim, and install repair syncs the mcp extra when mcp_servers is configured and the SDK is missing. The import is deferred behind _ensure_mcp_sdk, so a session with no MCP servers configured never pays for it. Every version decision on the live path is the SDK's: Hermes names no revision of its own and picks an era instead. The revisions it names itself are 2025-03-26, in a fallback constant and the non-MCP-endpoint probe frame, and 2025-06-18, in the desktop-app liveness probe. The SDK import probe retries a failure that may be temporary on the next connect instead of caching it.

Paths read:

- `tools/mcp_tool.py`
- `tools/mcp_tool_*.py`
- `tools/mcp_oauth.py`
- `tools/mcp_oauth_manager.py`
- `tools/mcp_oauth_device.py`
- `tools/mcp_oauth_provider.py`
- `tools/mcp_dashboard_oauth.py`
- `tools/mcp_elicitation_form.py`
- `tools/mcp_schema_cache.py`
- `tools/tool_search.py`
- `tools/budget_config.py`
- `tools/lazy_deps.py`
- `tools/ansi_strip.py`
- `tools/computer_use/cua_backend_session.py`
- `hermes_platform/resolver/app.py`
- `gateway/platforms/webhook_mcp_events.py`
- `model_tools.py`
- `hermes_cli/mcp_config.py`
- `hermes_cli/main_install_repair.py`
- `pyproject.toml`
- `uv.lock`
- `agent/tool_executor.py`

Source is not vendored. To reproduce any claim above, check out that commit in the client's repository.

---

Generated from `data/clients.json`, `data/verified/hermes-agent.json` by `scripts/build-cards.js`. Edit the registry, rerun the probe or the ingest, not this file.
