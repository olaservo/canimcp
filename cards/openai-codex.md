# Codex CLI

OpenAI's coding agent, shipping as a CLI and an app-server. Rust, using rmcp (3.6.0 in stable 0.175.0, 3.14.0 on main) as its MCP client through a codex-rmcp-client wrapper crate. Codex also runs as an MCP server, which is a separate code path and not described here. From stable 0.175.0 a default install sends server/discover at 2026-07-28 first to an eligible local stdio server, and initialize at 2025-06-18 to a Streamable HTTP server.

## At a glance

| | |
|---|---|
| Registry id | `openai-codex` |
| Vendor | OpenAI |
| Curated declarations | [Apify’s client capability index at 4406120](https://github.com/apify/mcp-client-capabilities/blob/4406120/src/mcp_client_capabilities/mcp-clients.json) |
| Kind | host. A shipped application. A capability row is what it declares and implements. |
| Category | cli |
| Platforms | windows, macos, linux |
| Licence | Apache-2.0 |
| Source | <https://github.com/openai/codex> |
| Home | <https://openai.com/codex> |
| Wire names | `codex-mcp-client`, `codex` |
| SDK | `rmcp` 3.14.0 · declares `=3.14.0 (git rev 3a03a841)` · official Rust SDK · unpatched |
| Prefers | `2026-07-28` |
| Speaks | `2025-06-18`, `2026-07-28` |
| Rows describe | `2026-07-28` and every older revision it speaks, not yet split by revision |
| Source last updated | 2026-12-06 |
| Last read | 2026-12-06 |
| Probed | `0.174.0-alpha.7` (see below) |
| In traffic | evalstate/mcp-clients, window ending 2026-12-09 (see below) |

## Capabilities

| Capability | Status | Known by | At |
|---|---|---|---|
| **Transports** |  |  |  |
| &nbsp;&nbsp;↳ stdio | ● full | read | `2025-06-18`, `2026-07-28` |
| &nbsp;&nbsp;↳ sse | ○ unsupported | read | `2025-06-18` |
| &nbsp;&nbsp;↳ streamableHttp | ● full | read, declared | `2025-06-18` |
| **Authentication** |  |  |  |
| &nbsp;&nbsp;↳ oauth | ● full | read | `2025-06-18` |
| &nbsp;&nbsp;↳ header | ● full | read | `2025-06-18` |
| **Tools** | ● full | read, declared | `2025-06-18` |
| &nbsp;&nbsp;↳ listChanged | ◐ partial | read | `2025-06-18` |
| &nbsp;&nbsp;↳ result | ● full | read | `2025-06-18` |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ structuredContent | ● full | read ⇧ | `2025-06-18` |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ content | ◐ partial | read ⇧ | `2025-06-18` |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ audience | ○ unsupported | read ⇧ | `2025-06-18` |
| **Resources** | ● full | read | `2025-06-18` |
| &nbsp;&nbsp;↳ listChanged | ◐ partial | read | `2025-06-18` |
| &nbsp;&nbsp;↳ subscribe | ○ unsupported | read | `2025-06-18` |
| **Prompts** | ○ unsupported | read | `2025-06-18` |
| **Completions** | ○ unsupported | read | `2025-06-18` |
| **Sampling** | ○ unsupported | read | `2025-06-18` |
| **Elicitation** | ● full | read, declared | `2025-06-18` |
| &nbsp;&nbsp;↳ form | ● full | read, declared ⇧ | `2025-06-18` |
| &nbsp;&nbsp;↳ url | ● full | read, declared ⇧ | `2025-06-18` |
| **Roots** | ○ unsupported | read | `2025-06-18` |
| **Logging** | ◐ partial | read | `2026-07-28` |
| **Instructions** | ● full | read | `2025-06-18` |
| **Icons** | ◐ partial | read | `2025-06-18` |
| **JSON Schema** |  |  |  |
| **Extensions** | | | |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/ui | ◐ partial | read | `2025-06-18` |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/tasks | ○ unsupported | read | `2026-07-28` |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/skills | ○ unsupported | read | `2026-07-28` |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/events | ◇ opt-in | read | `2026-07-28` |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ poll | ○ unsupported | read | `2026-07-28` |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ push | ◇ opt-in | read | `2026-07-28` |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ webhook | ○ unsupported | read | `2026-07-28` |
| &nbsp;&nbsp;↳ openai/form | ◐ partial | read | `2025-06-18` |
| &nbsp;&nbsp;↳ openai/elicitation | ◐ partial | read | `2025-06-18` |
| &nbsp;&nbsp;↳ openai/standard-form-input | ◐ partial | read | `2025-06-18` |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/enterprise-managed-authorization | ◇ opt-in | read | `2026-07-28` |
| **Beyond the spec** |  |  |  |
| &nbsp;&nbsp;↳ modelInitiatedResourceRead | ● full | read | `2025-06-18` |
| &nbsp;&nbsp;↳ sessionRecovery | ● full | read | `2025-06-18` |

`●` full  `◐` partial  `◇` opt-in  `○` unsupported  `·` untested  `—` not recorded  `⇧` rests on the parent capability's evidence

Not recorded means nobody has looked, which is not the same claim as unsupported. Under tools.result, full means the field reaches the model on the default conversational path, partial means it does under a condition the notes name, and unsupported means it never does.

## What the table flattens

- **transports.stdio** — Three stdio paths: a local child process, an in-process transport, and an executor process transport for sandboxed and remote environments. From rust-v0.174.0-alpha.11 a fourth carries a local plugin server over a Unix socket that a host launcher passes in, when the app-server runs over stdio and the launcher and the server's environment name the same binding. It is a launcher integration, not a transport a user configures. From rust-v0.176.0-alpha.42 (fd7b067b, alpha tags only) the launcher can pass a Windows named pipe instead, which Codex accepts when the pipe's server process is the advertised host process in the same logon session. From ac784eb1 (in 0.173.0-alpha.1, and in stable from rust-v0.175.0) a default install probes an eligible local stdio server with server/discover at 2026-07-28 first and falls back to initialize at 2025-06-18. From rust-v0.176.0-alpha.17 an isError tool result in answer to the probe also counts as method-not-found and falls back.
- **transports.sse** — rmcp 3.6.0, which stable 0.175.0 pins, has no standalone SSE client feature. Codex enables transport-child-process, transport-async-rw and the streamable HTTP client and server, and its config has only stdio and streamable HTTP transports. Main pins rmcp 3.14.0 from rust-v0.180.0-alpha.2 (alpha tags only) with the same feature list, and 3.14.0 was not read for an SSE client feature.
- **transports.streamableHttp** — Carries OAuth, a bearer token, or neither, with session recovery on 404 and a configurable redirect policy. A 404 on a request re-initializes and sends the request once more, tool calls included. From rust-v0.174.0-alpha.6, and in stable from rust-v0.175.0, a 404 on a reply to a server request marks the session expired, fails in-flight calls without replaying them, and the next operation re-initializes. With the mcp_2026_07_28 feature on, which is under development and off by default, HTTP servers are probed with server/discover first. From rust-v0.176.0-alpha.17 that probe falls back to initialize on an HTTP 415 or 422, on a correlated JSON-RPC error other than method-not-found or a negotiation error, and on a 5xx only on the last attempt of the first probe. A 3xx, 401, 403 or 407 is an error and never falls back. From rust-v0.179.0-alpha.3 (bded5200, alpha tags only) a server whose initialize or server/discover request failed with HTTP 408, 429, 500, 502, 503 or 504 is retried with backoff before tools are bound on a later turn.
- **authentication.oauth** — Prefers CIMD over DCR when the authorization server advertises it, using a ChatGPT-hosted client identifier. When the server also advertises authorization_response_iss_parameter_supported and names an issuer, the identifier is one shared document, https://chatgpt.com/oauth/codex/client.json. A per-server oauth.client_id and client_secret can be configured instead. PKCE and the token exchange are rmcp's AuthorizationManager and were not read at this commit. From rust-v0.176.0-alpha.17 mcp_oauth_credentials_store = "disabled" in config.toml stops Codex from saving or reusing MCP OAuth credentials, and an OAuth login fails before it starts. Enterprise servers can still use the signed-in account's grant. From rust-v0.178.0-alpha.5 (4bdf8e1f, alpha tags only) Codex filters the WWW-Authenticate header of a 401 discovery response before rmcp reads it. Only Bearer challenges are kept, and a resource_metadata URL is dropped unless it is http or https and same-origin with the request URL.
- **authentication.header** — Per-server http_headers, env_http_headers, bearer_token_env_var, and an http_headers_helper command whose stdout supplies headers. The helper is refused for a stdio server, and from rust-v0.175.0-alpha.6 for a host without a local runtime. From rust-v0.174.0-alpha.10 http_headers_helper_env_vars passes named environment variables to the helper, and a non-empty list needs an absolute helper path.
- **tools** — tools/list is paginated to the end in every protocol mode, capped at 100 pages and 2,048 tools per server. Before cc31e374 (first stable release 0.162.0) the default mode discarded nextCursor and read one page. From rust-v0.178.0-alpha.5 (4bdf8e1f, alpha tags only), when a server's capabilities omit tools, Codex still sends tools/list and reads a method-not-found reply to the first page as an empty list.
- **tools.listChanged** — The notification is received, written to the tracing log and counted per connection. A default install does not re-list, so a tool added mid-session is not picked up. The mcp_tool_list_changed flag, under development and off, re-lists after a notification.
- **tools.result** — structuredContent replaces content. Every payload is prefixed with a Wall time header.
- **tools.result.structuredContent** — Serialized compact JSON of structuredContent is the whole tool output whenever it is non-null, including {}.
- **tools.result.content** — Dropped whenever structuredContent is non-null. Reaches the model only when structuredContent is absent or null, or when a block carries the private _meta key codex/encryptedContent. Under the off-by-default, under-development feature mcp_direct_call_mixed_output (#68392, in 0.180.0-alpha.2 and later pre-releases and not in stable 0.175.0), the model gets the serialized structuredContent first and then the content blocks, with a successful result's bare text copy of the same JSON skipped.
- **tools.result.audience** — convert_mcp_content_to_items reads text, data, mimeType and _meta only, so annotations.audience is not read on the model path.
- **resources** — list, templates and read are all implemented, and all three are exposed to the model as built-in tools rather than through a host-side picker. From rust-v0.178.0-alpha.5 (4bdf8e1f, alpha tags only), when a server's capabilities omit resources, Codex still sends resources/list and resources/templates/list and reads a method-not-found reply to the first page as an empty list.
- **resources.listChanged** — Received and logged only, like tools/list_changed.
- **resources.subscribe** — No resources/subscribe call. resources/updated notifications are logged if they arrive.
- **prompts** — No prompts/list or prompts/get on the client path. The handlers by those names live in codex-rs/mcp-server, where Codex is the server.
- **sampling** — Not in the declared capabilities and no create_message handler. The word appears in the codebase only for Codex's own model calls.
- **elicitation** — The only standard capability Codex declares by default. Form and URL modes are added when the auth_elicitation feature is on, which is stable and default-enabled; without it an empty elicitation object is declared. On stdio connections Codex also declares the vendor keys experimental["codex/auth-change"] and, for a pooled local stdio connection, extensions["codex/connection-lease"].
- **roots** — Not in the declared capabilities and no list_roots handler, so a server cannot learn the working directory this way. ready_selected_capability_roots in the same crates is a Codex-internal concept, unrelated to MCP roots.
- **logging** — notifications/message is mapped onto tracing levels and written to Codex's own log, not shown in the UI. logging/setLevel is never sent, and neither is the io.modelcontextprotocol/logLevel _meta key that replaces it, so on a 2026-07-28 session a conforming server sends nothing and the handler is unreachable.
- **instructions** — Server instructions are read from the initialize result and attached to each of that server's tools when the catalog is built.
- **icons** — Server icons are parsed from the initialize result and carried into McpServerInfo. No rendering path was found in the crates read, and tool-level icons are not handled.
- **jsonSchema** — A tool inputSchema is not passed through. parse_tool_input_schema sanitizes it, prunes unreachable definitions, compacts a large schema, and deserializes it into codex's own JsonSchema type, and the model-facing schema is serialized from that type. The dialect named by $schema is not read.
- **jsonSchema.features** — const becomes a single-value enum. A boolean schema becomes {"type": "string"}. Only local $ref into $defs or definitions is kept reachable. Keywords outside this list, among them $schema, format, pattern, minimum, if, then, else and $anchor, are dropped. The conformance run of codex 0.174.0-alpha.7 saw $schema, if/then/else and $anchor missing from the schema the model was shown. From rust-v0.180.0-alpha.3 (88157066, alpha tags only) numeric minimum and maximum are kept as hints and written into the tool input signature that Code Mode renders. The schema sent as a function tool still omits them.
- **extensions.openai/form** — A vendor elicitation extension. An openai/form request carries message and requestedSchema and is routed into the same elicitation path as elicitation/create. Declared only when the app-server host asks for it, or when the legacy form-elicitation flag is set.
- **extensions.openai/elicitation** — A vendor elicitation extension. Method openai/elicitation/create with form and userVerification modes. Declared only when the app-server host declares it; the TUI and codex exec declare none of the four extensions. userVerification is stripped for every server except the host-owned Apps server.
- **extensions.openai/standard-form-input** — Client-only extension, never projected to downstream servers.
- **extensions.io.modelcontextprotocol/ui** — Forwarded to servers only when the app-server host declares it. Codex keeps just the four extension namespaces it knows and drops anything else the host declares.
- **extensions.io.modelcontextprotocol/tasks** — The latest stable release, rust-v0.175.0, sends no tasks/* calls. From rust-v0.180.0-alpha.2 (b2dc2010, alpha tags only), in a 2026-07-28 session whose server advertises io.modelcontextprotocol/tasks, Codex adds the extension to the client capabilities in the tools/call request _meta. When the reply is a CreateTaskResult it polls tasks/get at the server's pollIntervalMs, or with a 1 to 30 second backoff without one, answers input requests with tasks/update, and sends tasks/cancel when the caller drops the call. It does not send tools/call again once the server has accepted the call as a task. Only tools/call can become a task. Forwarding the task's statusMessage as tool call progress is on main and not yet in a release (fb14bc4c, after rust-v0.180.0-alpha.3). A default install reaches a 2026-07-28 session only with a local stdio server that answers server/discover.
- **extensions.io.modelcontextprotocol/skills** — Not declared and not implemented. Codex never sends skills/list, skills/get or resources/directory/read to an MCP server, and the extension allowlist drops io.modelcontextprotocol/skills if the app-server host declares it. The skills/list method in the repo is Codex's own app-server protocol, which lists local, executor and cloud skills for Codex frontends. Cloud skills come from the host-owned codex_apps server or a frozen snapshot file, not from SEP-2640. rmcp at rev b11a40d8 (3.6.0), which stable 0.175.0 pins, has no skills support. Main pins 3a03a841 (3.14.0) from rust-v0.180.0-alpha.2, and that rev was not read.
- **extensions.io.modelcontextprotocol/events** — Push delivery only, and only against the host-owned codex_apps server. An app-server host that opts into the experimental API calls mcpServer/event/stream/start, and Codex opens a separate MCP client to codex_apps and sends events/stream. Codex forwards each notifications/events/* message unchanged to that host as mcpServer/event/stream/notification, reconnects up to three times, and stops on notifications/events/terminated. Delivered events do not reach the model or wake a turn in Codex itself. Codex does not declare io.modelcontextprotocol/events or check the server's entry, and the extension allowlist drops it if the host declares it. McpResourceClient::list_events sends events/list but has no caller outside tests. rmcp at rev b11a40d8 (3.6.0), which stable 0.175.0 pins, has no events support. Main pins 3a03a841 (3.14.0) from rust-v0.180.0-alpha.2, and that rev was not read. Codex sends events/stream as a custom request.
- **extensions.io.modelcontextprotocol/events.poll** — No events/poll request in the repo.
- **extensions.io.modelcontextprotocol/events.push** — events/stream to codex_apps only, started by the app-server host through the experimental mcpServer/event/stream/start request. Notifications go to the host, not the model.
- **extensions.io.modelcontextprotocol/events.webhook** — No events/subscribe request in the repo.
- **extensions.io.modelcontextprotocol/enterprise-managed-authorization** — Behind the use_xaa feature, which is under development and off by default, and a per-server EmaAuth setting. With both set, Codex uses the 2026-07-28 mode for that server and declares the extension. Its resource discovery sends server/discover, then initialize at 2025-06-18, with clientInfo name codex in place of codex-mcp-client.
- **bonusFeatures.modelInitiatedResourceRead** — list_mcp_resources, list_mcp_resource_templates and read_mcp_resource are registered as built-in tools whenever any MCP server is configured, with no feature gate. Pagination cursors are passed to and from the model. From rust-v0.179.0-alpha.3 (35f04c93, alpha tags only), for a model whose catalog entry lists deferred_mcp_resource_tools, the three tools are registered under the mcp_utils namespace and reach the model through tool discovery, unless an MCP server already uses that namespace. No model definition in the repo sets that flag.
- **bonusFeatures.sessionRecovery** — A request that gets a 404 on a session re-initializes and is sent once more, tool calls included. From rust-v0.175.0 a 404 on a reply to a server request also marks the session expired; in-flight calls then fail and the next operation re-initializes. A session left behind by a failed recovery handshake is closed with DELETE, also from rust-v0.175.0. It applies to the handshake era only.

## Verified by the probe

180 records from the live probe (`probe/`), client version `0.174.0-alpha.7`. Each row is one run against the instrumented fixture server with the model mocked; a tool-result verdict says which fixture fields reached the model. Glyphs: `[…]` content, `{…}` structuredContent, `⟨…⟩` the whole envelope, `"…"` a placeholder. Rows whose scenario starts with `conformance/` come from the MCP conformance suite, run through the same adapter; their verdict counts the checks. A config name is followed by its kind when the two differ: `setting` is a switch the client documents, `harness` is probe-written code that uses an API the client leaves to the application. A config that turns on the client's experimental flags names them, and what it shows is experimental behaviour of the build. OS is the system the client ran on, with runs in Docker or WSL counted as Linux. The scenario link opens the record; the raw captures sit next to a probe record, and a conformance link opens the run summary. Overlay: `data/verified/codex.json`.

| Scenario | Config | Run | At | Version | OS | Verdict |
|---|---|---|---|---|---|---|
| **apps.visibility** | | | | | | |
| [app_only](../probe/runs/codex@0.174.0-alpha.7/default/both-http/tools.result.app_only/record.json) | default | http | `2025-06-18` | 0.174.0-alpha.7 | Linux | tool not offered to the model |
| [app_only](../probe/runs/codex@0.174.0-alpha.7/default/both-stdio/tools.result.app_only/record.json) | default | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | tool not offered to the model |
| [app_only](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28/both-http/tools.result.app_only/record.json) | mcp-2026-07-28 (setting) | http | `2026-07-28` | 0.174.0-alpha.7 | Linux | tool not offered to the model |
| [app_only](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28/both-stdio/tools.result.app_only/record.json) | mcp-2026-07-28 (setting) | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | tool not offered to the model |
| [app_only](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28-stdio-opt-in/both-http/tools.result.app_only/record.json) | mcp-2026-07-28-stdio-opt-in (setting) | http | `2026-07-28` | 0.174.0-alpha.7 | Linux | tool not offered to the model |
| [app_only](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28-stdio-opt-in/both-stdio/tools.result.app_only/record.json) | mcp-2026-07-28-stdio-opt-in (setting) | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | tool not offered to the model |
| [app_only](../probe/runs/codex@0.174.0-alpha.7/stdio-opt-in-no-flag/both-http/tools.result.app_only/record.json) | stdio-opt-in-no-flag (setting) | http | `2025-06-18` | 0.174.0-alpha.7 | Linux | tool not offered to the model |
| [app_only](../probe/runs/codex@0.174.0-alpha.7/stdio-opt-in-no-flag/both-stdio/tools.result.app_only/record.json) | stdio-opt-in-no-flag (setting) | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | tool not offered to the model |
| **elicitation.form** | | | | | | |
| [conformance/elicitation-sep1034-client-defaults](../probe/conformance/summary/codex.json) | default | http | `2025-11-25` | 0.174.0-alpha.7 | Linux | conformance elicitation-sep1034-client-defaults at 2025-11-25: 0/6 checks pass; failed client-elicitation-sep1034-general, client-elicitation-sep1034-string-default, client-elicitation-sep1034-integer-default, client-elicitation-sep1034-number-default, client-elicitation-sep1034-enum-default, client-elicitation-sep1034-boolean-default |
| [conformance/elicitation-sep1034-client-defaults](../probe/conformance/summary/codex-mcp-2026-07-28.json) | mcp-2026-07-28 (setting) | http | `2025-11-25` | 0.174.0-alpha.7 | Linux | conformance elicitation-sep1034-client-defaults at 2025-11-25: 0/6 checks pass; failed client-elicitation-sep1034-general, client-elicitation-sep1034-string-default, client-elicitation-sep1034-integer-default, client-elicitation-sep1034-number-default, client-elicitation-sep1034-enum-default, client-elicitation-sep1034-boolean-default |
| **protocol.initializeHandshake** | | | | | | |
| [conformance/initialize](../probe/conformance/summary/codex.json) | default | http | `2025-06-18` | 0.174.0-alpha.7 | Linux | conformance initialize at 2025-06-18: 1/1 checks pass |
| [conformance/initialize](../probe/conformance/summary/codex.json) | default | http | `2025-11-25` | 0.174.0-alpha.7 | Linux | conformance initialize at 2025-11-25: 1/1 checks pass |
| [protocol.initializeHandshake.echo](../probe/runs/codex@0.174.0-alpha.7/default/both-http/protocol.initializeHandshake.echo/record.json) | default | http | `2025-06-18` | 0.174.0-alpha.7 | Linux | initialize at 2025-06-18 → 2025-06-18; client continued at 2025-06-18 (notifications/initialized, tools/list, tools/call) |
| [protocol.initializeHandshake.echo](../probe/runs/codex@0.174.0-alpha.7/default/both-stdio/protocol.initializeHandshake.echo/record.json) | default | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | server/discover at 2026-07-28 → supported 2026-07-28; client continued at 2026-07-28 (tools/list, tools/call) |
| [protocol.initializeHandshake.echo](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28/both-http/protocol.initializeHandshake.echo/record.json) | mcp-2026-07-28 (setting) | http | `2026-07-28` | 0.174.0-alpha.7 | Linux | server/discover at 2026-07-28 → supported 2026-07-28; client continued at 2026-07-28 (tools/list, tools/call) |
| [protocol.initializeHandshake.echo](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28/legacy-http/protocol.initializeHandshake.echo/record.json) | mcp-2026-07-28 (setting) | http legacy | `2025-06-18` | 0.174.0-alpha.7 | Linux | server/discover at 2026-07-28 → error -32022; then initialize at 2025-06-18 → 2025-06-18; client continued at 2025-06-18 (notifications/initialized, tools/list, tools/call) |
| [protocol.initializeHandshake.echo](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28/both-stdio/protocol.initializeHandshake.echo/record.json) | mcp-2026-07-28 (setting) | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | server/discover at 2026-07-28 → supported 2026-07-28; client continued at 2026-07-28 (tools/list, tools/call) |
| [protocol.initializeHandshake.echo](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28-stdio-opt-in/both-stdio/protocol.initializeHandshake.echo/record.json) | mcp-2026-07-28-stdio-opt-in (setting) | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | server/discover at 2026-07-28 → supported 2026-07-28; client continued at 2026-07-28 (tools/list, tools/call) |
| [protocol.initializeHandshake.echo](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28-stdio-opt-in/legacy-stdio/protocol.initializeHandshake.echo/record.json) | mcp-2026-07-28-stdio-opt-in (setting) | stdio legacy | ? | 0.174.0-alpha.7 | Linux | server/discover at 2026-07-28 → error -32022; client sent nothing further |
| [protocol.initializeHandshake.echo](../probe/runs/codex@0.174.0-alpha.7/stdio-opt-in-no-flag/both-stdio/protocol.initializeHandshake.echo/record.json) | stdio-opt-in-no-flag (setting) | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | server/discover at 2026-07-28 → supported 2026-07-28; client continued at 2026-07-28 (tools/list, tools/call) |
| [protocol.initializeHandshake.reply_2024_11_05](../probe/runs/codex@0.174.0-alpha.7/default/both-http/protocol.initializeHandshake.reply_2024_11_05/record.json) | default | http | `2024-11-05` | 0.174.0-alpha.7 | Linux | initialize at 2025-06-18 → 2024-11-05; client continued at 2024-11-05 (notifications/initialized, tools/list, tools/call) |
| [protocol.initializeHandshake.reply_2024_11_05](../probe/runs/codex@0.174.0-alpha.7/default/both-stdio/protocol.initializeHandshake.reply_2024_11_05/record.json) | default | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | server/discover at 2026-07-28 → supported 2026-07-28; client continued at 2026-07-28 (tools/list, tools/call) |
| [protocol.initializeHandshake.reply_2025_11_25](../probe/runs/codex@0.174.0-alpha.7/default/both-http/protocol.initializeHandshake.reply_2025_11_25/record.json) | default | http | `2025-11-25` | 0.174.0-alpha.7 | Linux | initialize at 2025-06-18 → 2025-11-25; client continued at 2025-11-25 (notifications/initialized, tools/list, tools/call) |
| [protocol.initializeHandshake.reply_2025_11_25](../probe/runs/codex@0.174.0-alpha.7/default/both-stdio/protocol.initializeHandshake.reply_2025_11_25/record.json) | default | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | server/discover at 2026-07-28 → supported 2026-07-28; client continued at 2026-07-28 (tools/list, tools/call) |
| [protocol.initializeHandshake.reply_2026_07_28](../probe/runs/codex@0.174.0-alpha.7/default/both-http/protocol.initializeHandshake.reply_2026_07_28/record.json) | default | http | `2026-07-28` | 0.174.0-alpha.7 | Linux | initialize at 2025-06-18 → 2026-07-28; client continued at 2026-07-28 (notifications/initialized, tools/list, tools/call) |
| [protocol.initializeHandshake.reply_2026_07_28](../probe/runs/codex@0.174.0-alpha.7/default/both-stdio/protocol.initializeHandshake.reply_2026_07_28/record.json) | default | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | server/discover at 2026-07-28 → supported 2026-07-28; client continued at 2026-07-28 (tools/list, tools/call) |
| **protocol.mrtr** | | | | | | |
| [conformance/sep-2322-client-request-state](../probe/conformance/summary/codex.json) | default | http | `2026-07-28` | 0.174.0-alpha.7 | Linux | conformance sep-2322-client-request-state at 2026-07-28: 0/4 checks pass; failed sep-2322-client-request-state-echoed, sep-2322-client-jsonrpc-id-different, sep-2322-client-no-state-omitted, sep-2322-client-parallel-isolation |
| [conformance/sep-2322-client-request-state](../probe/conformance/summary/codex-mcp-2026-07-28.json) | mcp-2026-07-28 (setting) | http | `2026-07-28` | 0.174.0-alpha.7 | Linux | conformance sep-2322-client-request-state at 2026-07-28: 4/4 checks pass |
| **protocol.protocolVersionHeader** | | | | | | |
| [conformance/request-metadata](../probe/conformance/summary/codex.json) | default | http | `2026-07-28` | 0.174.0-alpha.7 | Linux | conformance request-metadata at 2026-07-28: 0/1 checks pass; failed sep-2575-http-client-sends-version-header |
| [conformance/request-metadata](../probe/conformance/summary/codex-mcp-2026-07-28.json) | mcp-2026-07-28 (setting) | http | `2026-07-28` | 0.174.0-alpha.7 | Linux | conformance request-metadata at 2026-07-28: 2/2 checks pass |
| **protocol.resultType** | | | | | | |
| [conformance/sep-2322-client-request-state](../probe/conformance/summary/codex.json) | default | http | `2026-07-28` | 0.174.0-alpha.7 | Linux | conformance sep-2322-client-request-state at 2026-07-28: 0/1 checks pass; failed sep-2322-default-result-type-complete |
| [conformance/sep-2322-client-request-state](../probe/conformance/summary/codex-mcp-2026-07-28.json) | mcp-2026-07-28 (setting) | http | `2026-07-28` | 0.174.0-alpha.7 | Linux | conformance sep-2322-client-request-state at 2026-07-28: 1/1 checks pass; only absence checks passed, which a client that ignores the feature also passes |
| **protocol.serverDiscover** | | | | | | |
| [conformance/request-metadata](../probe/conformance/summary/codex.json) | default | http | `2026-07-28` | 0.174.0-alpha.7 | Linux | conformance request-metadata at 2026-07-28: 0/1 checks pass; failed sep-2575-client-retry-supported-version |
| [conformance/request-metadata](../probe/conformance/summary/codex-mcp-2026-07-28.json) | mcp-2026-07-28 (setting) | http | `2026-07-28` | 0.174.0-alpha.7 | Linux | conformance request-metadata at 2026-07-28: 1/1 checks pass |
| [protocol.serverDiscover.method_not_found](../probe/runs/codex@0.174.0-alpha.7/default/both-http/protocol.serverDiscover.method_not_found/record.json) | default | http | `2025-06-18` | 0.174.0-alpha.7 | Linux | initialize at 2025-06-18 → 2025-06-18; client continued at 2025-06-18 (notifications/initialized, tools/list, tools/call) |
| [protocol.serverDiscover.method_not_found](../probe/runs/codex@0.174.0-alpha.7/default/both-stdio/protocol.serverDiscover.method_not_found/record.json) | default | stdio | `2025-06-18` | 0.174.0-alpha.7 | Linux | server/discover at 2026-07-28 → error -32601; then initialize at 2025-06-18 → 2025-06-18; client continued at 2025-06-18 (notifications/initialized, tools/list, tools/call) |
| [protocol.serverDiscover.method_not_found](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28/both-http/protocol.serverDiscover.method_not_found/record.json) | mcp-2026-07-28 (setting) | http | `2025-06-18` | 0.174.0-alpha.7 | Linux | server/discover at 2026-07-28 → error -32601; then initialize at 2025-06-18 → 2025-06-18; client continued at 2025-06-18 (notifications/initialized, tools/list, tools/call) |
| [protocol.serverDiscover.method_not_found](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28-stdio-opt-in/both-stdio/protocol.serverDiscover.method_not_found/record.json) | mcp-2026-07-28-stdio-opt-in (setting) | stdio | `2025-06-18` | 0.174.0-alpha.7 | Linux | server/discover at 2026-07-28 → error -32601; then initialize at 2025-06-18 → 2025-06-18; client continued at 2025-06-18 (notifications/initialized, tools/list, tools/call) |
| **protocol.sseResumability** | | | | | | |
| [conformance/sse-retry](../probe/conformance/summary/codex.json) | default | http | `2025-11-25` | 0.174.0-alpha.7 | Linux | conformance sse-retry at 2025-11-25: 3/3 checks pass |
| [conformance/sse-retry](../probe/conformance/summary/codex-mcp-2026-07-28.json) | mcp-2026-07-28 (setting) | http | `2025-11-25` | 0.174.0-alpha.7 | Linux | conformance sse-retry at 2025-11-25: 0/1 checks pass; failed client-sse-graceful-reconnect |
| **protocol.standardRequestHeaders** | | | | | | |
| [conformance/http-custom-headers](../probe/conformance/summary/codex.json) | default | http | `2026-07-28` | 0.174.0-alpha.7 | Linux | conformance http-custom-headers at 2026-07-28: 18/18 checks pass |
| [conformance/http-custom-headers](../probe/conformance/summary/codex-mcp-2026-07-28.json) | mcp-2026-07-28 (setting) | http | `2026-07-28` | 0.174.0-alpha.7 | Linux | conformance http-custom-headers at 2026-07-28: 18/18 checks pass |
| [conformance/http-invalid-tool-headers](../probe/conformance/summary/codex.json) | default | http | `2026-07-28` | 0.174.0-alpha.7 | Linux | conformance http-invalid-tool-headers at 2026-07-28: 12/12 checks pass |
| [conformance/http-invalid-tool-headers](../probe/conformance/summary/codex-mcp-2026-07-28.json) | mcp-2026-07-28 (setting) | http | `2026-07-28` | 0.174.0-alpha.7 | Linux | conformance http-invalid-tool-headers at 2026-07-28: 12/12 checks pass |
| [conformance/http-standard-headers](../probe/conformance/summary/codex.json) | default | http | `2026-07-28` | 0.174.0-alpha.7 | Linux | conformance http-standard-headers at 2026-07-28: 4/5 checks pass; failed sep-2243-client-includes-standard-headers |
| [conformance/http-standard-headers](../probe/conformance/summary/codex-mcp-2026-07-28.json) | mcp-2026-07-28 (setting) | http | `2026-07-28` | 0.174.0-alpha.7 | Linux | conformance http-standard-headers at 2026-07-28: 3/3 checks pass |
| **tools** | | | | | | |
| [conformance/tools_call](../probe/conformance/summary/codex.json) | default | http | `2025-06-18` | 0.174.0-alpha.7 | Linux | conformance tools_call at 2025-06-18: 1/1 checks pass |
| [conformance/tools_call](../probe/conformance/summary/codex.json) | default | http | `2025-11-25` | 0.174.0-alpha.7 | Linux | conformance tools_call at 2025-11-25: 1/1 checks pass |
| [conformance/tools_call](../probe/conformance/summary/codex.json) | default | http | `2026-07-28` | 0.174.0-alpha.7 | Linux | conformance tools_call at 2026-07-28: 0/1 checks pass; failed tool-add-numbers |
| [conformance/tools_call](../probe/conformance/summary/codex-mcp-2026-07-28.json) | mcp-2026-07-28 (setting) | http | `2025-06-18` | 0.174.0-alpha.7 | Linux | conformance tools_call at 2025-06-18: 1/1 checks pass |
| [conformance/tools_call](../probe/conformance/summary/codex-mcp-2026-07-28.json) | mcp-2026-07-28 (setting) | http | `2025-11-25` | 0.174.0-alpha.7 | Linux | conformance tools_call at 2025-11-25: 1/1 checks pass |
| [conformance/tools_call](../probe/conformance/summary/codex-mcp-2026-07-28.json) | mcp-2026-07-28 (setting) | http | `2026-07-28` | 0.174.0-alpha.7 | Linux | conformance tools_call at 2026-07-28: 1/1 checks pass |
| **tools.result._meta** | | | | | | |
| [meta_only](../probe/runs/codex@0.174.0-alpha.7/default/both-http/tools.result.meta_only/record.json) | default | http | `2025-06-18` | 0.174.0-alpha.7 | Linux | […] content only (1x, as text, _meta did not reach the model) |
| [meta_only](../probe/runs/codex@0.174.0-alpha.7/default/both-stdio/tools.result.meta_only/record.json) | default | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | […] content only (1x, as text, _meta did not reach the model) |
| [meta_only](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28/both-http/tools.result.meta_only/record.json) | mcp-2026-07-28 (setting) | http | `2026-07-28` | 0.174.0-alpha.7 | Linux | […] content only (1x, as text, _meta did not reach the model) |
| [meta_only](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28/both-stdio/tools.result.meta_only/record.json) | mcp-2026-07-28 (setting) | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | […] content only (1x, as text, _meta did not reach the model) |
| [meta_only](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28-stdio-opt-in/both-http/tools.result.meta_only/record.json) | mcp-2026-07-28-stdio-opt-in (setting) | http | `2026-07-28` | 0.174.0-alpha.7 | Linux | […] content only (1x, as text, _meta did not reach the model) |
| [meta_only](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28-stdio-opt-in/both-stdio/tools.result.meta_only/record.json) | mcp-2026-07-28-stdio-opt-in (setting) | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | […] content only (1x, as text, _meta did not reach the model) |
| [meta_only](../probe/runs/codex@0.174.0-alpha.7/stdio-opt-in-no-flag/both-http/tools.result.meta_only/record.json) | stdio-opt-in-no-flag (setting) | http | `2025-06-18` | 0.174.0-alpha.7 | Linux | […] content only (1x, as text, _meta did not reach the model) |
| [meta_only](../probe/runs/codex@0.174.0-alpha.7/stdio-opt-in-no-flag/both-stdio/tools.result.meta_only/record.json) | stdio-opt-in-no-flag (setting) | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | […] content only (1x, as text, _meta did not reach the model) |
| [with_meta](../probe/runs/codex@0.174.0-alpha.7/default/both-http/tools.result.with_meta/record.json) | default | http | `2025-06-18` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json, _meta did not reach the model) |
| [with_meta](../probe/runs/codex@0.174.0-alpha.7/default/both-stdio/tools.result.with_meta/record.json) | default | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json, _meta did not reach the model) |
| [with_meta](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28/both-http/tools.result.with_meta/record.json) | mcp-2026-07-28 (setting) | http | `2026-07-28` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json, _meta did not reach the model) |
| [with_meta](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28/both-stdio/tools.result.with_meta/record.json) | mcp-2026-07-28 (setting) | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json, _meta did not reach the model) |
| [with_meta](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28-stdio-opt-in/both-http/tools.result.with_meta/record.json) | mcp-2026-07-28-stdio-opt-in (setting) | http | `2026-07-28` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json, _meta did not reach the model) |
| [with_meta](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28-stdio-opt-in/both-stdio/tools.result.with_meta/record.json) | mcp-2026-07-28-stdio-opt-in (setting) | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json, _meta did not reach the model) |
| [with_meta](../probe/runs/codex@0.174.0-alpha.7/stdio-opt-in-no-flag/both-http/tools.result.with_meta/record.json) | stdio-opt-in-no-flag (setting) | http | `2025-06-18` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json, _meta did not reach the model) |
| [with_meta](../probe/runs/codex@0.174.0-alpha.7/stdio-opt-in-no-flag/both-stdio/tools.result.with_meta/record.json) | stdio-opt-in-no-flag (setting) | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json, _meta did not reach the model) |
| **tools.result.audience** | | | | | | |
| [audience_user](../probe/runs/codex@0.174.0-alpha.7/default/both-http/tools.result.audience_user/record.json) | default | http | `2025-06-18` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| [audience_user](../probe/runs/codex@0.174.0-alpha.7/default/both-stdio/tools.result.audience_user/record.json) | default | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| [audience_user](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28/both-http/tools.result.audience_user/record.json) | mcp-2026-07-28 (setting) | http | `2026-07-28` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| [audience_user](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28/both-stdio/tools.result.audience_user/record.json) | mcp-2026-07-28 (setting) | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| [audience_user](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28-stdio-opt-in/both-http/tools.result.audience_user/record.json) | mcp-2026-07-28-stdio-opt-in (setting) | http | `2026-07-28` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| [audience_user](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28-stdio-opt-in/both-stdio/tools.result.audience_user/record.json) | mcp-2026-07-28-stdio-opt-in (setting) | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| [audience_user](../probe/runs/codex@0.174.0-alpha.7/stdio-opt-in-no-flag/both-http/tools.result.audience_user/record.json) | stdio-opt-in-no-flag (setting) | http | `2025-06-18` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| [audience_user](../probe/runs/codex@0.174.0-alpha.7/stdio-opt-in-no-flag/both-stdio/tools.result.audience_user/record.json) | stdio-opt-in-no-flag (setting) | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| **tools.result.content** | | | | | | |
| [empty_object](../probe/runs/codex@0.174.0-alpha.7/default/both-http/tools.result.empty_object/record.json) | default | http | `2025-06-18` | 0.174.0-alpha.7 | Linux | "…" no marker reached the model; payload: "[{\"type\":\"input_text\",\"text\":\"Wall time: 0.0442 seconds\\nOutput:\"},{\"type\":\"inpu" |
| [empty_object](../probe/runs/codex@0.174.0-alpha.7/default/both-stdio/tools.result.empty_object/record.json) | default | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | "…" no marker reached the model; payload: "[{\"type\":\"input_text\",\"text\":\"Wall time: 0.0249 seconds\\nOutput:\"},{\"type\":\"inpu" |
| [empty_object](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28/both-http/tools.result.empty_object/record.json) | mcp-2026-07-28 (setting) | http | `2026-07-28` | 0.174.0-alpha.7 | Linux | "…" no marker reached the model; payload: "[{\"type\":\"input_text\",\"text\":\"Wall time: 0.0306 seconds\\nOutput:\"},{\"type\":\"inpu" |
| [empty_object](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28/both-stdio/tools.result.empty_object/record.json) | mcp-2026-07-28 (setting) | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | "…" no marker reached the model; payload: "[{\"type\":\"input_text\",\"text\":\"Wall time: 0.0262 seconds\\nOutput:\"},{\"type\":\"inpu" |
| [empty_object](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28-stdio-opt-in/both-http/tools.result.empty_object/record.json) | mcp-2026-07-28-stdio-opt-in (setting) | http | `2026-07-28` | 0.174.0-alpha.7 | Linux | "…" no marker reached the model; payload: "[{\"type\":\"input_text\",\"text\":\"Wall time: 0.0354 seconds\\nOutput:\"},{\"type\":\"inpu" |
| [empty_object](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28-stdio-opt-in/both-stdio/tools.result.empty_object/record.json) | mcp-2026-07-28-stdio-opt-in (setting) | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | "…" no marker reached the model; payload: "[{\"type\":\"input_text\",\"text\":\"Wall time: 0.0211 seconds\\nOutput:\"},{\"type\":\"inpu" |
| [empty_object](../probe/runs/codex@0.174.0-alpha.7/stdio-opt-in-no-flag/both-http/tools.result.empty_object/record.json) | stdio-opt-in-no-flag (setting) | http | `2025-06-18` | 0.174.0-alpha.7 | Linux | "…" no marker reached the model; payload: "[{\"type\":\"input_text\",\"text\":\"Wall time: 0.0322 seconds\\nOutput:\"},{\"type\":\"inpu" |
| [empty_object](../probe/runs/codex@0.174.0-alpha.7/stdio-opt-in-no-flag/both-stdio/tools.result.empty_object/record.json) | stdio-opt-in-no-flag (setting) | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | "…" no marker reached the model; payload: "[{\"type\":\"input_text\",\"text\":\"Wall time: 0.0269 seconds\\nOutput:\"},{\"type\":\"inpu" |
| [large](../probe/runs/codex@0.174.0-alpha.7/default/both-http/tools.result.large/record.json) | default | http | `2025-06-18` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| [large](../probe/runs/codex@0.174.0-alpha.7/default/both-stdio/tools.result.large/record.json) | default | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| [large](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28/both-http/tools.result.large/record.json) | mcp-2026-07-28 (setting) | http | `2026-07-28` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| [large](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28/both-stdio/tools.result.large/record.json) | mcp-2026-07-28 (setting) | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| [large](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28-stdio-opt-in/both-http/tools.result.large/record.json) | mcp-2026-07-28-stdio-opt-in (setting) | http | `2026-07-28` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| [large](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28-stdio-opt-in/both-stdio/tools.result.large/record.json) | mcp-2026-07-28-stdio-opt-in (setting) | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| [large](../probe/runs/codex@0.174.0-alpha.7/stdio-opt-in-no-flag/both-http/tools.result.large/record.json) | stdio-opt-in-no-flag (setting) | http | `2025-06-18` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| [large](../probe/runs/codex@0.174.0-alpha.7/stdio-opt-in-no-flag/both-stdio/tools.result.large/record.json) | stdio-opt-in-no-flag (setting) | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| [no_content_key](../probe/runs/codex@0.174.0-alpha.7/default/both-http/tools.result.no_content_key/record.json) | default | http | `2025-06-18` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| [no_content_key](../probe/runs/codex@0.174.0-alpha.7/default/both-stdio/tools.result.no_content_key/record.json) | default | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| [no_content_key](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28/both-http/tools.result.no_content_key/record.json) | mcp-2026-07-28 (setting) | http | `2026-07-28` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| [no_content_key](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28/both-stdio/tools.result.no_content_key/record.json) | mcp-2026-07-28 (setting) | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| [no_content_key](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28-stdio-opt-in/both-http/tools.result.no_content_key/record.json) | mcp-2026-07-28-stdio-opt-in (setting) | http | `2026-07-28` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| [no_content_key](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28-stdio-opt-in/both-stdio/tools.result.no_content_key/record.json) | mcp-2026-07-28-stdio-opt-in (setting) | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| [no_content_key](../probe/runs/codex@0.174.0-alpha.7/stdio-opt-in-no-flag/both-http/tools.result.no_content_key/record.json) | stdio-opt-in-no-flag (setting) | http | `2025-06-18` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| [no_content_key](../probe/runs/codex@0.174.0-alpha.7/stdio-opt-in-no-flag/both-stdio/tools.result.no_content_key/record.json) | stdio-opt-in-no-flag (setting) | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| **tools.result.isError** | | | | | | |
| [is_error](../probe/runs/codex@0.174.0-alpha.7/default/both-http/tools.result.is_error/record.json) | default | http | `2025-06-18` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| [is_error](../probe/runs/codex@0.174.0-alpha.7/default/both-stdio/tools.result.is_error/record.json) | default | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| [is_error](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28/both-http/tools.result.is_error/record.json) | mcp-2026-07-28 (setting) | http | `2026-07-28` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| [is_error](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28/both-stdio/tools.result.is_error/record.json) | mcp-2026-07-28 (setting) | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| [is_error](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28-stdio-opt-in/both-http/tools.result.is_error/record.json) | mcp-2026-07-28-stdio-opt-in (setting) | http | `2026-07-28` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| [is_error](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28-stdio-opt-in/both-stdio/tools.result.is_error/record.json) | mcp-2026-07-28-stdio-opt-in (setting) | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| [is_error](../probe/runs/codex@0.174.0-alpha.7/stdio-opt-in-no-flag/both-http/tools.result.is_error/record.json) | stdio-opt-in-no-flag (setting) | http | `2025-06-18` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| [is_error](../probe/runs/codex@0.174.0-alpha.7/stdio-opt-in-no-flag/both-stdio/tools.result.is_error/record.json) | stdio-opt-in-no-flag (setting) | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| **tools.result.media** | | | | | | |
| [with_image](../probe/runs/codex@0.174.0-alpha.7/default/both-http/tools.result.with_image/record.json) | default | http | `2025-06-18` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| [with_image](../probe/runs/codex@0.174.0-alpha.7/default/both-stdio/tools.result.with_image/record.json) | default | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| [with_image](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28/both-http/tools.result.with_image/record.json) | mcp-2026-07-28 (setting) | http | `2026-07-28` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| [with_image](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28/both-stdio/tools.result.with_image/record.json) | mcp-2026-07-28 (setting) | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| [with_image](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28-stdio-opt-in/both-http/tools.result.with_image/record.json) | mcp-2026-07-28-stdio-opt-in (setting) | http | `2026-07-28` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| [with_image](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28-stdio-opt-in/both-stdio/tools.result.with_image/record.json) | mcp-2026-07-28-stdio-opt-in (setting) | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| [with_image](../probe/runs/codex@0.174.0-alpha.7/stdio-opt-in-no-flag/both-http/tools.result.with_image/record.json) | stdio-opt-in-no-flag (setting) | http | `2025-06-18` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| [with_image](../probe/runs/codex@0.174.0-alpha.7/stdio-opt-in-no-flag/both-stdio/tools.result.with_image/record.json) | stdio-opt-in-no-flag (setting) | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| **tools.result.outputSchema** | | | | | | |
| [schema_match](../probe/runs/codex@0.174.0-alpha.7/default/both-http/tools.result.schema_match/record.json) | default | http | `2025-06-18` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| [schema_match](../probe/runs/codex@0.174.0-alpha.7/default/both-stdio/tools.result.schema_match/record.json) | default | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| [schema_match](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28/both-http/tools.result.schema_match/record.json) | mcp-2026-07-28 (setting) | http | `2026-07-28` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| [schema_match](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28/both-stdio/tools.result.schema_match/record.json) | mcp-2026-07-28 (setting) | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| [schema_match](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28-stdio-opt-in/both-http/tools.result.schema_match/record.json) | mcp-2026-07-28-stdio-opt-in (setting) | http | `2026-07-28` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| [schema_match](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28-stdio-opt-in/both-stdio/tools.result.schema_match/record.json) | mcp-2026-07-28-stdio-opt-in (setting) | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| [schema_match](../probe/runs/codex@0.174.0-alpha.7/stdio-opt-in-no-flag/both-http/tools.result.schema_match/record.json) | stdio-opt-in-no-flag (setting) | http | `2025-06-18` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| [schema_match](../probe/runs/codex@0.174.0-alpha.7/stdio-opt-in-no-flag/both-stdio/tools.result.schema_match/record.json) | stdio-opt-in-no-flag (setting) | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| [schema_mismatch](../probe/runs/codex@0.174.0-alpha.7/default/both-http/tools.result.schema_mismatch/record.json) | default | http | `2025-06-18` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| [schema_mismatch](../probe/runs/codex@0.174.0-alpha.7/default/both-stdio/tools.result.schema_mismatch/record.json) | default | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| [schema_mismatch](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28/both-http/tools.result.schema_mismatch/record.json) | mcp-2026-07-28 (setting) | http | `2026-07-28` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| [schema_mismatch](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28/both-stdio/tools.result.schema_mismatch/record.json) | mcp-2026-07-28 (setting) | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| [schema_mismatch](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28-stdio-opt-in/both-http/tools.result.schema_mismatch/record.json) | mcp-2026-07-28-stdio-opt-in (setting) | http | `2026-07-28` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| [schema_mismatch](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28-stdio-opt-in/both-stdio/tools.result.schema_mismatch/record.json) | mcp-2026-07-28-stdio-opt-in (setting) | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| [schema_mismatch](../probe/runs/codex@0.174.0-alpha.7/stdio-opt-in-no-flag/both-http/tools.result.schema_mismatch/record.json) | stdio-opt-in-no-flag (setting) | http | `2025-06-18` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| [schema_mismatch](../probe/runs/codex@0.174.0-alpha.7/stdio-opt-in-no-flag/both-stdio/tools.result.schema_mismatch/record.json) | stdio-opt-in-no-flag (setting) | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| **tools.result.structuredContent** | | | | | | |
| [mirror](../probe/runs/codex@0.174.0-alpha.7/default/both-http/tools.result.mirror/record.json) | default | http | `2025-06-18` | 0.174.0-alpha.7 | Linux | payload once (as json) |
| [mirror](../probe/runs/codex@0.174.0-alpha.7/default/both-stdio/tools.result.mirror/record.json) | default | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | payload once (as json) |
| [mirror](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28/both-http/tools.result.mirror/record.json) | mcp-2026-07-28 (setting) | http | `2026-07-28` | 0.174.0-alpha.7 | Linux | payload once (as json) |
| [mirror](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28/both-stdio/tools.result.mirror/record.json) | mcp-2026-07-28 (setting) | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | payload once (as json) |
| [mirror](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28-stdio-opt-in/both-http/tools.result.mirror/record.json) | mcp-2026-07-28-stdio-opt-in (setting) | http | `2026-07-28` | 0.174.0-alpha.7 | Linux | payload once (as json) |
| [mirror](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28-stdio-opt-in/both-stdio/tools.result.mirror/record.json) | mcp-2026-07-28-stdio-opt-in (setting) | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | payload once (as json) |
| [mirror](../probe/runs/codex@0.174.0-alpha.7/stdio-opt-in-no-flag/both-http/tools.result.mirror/record.json) | stdio-opt-in-no-flag (setting) | http | `2025-06-18` | 0.174.0-alpha.7 | Linux | payload once (as json) |
| [mirror](../probe/runs/codex@0.174.0-alpha.7/stdio-opt-in-no-flag/both-stdio/tools.result.mirror/record.json) | stdio-opt-in-no-flag (setting) | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | payload once (as json) |
| [sc_empty](../probe/runs/codex@0.174.0-alpha.7/default/both-http/tools.result.sc_empty/record.json) | default | http | `2025-06-18` | 0.174.0-alpha.7 | Linux | "…" no marker reached the model; payload: "Wall time: 0.0578 seconds\nOutput:\n{}" |
| [sc_empty](../probe/runs/codex@0.174.0-alpha.7/default/both-stdio/tools.result.sc_empty/record.json) | default | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | "…" no marker reached the model; payload: "Wall time: 0.0257 seconds\nOutput:\n{}" |
| [sc_empty](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28/both-http/tools.result.sc_empty/record.json) | mcp-2026-07-28 (setting) | http | `2026-07-28` | 0.174.0-alpha.7 | Linux | "…" no marker reached the model; payload: "Wall time: 0.0327 seconds\nOutput:\n{}" |
| [sc_empty](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28/both-stdio/tools.result.sc_empty/record.json) | mcp-2026-07-28 (setting) | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | "…" no marker reached the model; payload: "Wall time: 0.0239 seconds\nOutput:\n{}" |
| [sc_empty](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28-stdio-opt-in/both-http/tools.result.sc_empty/record.json) | mcp-2026-07-28-stdio-opt-in (setting) | http | `2026-07-28` | 0.174.0-alpha.7 | Linux | "…" no marker reached the model; payload: "Wall time: 0.0338 seconds\nOutput:\n{}" |
| [sc_empty](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28-stdio-opt-in/both-stdio/tools.result.sc_empty/record.json) | mcp-2026-07-28-stdio-opt-in (setting) | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | "…" no marker reached the model; payload: "Wall time: 0.0306 seconds\nOutput:\n{}" |
| [sc_empty](../probe/runs/codex@0.174.0-alpha.7/stdio-opt-in-no-flag/both-http/tools.result.sc_empty/record.json) | stdio-opt-in-no-flag (setting) | http | `2025-06-18` | 0.174.0-alpha.7 | Linux | "…" no marker reached the model; payload: "Wall time: 0.0299 seconds\nOutput:\n{}" |
| [sc_empty](../probe/runs/codex@0.174.0-alpha.7/stdio-opt-in-no-flag/both-stdio/tools.result.sc_empty/record.json) | stdio-opt-in-no-flag (setting) | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | "…" no marker reached the model; payload: "Wall time: 0.0255 seconds\nOutput:\n{}" |
| [sc_null](../probe/runs/codex@0.174.0-alpha.7/default/both-http/tools.result.sc_null/record.json) | default | http | `2025-06-18` | 0.174.0-alpha.7 | Linux | […] content only (1x, as text) |
| [sc_null](../probe/runs/codex@0.174.0-alpha.7/default/both-stdio/tools.result.sc_null/record.json) | default | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | […] content only (1x, as text) |
| [sc_null](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28/both-http/tools.result.sc_null/record.json) | mcp-2026-07-28 (setting) | http | `2026-07-28` | 0.174.0-alpha.7 | Linux | […] content only (1x, as text) |
| [sc_null](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28/both-stdio/tools.result.sc_null/record.json) | mcp-2026-07-28 (setting) | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | […] content only (1x, as text) |
| [sc_null](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28-stdio-opt-in/both-http/tools.result.sc_null/record.json) | mcp-2026-07-28-stdio-opt-in (setting) | http | `2026-07-28` | 0.174.0-alpha.7 | Linux | […] content only (1x, as text) |
| [sc_null](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28-stdio-opt-in/both-stdio/tools.result.sc_null/record.json) | mcp-2026-07-28-stdio-opt-in (setting) | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | […] content only (1x, as text) |
| [sc_null](../probe/runs/codex@0.174.0-alpha.7/stdio-opt-in-no-flag/both-http/tools.result.sc_null/record.json) | stdio-opt-in-no-flag (setting) | http | `2025-06-18` | 0.174.0-alpha.7 | Linux | […] content only (1x, as text) |
| [sc_null](../probe/runs/codex@0.174.0-alpha.7/stdio-opt-in-no-flag/both-stdio/tools.result.sc_null/record.json) | stdio-opt-in-no-flag (setting) | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | […] content only (1x, as text) |
| [sc_string](../probe/runs/codex@0.174.0-alpha.7/default/both-http/tools.result.sc_string/record.json) | default | http | `2025-06-18` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as text) |
| [sc_string](../probe/runs/codex@0.174.0-alpha.7/default/both-stdio/tools.result.sc_string/record.json) | default | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as text) |
| [sc_string](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28/both-http/tools.result.sc_string/record.json) | mcp-2026-07-28 (setting) | http | `2026-07-28` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as text) |
| [sc_string](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28/both-stdio/tools.result.sc_string/record.json) | mcp-2026-07-28 (setting) | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as text) |
| [sc_string](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28-stdio-opt-in/both-http/tools.result.sc_string/record.json) | mcp-2026-07-28-stdio-opt-in (setting) | http | `2026-07-28` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as text) |
| [sc_string](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28-stdio-opt-in/both-stdio/tools.result.sc_string/record.json) | mcp-2026-07-28-stdio-opt-in (setting) | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as text) |
| [sc_string](../probe/runs/codex@0.174.0-alpha.7/stdio-opt-in-no-flag/both-http/tools.result.sc_string/record.json) | stdio-opt-in-no-flag (setting) | http | `2025-06-18` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as text) |
| [sc_string](../probe/runs/codex@0.174.0-alpha.7/stdio-opt-in-no-flag/both-stdio/tools.result.sc_string/record.json) | stdio-opt-in-no-flag (setting) | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as text) |
| [structured_only](../probe/runs/codex@0.174.0-alpha.7/default/both-http/tools.result.structured_only/record.json) | default | http | `2025-06-18` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| [structured_only](../probe/runs/codex@0.174.0-alpha.7/default/both-stdio/tools.result.structured_only/record.json) | default | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| [structured_only](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28/both-http/tools.result.structured_only/record.json) | mcp-2026-07-28 (setting) | http | `2026-07-28` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| [structured_only](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28/both-stdio/tools.result.structured_only/record.json) | mcp-2026-07-28 (setting) | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| [structured_only](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28-stdio-opt-in/both-http/tools.result.structured_only/record.json) | mcp-2026-07-28-stdio-opt-in (setting) | http | `2026-07-28` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| [structured_only](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28-stdio-opt-in/both-stdio/tools.result.structured_only/record.json) | mcp-2026-07-28-stdio-opt-in (setting) | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| [structured_only](../probe/runs/codex@0.174.0-alpha.7/stdio-opt-in-no-flag/both-http/tools.result.structured_only/record.json) | stdio-opt-in-no-flag (setting) | http | `2025-06-18` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| [structured_only](../probe/runs/codex@0.174.0-alpha.7/stdio-opt-in-no-flag/both-stdio/tools.result.structured_only/record.json) | stdio-opt-in-no-flag (setting) | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| [summary_and_data](../probe/runs/codex@0.174.0-alpha.7/default/both-http/tools.result.summary_and_data/record.json) | default | http | `2025-06-18` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| [summary_and_data](../probe/runs/codex@0.174.0-alpha.7/default/both-stdio/tools.result.summary_and_data/record.json) | default | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| [summary_and_data](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28/both-http/tools.result.summary_and_data/record.json) | mcp-2026-07-28 (setting) | http | `2026-07-28` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| [summary_and_data](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28/both-stdio/tools.result.summary_and_data/record.json) | mcp-2026-07-28 (setting) | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| [summary_and_data](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28-stdio-opt-in/both-http/tools.result.summary_and_data/record.json) | mcp-2026-07-28-stdio-opt-in (setting) | http | `2026-07-28` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| [summary_and_data](../probe/runs/codex@0.174.0-alpha.7/mcp-2026-07-28-stdio-opt-in/both-stdio/tools.result.summary_and_data/record.json) | mcp-2026-07-28-stdio-opt-in (setting) | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| [summary_and_data](../probe/runs/codex@0.174.0-alpha.7/stdio-opt-in-no-flag/both-http/tools.result.summary_and_data/record.json) | stdio-opt-in-no-flag (setting) | http | `2025-06-18` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |
| [summary_and_data](../probe/runs/codex@0.174.0-alpha.7/stdio-opt-in-no-flag/both-stdio/tools.result.summary_and_data/record.json) | stdio-opt-in-no-flag (setting) | stdio | `2026-07-28` | 0.174.0-alpha.7 | Linux | {…} structuredContent only (1x, as json) |

## Observed in traffic

From [evalstate’s MCP client dataset on Hugging Face](https://huggingface.co/datasets/evalstate/mcp-clients) at [`6a13a612`](https://huggingface.co/datasets/evalstate/mcp-clients/blob/6a13a612cc942d55a1cfff8b0e5e9e8d87f2755a/reports/dashboard-v1.json), report generated 2026-12-10, window 2026-10-11 to 2026-12-09. Grouped as `codex-cli` from wire names `codex-mcp-client`. Tool calls by revision over the 30 days to 2026-12-09: `2026-07-28` 0.3%, `2025-06-18` 99.7%.

| Capability | Observed | At | Registry | Note |
|---|---|---|---|---|
| elicitation | ● full | ? | ● full | Set because the initialize-era backfill (2026-06-07/2026-07-26) has it, or because more than 50% of 2026-07-28 tool calls declared it; the report does not say which, so no revision is recorded. |
| elicitation.url | ● full | ? | ● full | Set because the initialize-era backfill (2026-06-07/2026-07-26) has it, or because more than 50% of 2026-07-28 tool calls declared it; the report does not say which, so no revision is recorded. |
| apps | ● full | `2026-07-28` | ◐ partial ≠ | More than 50% of this client's 2026-07-28 tool calls in the window declared it. 2026-07-28 is 0.33% of this client's tool calls over the 30 days to 2026-12-09, so the sample is small. |
| tasks | ○ unsupported | `2026-07-28` | ○ unsupported | At most 50% of this client's 2026-07-28 tool calls in the window declared it. 2026-07-28 is 0.33% of this client's tool calls over the 30 days to 2026-12-09, so the sample is small. |

`≠` the observed status differs from the registry's. The registry status may be about a different revision; compare the At column with the evidence above. Every row is read against the source's policy block, carried verbatim in `data/observed/hf-mcp-clients.json`.

## Where the evidence disagrees

- **transports.streamableHttp** — recorded as `full`, but declared-tier evidence at `2025-06-18` says `unsupported`.
  <br>apify/mcp-client-capabilities `4406120` (2026-02-02) — Records stdio only. Streamable HTTP with OAuth is a large part of the client crate.

## Research notes

- [Codex proposes 2025-06-18 and accepts whatever version the server returns](../research/codex-defaults-to-2025-06-18.md) — *idiosyncrasy*. Codex's initialize names 2025-06-18 and the reply's version is not checked, so a server that answers 2025-11-25 still gets a session. From 0.173.0-alpha.1 a default install first sends server/discover at 2026-07-28 to a local stdio server. Over HTTP that needs a flag.
- [Codex replays a request after a session 404, and fails in-flight calls after a reply 404](../research/codex-recovers-expired-http-sessions-two-ways.md) — *nuance*. After a 404 on a request in a Streamable HTTP session, Codex re-initializes and sends the request again, tool calls included. Since 358e3dd0, a 404 on a reply to a server request closes the session and fails its in-flight calls with no replay.
- [Codex takes CIMD over DCR, with a client identifier hosted on chatgpt.com](../research/codex-prefers-a-chatgpt-hosted-client-identifier.md) — *idiosyncrasy*. When an authorization server advertises client_id_metadata_document_supported and accepts public clients, Codex registers with an HTTPS client identifier under chatgpt.com, shared or keyed by a per-server callback id, and only falls back to Dynamic Client Registration otherwise.
- [goose emits a roots notification that 2026-07-28 removed, and rmcp does not stop it](../research/goose-sends-removed-roots-notification.md) — *idiosyncrasy*. notify_roots_list_changed fires on every working-directory change with no version check, goose prefers 2026-07-28 where the notification no longer exists, and rmcp 3.1.4 gates nothing on the outbound notification path.
- [Nothing in the spec says the model can read a resource](../research/model-initiated-resource-read.md) — *in-flight*. Resources are specified as application-driven, with no guidance on whether the model itself can pull one by URI. The PR adding a SHOULD has been open and conflicted since April.
- [research/tool-results/codex-tool-result-handling.md](https://github.com/olaservo/canimcp/blob/165731077ce6fa3863b775bbd55e405a284f8788/research/tool-results/codex-tool-result-handling.md) — *tools.result*, read 2026-11-08 at `165731077ce6fa3863b775bbd55e405a284f8788` in olaservo/canimcp. The read tier for tool result handling is recorded in the linked client note; this entry summarises its note, which read the Codex CLI source at 748ab55.

## Provenance

Read at `57a86aa4` on 2026-12-06, from `main` of https://github.com/openai/codex.git. That commit was authored 2026-12-06.

**SDK.** A git dependency on upstream modelcontextprotocol/rust-sdk at rev 3a03a841, with version pinned '=3.14.0', and the lockfile resolves the same rev. That pin is in alpha tags from rust-v0.180.0-alpha.2. Stable 0.175.0 pins rev b11a40d8, three commits after the rmcp-v3.6.0 tag, with version '=3.6.0'. patches/ at the repo root holds 33 build-toolchain and native-dependency patches and none touch rmcp, and the [patch.crates-io] rmcp override is commented out as a local-debug escape hatch. Codex selects its protocol version through its own protocol mode and does not inherit one from rmcp.

Paths read:

- `codex-rs/rmcp-client/src`
- `codex-rs/codex-mcp/src`
- `codex-rs/core/src/tools/handlers/mcp_resource`
- `codex-rs/core/src/config/mod.rs`
- `codex-rs/features/src/lib.rs`
- `codex-rs/core/src/tools/spec_plan.rs`
- `codex-rs/config/src/mcp_types.rs`
- `codex-rs/protocol/src/mcp.rs`
- `codex-rs/Cargo.toml`
- `codex-rs/Cargo.lock`

Source is not vendored. To reproduce any claim above, check out that commit in the client's repository.

---

Generated from `data/clients.json`, `data/verified/codex.json`, `data/observed/hf-mcp-clients.json` by `scripts/build-cards.js`. Edit the registry, rerun the probe or the ingest, not this file.
