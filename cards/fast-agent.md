# fast-agent

Python framework and CLI for building and running agents, from the maintainer of the SEP-2640 skills proposal and the HF client telemetry feed. The first client read here that leads with the 2026-07-28 stateless era: it probes server/discover before falling back to the initialize handshake, and behaves differently on each.

## At a glance

| | |
|---|---|
| Registry id | `fast-agent` |
| Vendor | Shaun Smith (llmindset) |
| Kind | framework. A library an application embeds. A capability row is what a default install declares, and the embedding application can change it. |
| Category | agent-framework |
| Platforms | windows, macos, linux |
| Licence | Apache-2.0 |
| Source | <https://github.com/evalstate/fast-agent> |
| Home | <https://fast-agent.ai/> |
| Wire names | `fast-agent-mcp` |
| SDK | `mcp` 2.4.1 · declares `==2.4.1` · official Python SDK · unpatched |
| Prefers | `2026-07-28` |
| Speaks | `2024-11-05`, `2025-03-26`, `2025-06-18`, `2025-11-25`, `2026-07-28` |
| Rows describe | `2026-07-28`. What differs on `2025-11-25` is listed under "On 2025-11-25" below |
| Source last updated | 2026-12-25 |
| Last read | 2026-12-25 |
| Probed | `0.10.53`, `0.11.0`, `0.11.7` (see below) |
| In traffic | evalstate/mcp-clients, window ending 2026-12-09 (see below) |

## Capabilities

| Capability | Status | Known by | At |
|---|---|---|---|
| **Transports** |  |  |  |
| &nbsp;&nbsp;↳ stdio | ● full | read | `2026-07-28` |
| &nbsp;&nbsp;↳ sse | ● full | read | `2026-07-28` |
| &nbsp;&nbsp;↳ streamableHttp | ● full | read | `2026-07-28` |
| **Authentication** |  |  |  |
| &nbsp;&nbsp;↳ oauth | ● full | read | `2026-07-28` |
| &nbsp;&nbsp;↳ header | ● full | read | `2026-07-28` |
| **Tools** | ● full | read | `2026-07-28` |
| &nbsp;&nbsp;↳ listChanged | ● full | read | `2026-07-28` |
| &nbsp;&nbsp;↳ result | ● full | read | `2026-07-28` |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ structuredContent | ● full | read ⇧ | `2026-07-28` |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ content | ◐ partial | read ⇧ | `2026-07-28` |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ media | ● full | read ⇧ | `2026-07-28` |
| **Resources** | ● full | read | `2026-07-28` |
| &nbsp;&nbsp;↳ listChanged | ● full | read | `2026-07-28` |
| &nbsp;&nbsp;↳ subscribe | ● full | read | `2026-07-28` |
| **Prompts** | ● full | read | `2026-07-28` |
| &nbsp;&nbsp;↳ listChanged | ● full | read | `2026-07-28` |
| **Completions** | ◐ partial | read | `2026-07-28` |
| **Sampling** | ● full | read | `2026-07-28` |
| &nbsp;&nbsp;↳ tools | ● full | read | `2026-07-28` |
| &nbsp;&nbsp;↳ context | ○ unsupported | read | `2026-07-28` |
| **Elicitation** | ● full | read | `2026-07-28` |
| &nbsp;&nbsp;↳ form | ● full | read | `2026-07-28` |
| &nbsp;&nbsp;↳ url | ● full | read | `2026-07-28` |
| **Roots** | ◇ opt-in | read | `2026-07-28` |
| &nbsp;&nbsp;↳ listChanged | ○ unsupported | read | `2026-07-28` |
| **Logging** | ○ unsupported | read | `2026-07-28` |
| **Instructions** | ● full | read | `2026-07-28` |
| **Icons** | ○ unsupported | read | `2026-07-28` |
| JSON Schema | — not recorded | | |
| **Extensions** | | | |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/ui | ○ unsupported | read | `2026-07-28` |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/tasks | ● full | read | `2026-07-28` |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/skills | ● full | read | `2026-07-28` |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/events | ● full | read | `2026-07-28` |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ poll | ● full | read | `2026-07-28` |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ push | ● full | read | `2026-07-28` |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ webhook | ○ unsupported | read | `2026-07-28` |
| **Beyond the spec** |  |  |  |
| &nbsp;&nbsp;↳ modelInitiatedResourceRead | ◇ opt-in | read | `2026-07-28` |
| &nbsp;&nbsp;↳ cacheableResult | ◐ partial | read | `2026-07-28` |
| &nbsp;&nbsp;↳ protocolEraForcing | ● full | read | `2026-07-28` |
| &nbsp;&nbsp;↳ transportDiagnostics | ● full | read | `2026-07-28` |
| &nbsp;&nbsp;↳ remoteFileUriSanitization | ● full | read | `2026-07-28` |
| &nbsp;&nbsp;↳ providerManagedMcp | ● full | read | `2026-07-28` |
| &nbsp;&nbsp;↳ deferredToolLoading | ◐ partial | read, verified | `2026-07-28` |

`●` full  `◐` partial  `◇` opt-in  `○` unsupported  `·` untested  `—` not recorded  `⇧` rests on the parent capability's evidence

Not recorded means nobody has looked, which is not the same claim as unsupported. Under tools.result, full means the field reaches the model on the default conversational path, partial means it does under a condition the notes name, and unsupported means it never does.

## On 2025-11-25

When a server's newest revision is `2025-11-25`, fast-agent negotiates it and these rows differ from the table above. Every other row holds on `2025-11-25` too.

| Capability | Status | Known by | At |
|---|---|---|---|
| **Resources** | ● full |  |  |
| &nbsp;&nbsp;↳ listChanged | ○ unsupported | read | `2025-11-25` |
| &nbsp;&nbsp;↳ subscribe | ○ unsupported | read | `2025-11-25` |
| **Prompts** | ● full |  |  |
| &nbsp;&nbsp;↳ listChanged | ○ unsupported | read | `2025-11-25` |
| **Extensions** | | | |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/tasks | ○ unsupported | read | `2026-07-28` |
| **Beyond the spec** |  |  |  |
| &nbsp;&nbsp;↳ healthPing | ● full | read | `2025-11-25`, `2026-07-28` |
| &nbsp;&nbsp;↳ sessionRecovery | ● full | read | `2025-11-25` |

- **resources** — Same read path. The watching stops working.
- **resources.listChanged** — No resource list is refreshed: the handler forwards the notification to a callback that is never assigned outside a test. Since v0.10.82 it first marks the MCP skills catalog stale when the server declares the skills extension and resources, and the next turn re-runs skills/list.
- **resources.subscribe** — resources/subscribe is never called. The subscription loop is gated on a DiscoverResult being present.
- **prompts.listChanged** — Dropped with the rest.
- **bonusFeatures.healthPing** — A ping loop runs on the handshake path only, every 30 seconds by default, treating the connection as failed after three consecutive misses. ping was removed in 2026-07-28 and the SDK deprecates the method outside legacy mode, so a modern connection is not pinged. Since v0.10.84 a persistent connection on either era is also marked failed and shut down when its transport stops delivering messages, such as when a stdio server exits.
- **bonusFeatures.sessionRecovery** — The SDK's SessionNotFoundError, raised for an HTTP 404 on a handshake-era request that carried a session id, is turned into a typed error and, with reconnect_on_disconnect left on, the operation is replayed against a fresh connection. The check explicitly excludes modern connections, which carry no session to lose.
- **extensions.io.modelcontextprotocol/tasks** — Not declared on a handshake-era connection, and no tasks/* call is made.

## How tool deferral works

While deferral is on. More than one value means it changes with the model, a setting, the product or the size of the catalog.

| | |
|---|---|
| Model sees first | servers |
| Starts | always, past a size |
| Search run by | client, model provider |
| Found tool called | from a script, as an ordinary tool |

## What the table flattens

- **transports.stdio** — The SDK's stdio_client, wrapped in a tracking layer that records every frame on the transport timeline. Child environment is built from the SDK's default environment plus the server entry's env and cwd. Server stderr is routed line by line into fast-agent's logger.
- **transports.sse** — Reached only by setting transport: sse explicitly. A url with no transport resolves to http, not sse, so the deprecated transport is never the accidental default. Rejected in config validation when combined with protocol_mode: modern, since discover has no SSE path. Since v0.10.74 a server can set disallow_private_networks, with allowed_local_origins for exceptions, to refuse private and loopback addresses. Since v0.10.84 allowed_private_origins names exact HTTPS origins that may still resolve to private addresses.
- **transports.streamableHttp** — The default for any url server. fast-agent supplies its own httpx client so it can hang request and response hooks off it, which is where the transport timeline, the 401 escalation signal and the discover-response accounting come from. Redirects are followed only within the endpoint's origin, and that is the SDK's doing: mcp 2.4.0 sends each request with redirect following off and follows a same-origin redirect itself, and fast-agent no longer sets follow_redirects. Timeouts fall back to the SDK defaults unless configured. Since v0.10.74 a server can set disallow_private_networks, with allowed_local_origins for exceptions, to refuse private and loopback addresses. Since v0.10.84 allowed_private_origins names exact HTTPS origins that may still resolve to private addresses.
- **authentication.oauth** — Escalated rather than assumed: a remote server is tried unauthenticated first, and OAuth is only enabled on a second attempt after a 401. auth.oauth: true forces it, auth.oauth: false and a configured Authorization header both suppress it. Tokens persist in the OS keyring under service fast-agent-mcp, with an in-memory fallback and a printed warning when no keyring backend is available. The callback is a local loopback server, with a paste fallback. Since v0.11.3 fast-agent uses the SDK's mcp.client.oauth client in place of the deprecated OAuthClientProvider.
- **authentication.header** — A headers map on a remote server is passed through on both HTTP transports. An Authorization or X-HF-Authorization header suppresses the OAuth escalation entirely. auth.forward: huggingface injects the local HF token as a header for Hugging Face endpoints and disables OAuth for that server.
- **tools** — One page of tools/list, no cursor, on both eras — the SDK accepts a cursor and the aggregator never passes one. Since v0.10.76 tool definitions can be cached on disk and seeded into a new session. Since v0.10.84 a list is written to disk only when tools/list returned a positive ttlMs, no nextCursor and an io.modelcontextprotocol/primitiveTag in every tool's _meta, and it is seeded only while younger than that ttlMs, capped by the SDK's MAX_TTL_MS of 24 hours and by seven days. Tools are flattened into <server>__<tool>, truncated to 64 characters. When a server does not declare a tools capability fast-agent calls tools/list anyway and treats a method-not-found as the answer, so an undeclared-but-present tool list is still found.
- **tools.listChanged** — Modern: requested through the subscriptions/listen filter when the server advertises it. Legacy: the ToolListChangedNotification handler refreshes that server's tools. Since v0.10.82 resources/list_changed is also handled on the handshake path, only to mark the MCP skills catalog stale for a server that declares the skills extension.
- **tools.result** — structuredContent replaces content. The ACP channel receives content blocks only; tools with app-only visibility are hidden from the model.
- **tools.result.structuredContent** — Compact, key-sorted JSON of structuredContent replaces every text block whenever the field is present, {} and [] included.
- **tools.result.content** — Text blocks reach the model only when structuredContent is absent. Non-text blocks always stay.
- **tools.result.media** — Image, resource and resource-link blocks stay next to the JSON; audio is dropped or rendered as an unsupported-content note depending on the provider converter.
- **resources** — resources/list, resources/templates/list and resources/read are all called. A resource reaches the model as an @server:uri mention a person typed, expanded into EmbeddedResource blocks before the turn. A default agent has no general tool the model can call to read one; an agent with harness_tools: true gets a get_resource tool. Since v0.10.82 a default agent also gets read_mcp_skill when an attached server declares the skills extension and resources, and that tool calls resources/read for skill files only. Anything a remote server returns carrying a file:// URI is rewritten before it reaches the conversation.
- **resources.listChanged** — Modern only, through the subscriptions/listen filter. On the handshake path no resource list is refreshed. Since v0.10.82 the notification marks the MCP skills catalog stale there, for a server that declares the skills extension.
- **resources.subscribe** — Expressed as resource URIs in the subscriptions/listen filter, gated on the server advertising resources.subscribe. resources/subscribe is never called, so there is no subscription at all on a handshake-era connection. Changing the watched set closes and reopens the stream.
- **prompts** — prompts/list and prompts/get are both called, with a per-server prompt cache and a search across servers when a prompt is named without one. A fetched prompt is applied as persistent conversation messages. Triggered by /prompt or the agent API, never by the model.
- **prompts.listChanged** — Modern only, same as resources. Dropped on the handshake path.
- **completions** — completion/complete is called for one thing: filling a resource template argument in the interactive completer. Prompt-argument completion is not wired up, and a failure returns an empty completion rather than surfacing.
- **sampling** — Declared and served by default: auto_sampling is on, so a server gets a sampling capability unless the config turns it off. The model is the server entry's sampling.model, else the agent's model, else the global default; with none of those the request fails with an internal error rather than falling back. A failure is returned as ErrorData, so a sampling problem does not break the connection.
- **sampling.tools** — Tools in the request are passed to the LLM, and a tool call comes back as CreateMessageResultWithTools with stopReason "toolUse". The server executes and follows up.
- **sampling.context** — includeContext is not read anywhere; the sampling converter ignores it.
- **elicitation** — Declared and served by default. Three modes — forms (the default), auto-cancel, and none — resolvable globally, per server, or per agent through a decorator. The forms handler renders a schema-driven prompt in the terminal.
- **elicitation.url** — ElicitRequestURLParams is handled as a distinct branch: the URL is shown inline and queued for attachment to a request's result. On a 2026-07-28 connection the elicitation is dispatched inside the originating request's task and is attached to that request. On a handshake connection it arrives on the receive loop, cannot be correlated, and is attached to the next request on that connection that completes. A -32042 URL_ELICITATION_REQUIRED error is decorated with the same display payload. Since v0.10.82 a Live session shows a prompt for the URL and returns accept, or the person's decline or cancel, without queueing it. Live is the default for interactive sessions on a capable terminal since v0.11.0. Before that it needed --live. The classic interface (--tui) still queues or shows the URL and returns accept.
- **roots** — Declared only for a server whose config entry lists roots, and served correctly when it is: roots/list returns the configured file:// URIs, with an optional alias so the URI presented to the server differs from the local path. The roots are read once from config and never change.
- **roots.listChanged** — The SDK declares roots.listChanged: true whenever a roots callback exists, with no way to opt out. Nothing in fast-agent sends notifications/roots/list_changed. The declaration is inaccurate and not fast-agent's to fix.
- **logging** — logging/setLevel is never called and no handler renders a notifications/message. On the handshake path a log notification reaches the generic server-notification callback, which is only ever assigned in a unit test.
- **instructions** — The server's instructions string is read and injected into the system prompt through a {{serverInstructions}} resolver, re-resolved when servers are attached or detached. Suppressible per server with include_instructions: false, and the UI reports both whether a server sent instructions and whether they are enabled.
- **icons** — No icon handling anywhere in the MCP client.
- **extensions.io.modelcontextprotocol/skills** — SEP-2640 is Final, and the Skills extension it defines is at the Beta stage. Since v0.11.0 (mcp 2.4.0) the client advertises the extension and uses the SDK's request params, Skill model and file check, with strict result models of its own. Before that it declared its own wire models. skills/list, skills/get, and resources/directory/read when the server's extension settings say directoryRead: true. A skill's resources are a manifest of uri, digest and size, or the string dynamic; a dynamic skill is listed and cannot be installed. Skill resources are verified against their size and SHA-256 digest before install, under size and count limits fast-agent chose itself. Since v0.10.82 skills are also used at runtime: when an attached server declares the extension and resources, the model gets a catalog of its skills each turn and a read_mcp_skill tool that reads SKILL.md and companion files through resources/read. Static skill files are checked against the manifest's size and SHA-256 on fetch. A dynamic skill's files are read with no digest check unless skills.mcp.allow_dynamic is false or the server entry sets skills: static_only. A skills/list or skills/get result that carries ttlMs is fetched again once that time has passed, with a floor of 5 seconds, and one with no ttlMs does not expire by age.
- **extensions.io.modelcontextprotocol/tasks** — Declared on every 2026-07-28 connection with no setting, since v0.10.79. A task-augmented tools/call is polled with tasks/get, an input_required task is answered with tasks/update through the elicitation and sampling handlers, and tasks/cancel and notifications/tasks are handled. In an interactive turn with detach_on_timeout and a persistent connection a long task is detached to a local handle, and the model gets a tasks tool to check on it. Otherwise the call waits for the result. There is no tasks/list, which 2026-07-28 removed.
- **extensions.io.modelcontextprotocol/ui** — Not declared and not rendered. The SDK Client advertises the Events and Skills extensions, and Tasks on 2026-07-28, and the docs say the terminal client does not advertise the MCP Apps extension because it does not execute app HTML or provide the browser bridge. Discovery reads _meta.ui.resourceUri (and the older flat ui/resourceUri key) on each tool, lists and reads the ui:// resource, and checks for text/html;profile=mcp-app, recording warnings for missing or mismatched resources. Tools whose visibility is exactly ["app"] are left out of the model's tool list. Linked tools are labelled (MCP Apps) in tool summaries and /mcp shows a Ui marker. A tool result is shown as ordinary terminal output with the linked resource URI noted.
- **extensions.io.modelcontextprotocol/events** — Declared on every connection, in both eras, with no flag. Poll and push delivery are implemented, with local wire models for events/list, events/poll and events/stream because mcp 2.4.0 has no Events types. Since v0.10.71 an event type that offers push is streamed on a persistent connection, the default, and the stream reopens from its cursor after a jittered delay. A subscription can set its delivery. Webhook delivery is not implemented. Subscriptions come from a server's events list in config and start when an agent first uses that server. Delivered events wait in an inbox and are appended to the next model call as a user message marked untrusted. list_events and poll_events are refused for a server that did not declare the extension.
- **extensions.io.modelcontextprotocol/events.poll** — events/poll is sent with the Mcp-Name header. EventSubscriptionManager runs one poll loop per subscription, follows nextPollMs with a 1000 ms floor, polls again at once on hasMore, drops repeated event ids and reports truncation as a gap. NotFound and Unsupported trigger one re-list and resubscribe, Forbidden ends the subscription, and other failures back off and keep the cursor.
- **extensions.io.modelcontextprotocol/events.push** — Since v0.10.71 events/stream is opened for an event type that offers push when the connection is persistent, and notifications/events/* frames are routed to the open stream. Without a persistent connection the subscription polls.
- **extensions.io.modelcontextprotocol/events.webhook** — events/subscribe is never sent.
- **bonusFeatures.modelInitiatedResourceRead** — Off by default. Resources are reachable to a person through @server:uri mentions with URI completion, and to application code through the agent API. An agent configured with harness_tools: true (false by default) also gets a get_resource tool that takes a URI and an optional server name and reads an attached MCP resource, checked against the agent's resources filter. A default agent gives the model no mechanism for general resources. Since v0.10.82 it gets read_mcp_skill when an attached server declares the skills extension and resources. That tool calls resources/read for any non-file URI the server returns as a skill from skills/list or skills/get, and for paths under that skill's root.
- **bonusFeatures.cacheableResult** — Since v0.10.84 a tool list that carries a positive ttlMs is reused until that time passes, capped by the SDK's MAX_TTL_MS of 24 hours, and then fetched again. A list with ttlMs: 0 follows zero_ttl_policy (step, turn or connection, per server or under defaults), and the default, connection, reuses it for the life of the connection. A list with no ttlMs is also kept for the connection. A list that came with a nextCursor is fetched again on every model step. Also since v0.10.84, a tool whose _meta carries io.modelcontextprotocol/primitiveTag is called with that tag in the request _meta and, over HTTP, in an Mcp-Primitive-Tag header. The source calls this a transports-wg#81 prototype. When the server answers -32030 the call did not run: fast-agent fetches the tool list again and tells the model to inspect the new definitions. A result whose _meta carries io.modelcontextprotocol/stale is kept, and the list is fetched again.
- **bonusFeatures.protocolEraForcing** — protocol_mode: auto \| modern \| legacy, global or per server, also settable per connection from the CLI. modern subclasses the SDK client so a failed discover unwinds the transport instead of silently falling back. The negotiated era and how it was reached are shown in /mcp.
- **bonusFeatures.transportDiagnostics** — Every frame is attributed to a channel — stdio, GET, POST (JSON), POST (SSE), listen, resumption — and rendered as a bucketed timeline in /mcp. The channel for a POST is decided from the response content type and the request method, so a subscriptions/listen stream is separated from ordinary SSE traffic. Discovery responses are accounted separately so a probe rejection is not counted as a transport error.
- **bonusFeatures.remoteFileUriSanitization** — A tool result, prompt result or resource read from a remote server that carries a file:// URI is rewritten before it reaches the conversation: a ResourceLink becomes a text block saying the attachment was blocked, and an embedded resource keeps its content under a sanitized URI.
- **bonusFeatures.providerManagedMcp** — A server entry can set management: provider, which hands the server URL or connector id to the model provider (OpenAI Responses) instead of connecting to it. fast-agent then speaks no MCP to that server at all, and the settings that only make sense for a local connection are rejected in validation.
- **bonusFeatures.deferredToolLoading** — Part of programmatic tool calling (PTC), which is on by default for the models marked ptc_enabled in the bundled catalog, such as claude-opus-5-6 and gpt-6.3-astra, and off for others. With PTC on, MCP tools are Python functions in the exec_sandbox tool. When the stubs of the functions that are neither built in nor declared directly total more than 32,768 bytes, all of them are left out, the model sees each source with a function count, and a script finds them with search_tools(). Below that, every stub is in the exec_sandbox description. ptc.search: false always sends them, and --ptc-search always defers them. With PTC off, every MCP tool is declared. Separately, defer_loading on a remote server that OpenAI's Responses API connects to itself uses OpenAI's hosted tool search.

## Verified by the probe

175 records from the live probe (`probe/`), client versions `0.10.53`, `0.11.7`. Each row is one run against the instrumented fixture server with the model mocked; a tool-result verdict says which fixture fields reached the model. Glyphs: `[…]` content, `{…}` structuredContent, `⟨…⟩` the whole envelope, `"…"` a placeholder. Rows whose scenario starts with `conformance/` come from the MCP conformance suite, run through the same adapter; their verdict counts the checks. A config name is followed by its kind when the two differ: `setting` is a switch the client documents, `harness` is probe-written code that uses an API the client leaves to the application. A config that turns on the client's experimental flags names them, and what it shows is experimental behaviour of the build. OS is the system the client ran on, with runs in Docker or WSL counted as Linux. The scenario link opens the record; the raw captures sit next to a probe record, and a conformance link opens the run summary. Overlay: `data/verified/fast-agent.json`.

| Scenario | Config | Run | At | Version | OS | Verdict |
|---|---|---|---|---|---|---|
| **apps** | | | | | | |
| [apps.view_tool](../probe/runs/fast-agent@0.11.7/default/both-http/apps.view_tool/record.json) | default | http | `2026-07-28` | 0.11.7 | Linux | not declared; tool called; view read from the server |
| [apps.view_tool](../probe/runs/fast-agent@0.11.7/default/both-stdio/apps.view_tool/record.json) | default | stdio | `2026-07-28` | 0.11.7 | Linux | not declared; tool called; view read from the server |
| [apps.view_tool](../probe/runs/fast-agent@0.11.7/events/both-http/apps.view_tool/record.json) | events (setting) | http | `2026-07-28` | 0.11.7 | Linux | not declared; tool called; view read from the server |
| [apps.view_tool](../probe/runs/fast-agent@0.11.7/events/both-stdio/apps.view_tool/record.json) | events (setting) | stdio | `2026-07-28` | 0.11.7 | Linux | not declared; tool called; view read from the server |
| **apps.visibility** | | | | | | |
| [app_only](../probe/runs/fast-agent@0.11.7/default/both-http/tools.result.app_only/record.json) | default | http | `2026-07-28` | 0.11.7 | Linux | tool not offered to the model |
| [app_only](../probe/runs/fast-agent@0.11.7/default/both-stdio/tools.result.app_only/record.json) | default | stdio | `2026-07-28` | 0.11.7 | Linux | tool not offered to the model |
| [app_only](../probe/runs/fast-agent@0.11.7/anthropic/both-stdio/tools.result.app_only/record.json) | anthropic (setting) | stdio | `2026-07-28` | 0.11.7 | Linux | tool not offered to the model |
| [app_only](../probe/runs/fast-agent@0.11.7/legacy/both-stdio/tools.result.app_only/record.json) | legacy (setting) | stdio | `2025-11-25` | 0.11.7 | Linux | tool not offered to the model |
| [app_only](../probe/runs/fast-agent@0.11.7/modern/both-stdio/tools.result.app_only/record.json) | modern (setting) | stdio | `2026-07-28` | 0.11.7 | Linux | tool not offered to the model |
| **authentication.oauth** | | | | | | |
| [conformance/auth/metadata-default](../probe/conformance/summary/fast-agent.json) | default | http | `2025-11-25` | 0.10.53 | Windows | conformance auth/metadata-default at 2025-11-25: 1/3 checks pass; failed authorization-request, token-request; client exited 124 |
| [conformance/auth/metadata-default](../probe/conformance/summary/fast-agent.json) | default | http | `2026-07-28` | 0.10.53 | Windows | conformance auth/metadata-default at 2026-07-28: 1/3 checks pass; failed authorization-request, token-request; client exited 124 |
| **authentication.oauth.dynamicRegistration** | | | | | | |
| [conformance/auth/metadata-default](../probe/conformance/summary/fast-agent.json) | default | http | `2025-11-25` | 0.10.53 | Windows | conformance auth/metadata-default at 2025-11-25: 1/1 checks pass; client exited 124 |
| [conformance/auth/metadata-default](../probe/conformance/summary/fast-agent.json) | default | http | `2026-07-28` | 0.10.53 | Windows | conformance auth/metadata-default at 2026-07-28: 2/2 checks pass; client exited 124 |
| **authentication.oauth.protectedResourceMetadata** | | | | | | |
| [conformance/auth/metadata-default](../probe/conformance/summary/fast-agent.json) | default | http | `2025-11-25` | 0.10.53 | Windows | conformance auth/metadata-default at 2025-11-25: 1/1 checks pass; client exited 124 |
| [conformance/auth/metadata-default](../probe/conformance/summary/fast-agent.json) | default | http | `2026-07-28` | 0.10.53 | Windows | conformance auth/metadata-default at 2026-07-28: 1/1 checks pass; client exited 124 |
| **authentication.oauth.resourceIndicators** | | | | | | |
| [conformance/auth/metadata-default](../probe/conformance/summary/fast-agent.json) | default | http | `2025-11-25` | 0.10.53 | Windows | conformance auth/metadata-default at 2025-11-25: 0/2 checks pass; failed resource-parameter-in-authorization, resource-parameter-in-token; client exited 124 |
| [conformance/auth/metadata-default](../probe/conformance/summary/fast-agent.json) | default | http | `2026-07-28` | 0.10.53 | Windows | conformance auth/metadata-default at 2026-07-28: 0/2 checks pass; failed resource-parameter-in-authorization, resource-parameter-in-token; client exited 124 |
| **elicitation.form** | | | | | | |
| [conformance/elicitation-sep1034-client-defaults](../probe/conformance/summary/fast-agent@0.11.7.json) | default | http | `2025-11-25` | 0.11.7 | Linux | conformance elicitation-sep1034-client-defaults at 2025-11-25: 0/6 checks pass; failed client-elicitation-sep1034-general, client-elicitation-sep1034-string-default, client-elicitation-sep1034-integer-default, client-elicitation-sep1034-number-default, client-elicitation-sep1034-enum-default, client-elicitation-sep1034-boolean-default |
| [conformance/elicitation-sep1034-client-defaults](../probe/conformance/summary/fast-agent-answer@0.11.7.json) | answer (harness) | http | `2025-11-25` | 0.11.7 | Linux | conformance elicitation-sep1034-client-defaults at 2025-11-25: 0/5 checks pass; failed client-elicitation-sep1034-string-default, client-elicitation-sep1034-integer-default, client-elicitation-sep1034-number-default, client-elicitation-sep1034-enum-default, client-elicitation-sep1034-boolean-default |
| **events.poll** | | | | | | |
| [events.poll.one_event](../probe/runs/fast-agent@0.11.7/default/both-http/events.poll.one_event/record.json) | default | http | `2026-07-28` | 0.11.7 | Linux | declared; client sent no events method; the server sent no event |
| [events.poll.one_event](../probe/runs/fast-agent@0.11.7/default/both-stdio/events.poll.one_event/record.json) | default | stdio | `2026-07-28` | 0.11.7 | Linux | declared; client sent no events method; the server sent no event |
| [events.poll.one_event](../probe/runs/fast-agent@0.11.7/events/both-http/events.poll.one_event/record.json) | events (setting) | http | `2026-07-28` | 0.11.7 | Linux | declared; client sent events/list, events/poll ×5; server sent event in events/poll result; the event reached the model in a message |
| [events.poll.one_event](../probe/runs/fast-agent@0.11.7/events/both-stdio/events.poll.one_event/record.json) | events (setting) | stdio | `2026-07-28` | 0.11.7 | Linux | declared; client sent events/list, events/poll ×5; server sent event in events/poll result; the event reached the model in a message |
| **events.push** | | | | | | |
| [events.push.one_event](../probe/runs/fast-agent@0.11.7/default/both-http/events.push.one_event/record.json) | default | http | `2026-07-28` | 0.11.7 | Linux | declared; client sent no events method; the server sent no event |
| [events.push.one_event](../probe/runs/fast-agent@0.11.7/default/both-stdio/events.push.one_event/record.json) | default | stdio | `2026-07-28` | 0.11.7 | Linux | declared; client sent no events method; the server sent no event |
| [events.push.one_event](../probe/runs/fast-agent@0.11.7/events/both-http/events.push.one_event/record.json) | events (setting) | http | `2026-07-28` | 0.11.7 | Linux | declared; client sent events/list, events/stream; server sent notifications/events/active, notifications/events/event; the event reached the model in a message |
| [events.push.one_event](../probe/runs/fast-agent@0.11.7/events/both-stdio/events.push.one_event/record.json) | events (setting) | stdio | `2026-07-28` | 0.11.7 | Linux | declared; client sent events/list, events/stream; server sent notifications/events/active, notifications/events/event; the event reached the model in a message |
| **protocol.initializeHandshake** | | | | | | |
| [conformance/initialize](../probe/conformance/summary/fast-agent@0.11.7.json) | default | http | `2025-06-18` | 0.11.7 | Linux | conformance initialize at 2025-06-18: 1/1 checks pass |
| [conformance/initialize](../probe/conformance/summary/fast-agent@0.11.7.json) | default | http | `2025-11-25` | 0.11.7 | Linux | conformance initialize at 2025-11-25: 1/1 checks pass |
| [conformance/initialize](../probe/conformance/summary/fast-agent-answer@0.11.7.json) | answer (harness) | http | `2025-06-18` | 0.11.7 | Linux | conformance initialize at 2025-06-18: 1/1 checks pass |
| [conformance/initialize](../probe/conformance/summary/fast-agent-answer@0.11.7.json) | answer (harness) | http | `2025-11-25` | 0.11.7 | Linux | conformance initialize at 2025-11-25: 1/1 checks pass |
| [protocol.initializeHandshake.echo](../probe/runs/fast-agent@0.11.7/default/both-http/protocol.initializeHandshake.echo/record.json) | default | http | `2026-07-28` | 0.11.7 | Linux | server/discover at 2026-07-28 → supported 2026-07-28; client continued at 2026-07-28 (tools/list, tools/call) |
| [protocol.initializeHandshake.echo](../probe/runs/fast-agent@0.11.7/default/both-stdio/protocol.initializeHandshake.echo/record.json) | default | stdio | `2026-07-28` | 0.11.7 | Linux | server/discover at 2026-07-28 → supported 2026-07-28; client continued at 2026-07-28 (tools/list, tools/call) |
| [protocol.initializeHandshake.echo](../probe/runs/fast-agent@0.11.7/legacy/both-http/protocol.initializeHandshake.echo/record.json) | legacy (setting) | http | `2025-11-25` | 0.11.7 | Linux | initialize at 2025-11-25 → 2025-11-25; client continued at 2025-11-25 (notifications/initialized, tools/list, tools/call) |
| [protocol.initializeHandshake.echo](../probe/runs/fast-agent@0.11.7/legacy/both-stdio/protocol.initializeHandshake.echo/record.json) | legacy (setting) | stdio | `2025-11-25` | 0.11.7 | Linux | initialize at 2025-11-25 → 2025-11-25; client continued at 2025-11-25 (notifications/initialized, tools/list, tools/call) |
| [protocol.initializeHandshake.echo](../probe/runs/fast-agent@0.11.7/modern/both-http/protocol.initializeHandshake.echo/record.json) | modern (setting) | http | `2026-07-28` | 0.11.7 | Linux | server/discover at 2026-07-28 → supported 2026-07-28; client continued at 2026-07-28 (tools/list, tools/call) |
| [protocol.initializeHandshake.echo](../probe/runs/fast-agent@0.11.7/modern/both-stdio/protocol.initializeHandshake.echo/record.json) | modern (setting) | stdio | `2026-07-28` | 0.11.7 | Linux | server/discover at 2026-07-28 → supported 2026-07-28; client continued at 2026-07-28 (tools/list, tools/call) |
| [protocol.initializeHandshake.reply_2024_11_05](../probe/runs/fast-agent@0.11.7/default/both-http/protocol.initializeHandshake.reply_2024_11_05/record.json) | default | http | `2026-07-28` | 0.11.7 | Linux | server/discover at 2026-07-28 → supported 2026-07-28; client continued at 2026-07-28 (tools/list, tools/call) |
| [protocol.initializeHandshake.reply_2024_11_05](../probe/runs/fast-agent@0.11.7/default/both-stdio/protocol.initializeHandshake.reply_2024_11_05/record.json) | default | stdio | `2026-07-28` | 0.11.7 | Linux | server/discover at 2026-07-28 → supported 2026-07-28; client continued at 2026-07-28 (tools/list, tools/call) |
| [protocol.initializeHandshake.reply_2024_11_05](../probe/runs/fast-agent@0.11.7/legacy/both-http/protocol.initializeHandshake.reply_2024_11_05/record.json) | legacy (setting) | http | `2024-11-05` | 0.11.7 | Linux | initialize at 2025-11-25 → 2024-11-05; client continued at 2024-11-05 (notifications/initialized, tools/list, tools/call) |
| [protocol.initializeHandshake.reply_2024_11_05](../probe/runs/fast-agent@0.11.7/legacy/both-stdio/protocol.initializeHandshake.reply_2024_11_05/record.json) | legacy (setting) | stdio | `2024-11-05` | 0.11.7 | Linux | initialize at 2025-11-25 → 2024-11-05; client continued at 2024-11-05 (notifications/initialized, tools/list, tools/call) |
| [protocol.initializeHandshake.reply_2024_11_05](../probe/runs/fast-agent@0.11.7/modern/both-http/protocol.initializeHandshake.reply_2024_11_05/record.json) | modern (setting) | http | `2026-07-28` | 0.11.7 | Linux | server/discover at 2026-07-28 → supported 2026-07-28; client continued at 2026-07-28 (tools/list, tools/call) |
| [protocol.initializeHandshake.reply_2024_11_05](../probe/runs/fast-agent@0.11.7/modern/both-stdio/protocol.initializeHandshake.reply_2024_11_05/record.json) | modern (setting) | stdio | `2026-07-28` | 0.11.7 | Linux | server/discover at 2026-07-28 → supported 2026-07-28; client continued at 2026-07-28 (tools/list, tools/call) |
| [protocol.initializeHandshake.reply_2025_11_25](../probe/runs/fast-agent@0.11.7/default/both-http/protocol.initializeHandshake.reply_2025_11_25/record.json) | default | http | `2026-07-28` | 0.11.7 | Linux | server/discover at 2026-07-28 → supported 2026-07-28; client continued at 2026-07-28 (tools/list, tools/call) |
| [protocol.initializeHandshake.reply_2025_11_25](../probe/runs/fast-agent@0.11.7/default/both-stdio/protocol.initializeHandshake.reply_2025_11_25/record.json) | default | stdio | `2026-07-28` | 0.11.7 | Linux | server/discover at 2026-07-28 → supported 2026-07-28; client continued at 2026-07-28 (tools/list, tools/call) |
| [protocol.initializeHandshake.reply_2025_11_25](../probe/runs/fast-agent@0.11.7/legacy/both-http/protocol.initializeHandshake.reply_2025_11_25/record.json) | legacy (setting) | http | `2025-11-25` | 0.11.7 | Linux | initialize at 2025-11-25 → 2025-11-25; client continued at 2025-11-25 (notifications/initialized, tools/list, tools/call) |
| [protocol.initializeHandshake.reply_2025_11_25](../probe/runs/fast-agent@0.11.7/legacy/both-stdio/protocol.initializeHandshake.reply_2025_11_25/record.json) | legacy (setting) | stdio | `2025-11-25` | 0.11.7 | Linux | initialize at 2025-11-25 → 2025-11-25; client continued at 2025-11-25 (notifications/initialized, tools/list, tools/call) |
| [protocol.initializeHandshake.reply_2025_11_25](../probe/runs/fast-agent@0.11.7/modern/both-http/protocol.initializeHandshake.reply_2025_11_25/record.json) | modern (setting) | http | `2026-07-28` | 0.11.7 | Linux | server/discover at 2026-07-28 → supported 2026-07-28; client continued at 2026-07-28 (tools/list, tools/call) |
| [protocol.initializeHandshake.reply_2025_11_25](../probe/runs/fast-agent@0.11.7/modern/both-stdio/protocol.initializeHandshake.reply_2025_11_25/record.json) | modern (setting) | stdio | `2026-07-28` | 0.11.7 | Linux | server/discover at 2026-07-28 → supported 2026-07-28; client continued at 2026-07-28 (tools/list, tools/call) |
| [protocol.initializeHandshake.reply_2026_07_28](../probe/runs/fast-agent@0.11.7/default/both-http/protocol.initializeHandshake.reply_2026_07_28/record.json) | default | http | `2026-07-28` | 0.11.7 | Linux | server/discover at 2026-07-28 → supported 2026-07-28; client continued at 2026-07-28 (tools/list, tools/call) |
| [protocol.initializeHandshake.reply_2026_07_28](../probe/runs/fast-agent@0.11.7/default/both-stdio/protocol.initializeHandshake.reply_2026_07_28/record.json) | default | stdio | `2026-07-28` | 0.11.7 | Linux | server/discover at 2026-07-28 → supported 2026-07-28; client continued at 2026-07-28 (tools/list, tools/call) |
| [protocol.initializeHandshake.reply_2026_07_28](../probe/runs/fast-agent@0.11.7/legacy/both-http/protocol.initializeHandshake.reply_2026_07_28/record.json) | legacy (setting) | http | ? | 0.11.7 | Linux | initialize at 2025-11-25 → 2026-07-28; client sent nothing further |
| [protocol.initializeHandshake.reply_2026_07_28](../probe/runs/fast-agent@0.11.7/legacy/both-stdio/protocol.initializeHandshake.reply_2026_07_28/record.json) | legacy (setting) | stdio | ? | 0.11.7 | Linux | initialize at 2025-11-25 → 2026-07-28; client sent nothing further |
| [protocol.initializeHandshake.reply_2026_07_28](../probe/runs/fast-agent@0.11.7/modern/both-http/protocol.initializeHandshake.reply_2026_07_28/record.json) | modern (setting) | http | `2026-07-28` | 0.11.7 | Linux | server/discover at 2026-07-28 → supported 2026-07-28; client continued at 2026-07-28 (tools/list, tools/call) |
| [protocol.initializeHandshake.reply_2026_07_28](../probe/runs/fast-agent@0.11.7/modern/both-stdio/protocol.initializeHandshake.reply_2026_07_28/record.json) | modern (setting) | stdio | `2026-07-28` | 0.11.7 | Linux | server/discover at 2026-07-28 → supported 2026-07-28; client continued at 2026-07-28 (tools/list, tools/call) |
| **protocol.mrtr** | | | | | | |
| [conformance/sep-2322-client-request-state](../probe/conformance/summary/fast-agent@0.11.7.json) | default | http | `2026-07-28` | 0.11.7 | Linux | conformance sep-2322-client-request-state at 2026-07-28: 4/4 checks pass |
| [conformance/sep-2322-client-request-state](../probe/conformance/summary/fast-agent-answer@0.11.7.json) | answer (harness) | http | `2026-07-28` | 0.11.7 | Linux | conformance sep-2322-client-request-state at 2026-07-28: 4/4 checks pass |
| **protocol.protocolVersionHeader** | | | | | | |
| [conformance/request-metadata](../probe/conformance/summary/fast-agent@0.11.7.json) | default | http | `2026-07-28` | 0.11.7 | Linux | conformance request-metadata at 2026-07-28: 2/2 checks pass |
| [conformance/request-metadata](../probe/conformance/summary/fast-agent-answer@0.11.7.json) | answer (harness) | http | `2026-07-28` | 0.11.7 | Linux | conformance request-metadata at 2026-07-28: 2/2 checks pass |
| **protocol.resultType** | | | | | | |
| [conformance/sep-2322-client-request-state](../probe/conformance/summary/fast-agent@0.11.7.json) | default | http | `2026-07-28` | 0.11.7 | Linux | conformance sep-2322-client-request-state at 2026-07-28: 1/1 checks pass; only absence checks passed, which a client that ignores the feature also passes |
| [conformance/sep-2322-client-request-state](../probe/conformance/summary/fast-agent-answer@0.11.7.json) | answer (harness) | http | `2026-07-28` | 0.11.7 | Linux | conformance sep-2322-client-request-state at 2026-07-28: 1/1 checks pass; only absence checks passed, which a client that ignores the feature also passes |
| **protocol.serverDiscover** | | | | | | |
| [conformance/request-metadata](../probe/conformance/summary/fast-agent@0.11.7.json) | default | http | `2026-07-28` | 0.11.7 | Linux | conformance request-metadata at 2026-07-28: 1/1 checks pass |
| [conformance/request-metadata](../probe/conformance/summary/fast-agent-answer@0.11.7.json) | answer (harness) | http | `2026-07-28` | 0.11.7 | Linux | conformance request-metadata at 2026-07-28: 1/1 checks pass |
| [protocol.serverDiscover.method_not_found](../probe/runs/fast-agent@0.11.7/default/both-http/protocol.serverDiscover.method_not_found/record.json) | default | http | `2025-11-25` | 0.11.7 | Linux | server/discover at 2026-07-28 → error -32601; then initialize at 2025-11-25 → 2025-11-25; client continued at 2025-11-25 (notifications/initialized, tools/list, tools/call) |
| [protocol.serverDiscover.method_not_found](../probe/runs/fast-agent@0.11.7/default/both-stdio/protocol.serverDiscover.method_not_found/record.json) | default | stdio | `2025-11-25` | 0.11.7 | Linux | server/discover at 2026-07-28 → error -32601; then initialize at 2025-11-25 → 2025-11-25; client continued at 2025-11-25 (notifications/initialized, tools/list, tools/call) |
| [protocol.serverDiscover.method_not_found](../probe/runs/fast-agent@0.11.7/legacy/both-http/protocol.serverDiscover.method_not_found/record.json) | legacy (setting) | http | `2025-11-25` | 0.11.7 | Linux | initialize at 2025-11-25 → 2025-11-25; client continued at 2025-11-25 (notifications/initialized, tools/list, tools/call) |
| [protocol.serverDiscover.method_not_found](../probe/runs/fast-agent@0.11.7/legacy/both-stdio/protocol.serverDiscover.method_not_found/record.json) | legacy (setting) | stdio | `2025-11-25` | 0.11.7 | Linux | initialize at 2025-11-25 → 2025-11-25; client continued at 2025-11-25 (notifications/initialized, tools/list, tools/call) |
| [protocol.serverDiscover.method_not_found](../probe/runs/fast-agent@0.11.7/modern/both-http/protocol.serverDiscover.method_not_found/record.json) | modern (setting) | http | ? | 0.11.7 | Linux | server/discover at 2026-07-28 → error -32601; client sent nothing further |
| [protocol.serverDiscover.method_not_found](../probe/runs/fast-agent@0.11.7/modern/both-stdio/protocol.serverDiscover.method_not_found/record.json) | modern (setting) | stdio | ? | 0.11.7 | Linux | server/discover at 2026-07-28 → error -32601; client sent nothing further |
| **protocol.sseResumability** | | | | | | |
| [conformance/sse-retry](../probe/conformance/summary/fast-agent@0.11.7.json) | default | http | `2025-11-25` | 0.11.7 | Linux | conformance sse-retry at 2025-11-25: 3/3 checks pass |
| [conformance/sse-retry](../probe/conformance/summary/fast-agent-answer@0.11.7.json) | answer (harness) | http | `2025-11-25` | 0.11.7 | Linux | conformance sse-retry at 2025-11-25: 3/3 checks pass |
| **protocol.standardRequestHeaders** | | | | | | |
| [conformance/http-custom-headers](../probe/conformance/summary/fast-agent@0.11.7.json) | default | http | `2026-07-28` | 0.11.7 | Linux | conformance http-custom-headers at 2026-07-28: 18/18 checks pass |
| [conformance/http-custom-headers](../probe/conformance/summary/fast-agent-answer@0.11.7.json) | answer (harness) | http | `2026-07-28` | 0.11.7 | Linux | conformance http-custom-headers at 2026-07-28: 18/18 checks pass |
| [conformance/http-invalid-tool-headers](../probe/conformance/summary/fast-agent@0.11.7.json) | default | http | `2026-07-28` | 0.11.7 | Linux | conformance http-invalid-tool-headers at 2026-07-28: 12/12 checks pass |
| [conformance/http-invalid-tool-headers](../probe/conformance/summary/fast-agent-answer@0.11.7.json) | answer (harness) | http | `2026-07-28` | 0.11.7 | Linux | conformance http-invalid-tool-headers at 2026-07-28: 12/12 checks pass |
| [conformance/http-standard-headers](../probe/conformance/summary/fast-agent@0.11.7.json) | default | http | `2026-07-28` | 0.11.7 | Linux | conformance http-standard-headers at 2026-07-28: 5/5 checks pass |
| [conformance/http-standard-headers](../probe/conformance/summary/fast-agent-answer@0.11.7.json) | answer (harness) | http | `2026-07-28` | 0.11.7 | Linux | conformance http-standard-headers at 2026-07-28: 5/5 checks pass |
| **skills** | | | | | | |
| [conformance/sep-2640-client-no-prefetch](../probe/conformance/summary/fast-agent@0.11.7.json) | default | http | `2025-11-25` | 0.11.7 | Linux | conformance sep-2640-client-no-prefetch at 2025-11-25 (forced): 1/1 checks pass; only absence checks passed, which a client that ignores the feature also passes |
| [conformance/sep-2640-client-no-prefetch](../probe/conformance/summary/fast-agent@0.11.7.json) | default | http | `2026-07-28` | 0.11.7 | Linux | conformance sep-2640-client-no-prefetch at 2026-07-28 (forced): 1/1 checks pass; only absence checks passed, which a client that ignores the feature also passes |
| [conformance/sep-2640-client-no-prefetch](../probe/conformance/summary/fast-agent-answer@0.11.7.json) | answer (harness) | http | `2025-11-25` | 0.11.7 | Linux | conformance sep-2640-client-no-prefetch at 2025-11-25 (forced): 1/1 checks pass; only absence checks passed, which a client that ignores the feature also passes |
| [conformance/sep-2640-client-no-prefetch](../probe/conformance/summary/fast-agent-answer@0.11.7.json) | answer (harness) | http | `2026-07-28` | 0.11.7 | Linux | conformance sep-2640-client-no-prefetch at 2026-07-28 (forced): 1/1 checks pass; only absence checks passed, which a client that ignores the feature also passes |
| **tasks** | | | | | | |
| [tasks.working_then_completed](../probe/runs/fast-agent@0.11.7/default/both-http/tasks.working_then_completed/record.json) | default | http | `2026-07-28` | 0.11.7 | Linux | declared; client sent tasks/get ×2; server sent task; the task's result reached the model as the tool result |
| [tasks.working_then_completed](../probe/runs/fast-agent@0.11.7/default/both-stdio/tasks.working_then_completed/record.json) | default | stdio | `2026-07-28` | 0.11.7 | Linux | declared; client sent tasks/get ×2; server sent task; the task's result reached the model as the tool result |
| [tasks.working_then_completed](../probe/runs/fast-agent@0.11.7/events/both-http/tasks.working_then_completed/record.json) | events (setting) | http | `2026-07-28` | 0.11.7 | Linux | declared; client sent tasks/get ×2; server sent task; the task's result reached the model as the tool result |
| [tasks.working_then_completed](../probe/runs/fast-agent@0.11.7/events/both-stdio/tasks.working_then_completed/record.json) | events (setting) | stdio | `2026-07-28` | 0.11.7 | Linux | declared; client sent tasks/get ×2; server sent task; the task's result reached the model as the tool result |
| **tools** | | | | | | |
| [conformance/tools_call](../probe/conformance/summary/fast-agent@0.11.7.json) | default | http | `2025-06-18` | 0.11.7 | Linux | conformance tools_call at 2025-06-18: 1/1 checks pass |
| [conformance/tools_call](../probe/conformance/summary/fast-agent@0.11.7.json) | default | http | `2025-11-25` | 0.11.7 | Linux | conformance tools_call at 2025-11-25: 1/1 checks pass |
| [conformance/tools_call](../probe/conformance/summary/fast-agent@0.11.7.json) | default | http | `2026-07-28` | 0.11.7 | Linux | conformance tools_call at 2026-07-28: 1/1 checks pass |
| [conformance/tools_call](../probe/conformance/summary/fast-agent-answer@0.11.7.json) | answer (harness) | http | `2025-06-18` | 0.11.7 | Linux | conformance tools_call at 2025-06-18: 1/1 checks pass |
| [conformance/tools_call](../probe/conformance/summary/fast-agent-answer@0.11.7.json) | answer (harness) | http | `2025-11-25` | 0.11.7 | Linux | conformance tools_call at 2025-11-25: 1/1 checks pass |
| [conformance/tools_call](../probe/conformance/summary/fast-agent-answer@0.11.7.json) | answer (harness) | http | `2026-07-28` | 0.11.7 | Linux | conformance tools_call at 2026-07-28: 1/1 checks pass |
| [tools.discovery.large](../probe/runs/fast-agent@0.11.7/default/both-stdio/tools.discovery.large/record.json) | default | stdio | `2026-07-28` | 0.11.7 | Linux | request 1: 100 of 100 extra tools declared; tool definitions has 100 names, 100 descriptions, 100 schemas \| fixture tool called |
| [tools.discovery.large](../probe/runs/fast-agent@0.11.7/ptc/both-stdio/tools.discovery.large/record.json) | ptc (setting) | stdio | `2026-07-28` | 0.11.7 | Linux | request 1: 0 of 100 extra tools declared; no trace of the others \| fixture tool called |
| [tools.discovery.small](../probe/runs/fast-agent@0.11.7/default/both-stdio/tools.discovery.small/record.json) | default | stdio | `2026-07-28` | 0.11.7 | Linux | request 1: 8 of 8 extra tools declared; tool definitions has 8 names, 8 descriptions, 8 schemas \| fixture tool called |
| [tools.discovery.small](../probe/runs/fast-agent@0.11.7/ptc/both-stdio/tools.discovery.small/record.json) | ptc (setting) | stdio | `2026-07-28` | 0.11.7 | Linux | request 1: 0 of 8 extra tools declared; tool definitions has 8 names, 8 descriptions, 8 schemas \| fixture tool called |
| **tools.result._meta** | | | | | | |
| [meta_only](../probe/runs/fast-agent@0.11.7/default/both-http/tools.result.meta_only/record.json) | default | http | `2026-07-28` | 0.11.7 | Linux | […] content only (1x, as text, _meta did not reach the model) |
| [meta_only](../probe/runs/fast-agent@0.11.7/default/both-stdio/tools.result.meta_only/record.json) | default | stdio | `2026-07-28` | 0.11.7 | Linux | […] content only (1x, as text, _meta did not reach the model) |
| [meta_only](../probe/runs/fast-agent@0.11.7/anthropic/both-stdio/tools.result.meta_only/record.json) | anthropic (setting) | stdio | `2026-07-28` | 0.11.7 | Linux | […] content only (1x, as text, _meta did not reach the model) |
| [meta_only](../probe/runs/fast-agent@0.11.7/legacy/both-stdio/tools.result.meta_only/record.json) | legacy (setting) | stdio | `2025-11-25` | 0.11.7 | Linux | […] content only (1x, as text, _meta did not reach the model) |
| [meta_only](../probe/runs/fast-agent@0.11.7/modern/both-stdio/tools.result.meta_only/record.json) | modern (setting) | stdio | `2026-07-28` | 0.11.7 | Linux | […] content only (1x, as text, _meta did not reach the model) |
| [with_meta](../probe/runs/fast-agent@0.11.7/default/both-http/tools.result.with_meta/record.json) | default | http | `2026-07-28` | 0.11.7 | Linux | {…} structuredContent only (1x, as json, _meta did not reach the model) |
| [with_meta](../probe/runs/fast-agent@0.11.7/default/both-stdio/tools.result.with_meta/record.json) | default | stdio | `2026-07-28` | 0.11.7 | Linux | {…} structuredContent only (1x, as json, _meta did not reach the model) |
| [with_meta](../probe/runs/fast-agent@0.11.7/anthropic/both-stdio/tools.result.with_meta/record.json) | anthropic (setting) | stdio | `2026-07-28` | 0.11.7 | Linux | {…} structuredContent only (1x, as json, _meta did not reach the model) |
| [with_meta](../probe/runs/fast-agent@0.11.7/legacy/both-stdio/tools.result.with_meta/record.json) | legacy (setting) | stdio | `2025-11-25` | 0.11.7 | Linux | {…} structuredContent only (1x, as json, _meta did not reach the model) |
| [with_meta](../probe/runs/fast-agent@0.11.7/modern/both-stdio/tools.result.with_meta/record.json) | modern (setting) | stdio | `2026-07-28` | 0.11.7 | Linux | {…} structuredContent only (1x, as json, _meta did not reach the model) |
| **tools.result.audience** | | | | | | |
| [audience_user](../probe/runs/fast-agent@0.11.7/default/both-http/tools.result.audience_user/record.json) | default | http | `2026-07-28` | 0.11.7 | Linux | {…} structuredContent only (1x, as json); user-only block did not reach the model |
| [audience_user](../probe/runs/fast-agent@0.11.7/default/both-stdio/tools.result.audience_user/record.json) | default | stdio | `2026-07-28` | 0.11.7 | Linux | {…} structuredContent only (1x, as json); user-only block did not reach the model |
| [audience_user](../probe/runs/fast-agent@0.11.7/anthropic/both-stdio/tools.result.audience_user/record.json) | anthropic (setting) | stdio | `2026-07-28` | 0.11.7 | Linux | {…} structuredContent only (1x, as json); user-only block did not reach the model |
| [audience_user](../probe/runs/fast-agent@0.11.7/legacy/both-stdio/tools.result.audience_user/record.json) | legacy (setting) | stdio | `2025-11-25` | 0.11.7 | Linux | {…} structuredContent only (1x, as json); user-only block did not reach the model |
| [audience_user](../probe/runs/fast-agent@0.11.7/modern/both-stdio/tools.result.audience_user/record.json) | modern (setting) | stdio | `2026-07-28` | 0.11.7 | Linux | {…} structuredContent only (1x, as json); user-only block did not reach the model |
| **tools.result.content** | | | | | | |
| [empty_object](../probe/runs/fast-agent@0.11.7/default/both-http/tools.result.empty_object/record.json) | default | http | `2026-07-28` | 0.11.7 | Linux | "…" client error text, no fixture field: "Failed to call_tool 'probe_empty_object' on server 'probe': 2 validation errors " |
| [empty_object](../probe/runs/fast-agent@0.11.7/default/both-stdio/tools.result.empty_object/record.json) | default | stdio | `2026-07-28` | 0.11.7 | Linux | "…" client error text, no fixture field: "Failed to call_tool 'probe_empty_object' on server 'probe': 2 validation errors " |
| [empty_object](../probe/runs/fast-agent@0.11.7/anthropic/both-stdio/tools.result.empty_object/record.json) | anthropic (setting) | stdio | `2026-07-28` | 0.11.7 | Linux | "…" client error text, no fixture field: "[{\"type\":\"text\",\"text\":\"Failed to call_tool 'probe_empty_object' on server 'prob" |
| [empty_object](../probe/runs/fast-agent@0.11.7/legacy/both-stdio/tools.result.empty_object/record.json) | legacy (setting) | stdio | `2025-11-25` | 0.11.7 | Linux | "…" client error text, no fixture field: "Failed to call_tool 'probe_empty_object' on server 'probe': 1 validation error f" |
| [empty_object](../probe/runs/fast-agent@0.11.7/modern/both-stdio/tools.result.empty_object/record.json) | modern (setting) | stdio | `2026-07-28` | 0.11.7 | Linux | "…" client error text, no fixture field: "Failed to call_tool 'probe_empty_object' on server 'probe': 2 validation errors " |
| [large](../probe/runs/fast-agent@0.11.7/default/both-http/tools.result.large/record.json) | default | http | `2026-07-28` | 0.11.7 | Linux | {…} structuredContent only (1x, as text); large result cut in the middle: 16221 bytes reached the model (the fixture's structuredContent is 58543 bytes) |
| [large](../probe/runs/fast-agent@0.11.7/default/both-stdio/tools.result.large/record.json) | default | stdio | `2026-07-28` | 0.11.7 | Linux | {…} structuredContent only (1x, as text); large result cut in the middle: 16221 bytes reached the model (the fixture's structuredContent is 58543 bytes) |
| [large](../probe/runs/fast-agent@0.11.7/anthropic/both-stdio/tools.result.large/record.json) | anthropic (setting) | stdio | `2026-07-28` | 0.11.7 | Linux | {…} structuredContent only (1x, as text); large result cut in the middle: 18134 bytes reached the model (the fixture's structuredContent is 58543 bytes) |
| [large](../probe/runs/fast-agent@0.11.7/legacy/both-stdio/tools.result.large/record.json) | legacy (setting) | stdio | `2025-11-25` | 0.11.7 | Linux | {…} structuredContent only (1x, as text); large result cut in the middle: 16221 bytes reached the model (the fixture's structuredContent is 58543 bytes) |
| [large](../probe/runs/fast-agent@0.11.7/modern/both-stdio/tools.result.large/record.json) | modern (setting) | stdio | `2026-07-28` | 0.11.7 | Linux | {…} structuredContent only (1x, as text); large result cut in the middle: 16221 bytes reached the model (the fixture's structuredContent is 58543 bytes) |
| [no_content_key](../probe/runs/fast-agent@0.11.7/default/both-http/tools.result.no_content_key/record.json) | default | http | `2026-07-28` | 0.11.7 | Linux | "…" client error text, no fixture field: "Failed to call_tool 'probe_no_content_key' on server 'probe': 2 validation error" |
| [no_content_key](../probe/runs/fast-agent@0.11.7/default/both-stdio/tools.result.no_content_key/record.json) | default | stdio | `2026-07-28` | 0.11.7 | Linux | "…" client error text, no fixture field: "Failed to call_tool 'probe_no_content_key' on server 'probe': 2 validation error" |
| [no_content_key](../probe/runs/fast-agent@0.11.7/anthropic/both-stdio/tools.result.no_content_key/record.json) | anthropic (setting) | stdio | `2026-07-28` | 0.11.7 | Linux | "…" client error text, no fixture field: "[{\"type\":\"text\",\"text\":\"Failed to call_tool 'probe_no_content_key' on server 'pr" |
| [no_content_key](../probe/runs/fast-agent@0.11.7/legacy/both-stdio/tools.result.no_content_key/record.json) | legacy (setting) | stdio | `2025-11-25` | 0.11.7 | Linux | "…" client error text, no fixture field: "Failed to call_tool 'probe_no_content_key' on server 'probe': 1 validation error" |
| [no_content_key](../probe/runs/fast-agent@0.11.7/modern/both-stdio/tools.result.no_content_key/record.json) | modern (setting) | stdio | `2026-07-28` | 0.11.7 | Linux | "…" client error text, no fixture field: "Failed to call_tool 'probe_no_content_key' on server 'probe': 2 validation error" |
| **tools.result.isError** | | | | | | |
| [is_error](../probe/runs/fast-agent@0.11.7/default/both-http/tools.result.is_error/record.json) | default | http | `2026-07-28` | 0.11.7 | Linux | {…} structuredContent only (1x, as json) |
| [is_error](../probe/runs/fast-agent@0.11.7/default/both-stdio/tools.result.is_error/record.json) | default | stdio | `2026-07-28` | 0.11.7 | Linux | {…} structuredContent only (1x, as json) |
| [is_error](../probe/runs/fast-agent@0.11.7/anthropic/both-stdio/tools.result.is_error/record.json) | anthropic (setting) | stdio | `2026-07-28` | 0.11.7 | Linux | {…} structuredContent only (1x, as json) |
| [is_error](../probe/runs/fast-agent@0.11.7/legacy/both-stdio/tools.result.is_error/record.json) | legacy (setting) | stdio | `2025-11-25` | 0.11.7 | Linux | {…} structuredContent only (1x, as json) |
| [is_error](../probe/runs/fast-agent@0.11.7/modern/both-stdio/tools.result.is_error/record.json) | modern (setting) | stdio | `2026-07-28` | 0.11.7 | Linux | {…} structuredContent only (1x, as json) |
| **tools.result.media** | | | | | | |
| [with_image](../probe/runs/fast-agent@0.11.7/default/both-http/tools.result.with_image/record.json) | default | http | `2026-07-28` | 0.11.7 | Linux | {…} structuredContent only (1x, as json); image dropped |
| [with_image](../probe/runs/fast-agent@0.11.7/default/both-stdio/tools.result.with_image/record.json) | default | stdio | `2026-07-28` | 0.11.7 | Linux | {…} structuredContent only (1x, as json); image dropped |
| [with_image](../probe/runs/fast-agent@0.11.7/anthropic/both-stdio/tools.result.with_image/record.json) | anthropic (setting) | stdio | `2026-07-28` | 0.11.7 | Linux | {…} structuredContent only (1x, as blocks); image reached the model as an image part |
| [with_image](../probe/runs/fast-agent@0.11.7/legacy/both-stdio/tools.result.with_image/record.json) | legacy (setting) | stdio | `2025-11-25` | 0.11.7 | Linux | {…} structuredContent only (1x, as json); image dropped |
| [with_image](../probe/runs/fast-agent@0.11.7/modern/both-stdio/tools.result.with_image/record.json) | modern (setting) | stdio | `2026-07-28` | 0.11.7 | Linux | {…} structuredContent only (1x, as json); image dropped |
| **tools.result.outputSchema** | | | | | | |
| [schema_match](../probe/runs/fast-agent@0.11.7/default/both-http/tools.result.schema_match/record.json) | default | http | `2026-07-28` | 0.11.7 | Linux | {…} structuredContent only (1x, as json) |
| [schema_match](../probe/runs/fast-agent@0.11.7/default/both-stdio/tools.result.schema_match/record.json) | default | stdio | `2026-07-28` | 0.11.7 | Linux | {…} structuredContent only (1x, as json) |
| [schema_match](../probe/runs/fast-agent@0.11.7/anthropic/both-stdio/tools.result.schema_match/record.json) | anthropic (setting) | stdio | `2026-07-28` | 0.11.7 | Linux | {…} structuredContent only (1x, as json) |
| [schema_match](../probe/runs/fast-agent@0.11.7/legacy/both-stdio/tools.result.schema_match/record.json) | legacy (setting) | stdio | `2025-11-25` | 0.11.7 | Linux | {…} structuredContent only (1x, as json) |
| [schema_match](../probe/runs/fast-agent@0.11.7/modern/both-stdio/tools.result.schema_match/record.json) | modern (setting) | stdio | `2026-07-28` | 0.11.7 | Linux | {…} structuredContent only (1x, as json) |
| [schema_mismatch](../probe/runs/fast-agent@0.11.7/default/both-http/tools.result.schema_mismatch/record.json) | default | http | `2026-07-28` | 0.11.7 | Linux | "…" client error text, no fixture field: "Failed to call_tool 'probe_schema_mismatch' on server 'probe': Invalid structure" |
| [schema_mismatch](../probe/runs/fast-agent@0.11.7/default/both-stdio/tools.result.schema_mismatch/record.json) | default | stdio | `2026-07-28` | 0.11.7 | Linux | "…" client error text, no fixture field: "Failed to call_tool 'probe_schema_mismatch' on server 'probe': Invalid structure" |
| [schema_mismatch](../probe/runs/fast-agent@0.11.7/anthropic/both-stdio/tools.result.schema_mismatch/record.json) | anthropic (setting) | stdio | `2026-07-28` | 0.11.7 | Linux | "…" client error text, no fixture field: "[{\"type\":\"text\",\"text\":\"Failed to call_tool 'probe_schema_mismatch' on server 'p" |
| [schema_mismatch](../probe/runs/fast-agent@0.11.7/legacy/both-stdio/tools.result.schema_mismatch/record.json) | legacy (setting) | stdio | `2025-11-25` | 0.11.7 | Linux | "…" client error text, no fixture field: "Failed to call_tool 'probe_schema_mismatch' on server 'probe': Invalid structure" |
| [schema_mismatch](../probe/runs/fast-agent@0.11.7/modern/both-stdio/tools.result.schema_mismatch/record.json) | modern (setting) | stdio | `2026-07-28` | 0.11.7 | Linux | "…" client error text, no fixture field: "Failed to call_tool 'probe_schema_mismatch' on server 'probe': Invalid structure" |
| **tools.result.structuredContent** | | | | | | |
| [mirror](../probe/runs/fast-agent@0.11.7/default/both-http/tools.result.mirror/record.json) | default | http | `2026-07-28` | 0.11.7 | Linux | payload once (as json) |
| [mirror](../probe/runs/fast-agent@0.11.7/default/both-stdio/tools.result.mirror/record.json) | default | stdio | `2026-07-28` | 0.11.7 | Linux | payload once (as json) |
| [mirror](../probe/runs/fast-agent@0.11.7/anthropic/both-stdio/tools.result.mirror/record.json) | anthropic (setting) | stdio | `2026-07-28` | 0.11.7 | Linux | payload once (as json) |
| [mirror](../probe/runs/fast-agent@0.11.7/legacy/both-stdio/tools.result.mirror/record.json) | legacy (setting) | stdio | `2025-11-25` | 0.11.7 | Linux | payload once (as json) |
| [mirror](../probe/runs/fast-agent@0.11.7/modern/both-stdio/tools.result.mirror/record.json) | modern (setting) | stdio | `2026-07-28` | 0.11.7 | Linux | payload once (as json) |
| [sc_empty](../probe/runs/fast-agent@0.11.7/default/both-http/tools.result.sc_empty/record.json) | default | http | `2026-07-28` | 0.11.7 | Linux | "…" no marker reached the model; payload: "{}" |
| [sc_empty](../probe/runs/fast-agent@0.11.7/default/both-stdio/tools.result.sc_empty/record.json) | default | stdio | `2026-07-28` | 0.11.7 | Linux | "…" no marker reached the model; payload: "{}" |
| [sc_empty](../probe/runs/fast-agent@0.11.7/anthropic/both-stdio/tools.result.sc_empty/record.json) | anthropic (setting) | stdio | `2026-07-28` | 0.11.7 | Linux | "…" no marker reached the model; payload: "[{\"type\":\"text\",\"text\":\"{}\"}]" |
| [sc_empty](../probe/runs/fast-agent@0.11.7/legacy/both-stdio/tools.result.sc_empty/record.json) | legacy (setting) | stdio | `2025-11-25` | 0.11.7 | Linux | "…" no marker reached the model; payload: "{}" |
| [sc_empty](../probe/runs/fast-agent@0.11.7/modern/both-stdio/tools.result.sc_empty/record.json) | modern (setting) | stdio | `2026-07-28` | 0.11.7 | Linux | "…" no marker reached the model; payload: "{}" |
| [sc_null](../probe/runs/fast-agent@0.11.7/default/both-http/tools.result.sc_null/record.json) | default | http | `2026-07-28` | 0.11.7 | Linux | […] content only (1x, as text) |
| [sc_null](../probe/runs/fast-agent@0.11.7/default/both-stdio/tools.result.sc_null/record.json) | default | stdio | `2026-07-28` | 0.11.7 | Linux | […] content only (1x, as text) |
| [sc_null](../probe/runs/fast-agent@0.11.7/anthropic/both-stdio/tools.result.sc_null/record.json) | anthropic (setting) | stdio | `2026-07-28` | 0.11.7 | Linux | […] content only (1x, as text) |
| [sc_null](../probe/runs/fast-agent@0.11.7/legacy/both-stdio/tools.result.sc_null/record.json) | legacy (setting) | stdio | `2025-11-25` | 0.11.7 | Linux | […] content only (1x, as text) |
| [sc_null](../probe/runs/fast-agent@0.11.7/modern/both-stdio/tools.result.sc_null/record.json) | modern (setting) | stdio | `2026-07-28` | 0.11.7 | Linux | […] content only (1x, as text) |
| [sc_string](../probe/runs/fast-agent@0.11.7/default/both-http/tools.result.sc_string/record.json) | default | http | `2026-07-28` | 0.11.7 | Linux | {…} structuredContent only (1x, as text) |
| [sc_string](../probe/runs/fast-agent@0.11.7/default/both-stdio/tools.result.sc_string/record.json) | default | stdio | `2026-07-28` | 0.11.7 | Linux | {…} structuredContent only (1x, as text) |
| [sc_string](../probe/runs/fast-agent@0.11.7/anthropic/both-stdio/tools.result.sc_string/record.json) | anthropic (setting) | stdio | `2026-07-28` | 0.11.7 | Linux | {…} structuredContent only (1x, as text) |
| [sc_string](../probe/runs/fast-agent@0.11.7/legacy/both-stdio/tools.result.sc_string/record.json) | legacy (setting) | stdio | `2025-11-25` | 0.11.7 | Linux | "…" client error text, no fixture field: "Failed to call_tool 'probe_sc_string' on server 'probe': 1 validation error for " |
| [sc_string](../probe/runs/fast-agent@0.11.7/modern/both-stdio/tools.result.sc_string/record.json) | modern (setting) | stdio | `2026-07-28` | 0.11.7 | Linux | {…} structuredContent only (1x, as text) |
| [structured_only](../probe/runs/fast-agent@0.11.7/default/both-http/tools.result.structured_only/record.json) | default | http | `2026-07-28` | 0.11.7 | Linux | {…} structuredContent only (1x, as json) |
| [structured_only](../probe/runs/fast-agent@0.11.7/default/both-stdio/tools.result.structured_only/record.json) | default | stdio | `2026-07-28` | 0.11.7 | Linux | {…} structuredContent only (1x, as json) |
| [structured_only](../probe/runs/fast-agent@0.11.7/anthropic/both-stdio/tools.result.structured_only/record.json) | anthropic (setting) | stdio | `2026-07-28` | 0.11.7 | Linux | {…} structuredContent only (1x, as json) |
| [structured_only](../probe/runs/fast-agent@0.11.7/legacy/both-stdio/tools.result.structured_only/record.json) | legacy (setting) | stdio | `2025-11-25` | 0.11.7 | Linux | {…} structuredContent only (1x, as json) |
| [structured_only](../probe/runs/fast-agent@0.11.7/modern/both-stdio/tools.result.structured_only/record.json) | modern (setting) | stdio | `2026-07-28` | 0.11.7 | Linux | {…} structuredContent only (1x, as json) |
| [summary_and_data](../probe/runs/fast-agent@0.11.7/default/both-http/tools.result.summary_and_data/record.json) | default | http | `2026-07-28` | 0.11.7 | Linux | {…} structuredContent only (1x, as json) |
| [summary_and_data](../probe/runs/fast-agent@0.11.7/default/both-stdio/tools.result.summary_and_data/record.json) | default | stdio | `2026-07-28` | 0.11.7 | Linux | {…} structuredContent only (1x, as json) |
| [summary_and_data](../probe/runs/fast-agent@0.11.7/anthropic/both-stdio/tools.result.summary_and_data/record.json) | anthropic (setting) | stdio | `2026-07-28` | 0.11.7 | Linux | {…} structuredContent only (1x, as json) |
| [summary_and_data](../probe/runs/fast-agent@0.11.7/legacy/both-stdio/tools.result.summary_and_data/record.json) | legacy (setting) | stdio | `2025-11-25` | 0.11.7 | Linux | {…} structuredContent only (1x, as json) |
| [summary_and_data](../probe/runs/fast-agent@0.11.7/modern/both-stdio/tools.result.summary_and_data/record.json) | modern (setting) | stdio | `2026-07-28` | 0.11.7 | Linux | {…} structuredContent only (1x, as json) |

A run repeated on a newer version is listed at the newer version only. The earlier records, from `0.11.0`, `0.10.53`, are in [the overlay](../data/verified/fast-agent.json), and the tool-result ones are also in [the matrix](tool-results.md).

## Observed in traffic

From [evalstate’s MCP client dataset on Hugging Face](https://huggingface.co/datasets/evalstate/mcp-clients) at [`6a13a612`](https://huggingface.co/datasets/evalstate/mcp-clients/blob/6a13a612cc942d55a1cfff8b0e5e9e8d87f2755a/reports/dashboard-v1.json), report generated 2026-12-10, window 2026-10-11 to 2026-12-09. Grouped as `fast-agent` from wire names `fast-agent-mcp`. Tool calls by revision over the 30 days to 2026-12-09: `2026-07-28` 100%, `2025-11-25` <0.1%, `2025-06-18` <0.1%.

| Capability | Observed | At | Registry | Note |
|---|---|---|---|---|
| elicitation | ● full | ? | ● full | Set because the initialize-era backfill (2026-06-07/2026-07-26) has it, or because more than 50% of 2026-07-28 tool calls declared it; the report does not say which, so no revision is recorded. |
| elicitation.url | ● full | ? | ● full | Set because the initialize-era backfill (2026-06-07/2026-07-26) has it, or because more than 50% of 2026-07-28 tool calls declared it; the report does not say which, so no revision is recorded. |
| apps | ○ unsupported | `2026-07-28` | ○ unsupported | At most 50% of this client's 2026-07-28 tool calls in the window declared it, and the initialize-era backfill does not have it. |
| tasks | ○ unsupported | `2026-07-28` | ● full ≠ | At most 50% of this client's 2026-07-28 tool calls in the window declared it. |

`≠` the observed status differs from the registry's. The registry status may be about a different revision; compare the At column with the evidence above. Every row is read against the source's policy block, carried verbatim in `data/observed/hf-mcp-clients.json`.

## Research notes

- [fast-agent opens every connection with a 2026-07-28 discover probe](../research/fast-agent-leads-with-the-modern-discover-probe.md) — *idiosyncrasy*. A default fast-agent install sends `server/discover` at `2026-07-28` as the first request on every transport, and falls back to the `initialize` handshake only when that fails. It is the first client read here that leads with the stateless era rather than the handshake.
- [fast-agent watches server state through subscriptions/listen, and only there](../research/fast-agent-subscribes-only-on-the-modern-path.md) — *nuance*. On a 2026-07-28 connection fast-agent opens a `subscriptions/listen` stream and refreshes its whole cached view on any event. On the fallback handshake path it acts on `tools/list_changed`, drops the prompts equivalent and refreshes no resource list.
- [fast-agent reads resources and prompts, but only a person can trigger either](../research/fast-agent-resources-need-a-user-to-ask.md) — *nuance*. fast-agent calls `resources/read` and `prompts/get` properly. By default the model can call neither, bar skills. Resources arrive as `@server:uri` mentions a user typed; prompts arrive through `/prompt` or the agent API. Three clients, three different answers to the same SHOULD.
- [fast-agent's capability declaration varies from server to server](../research/fast-agent-declares-capabilities-per-server.md) — *idiosyncrasy*. fast-agent builds its client capability object per connection, from that server's config. Sampling and elicitation are on by default, roots only when the server entry lists them. Two servers in one config file can see two different clients.
- [fast-agent probes a site for an MCP Server Card and can connect from it](../research/fast-agent-probes-sites-for-mcp-server-cards.md) — *idiosyncrasy*. Since v0.10.84, /discover and fast-agent discover request /.well-known/mcp/server-card.json on a site, with five other well-known files. A card's streamable-http or sse remote becomes a server entry for the session. Secret headers are never filled in.
- [research/tool-results/fast-agent-tool-result-handling.md](https://github.com/olaservo/canimcp/blob/165731077ce6fa3863b775bbd55e405a284f8788/research/tool-results/fast-agent-tool-result-handling.md) — *tools.result*, read 2026-11-08 at `165731077ce6fa3863b775bbd55e405a284f8788` in olaservo/canimcp. The read tier for tool result handling is recorded in the linked client note; this entry summarises its note, which read the fast-agent source at d89956d.
- [mcp/server/apps.py](https://pypi.org/project/mcp/2.3.0/) — *extensions.io.modelcontextprotocol/ui*, read 2026-11-26 at `?` in modelcontextprotocol/python-sdk. mcp 2.3.0 ships MCP Apps as a server-side Extension only. The client side has the generic Client(extensions=[...]) and advertise() from SEP-2133 and no Apps host.
- [mcp/client/client.py](https://pypi.org/project/mcp/2.3.0/) — *extensions.io.modelcontextprotocol/events*, read 2026-11-26 at `?` in modelcontextprotocol/python-sdk. mcp 2.3.0 and mcp-types 2.3.0 contain no events/* method or Events extension, only the generic extensions= field.

## Provenance

Read at `3bdf493b` on 2026-12-25, from `main` of https://github.com/evalstate/fast-agent.git. That commit was authored 2026-12-25.

**SDK.** Release 0.11.7 pins mcp[skills] and mcp-types to 2.4.1 in pyproject.toml and uv.lock. The Linux probe installed those versions. The earlier 0.11.0 release used 2.4.0. The patch package in src/fast_agent/patch/ implements apply_patch. The SDK supplies the protocol version range and fast-agent chooses which era to try first.

Paths read:

- `src/fast_agent/mcp/client_connection.py`
- `src/fast_agent/mcp/client_callback_runtime.py`
- `src/fast_agent/mcp/client_gateway.py`
- `src/fast_agent/mcp/mcp_connection_manager.py`
- `src/fast_agent/mcp/mcp_aggregator.py`
- `src/fast_agent/mcp/oauth_client.py`
- `src/fast_agent/mcp/sampling.py`
- `src/fast_agent/mcp/elicitation_factory.py`
- `src/fast_agent/mcp/elicitation_handlers.py`
- `src/fast_agent/mcp/skills_extension.py`
- `src/fast_agent/mcp/common.py`
- `src/fast_agent/skills/mcp_registry.py`
- `src/fast_agent/ui/prompt/resource_mentions.py`
- `src/fast_agent/agents/mcp_agent.py`
- `src/fast_agent/core/instruction_refresh.py`
- `src/fast_agent/config.py`
- `src/fast_agent/utils/transports.py`
- `src/fast_agent/core/harness_tools.py`
- `pyproject.toml`
- `uv.lock`

Source is not vendored. To reproduce any claim above, check out that commit in the client's repository.

---

Generated from `data/clients.json`, `data/verified/fast-agent.json`, `data/observed/hf-mcp-clients.json` by `scripts/build-cards.js`. Edit the registry, rerun the probe or the ingest, not this file.
