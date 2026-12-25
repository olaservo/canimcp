# OpenClaw

Multi-channel AI gateway that runs agents across chat surfaces and remote nodes. Two MCP client surfaces for configured servers: the per-session agent bundle and the headless node host. Bundled plugins carry a few fixed-purpose MCP clients of their own.

## At a glance

| | |
|---|---|
| Registry id | `openclaw` |
| Vendor | OpenClaw Foundation |
| Kind | host. A shipped application. A capability row is what it declares and implements. |
| Category | agent-framework |
| Platforms | windows, macos, linux |
| Licence | MIT |
| Source | <https://github.com/openclaw/openclaw> |
| Home | <https://github.com/openclaw/openclaw> |
| Wire names | `openclaw-bundle-mcp`, `openclaw-node-host` |
| SDK | `@modelcontextprotocol/client` 2.4.0 · official TypeScript SDK · unpatched · pins `2025-11-25` |
| Prefers | `2025-11-25` |
| Speaks | `2024-11-05`, `2025-03-26`, `2025-06-18`, `2025-11-25`, `2026-07-28` |
| Rows describe | `2026-07-28`. What differs on `2025-11-25` is listed under "On 2025-11-25" below |
| Source last updated | 2026-12-18 |
| Last read | 2026-12-18 |
| Probed | `2026.12.17` (see below) |

## Capabilities

| Capability | Status | Known by | At |
|---|---|---|---|
| **Transports** |  |  |  |
| &nbsp;&nbsp;↳ stdio | ● full | read | `2025-11-25` |
| &nbsp;&nbsp;↳ sse | ● full | read | `2025-11-25` |
| &nbsp;&nbsp;↳ streamableHttp | ● full | read | `2025-11-25` |
| **Authentication** |  |  |  |
| &nbsp;&nbsp;↳ oauth | ● full | read | `2025-11-25` |
| **Tools** | ● full | read | `2025-11-25` |
| &nbsp;&nbsp;↳ listChanged | ● full | read | `2025-11-25` |
| **Resources** | ● full | read | `2025-11-25` |
| **Prompts** | ● full | read | `2025-11-25` |
| **Completions** | ○ unsupported | read | `2025-11-25` |
| **Sampling** | ○ unsupported | read | `2025-11-25` |
| **Elicitation** | ○ unsupported | read | `2025-11-25` |
| **Roots** | ○ unsupported | read | `2025-11-25` |
| **Logging** | ○ unsupported | read | `2025-11-25` |
| **Instructions** | ◐ partial | read | `2025-11-25` |
| Icons | — not recorded | | |
| JSON Schema | — not recorded | | |
| **Extensions** | | | |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/ui | ◇ opt-in | read | `2025-11-25` |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/tasks | ○ unsupported | read | `2025-11-25` |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/skills | ○ unsupported | read | `2025-11-25` |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/events | ◇ opt-in | read | `2026-07-28` |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ poll | ○ unsupported | read | `2026-07-28` |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ push | ○ unsupported | read | `2026-07-28` |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ webhook | ◇ opt-in | read | `2026-07-28` |
| Beyond the spec | — not recorded | | |

`●` full  `◐` partial  `◇` opt-in  `○` unsupported  `·` untested  `—` not recorded  `⇧` rests on the parent capability's evidence

Not recorded means nobody has looked, which is not the same claim as unsupported. Under tools.result, full means the field reaches the model on the default conversational path, partial means it does under a condition the notes name, and unsupported means it never does.

## On 2025-11-25

When a server's newest revision is `2025-11-25`, OpenClaw negotiates it and these rows differ from the table above. Every other row holds on `2025-11-25` too.

| Capability | Status | Known by | At |
|---|---|---|---|
| **Elicitation** | ◐ partial | read | `2025-11-25` |
| &nbsp;&nbsp;↳ form | ◇ opt-in | read ⇧ | `2025-11-25` |
| &nbsp;&nbsp;↳ url | ◐ partial | read ⇧ | `2025-11-25` |

- **elicitation** — A default install declares elicitation: { url: {} } on the agent bundle and routes every elicitation/create to a Gateway question for the one active tool call; a request with no single active tool call is rejected. Since v2026.12.9 a resources_read or prompts_get call counts as the active call, so a server can elicit during a resource read or a prompt get. Since v2026.12.15 the question is also sent as a reply on the channel that started the run, when that channel is deliverable. With mcp.apps.enabled, which defaults to false, the bundle declares form and url, adds the openai/elicitation extension, and the node host declares elicitation and forwards it to the Gateway. Without the flag the node host declares nothing.
- **elicitation.form** — Declared only with mcp.apps.enabled.
- **elicitation.url** — Declared by default on the agent bundle, and on the node host only with mcp.apps.enabled. Needs exactly one active tool call.

## What the table flattens

- **transports.stdio** — OpenClaw's own Transport implementation, OpenClawStdioClientTransport, rather than a subclass of the SDK's StdioClientTransport. Server stderr is drained and its content is not logged: one debug line per server says output was omitted.
- **transports.sse** — The fallback for any non-stdio server, including one configured by URL with no transport named. See openclaw-defaults-a-url-server-to-sse. A 404 on a message POST is treated as an expired session.
- **transports.streamableHttp** — Built only when the config names it explicitly through transport: streamable-http or a type alias of http or streamable-http. The SDK transport is wrapped, not subclassed; the wrapper forwards the negotiated protocol version and sends it on its own session DELETE. The agent bundle sends server/discover at 2026-07-28 first, with a probe timeout of the lesser of 5 s and half the connection timeout, and falls back to initialize when the probe fails. A URL server with no transport or type resolves to SSE, so only a server configured as streamable-http negotiates 2026-07-28. On a handshake-era session it recovers from an expired session on a 404 without replaying the failed call. Since v2026.12.9 it also treats a 400 as an expired session when the response text matches invalid session, no valid session id provided or server not initialized. A -32020 header mismatch on a tool parameter refreshes the tool definition without replaying the call. The probe is on main since 9499fdd81ba, first in v2026.12.6-beta.1, and in every stable release from v2026.12.6. Since v2026.12.15 a 429 answer to initialize is retried up to twice, after the Retry-After delay or after 1 s and then 2 s.
- **authentication.oauth** — Full SDK OAuth provider with a persisted per-identity store, now in the shared SQLite state database. Both registration paths are available: Dynamic Client Registration through saveClientInformation, and a Client ID Metadata Document through a per-server oauth.clientMetadataUrl. Credentials can be invalidated by scope (all, client, tokens, verifier, discovery). The node host skips any server configured for OAuth. Since v2026.12.12 the Dynamic Client Registration metadata carries client_uri and logo_uri. Since v2026.12.13 stored tokens and client registrations that record no issuer are not reused.
- **tools** — Every tool on every enabled server is materialized as a first-class agent tool with its full JSON schema, prefixed per server with collision-safe renaming. Descriptions are passed through a prompt-injection scrubber first. Two compaction surfaces can hide them behind a search interface instead. On main and in v2026.12.18-beta.1, a 429 answer to tools/list on either HTTP transport starts a backoff: the agent bundle sends no tools/list to that server until the later of the Retry-After time and its own recovery retry interval. v2026.12.14 does not have this.
- **tools.listChanged** — Subscribed on both surfaces with autoRefresh false and no debounce. On the agent bundle the notification invalidates the catalog and the next turn rebuilds it. On a 2026-07-28 session the bundle adopts the SDK's auto-opened subscriptions/listen stream, or opens one for toolsListChanged, and a closed stream also invalidates the catalog. On the node host it queues a tools/list refetch straight away.
- **resources** — Reachable by the model through generated per-server resources_list and resources_read tools, added only when the server declared resources and the operator's tool filter allows them. Names match neither Codex's nor opencode's convention.
- **prompts** — Same shape as resources: generated per-server prompts_list and prompts_get tools, gated the same way.
- **completions** — No completion/complete call on either surface for a configured server. A complete operation exists on the native projection view added in October, which has no production caller.
- **sampling** — Not declared and not implemented for configured servers. A sampling/createMessage handler exists only on the native projection bridge, registered when a borrowing caller supplies a sampling capability, and nothing in production acquires that view.
- **elicitation** — Not declared on a 2026-07-28 session. The SDK Client is built with the handshake-era capabilities, and OpenClaw's HTTP transport overwrites the per-request client capabilities with the modern set on server/discover and every later message, which has no elicitation. An input_required round that asks for elicitation, sampling or roots is refused with McpSessionInputRefusalError. Only a streamable-http server configured as such reaches 2026-07-28.
- **roots** — Not declared and not implemented for configured servers, so unlike goose, opencode and fast-agent this client does not reach the roots.listChanged declaration gap at all. A roots/list handler and a sendRootsListChanged call exist only on the native projection bridge, which nothing in production acquires.
- **logging** — No logging/setLevel call. A notifications/message handler exists only on the native projection bridge. Server stderr on stdio is drained without logging its content.
- **instructions** — The agent bundle reads the server's instructions, from the initialize result or, on 2026-07-28, from server/discover, and keeps the first 2,000 characters per server. With Tool Search on, the default, tools of a server with instructions stay out of the prompt unless configuration or a plugin pins them. The tool directory marks them [instructions], tool_search returns up to 512 characters of the text, and tool_describe returns what was kept. The system prompt has the text under an "MCP Server Instructions" heading only for a server that backs at least one tool in the prompt. On main and in v2026.12.18-beta.1, a tool whose execution is denied is left out of the prompt and does not count; v2026.12.14 does not have this. The node host does not read them.
- **extensions.io.modelcontextprotocol/ui** — Declared with a mimeTypes list of text/html;profile=mcp-app, but only when mcp.apps.enabled is true in config, which defaults to false. Without the flag the client declares only elicitation: { url: {} } on a handshake-era session, and nothing on a 2026-07-28 session. The same flag also turns on form elicitation and the openai/elicitation extension.
- **extensions.io.modelcontextprotocol/tasks** — No tasks/* call anywhere in the MCP client files.
- **extensions.io.modelcontextprotocol/skills** — Not declared and not implemented. Neither MCP client surface (the agent bundle and the node host) sends skills/list, skills/get or resources/directory/read, and nothing imports the SkillsClient that @modelcontextprotocol/client 2.4.0 ships under the ext/skills subpath. The skills/list calls in extensions/codex are the Codex app-server JSON-RPC protocol, not MCP.
- **extensions.io.modelcontextprotocol/events** — The bundled mcp-events plugin implements OpenAI's webhook profile of MCP Events on protocol 2026-07-28. It is off by default and turns on with plugins.entries.mcp-events.enabled and a required public HTTPS callbackOrigin. It works only with a configured Streamable HTTP server. Each request is stateless with no initialize: it sends server/discover and requires supportedVersions to include 2026-07-28 and capabilities.events to be present, then events/list, events/subscribe and events/unsubscribe. The client sends empty io.modelcontextprotocol/clientCapabilities in _meta, so it declares nothing. A delivered event triggers an Automation: an event-kind cron job runs its authored agent turn with the event as untrusted input. The mcp_events tool lists webhook-capable events for the model and the Automation editor and does not subscribe. capabilities.events is the key from OpenAI's MCP Events profile. A server that follows only SEP-3415 declares extensions["io.modelcontextprotocol/events"], which OpenClaw does not read, and is refused.
- **extensions.io.modelcontextprotocol/events.poll** — No events/poll call. The profile excludes polling.
- **extensions.io.modelcontextprotocol/events.push** — No events/stream call and no notifications/events/* handler. The profile excludes push streams.
- **extensions.io.modelcontextprotocol/events.webhook** — Turned on with the mcp-events plugin and callbackOrigin. events/subscribe sends delivery mode webhook with a per-binding callback URL under /plugins/mcp-events/callback/ and a per-binding signing secret, and the subscription is refreshed before refreshBefore. The callback verifies a Standard Webhooks HMAC signature, answers the verification challenge, validates the event against payloadSchema and stores it in a durable queue before returning 2xx. Control notifications other than verification, such as gap and terminated, are rejected with 400. Subscriptions are removed with events/unsubscribe.

## Verified by the probe

170 records from the live probe (`probe/`), client version `2026.12.17`. Each row is one run against the instrumented fixture server with the model mocked; a tool-result verdict says which fixture fields reached the model. Glyphs: `[…]` content, `{…}` structuredContent, `⟨…⟩` the whole envelope, `"…"` a placeholder. Rows whose scenario starts with `conformance/` come from the MCP conformance suite, run through the same adapter; their verdict counts the checks. A config name is followed by its kind when the two differ: `setting` is a switch the client documents, `harness` is probe-written code that uses an API the client leaves to the application. A config that turns on the client's experimental flags names them, and what it shows is experimental behaviour of the build. OS is the system the client ran on, with runs in Docker or WSL counted as Linux. The scenario link opens the record; the raw captures sit next to a probe record, and a conformance link opens the run summary. Overlay: `data/verified/openclaw.json`.

| Scenario | Config | Run | At | Version | OS | Verdict |
|---|---|---|---|---|---|---|
| **apps** | | | | | | |
| [apps.view_tool](../probe/runs/openclaw@2026.12.17/default/both-http/apps.view_tool/record.json) | default | http | `2026-07-28` | 2026.12.17 | Linux | not declared; tool called; view not read |
| [apps.view_tool](../probe/runs/openclaw@2026.12.17/default/both-stdio/apps.view_tool/record.json) | default | stdio | `2025-11-25` | 2026.12.17 | Linux | not declared; tool called; view not read |
| [apps.view_tool](../probe/runs/openclaw@2026.12.17/apps-enabled/both-http/apps.view_tool/record.json) | apps-enabled (setting) | http | `2026-07-28` | 2026.12.17 | Linux | declared; tool called; view read from the server |
| [apps.view_tool](../probe/runs/openclaw@2026.12.17/apps-enabled/both-stdio/apps.view_tool/record.json) | apps-enabled (setting) | stdio | `2025-11-25` | 2026.12.17 | Linux | declared; tool called; view read from the server |
| [apps.view_tool](../probe/runs/openclaw@2026.12.17/tool-search-off/both-http/apps.view_tool/record.json) | tool-search-off (setting) | http | `2026-07-28` | 2026.12.17 | Linux | not declared; tool called; view not read |
| [apps.view_tool](../probe/runs/openclaw@2026.12.17/tool-search-off/both-stdio/apps.view_tool/record.json) | tool-search-off (setting) | stdio | `2025-11-25` | 2026.12.17 | Linux | not declared; tool called; view not read |
| **apps.visibility** | | | | | | |
| [app_only](../probe/runs/openclaw@2026.12.17/default/both-http/tools.result.app_only/record.json) | default | http | `2026-07-28` | 2026.12.17 | Linux | tool offered but never called; called through dispatch_action, the client did not name the tool to the model and the mock supplied the name |
| [app_only](../probe/runs/openclaw@2026.12.17/default/both-stdio/tools.result.app_only/record.json) | default | stdio | `2025-11-25` | 2026.12.17 | Linux | tool offered but never called; called through dispatch_action, the client did not name the tool to the model and the mock supplied the name |
| [app_only](../probe/runs/openclaw@2026.12.17/apps-enabled/both-http/tools.result.app_only/record.json) | apps-enabled (setting) | http | `2026-07-28` | 2026.12.17 | Linux | tool offered but never called; called through dispatch_action, the client did not name the tool to the model and the mock supplied the name |
| [app_only](../probe/runs/openclaw@2026.12.17/apps-enabled/both-stdio/tools.result.app_only/record.json) | apps-enabled (setting) | stdio | `2025-11-25` | 2026.12.17 | Linux | tool offered but never called; called through dispatch_action, the client did not name the tool to the model and the mock supplied the name |
| [app_only](../probe/runs/openclaw@2026.12.17/tool-search-off/both-http/tools.result.app_only/record.json) | tool-search-off (setting) | http | `2026-07-28` | 2026.12.17 | Linux | tool not offered to the model |
| [app_only](../probe/runs/openclaw@2026.12.17/tool-search-off/both-stdio/tools.result.app_only/record.json) | tool-search-off (setting) | stdio | `2025-11-25` | 2026.12.17 | Linux | tool not offered to the model |
| **elicitation.form** | | | | | | |
| [conformance/elicitation-sep1034-client-defaults](../probe/conformance/summary/openclaw@2026.12.17.json) | default | http | `2025-11-25` | 2026.12.17 | Linux | conformance elicitation-sep1034-client-defaults at 2025-11-25: 0/6 checks pass; failed client-elicitation-sep1034-general, client-elicitation-sep1034-string-default, client-elicitation-sep1034-integer-default, client-elicitation-sep1034-number-default, client-elicitation-sep1034-enum-default, client-elicitation-sep1034-boolean-default |
| **events.poll** | | | | | | |
| [events.poll.one_event](../probe/runs/openclaw@2026.12.17/default/both-http/events.poll.one_event/record.json) | default | http | `2026-07-28` | 2026.12.17 | Linux | not declared; client sent no events method; the server sent no event |
| [events.poll.one_event](../probe/runs/openclaw@2026.12.17/default/both-stdio/events.poll.one_event/record.json) | default | stdio | `2025-11-25` | 2026.12.17 | Linux | not declared; client sent no events method; the server sent no event |
| [events.poll.one_event](../probe/runs/openclaw@2026.12.17/apps-enabled/both-http/events.poll.one_event/record.json) | apps-enabled (setting) | http | `2026-07-28` | 2026.12.17 | Linux | not declared; client sent no events method; the server sent no event |
| [events.poll.one_event](../probe/runs/openclaw@2026.12.17/apps-enabled/both-stdio/events.poll.one_event/record.json) | apps-enabled (setting) | stdio | `2025-11-25` | 2026.12.17 | Linux | not declared; client sent no events method; the server sent no event |
| [events.poll.one_event](../probe/runs/openclaw@2026.12.17/tool-search-off/both-http/events.poll.one_event/record.json) | tool-search-off (setting) | http | `2026-07-28` | 2026.12.17 | Linux | not declared; client sent no events method; the server sent no event |
| [events.poll.one_event](../probe/runs/openclaw@2026.12.17/tool-search-off/both-stdio/events.poll.one_event/record.json) | tool-search-off (setting) | stdio | `2025-11-25` | 2026.12.17 | Linux | not declared; client sent no events method; the server sent no event |
| **events.push** | | | | | | |
| [events.push.one_event](../probe/runs/openclaw@2026.12.17/default/both-http/events.push.one_event/record.json) | default | http | `2026-07-28` | 2026.12.17 | Linux | not declared; client sent no events method; the server sent no event |
| [events.push.one_event](../probe/runs/openclaw@2026.12.17/default/both-stdio/events.push.one_event/record.json) | default | stdio | `2025-11-25` | 2026.12.17 | Linux | not declared; client sent no events method; the server sent no event |
| [events.push.one_event](../probe/runs/openclaw@2026.12.17/apps-enabled/both-http/events.push.one_event/record.json) | apps-enabled (setting) | http | `2026-07-28` | 2026.12.17 | Linux | not declared; client sent no events method; the server sent no event |
| [events.push.one_event](../probe/runs/openclaw@2026.12.17/apps-enabled/both-stdio/events.push.one_event/record.json) | apps-enabled (setting) | stdio | `2025-11-25` | 2026.12.17 | Linux | not declared; client sent no events method; the server sent no event |
| [events.push.one_event](../probe/runs/openclaw@2026.12.17/tool-search-off/both-http/events.push.one_event/record.json) | tool-search-off (setting) | http | `2026-07-28` | 2026.12.17 | Linux | not declared; client sent no events method; the server sent no event |
| [events.push.one_event](../probe/runs/openclaw@2026.12.17/tool-search-off/both-stdio/events.push.one_event/record.json) | tool-search-off (setting) | stdio | `2025-11-25` | 2026.12.17 | Linux | not declared; client sent no events method; the server sent no event |
| **protocol.initializeHandshake** | | | | | | |
| [conformance/initialize](../probe/conformance/summary/openclaw@2026.12.17.json) | default | http | `2025-06-18` | 2026.12.17 | Linux | conformance initialize at 2025-06-18: 1/1 checks pass |
| [conformance/initialize](../probe/conformance/summary/openclaw@2026.12.17.json) | default | http | `2025-11-25` | 2026.12.17 | Linux | conformance initialize at 2025-11-25: 1/1 checks pass |
| [protocol.initializeHandshake.echo](../probe/runs/openclaw@2026.12.17/default/both-http/protocol.initializeHandshake.echo/record.json) | default | http | `2026-07-28` | 2026.12.17 | Linux | server/discover at 2026-07-28 → supported 2026-07-28; client continued at 2026-07-28 (tools/list, tools/call) |
| [protocol.initializeHandshake.echo](../probe/runs/openclaw@2026.12.17/default/both-stdio/protocol.initializeHandshake.echo/record.json) | default | stdio | `2025-11-25` | 2026.12.17 | Linux | initialize at 2025-11-25 → 2025-11-25; then initialize at 2025-11-25 → 2025-11-25; client continued at 2025-11-25 (notifications/initialized, tools/list, tools/call) |
| [protocol.initializeHandshake.echo](../probe/runs/openclaw@2026.12.17/apps-enabled/both-http/protocol.initializeHandshake.echo/record.json) | apps-enabled (setting) | http | `2026-07-28` | 2026.12.17 | Linux | server/discover at 2026-07-28 → supported 2026-07-28; client continued at 2026-07-28 (tools/list, tools/call) |
| [protocol.initializeHandshake.echo](../probe/runs/openclaw@2026.12.17/apps-enabled/both-stdio/protocol.initializeHandshake.echo/record.json) | apps-enabled (setting) | stdio | `2025-11-25` | 2026.12.17 | Linux | initialize at 2025-11-25 → 2025-11-25; then initialize at 2025-11-25 → 2025-11-25; client continued at 2025-11-25 (notifications/initialized, tools/list, tools/call) |
| [protocol.initializeHandshake.echo](../probe/runs/openclaw@2026.12.17/tool-search-off/both-http/protocol.initializeHandshake.echo/record.json) | tool-search-off (setting) | http | `2026-07-28` | 2026.12.17 | Linux | server/discover at 2026-07-28 → supported 2026-07-28; client continued at 2026-07-28 (tools/list, tools/call) |
| [protocol.initializeHandshake.echo](../probe/runs/openclaw@2026.12.17/tool-search-off/both-stdio/protocol.initializeHandshake.echo/record.json) | tool-search-off (setting) | stdio | `2025-11-25` | 2026.12.17 | Linux | initialize at 2025-11-25 → 2025-11-25; then initialize at 2025-11-25 → 2025-11-25; client continued at 2025-11-25 (notifications/initialized, tools/list, tools/call) |
| [protocol.initializeHandshake.reply_2024_11_05](../probe/runs/openclaw@2026.12.17/default/both-http/protocol.initializeHandshake.reply_2024_11_05/record.json) | default | http | `2026-07-28` | 2026.12.17 | Linux | server/discover at 2026-07-28 → supported 2026-07-28; client continued at 2026-07-28 (tools/list, tools/call) |
| [protocol.initializeHandshake.reply_2024_11_05](../probe/runs/openclaw@2026.12.17/default/both-stdio/protocol.initializeHandshake.reply_2024_11_05/record.json) | default | stdio | `2024-11-05` | 2026.12.17 | Linux | initialize at 2025-11-25 → 2024-11-05; then initialize at 2025-11-25 → 2024-11-05; client continued at 2024-11-05 (notifications/initialized, tools/list, tools/call) |
| [protocol.initializeHandshake.reply_2024_11_05](../probe/runs/openclaw@2026.12.17/apps-enabled/both-http/protocol.initializeHandshake.reply_2024_11_05/record.json) | apps-enabled (setting) | http | `2026-07-28` | 2026.12.17 | Linux | server/discover at 2026-07-28 → supported 2026-07-28; client continued at 2026-07-28 (tools/list, tools/call) |
| [protocol.initializeHandshake.reply_2024_11_05](../probe/runs/openclaw@2026.12.17/apps-enabled/both-stdio/protocol.initializeHandshake.reply_2024_11_05/record.json) | apps-enabled (setting) | stdio | `2024-11-05` | 2026.12.17 | Linux | initialize at 2025-11-25 → 2024-11-05; then initialize at 2025-11-25 → 2024-11-05; client continued at 2024-11-05 (notifications/initialized, tools/list, tools/call) |
| [protocol.initializeHandshake.reply_2024_11_05](../probe/runs/openclaw@2026.12.17/tool-search-off/both-http/protocol.initializeHandshake.reply_2024_11_05/record.json) | tool-search-off (setting) | http | `2026-07-28` | 2026.12.17 | Linux | server/discover at 2026-07-28 → supported 2026-07-28; client continued at 2026-07-28 (tools/list, tools/call) |
| [protocol.initializeHandshake.reply_2024_11_05](../probe/runs/openclaw@2026.12.17/tool-search-off/both-stdio/protocol.initializeHandshake.reply_2024_11_05/record.json) | tool-search-off (setting) | stdio | `2024-11-05` | 2026.12.17 | Linux | initialize at 2025-11-25 → 2024-11-05; then initialize at 2025-11-25 → 2024-11-05; client continued at 2024-11-05 (notifications/initialized, tools/list, tools/call) |
| [protocol.initializeHandshake.reply_2025_11_25](../probe/runs/openclaw@2026.12.17/default/both-http/protocol.initializeHandshake.reply_2025_11_25/record.json) | default | http | `2026-07-28` | 2026.12.17 | Linux | server/discover at 2026-07-28 → supported 2026-07-28; client continued at 2026-07-28 (tools/list, tools/call) |
| [protocol.initializeHandshake.reply_2025_11_25](../probe/runs/openclaw@2026.12.17/default/both-stdio/protocol.initializeHandshake.reply_2025_11_25/record.json) | default | stdio | `2025-11-25` | 2026.12.17 | Linux | initialize at 2025-11-25 → 2025-11-25; then initialize at 2025-11-25 → 2025-11-25; client continued at 2025-11-25 (notifications/initialized, tools/list, tools/call) |
| [protocol.initializeHandshake.reply_2025_11_25](../probe/runs/openclaw@2026.12.17/apps-enabled/both-http/protocol.initializeHandshake.reply_2025_11_25/record.json) | apps-enabled (setting) | http | `2026-07-28` | 2026.12.17 | Linux | server/discover at 2026-07-28 → supported 2026-07-28; client continued at 2026-07-28 (tools/list, tools/call) |
| [protocol.initializeHandshake.reply_2025_11_25](../probe/runs/openclaw@2026.12.17/apps-enabled/both-stdio/protocol.initializeHandshake.reply_2025_11_25/record.json) | apps-enabled (setting) | stdio | `2025-11-25` | 2026.12.17 | Linux | initialize at 2025-11-25 → 2025-11-25; then initialize at 2025-11-25 → 2025-11-25; client continued at 2025-11-25 (notifications/initialized, tools/list, tools/call) |
| [protocol.initializeHandshake.reply_2025_11_25](../probe/runs/openclaw@2026.12.17/tool-search-off/both-http/protocol.initializeHandshake.reply_2025_11_25/record.json) | tool-search-off (setting) | http | `2026-07-28` | 2026.12.17 | Linux | server/discover at 2026-07-28 → supported 2026-07-28; client continued at 2026-07-28 (tools/list, tools/call) |
| [protocol.initializeHandshake.reply_2025_11_25](../probe/runs/openclaw@2026.12.17/tool-search-off/both-stdio/protocol.initializeHandshake.reply_2025_11_25/record.json) | tool-search-off (setting) | stdio | `2025-11-25` | 2026.12.17 | Linux | initialize at 2025-11-25 → 2025-11-25; then initialize at 2025-11-25 → 2025-11-25; client continued at 2025-11-25 (notifications/initialized, tools/list, tools/call) |
| [protocol.initializeHandshake.reply_2026_07_28](../probe/runs/openclaw@2026.12.17/default/both-http/protocol.initializeHandshake.reply_2026_07_28/record.json) | default | http | `2026-07-28` | 2026.12.17 | Linux | server/discover at 2026-07-28 → supported 2026-07-28; client continued at 2026-07-28 (tools/list, tools/call) |
| [protocol.initializeHandshake.reply_2026_07_28](../probe/runs/openclaw@2026.12.17/default/both-stdio/protocol.initializeHandshake.reply_2026_07_28/record.json) | default | stdio | ? | 2026.12.17 | Linux | initialize at 2025-11-25 → 2026-07-28; client sent nothing further |
| [protocol.initializeHandshake.reply_2026_07_28](../probe/runs/openclaw@2026.12.17/apps-enabled/both-http/protocol.initializeHandshake.reply_2026_07_28/record.json) | apps-enabled (setting) | http | `2026-07-28` | 2026.12.17 | Linux | server/discover at 2026-07-28 → supported 2026-07-28; client continued at 2026-07-28 (tools/list, tools/call) |
| [protocol.initializeHandshake.reply_2026_07_28](../probe/runs/openclaw@2026.12.17/apps-enabled/both-stdio/protocol.initializeHandshake.reply_2026_07_28/record.json) | apps-enabled (setting) | stdio | ? | 2026.12.17 | Linux | initialize at 2025-11-25 → 2026-07-28; client sent nothing further |
| [protocol.initializeHandshake.reply_2026_07_28](../probe/runs/openclaw@2026.12.17/tool-search-off/both-http/protocol.initializeHandshake.reply_2026_07_28/record.json) | tool-search-off (setting) | http | `2026-07-28` | 2026.12.17 | Linux | server/discover at 2026-07-28 → supported 2026-07-28; client continued at 2026-07-28 (tools/list, tools/call) |
| [protocol.initializeHandshake.reply_2026_07_28](../probe/runs/openclaw@2026.12.17/tool-search-off/both-stdio/protocol.initializeHandshake.reply_2026_07_28/record.json) | tool-search-off (setting) | stdio | ? | 2026.12.17 | Linux | initialize at 2025-11-25 → 2026-07-28; client sent nothing further |
| **protocol.mrtr** | | | | | | |
| [conformance/sep-2322-client-request-state](../probe/conformance/summary/openclaw@2026.12.17.json) | default | http | `2026-07-28` | 2026.12.17 | Linux | conformance sep-2322-client-request-state at 2026-07-28: 1/4 checks pass; failed sep-2322-client-request-state-echoed, sep-2322-client-jsonrpc-id-different, sep-2322-client-no-state-omitted |
| **protocol.protocolVersionHeader** | | | | | | |
| [conformance/request-metadata](../probe/conformance/summary/openclaw@2026.12.17.json) | default | http | `2026-07-28` | 2026.12.17 | Linux | conformance request-metadata at 2026-07-28: 2/2 checks pass |
| **protocol.resultType** | | | | | | |
| [conformance/sep-2322-client-request-state](../probe/conformance/summary/openclaw@2026.12.17.json) | default | http | `2026-07-28` | 2026.12.17 | Linux | conformance sep-2322-client-request-state at 2026-07-28: 1/1 checks pass; only absence checks passed, which a client that ignores the feature also passes |
| **protocol.serverDiscover** | | | | | | |
| [conformance/request-metadata](../probe/conformance/summary/openclaw@2026.12.17.json) | default | http | `2026-07-28` | 2026.12.17 | Linux | conformance request-metadata at 2026-07-28: 1/1 checks pass |
| [protocol.serverDiscover.method_not_found](../probe/runs/openclaw@2026.12.17/default/both-http/protocol.serverDiscover.method_not_found/record.json) | default | http | `2025-11-25` | 2026.12.17 | Linux | server/discover at 2026-07-28 → error -32601; then initialize at 2025-11-25 → 2025-11-25; client continued at 2025-11-25 (notifications/initialized, tools/list, tools/call) |
| [protocol.serverDiscover.method_not_found](../probe/runs/openclaw@2026.12.17/default/both-stdio/protocol.serverDiscover.method_not_found/record.json) | default | stdio | `2025-11-25` | 2026.12.17 | Linux | initialize at 2025-11-25 → 2025-11-25; then initialize at 2025-11-25 → 2025-11-25; client continued at 2025-11-25 (notifications/initialized, tools/list, tools/call) |
| [protocol.serverDiscover.method_not_found](../probe/runs/openclaw@2026.12.17/apps-enabled/both-http/protocol.serverDiscover.method_not_found/record.json) | apps-enabled (setting) | http | `2025-11-25` | 2026.12.17 | Linux | server/discover at 2026-07-28 → error -32601; then initialize at 2025-11-25 → 2025-11-25; client continued at 2025-11-25 (notifications/initialized, tools/list, tools/call) |
| [protocol.serverDiscover.method_not_found](../probe/runs/openclaw@2026.12.17/apps-enabled/both-stdio/protocol.serverDiscover.method_not_found/record.json) | apps-enabled (setting) | stdio | `2025-11-25` | 2026.12.17 | Linux | initialize at 2025-11-25 → 2025-11-25; then initialize at 2025-11-25 → 2025-11-25; client continued at 2025-11-25 (notifications/initialized, tools/list, tools/call) |
| [protocol.serverDiscover.method_not_found](../probe/runs/openclaw@2026.12.17/tool-search-off/both-http/protocol.serverDiscover.method_not_found/record.json) | tool-search-off (setting) | http | `2025-11-25` | 2026.12.17 | Linux | server/discover at 2026-07-28 → error -32601; then initialize at 2025-11-25 → 2025-11-25; client continued at 2025-11-25 (notifications/initialized, tools/list, tools/call) |
| [protocol.serverDiscover.method_not_found](../probe/runs/openclaw@2026.12.17/tool-search-off/both-stdio/protocol.serverDiscover.method_not_found/record.json) | tool-search-off (setting) | stdio | `2025-11-25` | 2026.12.17 | Linux | initialize at 2025-11-25 → 2025-11-25; then initialize at 2025-11-25 → 2025-11-25; client continued at 2025-11-25 (notifications/initialized, tools/list, tools/call) |
| **protocol.sseResumability** | | | | | | |
| [conformance/sse-retry](../probe/conformance/summary/openclaw@2026.12.17.json) | default | http | `2025-11-25` | 2026.12.17 | Linux | conformance sse-retry at 2025-11-25: 3/3 checks pass |
| **protocol.standardRequestHeaders** | | | | | | |
| [conformance/http-custom-headers](../probe/conformance/summary/openclaw@2026.12.17.json) | default | http | `2026-07-28` | 2026.12.17 | Linux | conformance http-custom-headers at 2026-07-28: 17/18 checks pass; failed sep-2243-client-omit-null |
| [conformance/http-invalid-tool-headers](../probe/conformance/summary/openclaw@2026.12.17.json) | default | http | `2026-07-28` | 2026.12.17 | Linux | conformance http-invalid-tool-headers at 2026-07-28: 1/12 checks pass; failed sep-2243-x-mcp-header-not-empty, sep-2243-x-mcp-header-primitive-only, sep-2243-x-mcp-header-primitive-only, sep-2243-x-mcp-header-primitive-only, sep-2243-x-mcp-header-primitive-only, sep-2243-x-mcp-header-unique, sep-2243-x-mcp-header-unique, sep-2243-x-mcp-header-charset, sep-2243-x-mcp-header-charset, sep-2243-x-mcp-header-charset, sep-2243-x-mcp-header-charset |
| [conformance/http-standard-headers](../probe/conformance/summary/openclaw@2026.12.17.json) | default | http | `2026-07-28` | 2026.12.17 | Linux | conformance http-standard-headers at 2026-07-28: 9/9 checks pass |
| **tasks** | | | | | | |
| [tasks.working_then_completed](../probe/runs/openclaw@2026.12.17/default/both-http/tasks.working_then_completed/record.json) | default | http | `2026-07-28` | 2026.12.17 | Linux | not declared; client sent no tasks method; the server answered the call without a task |
| [tasks.working_then_completed](../probe/runs/openclaw@2026.12.17/default/both-stdio/tasks.working_then_completed/record.json) | default | stdio | `2025-11-25` | 2026.12.17 | Linux | not declared; client sent no tasks method; the server answered the call without a task |
| [tasks.working_then_completed](../probe/runs/openclaw@2026.12.17/apps-enabled/both-http/tasks.working_then_completed/record.json) | apps-enabled (setting) | http | `2026-07-28` | 2026.12.17 | Linux | not declared; client sent no tasks method; the server answered the call without a task |
| [tasks.working_then_completed](../probe/runs/openclaw@2026.12.17/apps-enabled/both-stdio/tasks.working_then_completed/record.json) | apps-enabled (setting) | stdio | `2025-11-25` | 2026.12.17 | Linux | not declared; client sent no tasks method; the server answered the call without a task |
| [tasks.working_then_completed](../probe/runs/openclaw@2026.12.17/tool-search-off/both-http/tasks.working_then_completed/record.json) | tool-search-off (setting) | http | `2026-07-28` | 2026.12.17 | Linux | not declared; client sent no tasks method; the server answered the call without a task |
| [tasks.working_then_completed](../probe/runs/openclaw@2026.12.17/tool-search-off/both-stdio/tasks.working_then_completed/record.json) | tool-search-off (setting) | stdio | `2025-11-25` | 2026.12.17 | Linux | not declared; client sent no tasks method; the server answered the call without a task |
| **tools** | | | | | | |
| [conformance/tools_call](../probe/conformance/summary/openclaw@2026.12.17.json) | default | http | `2025-06-18` | 2026.12.17 | Linux | conformance tools_call at 2025-06-18: 1/1 checks pass |
| [conformance/tools_call](../probe/conformance/summary/openclaw@2026.12.17.json) | default | http | `2025-11-25` | 2026.12.17 | Linux | conformance tools_call at 2025-11-25: 1/1 checks pass |
| [conformance/tools_call](../probe/conformance/summary/openclaw@2026.12.17.json) | default | http | `2026-07-28` | 2026.12.17 | Linux | conformance tools_call at 2026-07-28: 1/1 checks pass |
| **tools.result._meta** | | | | | | |
| [meta_only](../probe/runs/openclaw@2026.12.17/default/both-http/tools.result.meta_only/record.json) | default | http | `2026-07-28` | 2026.12.17 | Linux | […] content only (1x, as text, _meta did not reach the model) |
| [meta_only](../probe/runs/openclaw@2026.12.17/default/both-stdio/tools.result.meta_only/record.json) | default | stdio | `2025-11-25` | 2026.12.17 | Linux | […] content only (1x, as text, _meta did not reach the model) |
| [meta_only](../probe/runs/openclaw@2026.12.17/apps-enabled/both-http/tools.result.meta_only/record.json) | apps-enabled (setting) | http | `2026-07-28` | 2026.12.17 | Linux | […] content only (1x, as text, _meta did not reach the model) |
| [meta_only](../probe/runs/openclaw@2026.12.17/apps-enabled/both-stdio/tools.result.meta_only/record.json) | apps-enabled (setting) | stdio | `2025-11-25` | 2026.12.17 | Linux | […] content only (1x, as text, _meta did not reach the model) |
| [meta_only](../probe/runs/openclaw@2026.12.17/tool-search-off/both-http/tools.result.meta_only/record.json) | tool-search-off (setting) | http | `2026-07-28` | 2026.12.17 | Linux | […] content only (1x, as text, _meta did not reach the model) |
| [meta_only](../probe/runs/openclaw@2026.12.17/tool-search-off/both-stdio/tools.result.meta_only/record.json) | tool-search-off (setting) | stdio | `2025-11-25` | 2026.12.17 | Linux | […] content only (1x, as text, _meta did not reach the model) |
| [with_meta](../probe/runs/openclaw@2026.12.17/default/both-http/tools.result.with_meta/record.json) | default | http | `2026-07-28` | 2026.12.17 | Linux | […] and {…} (content 1x, structuredContent 1x, as text, _meta did not reach the model) |
| [with_meta](../probe/runs/openclaw@2026.12.17/default/both-stdio/tools.result.with_meta/record.json) | default | stdio | `2025-11-25` | 2026.12.17 | Linux | […] and {…} (content 1x, structuredContent 1x, as text, _meta did not reach the model) |
| [with_meta](../probe/runs/openclaw@2026.12.17/apps-enabled/both-http/tools.result.with_meta/record.json) | apps-enabled (setting) | http | `2026-07-28` | 2026.12.17 | Linux | […] and {…} (content 1x, structuredContent 1x, as text, _meta did not reach the model) |
| [with_meta](../probe/runs/openclaw@2026.12.17/apps-enabled/both-stdio/tools.result.with_meta/record.json) | apps-enabled (setting) | stdio | `2025-11-25` | 2026.12.17 | Linux | […] and {…} (content 1x, structuredContent 1x, as text, _meta did not reach the model) |
| [with_meta](../probe/runs/openclaw@2026.12.17/tool-search-off/both-http/tools.result.with_meta/record.json) | tool-search-off (setting) | http | `2026-07-28` | 2026.12.17 | Linux | […] and {…} (content 1x, structuredContent 1x, as text, _meta did not reach the model) |
| [with_meta](../probe/runs/openclaw@2026.12.17/tool-search-off/both-stdio/tools.result.with_meta/record.json) | tool-search-off (setting) | stdio | `2025-11-25` | 2026.12.17 | Linux | […] and {…} (content 1x, structuredContent 1x, as text, _meta did not reach the model) |
| **tools.result.audience** | | | | | | |
| [audience_user](../probe/runs/openclaw@2026.12.17/default/both-http/tools.result.audience_user/record.json) | default | http | `2026-07-28` | 2026.12.17 | Linux | […] and {…} (content 1x, structuredContent 1x, as text); user-only block reached the model |
| [audience_user](../probe/runs/openclaw@2026.12.17/default/both-stdio/tools.result.audience_user/record.json) | default | stdio | `2025-11-25` | 2026.12.17 | Linux | […] and {…} (content 1x, structuredContent 1x, as text); user-only block reached the model |
| [audience_user](../probe/runs/openclaw@2026.12.17/apps-enabled/both-http/tools.result.audience_user/record.json) | apps-enabled (setting) | http | `2026-07-28` | 2026.12.17 | Linux | […] and {…} (content 1x, structuredContent 1x, as text); user-only block reached the model |
| [audience_user](../probe/runs/openclaw@2026.12.17/apps-enabled/both-stdio/tools.result.audience_user/record.json) | apps-enabled (setting) | stdio | `2025-11-25` | 2026.12.17 | Linux | […] and {…} (content 1x, structuredContent 1x, as text); user-only block reached the model |
| [audience_user](../probe/runs/openclaw@2026.12.17/tool-search-off/both-http/tools.result.audience_user/record.json) | tool-search-off (setting) | http | `2026-07-28` | 2026.12.17 | Linux | […] and {…} (content 1x, structuredContent 1x, as text); user-only block reached the model |
| [audience_user](../probe/runs/openclaw@2026.12.17/tool-search-off/both-stdio/tools.result.audience_user/record.json) | tool-search-off (setting) | stdio | `2025-11-25` | 2026.12.17 | Linux | […] and {…} (content 1x, structuredContent 1x, as text); user-only block reached the model |
| **tools.result.content** | | | | | | |
| [empty_object](../probe/runs/openclaw@2026.12.17/default/both-http/tools.result.empty_object/record.json) | default | http | `2026-07-28` | 2026.12.17 | Linux | "…" client error text, no fixture field: "{\"status\":\"error\",\"tool\":\"probe__probe_empty_object\",\"error\":\"External content b" |
| [empty_object](../probe/runs/openclaw@2026.12.17/default/both-stdio/tools.result.empty_object/record.json) | default | stdio | `2025-11-25` | 2026.12.17 | Linux | "…" no marker reached the model; payload: "MCP tool completed without returning content." |
| [empty_object](../probe/runs/openclaw@2026.12.17/apps-enabled/both-http/tools.result.empty_object/record.json) | apps-enabled (setting) | http | `2026-07-28` | 2026.12.17 | Linux | "…" client error text, no fixture field: "{\"status\":\"error\",\"tool\":\"probe__probe_empty_object\",\"error\":\"External content b" |
| [empty_object](../probe/runs/openclaw@2026.12.17/apps-enabled/both-stdio/tools.result.empty_object/record.json) | apps-enabled (setting) | stdio | `2025-11-25` | 2026.12.17 | Linux | "…" no marker reached the model; payload: "MCP tool completed without returning content." |
| [empty_object](../probe/runs/openclaw@2026.12.17/tool-search-off/both-http/tools.result.empty_object/record.json) | tool-search-off (setting) | http | `2026-07-28` | 2026.12.17 | Linux | "…" client error text, no fixture field: "{\"status\":\"error\",\"tool\":\"probe__probe_empty_object\",\"error\":\"External content b" |
| [empty_object](../probe/runs/openclaw@2026.12.17/tool-search-off/both-stdio/tools.result.empty_object/record.json) | tool-search-off (setting) | stdio | `2025-11-25` | 2026.12.17 | Linux | "…" no marker reached the model; payload: "MCP tool completed without returning content." |
| [large](../probe/runs/openclaw@2026.12.17/default/both-http/tools.result.large/record.json) | default | http | `2026-07-28` | 2026.12.17 | Linux | […] and {…} (content 1x, structuredContent 1x, as text); large result cut in the middle: 32000 bytes reached the model (the fixture's content text is 40996 bytes, structuredContent is 58543 bytes) |
| [large](../probe/runs/openclaw@2026.12.17/default/both-stdio/tools.result.large/record.json) | default | stdio | `2025-11-25` | 2026.12.17 | Linux | […] and {…} (content 1x, structuredContent 1x, as text); large result cut in the middle: 32000 bytes reached the model (the fixture's content text is 40996 bytes, structuredContent is 58543 bytes) |
| [large](../probe/runs/openclaw@2026.12.17/apps-enabled/both-http/tools.result.large/record.json) | apps-enabled (setting) | http | `2026-07-28` | 2026.12.17 | Linux | […] and {…} (content 1x, structuredContent 1x, as text); large result cut in the middle: 32000 bytes reached the model (the fixture's content text is 40996 bytes, structuredContent is 58543 bytes) |
| [large](../probe/runs/openclaw@2026.12.17/apps-enabled/both-stdio/tools.result.large/record.json) | apps-enabled (setting) | stdio | `2025-11-25` | 2026.12.17 | Linux | […] and {…} (content 1x, structuredContent 1x, as text); large result cut in the middle: 32000 bytes reached the model (the fixture's content text is 40996 bytes, structuredContent is 58543 bytes) |
| [large](../probe/runs/openclaw@2026.12.17/tool-search-off/both-http/tools.result.large/record.json) | tool-search-off (setting) | http | `2026-07-28` | 2026.12.17 | Linux | […] and {…} (content 1x, structuredContent 1x, as text); large result cut in the middle: 32000 bytes reached the model (the fixture's content text is 40996 bytes, structuredContent is 58543 bytes) |
| [large](../probe/runs/openclaw@2026.12.17/tool-search-off/both-stdio/tools.result.large/record.json) | tool-search-off (setting) | stdio | `2025-11-25` | 2026.12.17 | Linux | […] and {…} (content 1x, structuredContent 1x, as text); large result cut in the middle: 32000 bytes reached the model (the fixture's content text is 40996 bytes, structuredContent is 58543 bytes) |
| [no_content_key](../probe/runs/openclaw@2026.12.17/default/both-http/tools.result.no_content_key/record.json) | default | http | `2026-07-28` | 2026.12.17 | Linux | "…" client error text, no fixture field: "{\"status\":\"error\",\"tool\":\"probe__probe_no_content_key\",\"error\":\"External content" |
| [no_content_key](../probe/runs/openclaw@2026.12.17/default/both-stdio/tools.result.no_content_key/record.json) | default | stdio | `2025-11-25` | 2026.12.17 | Linux | {…} structuredContent only (1x, as json) |
| [no_content_key](../probe/runs/openclaw@2026.12.17/apps-enabled/both-http/tools.result.no_content_key/record.json) | apps-enabled (setting) | http | `2026-07-28` | 2026.12.17 | Linux | "…" client error text, no fixture field: "{\"status\":\"error\",\"tool\":\"probe__probe_no_content_key\",\"error\":\"External content" |
| [no_content_key](../probe/runs/openclaw@2026.12.17/apps-enabled/both-stdio/tools.result.no_content_key/record.json) | apps-enabled (setting) | stdio | `2025-11-25` | 2026.12.17 | Linux | {…} structuredContent only (1x, as json) |
| [no_content_key](../probe/runs/openclaw@2026.12.17/tool-search-off/both-http/tools.result.no_content_key/record.json) | tool-search-off (setting) | http | `2026-07-28` | 2026.12.17 | Linux | "…" client error text, no fixture field: "{\"status\":\"error\",\"tool\":\"probe__probe_no_content_key\",\"error\":\"External content" |
| [no_content_key](../probe/runs/openclaw@2026.12.17/tool-search-off/both-stdio/tools.result.no_content_key/record.json) | tool-search-off (setting) | stdio | `2025-11-25` | 2026.12.17 | Linux | {…} structuredContent only (1x, as json) |
| **tools.result.isError** | | | | | | |
| [is_error](../probe/runs/openclaw@2026.12.17/default/both-http/tools.result.is_error/record.json) | default | http | `2026-07-28` | 2026.12.17 | Linux | […] and {…} (content 1x, structuredContent 1x, as text) |
| [is_error](../probe/runs/openclaw@2026.12.17/default/both-stdio/tools.result.is_error/record.json) | default | stdio | `2025-11-25` | 2026.12.17 | Linux | […] and {…} (content 1x, structuredContent 1x, as text) |
| [is_error](../probe/runs/openclaw@2026.12.17/apps-enabled/both-http/tools.result.is_error/record.json) | apps-enabled (setting) | http | `2026-07-28` | 2026.12.17 | Linux | […] and {…} (content 1x, structuredContent 1x, as text) |
| [is_error](../probe/runs/openclaw@2026.12.17/apps-enabled/both-stdio/tools.result.is_error/record.json) | apps-enabled (setting) | stdio | `2025-11-25` | 2026.12.17 | Linux | […] and {…} (content 1x, structuredContent 1x, as text) |
| [is_error](../probe/runs/openclaw@2026.12.17/tool-search-off/both-http/tools.result.is_error/record.json) | tool-search-off (setting) | http | `2026-07-28` | 2026.12.17 | Linux | […] and {…} (content 1x, structuredContent 1x, as text) |
| [is_error](../probe/runs/openclaw@2026.12.17/tool-search-off/both-stdio/tools.result.is_error/record.json) | tool-search-off (setting) | stdio | `2025-11-25` | 2026.12.17 | Linux | […] and {…} (content 1x, structuredContent 1x, as text) |
| **tools.result.media** | | | | | | |
| [with_image](../probe/runs/openclaw@2026.12.17/default/both-http/tools.result.with_image/record.json) | default | http | `2026-07-28` | 2026.12.17 | Linux | […] and {…} (content 1x, structuredContent 1x, as text); image reached the model as an image part |
| [with_image](../probe/runs/openclaw@2026.12.17/default/both-stdio/tools.result.with_image/record.json) | default | stdio | `2025-11-25` | 2026.12.17 | Linux | […] and {…} (content 1x, structuredContent 1x, as text); image reached the model as an image part |
| [with_image](../probe/runs/openclaw@2026.12.17/apps-enabled/both-http/tools.result.with_image/record.json) | apps-enabled (setting) | http | `2026-07-28` | 2026.12.17 | Linux | […] and {…} (content 1x, structuredContent 1x, as text); image reached the model as an image part |
| [with_image](../probe/runs/openclaw@2026.12.17/apps-enabled/both-stdio/tools.result.with_image/record.json) | apps-enabled (setting) | stdio | `2025-11-25` | 2026.12.17 | Linux | […] and {…} (content 1x, structuredContent 1x, as text); image reached the model as an image part |
| [with_image](../probe/runs/openclaw@2026.12.17/tool-search-off/both-http/tools.result.with_image/record.json) | tool-search-off (setting) | http | `2026-07-28` | 2026.12.17 | Linux | […] and {…} (content 1x, structuredContent 1x, as text); image reached the model as an image part |
| [with_image](../probe/runs/openclaw@2026.12.17/tool-search-off/both-stdio/tools.result.with_image/record.json) | tool-search-off (setting) | stdio | `2025-11-25` | 2026.12.17 | Linux | […] and {…} (content 1x, structuredContent 1x, as text); image reached the model as an image part |
| **tools.result.outputSchema** | | | | | | |
| [schema_match](../probe/runs/openclaw@2026.12.17/default/both-http/tools.result.schema_match/record.json) | default | http | `2026-07-28` | 2026.12.17 | Linux | […] and {…} (content 1x, structuredContent 1x, as text) |
| [schema_match](../probe/runs/openclaw@2026.12.17/default/both-stdio/tools.result.schema_match/record.json) | default | stdio | `2025-11-25` | 2026.12.17 | Linux | […] and {…} (content 1x, structuredContent 1x, as text) |
| [schema_match](../probe/runs/openclaw@2026.12.17/apps-enabled/both-http/tools.result.schema_match/record.json) | apps-enabled (setting) | http | `2026-07-28` | 2026.12.17 | Linux | […] and {…} (content 1x, structuredContent 1x, as text) |
| [schema_match](../probe/runs/openclaw@2026.12.17/apps-enabled/both-stdio/tools.result.schema_match/record.json) | apps-enabled (setting) | stdio | `2025-11-25` | 2026.12.17 | Linux | […] and {…} (content 1x, structuredContent 1x, as text) |
| [schema_match](../probe/runs/openclaw@2026.12.17/tool-search-off/both-http/tools.result.schema_match/record.json) | tool-search-off (setting) | http | `2026-07-28` | 2026.12.17 | Linux | […] and {…} (content 1x, structuredContent 1x, as text) |
| [schema_match](../probe/runs/openclaw@2026.12.17/tool-search-off/both-stdio/tools.result.schema_match/record.json) | tool-search-off (setting) | stdio | `2025-11-25` | 2026.12.17 | Linux | […] and {…} (content 1x, structuredContent 1x, as text) |
| [schema_mismatch](../probe/runs/openclaw@2026.12.17/default/both-http/tools.result.schema_mismatch/record.json) | default | http | `2026-07-28` | 2026.12.17 | Linux | "…" client error text, no fixture field: "{\"status\":\"error\",\"tool\":\"probe__probe_schema_mismatch\",\"error\":\"External conten" |
| [schema_mismatch](../probe/runs/openclaw@2026.12.17/default/both-stdio/tools.result.schema_mismatch/record.json) | default | stdio | `2025-11-25` | 2026.12.17 | Linux | "…" client error text, no fixture field: "{\"status\":\"error\",\"tool\":\"probe__probe_schema_mismatch\",\"error\":\"External conten" |
| [schema_mismatch](../probe/runs/openclaw@2026.12.17/apps-enabled/both-http/tools.result.schema_mismatch/record.json) | apps-enabled (setting) | http | `2026-07-28` | 2026.12.17 | Linux | "…" client error text, no fixture field: "{\"status\":\"error\",\"tool\":\"probe__probe_schema_mismatch\",\"error\":\"External conten" |
| [schema_mismatch](../probe/runs/openclaw@2026.12.17/apps-enabled/both-stdio/tools.result.schema_mismatch/record.json) | apps-enabled (setting) | stdio | `2025-11-25` | 2026.12.17 | Linux | "…" client error text, no fixture field: "{\"status\":\"error\",\"tool\":\"probe__probe_schema_mismatch\",\"error\":\"External conten" |
| [schema_mismatch](../probe/runs/openclaw@2026.12.17/tool-search-off/both-http/tools.result.schema_mismatch/record.json) | tool-search-off (setting) | http | `2026-07-28` | 2026.12.17 | Linux | "…" client error text, no fixture field: "{\"status\":\"error\",\"tool\":\"probe__probe_schema_mismatch\",\"error\":\"External conten" |
| [schema_mismatch](../probe/runs/openclaw@2026.12.17/tool-search-off/both-stdio/tools.result.schema_mismatch/record.json) | tool-search-off (setting) | stdio | `2025-11-25` | 2026.12.17 | Linux | "…" client error text, no fixture field: "{\"status\":\"error\",\"tool\":\"probe__probe_schema_mismatch\",\"error\":\"External conten" |
| **tools.result.structuredContent** | | | | | | |
| [mirror](../probe/runs/openclaw@2026.12.17/default/both-http/tools.result.mirror/record.json) | default | http | `2026-07-28` | 2026.12.17 | Linux | payload once (as json) |
| [mirror](../probe/runs/openclaw@2026.12.17/default/both-stdio/tools.result.mirror/record.json) | default | stdio | `2025-11-25` | 2026.12.17 | Linux | payload once (as json) |
| [mirror](../probe/runs/openclaw@2026.12.17/apps-enabled/both-http/tools.result.mirror/record.json) | apps-enabled (setting) | http | `2026-07-28` | 2026.12.17 | Linux | payload once (as json) |
| [mirror](../probe/runs/openclaw@2026.12.17/apps-enabled/both-stdio/tools.result.mirror/record.json) | apps-enabled (setting) | stdio | `2025-11-25` | 2026.12.17 | Linux | payload once (as json) |
| [mirror](../probe/runs/openclaw@2026.12.17/tool-search-off/both-http/tools.result.mirror/record.json) | tool-search-off (setting) | http | `2026-07-28` | 2026.12.17 | Linux | payload once (as json) |
| [mirror](../probe/runs/openclaw@2026.12.17/tool-search-off/both-stdio/tools.result.mirror/record.json) | tool-search-off (setting) | stdio | `2025-11-25` | 2026.12.17 | Linux | payload once (as json) |
| [sc_empty](../probe/runs/openclaw@2026.12.17/default/both-http/tools.result.sc_empty/record.json) | default | http | `2026-07-28` | 2026.12.17 | Linux | […] content only (1x, as text) |
| [sc_empty](../probe/runs/openclaw@2026.12.17/default/both-stdio/tools.result.sc_empty/record.json) | default | stdio | `2025-11-25` | 2026.12.17 | Linux | […] content only (1x, as text) |
| [sc_empty](../probe/runs/openclaw@2026.12.17/apps-enabled/both-http/tools.result.sc_empty/record.json) | apps-enabled (setting) | http | `2026-07-28` | 2026.12.17 | Linux | […] content only (1x, as text) |
| [sc_empty](../probe/runs/openclaw@2026.12.17/apps-enabled/both-stdio/tools.result.sc_empty/record.json) | apps-enabled (setting) | stdio | `2025-11-25` | 2026.12.17 | Linux | […] content only (1x, as text) |
| [sc_empty](../probe/runs/openclaw@2026.12.17/tool-search-off/both-http/tools.result.sc_empty/record.json) | tool-search-off (setting) | http | `2026-07-28` | 2026.12.17 | Linux | […] content only (1x, as text) |
| [sc_empty](../probe/runs/openclaw@2026.12.17/tool-search-off/both-stdio/tools.result.sc_empty/record.json) | tool-search-off (setting) | stdio | `2025-11-25` | 2026.12.17 | Linux | […] content only (1x, as text) |
| [sc_null](../probe/runs/openclaw@2026.12.17/default/both-http/tools.result.sc_null/record.json) | default | http | `2026-07-28` | 2026.12.17 | Linux | "…" client error text, no fixture field: "{\"status\":\"error\",\"tool\":\"probe__probe_sc_null\",\"error\":\"External content below " |
| [sc_null](../probe/runs/openclaw@2026.12.17/default/both-stdio/tools.result.sc_null/record.json) | default | stdio | `2025-11-25` | 2026.12.17 | Linux | "…" client error text, no fixture field: "{\"status\":\"error\",\"tool\":\"probe__probe_sc_null\",\"error\":\"External content below " |
| [sc_null](../probe/runs/openclaw@2026.12.17/apps-enabled/both-http/tools.result.sc_null/record.json) | apps-enabled (setting) | http | `2026-07-28` | 2026.12.17 | Linux | "…" client error text, no fixture field: "{\"status\":\"error\",\"tool\":\"probe__probe_sc_null\",\"error\":\"External content below " |
| [sc_null](../probe/runs/openclaw@2026.12.17/apps-enabled/both-stdio/tools.result.sc_null/record.json) | apps-enabled (setting) | stdio | `2025-11-25` | 2026.12.17 | Linux | "…" client error text, no fixture field: "{\"status\":\"error\",\"tool\":\"probe__probe_sc_null\",\"error\":\"External content below " |
| [sc_null](../probe/runs/openclaw@2026.12.17/tool-search-off/both-http/tools.result.sc_null/record.json) | tool-search-off (setting) | http | `2026-07-28` | 2026.12.17 | Linux | "…" client error text, no fixture field: "{\"status\":\"error\",\"tool\":\"probe__probe_sc_null\",\"error\":\"External content below " |
| [sc_null](../probe/runs/openclaw@2026.12.17/tool-search-off/both-stdio/tools.result.sc_null/record.json) | tool-search-off (setting) | stdio | `2025-11-25` | 2026.12.17 | Linux | "…" client error text, no fixture field: "{\"status\":\"error\",\"tool\":\"probe__probe_sc_null\",\"error\":\"External content below " |
| [sc_string](../probe/runs/openclaw@2026.12.17/default/both-http/tools.result.sc_string/record.json) | default | http | `2026-07-28` | 2026.12.17 | Linux | "…" client error text, no fixture field: "{\"status\":\"error\",\"tool\":\"probe__probe_sc_string\",\"error\":\"External content belo" |
| [sc_string](../probe/runs/openclaw@2026.12.17/default/both-stdio/tools.result.sc_string/record.json) | default | stdio | `2025-11-25` | 2026.12.17 | Linux | "…" client error text, no fixture field: "{\"status\":\"error\",\"tool\":\"probe__probe_sc_string\",\"error\":\"External content belo" |
| [sc_string](../probe/runs/openclaw@2026.12.17/apps-enabled/both-http/tools.result.sc_string/record.json) | apps-enabled (setting) | http | `2026-07-28` | 2026.12.17 | Linux | "…" client error text, no fixture field: "{\"status\":\"error\",\"tool\":\"probe__probe_sc_string\",\"error\":\"External content belo" |
| [sc_string](../probe/runs/openclaw@2026.12.17/apps-enabled/both-stdio/tools.result.sc_string/record.json) | apps-enabled (setting) | stdio | `2025-11-25` | 2026.12.17 | Linux | "…" client error text, no fixture field: "{\"status\":\"error\",\"tool\":\"probe__probe_sc_string\",\"error\":\"External content belo" |
| [sc_string](../probe/runs/openclaw@2026.12.17/tool-search-off/both-http/tools.result.sc_string/record.json) | tool-search-off (setting) | http | `2026-07-28` | 2026.12.17 | Linux | "…" client error text, no fixture field: "{\"status\":\"error\",\"tool\":\"probe__probe_sc_string\",\"error\":\"External content belo" |
| [sc_string](../probe/runs/openclaw@2026.12.17/tool-search-off/both-stdio/tools.result.sc_string/record.json) | tool-search-off (setting) | stdio | `2025-11-25` | 2026.12.17 | Linux | "…" client error text, no fixture field: "{\"status\":\"error\",\"tool\":\"probe__probe_sc_string\",\"error\":\"External content belo" |
| [structured_only](../probe/runs/openclaw@2026.12.17/default/both-http/tools.result.structured_only/record.json) | default | http | `2026-07-28` | 2026.12.17 | Linux | {…} structuredContent only (1x, as json) |
| [structured_only](../probe/runs/openclaw@2026.12.17/default/both-stdio/tools.result.structured_only/record.json) | default | stdio | `2025-11-25` | 2026.12.17 | Linux | {…} structuredContent only (1x, as json) |
| [structured_only](../probe/runs/openclaw@2026.12.17/apps-enabled/both-http/tools.result.structured_only/record.json) | apps-enabled (setting) | http | `2026-07-28` | 2026.12.17 | Linux | {…} structuredContent only (1x, as json) |
| [structured_only](../probe/runs/openclaw@2026.12.17/apps-enabled/both-stdio/tools.result.structured_only/record.json) | apps-enabled (setting) | stdio | `2025-11-25` | 2026.12.17 | Linux | {…} structuredContent only (1x, as json) |
| [structured_only](../probe/runs/openclaw@2026.12.17/tool-search-off/both-http/tools.result.structured_only/record.json) | tool-search-off (setting) | http | `2026-07-28` | 2026.12.17 | Linux | {…} structuredContent only (1x, as json) |
| [structured_only](../probe/runs/openclaw@2026.12.17/tool-search-off/both-stdio/tools.result.structured_only/record.json) | tool-search-off (setting) | stdio | `2025-11-25` | 2026.12.17 | Linux | {…} structuredContent only (1x, as json) |
| [summary_and_data](../probe/runs/openclaw@2026.12.17/default/both-http/tools.result.summary_and_data/record.json) | default | http | `2026-07-28` | 2026.12.17 | Linux | […] and {…} (content 1x, structuredContent 1x, as text) |
| [summary_and_data](../probe/runs/openclaw@2026.12.17/default/both-stdio/tools.result.summary_and_data/record.json) | default | stdio | `2025-11-25` | 2026.12.17 | Linux | […] and {…} (content 1x, structuredContent 1x, as text) |
| [summary_and_data](../probe/runs/openclaw@2026.12.17/apps-enabled/both-http/tools.result.summary_and_data/record.json) | apps-enabled (setting) | http | `2026-07-28` | 2026.12.17 | Linux | […] and {…} (content 1x, structuredContent 1x, as text) |
| [summary_and_data](../probe/runs/openclaw@2026.12.17/apps-enabled/both-stdio/tools.result.summary_and_data/record.json) | apps-enabled (setting) | stdio | `2025-11-25` | 2026.12.17 | Linux | […] and {…} (content 1x, structuredContent 1x, as text) |
| [summary_and_data](../probe/runs/openclaw@2026.12.17/tool-search-off/both-http/tools.result.summary_and_data/record.json) | tool-search-off (setting) | http | `2026-07-28` | 2026.12.17 | Linux | […] and {…} (content 1x, structuredContent 1x, as text) |
| [summary_and_data](../probe/runs/openclaw@2026.12.17/tool-search-off/both-stdio/tools.result.summary_and_data/record.json) | tool-search-off (setting) | stdio | `2025-11-25` | 2026.12.17 | Linux | […] and {…} (content 1x, structuredContent 1x, as text) |

## Research notes

- [An OpenClaw server configured by URL alone gets SSE, not Streamable HTTP](../research/openclaw-defaults-a-url-server-to-sse.md) — *idiosyncrasy*. OpenClaw only builds a Streamable HTTP transport when the config names it explicitly. With no `type` or `transport` field the resolver falls through to SSE, the transport deprecated in 2025-03-26. Cline does the same thing for a different stated reason.
- [OpenClaw handles the expired Streamable HTTP session in its own code](../research/openclaw-recovers-expired-http-sessions-without-patching-the-sdk.md) — *nuance*. A stateful server signals an expired session with HTTP 404, and the stock SDK surfaces it as a terminal error. opencode now recovers in its own code. OpenClaw detects the same condition in its own lifecycle code, on both surfaces, and refuses to replay the failed call.
- [OpenClaw scrubs MCP tool descriptions for prompt injection, and one of its two rules does nothing](../research/openclaw-scrubs-tool-descriptions-with-three-regexes.md) — *nuance*. Server-supplied tool descriptions pass a sanitizer before reaching the model on both surfaces. It redacts two fixed phrasings of "ignore previous instructions" and truncates at 1,200 characters. Its second rule rewrites "system prompt" to itself, changing only whitespace.
- [OpenClaw gives the model resources and prompts under a fourth set of tool names](../research/openclaw-names-its-resource-tools-a-fourth-way.md) — *nuance*. OpenClaw materializes per-server `resources_list`, `resources_read`, `prompts_list` and `prompts_get` tools, so the model can read a resource. The names match neither Codex and opencode's convention nor anything in the spec.
- [A default OpenClaw install declares no client capabilities at all](../research/openclaw-declares-nothing-unless-mcp-apps-is-on.md) — *idiosyncrasy*. OpenClaw's client capabilities are elicitation and an MCP Apps UI extension, both built behind `mcp.apps.enabled`, which defaults to off. A default install sends an empty capability object. The node host declares elicitation under the same flag and nothing without it.
- [OpenClaw looks for MCP Events support under capabilities.events, a key the Final extension does not use](../research/openclaw-looks-for-events-under-the-pre-extension-key.md) — *idiosyncrasy*. OpenClaw follows OpenAI's MCP Events profile and requires capabilities.events in server/discover. SEP-3415 puts it under capabilities.extensions["io.modelcontextprotocol/events"], so OpenClaw refuses a server that follows only SEP-3415.

## Provenance

Read at `c40d6968` on 2026-12-18, from `main` of https://github.com/openclaw/openclaw.git. That commit was authored 2026-12-18.

**SDK.** Moved from @modelcontextprotocol/sdk 1.30.0 to the v2 split packages: @modelcontextprotocol/client and @modelcontextprotocol/core, both pinned to exactly 2.4.0 at every declaration site (root, ui, extensions/browser, extensions/qa-lab), and the lockfile agrees. Unpatched: patches/ holds 14 patches and pnpm-workspace.yaml patchedDependencies lists 14 packages, none of them an @modelcontextprotocol package, and there is no override. The agent bundle builds a streamable-http Client with versionNegotiation mode 'auto', so it sends server/discover at 2026-07-28 and falls back to initialize. Stdio and SSE servers, the node host, the browser extension and qa-lab stay on mode 'legacy', where the revision is the SDK's: client 2.4.0 pins LATEST_PROTOCOL_VERSION at 2025-11-25. @modelcontextprotocol/sdk 1.32.2 is still a root dependency, used for v1 result schemas the plugin SDK keeps for one release window. Where opencode patched the SDK for expired-session recovery, OpenClaw wraps the SDK HTTP transports, replaces the stdio transport with its own, and handles expiry in its own lifecycle code.

Paths read:

- `src/agents/agent-bundle-mcp-runtime.ts`
- `src/agents/agent-bundle-mcp-materialize.ts`
- `src/agents/agent-bundle-mcp-catalog-projection.ts`
- `src/agents/mcp-metadata.ts`
- `src/agents/mcp-client-lifecycle.ts`
- `src/agents/mcp-client-elicitation.runtime.ts`
- `src/agents/mcp-transport.ts`
- `src/agents/mcp-transport-config.ts`
- `src/agents/mcp-http-transport.ts`
- `src/agents/mcp-stdio-transport.ts`
- `src/agents/mcp-oauth-provider.ts`
- `src/agents/native-mcp-runtime-client.ts`
- `src/agents/mcp-event-request.ts`
- `src/config/mcp-config-normalize.ts`
- `src/config/zod-schema.mcp-server.ts`
- `src/node-host/mcp.ts`
- `src/node-host/mcp-elicitation.ts`
- `src/node-host/runtime.ts`
- `package.json`
- `pnpm-lock.yaml`
- `pnpm-workspace.yaml`

Source is not vendored. To reproduce any claim above, check out that commit in the client's repository.

---

Generated from `data/clients.json`, `data/verified/openclaw.json` by `scripts/build-cards.js`. Edit the registry, rerun the probe or the ingest, not this file.
