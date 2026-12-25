# fx (native engine)

Coding agent CLI from Vercel Labs, one native Zig binary. Its MCP client is hand-written in Zig with no SDK, and one engine serves the terminal app, `fx ask` and ACP editors. It sends `server/discover` at 2026-07-28 first and falls back to the `initialize` handshake. It consumes tools and elicitation. Resources, prompts and HTTP+SSE were removed in 0.0.15.

## At a glance

| | |
|---|---|
| Registry id | `fx` |
| Vendor | Vercel Labs |
| Kind | host. A shipped application. A capability row is what it declares and implements. |
| Category | cli |
| Platforms | macos, linux |
| Licence | Apache-2.0 |
| Source | <https://github.com/vercel-labs/fx> |
| Home | <https://fx.sh> |
| Wire names | `fx` |
| SDK | `none` · unpatched |
| Prefers | `2026-07-28` |
| Speaks | `2025-03-26`, `2025-06-18`, `2025-11-25`, `2026-07-28` |
| Rows describe | `2026-07-28`. What differs on `2025-11-25` is listed under "On 2025-11-25" below |
| Source last updated | 2026-12-25 |
| Last read | 2026-12-25 |
| Probed | `0.0.16`, `0.0.21` (see below) |

## Capabilities

| Capability | Status | Known by | At |
|---|---|---|---|
| **Transports** |  |  |  |
| &nbsp;&nbsp;↳ stdio | ● full | read | `2026-07-28` |
| &nbsp;&nbsp;↳ sse | ○ unsupported | read | `2026-07-28` |
| &nbsp;&nbsp;↳ streamableHttp | ● full | read | `2026-07-28` |
| **Authentication** |  |  |  |
| &nbsp;&nbsp;↳ oauth | ● full | read | `2026-07-28` |
| &nbsp;&nbsp;↳ header | ● full | read | `2026-07-28` |
| **Tools** | ● full | read | `2026-07-28` |
| &nbsp;&nbsp;↳ listChanged | ● full | read | `2026-07-28` |
| &nbsp;&nbsp;↳ result | ● full | read | `2026-07-28` |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ content | ● full | read ⇧ | `2026-07-28` |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ structuredContent | ● full | read ⇧ | `2026-07-28` |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ outputSchema | ○ unsupported | read ⇧ | `2026-07-28` |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ audience | ○ unsupported | read ⇧ | `2026-07-28` |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ isError | ● full | read ⇧ | `2026-07-28` |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ media | ◐ partial | read ⇧ | `2026-07-28` |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ _meta | ○ unsupported | read ⇧ | `2026-07-28` |
| **Resources** | ○ unsupported | read | `2026-07-28` |
| &nbsp;&nbsp;↳ listChanged | ○ unsupported | read | `2026-07-28` |
| &nbsp;&nbsp;↳ subscribe | ○ unsupported | read | `2026-07-28` |
| **Prompts** | ○ unsupported | read | `2026-07-28` |
| &nbsp;&nbsp;↳ listChanged | ○ unsupported | read | `2026-07-28` |
| **Completions** | ○ unsupported | read | `2026-07-28` |
| **Sampling** | ○ unsupported | read | `2025-11-25`, `2026-07-28` |
| **Elicitation** | ● full | read | `2026-07-28` |
| &nbsp;&nbsp;↳ form | ● full | read | `2026-07-28` |
| &nbsp;&nbsp;↳ url | ● full | read | `2025-11-25`, `2026-07-28` |
| **Roots** | ○ unsupported | read | `2025-11-25`, `2026-07-28` |
| &nbsp;&nbsp;↳ listChanged | ○ unsupported | read | `2026-07-28` |
| **Logging** | ○ unsupported | read | `2026-07-28` |
| **Instructions** | ● full | read | `2026-07-28` |
| **Icons** | ○ unsupported | read | `2026-07-28` |
| **JSON Schema** |  |  |  |
| **Extensions** | | | |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/ui | ○ unsupported | read | `2026-07-28` |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/tasks | ○ unsupported | read | `2026-07-28` |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/skills | ○ unsupported | read | `2026-07-28` |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/events | ○ unsupported | read | `2026-07-28` |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ poll | ○ unsupported | read ⇧ | `2026-07-28` |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ push | ○ unsupported | read ⇧ | `2026-07-28` |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ webhook | ○ unsupported | read ⇧ | `2026-07-28` |
| **Beyond the spec** |  |  |  |
| &nbsp;&nbsp;↳ modelInitiatedResourceRead | ○ unsupported | read | `2026-07-28` |
| &nbsp;&nbsp;↳ deferredToolLoading | ● full | read, verified | `2026-07-28` |
| &nbsp;&nbsp;↳ lazyServerStart | ● full | read | `2026-07-28` |
| &nbsp;&nbsp;↳ standardRequestHeaders | ● full | read | `2026-07-28` |
| &nbsp;&nbsp;↳ cacheableResult | ● full | read | `2026-07-28` |
| &nbsp;&nbsp;↳ progressNotifications | ● full | read | `2026-07-28` |
| &nbsp;&nbsp;↳ shellToolCalls | ● full | read | `2026-07-28` |

`●` full  `◐` partial  `◇` opt-in  `○` unsupported  `·` untested  `—` not recorded  `⇧` rests on the parent capability's evidence

Not recorded means nobody has looked, which is not the same claim as unsupported. Under tools.result, full means the field reaches the model on the default conversational path, partial means it does under a condition the notes name, and unsupported means it never does.

## On 2025-11-25

When a server's newest revision is `2025-11-25`, fx (native engine) negotiates it and these rows differ from the table above. Every other row holds on `2025-11-25` too.

| Capability | Status | Known by | At |
|---|---|---|---|
| **Transports** |  |  |  |
| &nbsp;&nbsp;↳ streamableHttp | ● full | read | `2025-11-25` |
| **Beyond the spec** |  |  |  |
| &nbsp;&nbsp;↳ sessionRecovery | ● full | read | `2025-11-25` |
| &nbsp;&nbsp;↳ standardRequestHeaders | ○ unsupported | read | `2025-11-25` |

- **transports.streamableHttp** — After the initialize fallback, requests carry Mcp-Session-Id and the agreed MCP-Protocol-Version. A listening GET is opened, a broken stream is resumed with GET and Last-Event-ID up to twice, a cancel is a notifications/cancelled POST, and the session is ended with DELETE.
- **bonusFeatures.sessionRecovery** — A 404 for the current session starts a new session with initialize. A 404 without a session id is a plain failure.
- **bonusFeatures.standardRequestHeaders** — A 2025 session sends Accept, MCP-Protocol-Version, Mcp-Session-Id and Last-Event-ID only.

## How tool deferral works

While deferral is on. More than one value means it changes with the model, a setting, the product or the size of the catalog.

| | |
|---|---|
| Model sees first | servers, tool names |
| Starts | always |
| Search run by | client |
| Found tool called | through a call tool |

## What the table flattens

- **transports.stdio** — One process per server in its own process group, one JSON-RPC message per line. The child gets HOME, LOGNAME, PATH, SHELL, TERM and USER from fx plus the entry's env, and nothing else of fx's environment. stderr lines go to the debug log. Each new process is probed again.
- **transports.sse** — An entry with "type": "sse" is parsed and then held back with "HTTP+SSE servers are not supported". The changelog lists the removal under 0.0.15.
- **transports.streamableHttp** — POST with a JSON or SSE answer. On a 2026-07-28 server every request carries MCP-Protocol-Version, Mcp-Method and, for a call, Mcp-Name. A broken stream is re-issued with a new id and a cancel closes the stream. Redirects are not followed. The 2025 session behaviour is under byProtocolVersion.
- **authentication.oauth** — Discovery reads the WWW-Authenticate challenge, then RFC 9728 resource metadata, then authorization server metadata with OpenID Connect discovery as a fallback. The server must list S256. Registration tries a configured oauth.client_id, then a client ID metadata document when the server supports them, then Dynamic Client Registration as a native public client named fx. For Slack's MCP server at https://mcp.slack.com, an entry with no oauth.client_id signs in as fx's own Slack app, with that app's scopes and callback port 3118 unless the entry sets its own. Since v0.0.21 an HTTP entry that sets no oauth.client_metadata_url uses fx's document at https://fx.sh/oauth/client-metadata.json, so a default install registers dynamically only where the server does not support such documents. Through v0.0.20 fx named no document of its own and registered dynamically. The redirect is a loopback listener on 127.0.0.1. A 403 insufficient_scope challenge starts a step-up sign-in. A missing iss is refused when the server advertised it. Sign-out revokes the token.
- **authentication.header** — headers, header_env and bearer_token_env on an HTTP entry. An entry that names an unset variable, or a value a header cannot carry, is held back with the reason.
- **tools** — tools/list follows nextCursor for up to 100 pages and restarts once on an invalid cursor. A tool with no name, an inputSchema that is not an object, a repeated name or, over HTTP, an invalid x-mcp-header annotation is dropped and counted. MCP tools are not in the model's tool list: the model finds, opens and runs them through the toolbox tool, under the name mcp_<server>_<tool>. Since v0.0.21 a tool keeps that name only when the server and tool names use only letters, digits, - and _, the name fits in 64 bytes, and no built-in tool or overlapping server name could share it. Any other tool is called by the start of that name, _ and 16 hex digits of the SHA-256 of its identity. A server an ACP editor supplies is sent every turn unless the editor sets _meta.fx.alwaysLoaded to false.
- **tools.listChanged** — On 2026-07-28 fx opens subscriptions/listen asking for toolsListChanged only. On a 2025 server it takes notifications/tools/list_changed. Either marks the list stale and it is listed again at the next need. A positive ttlMs on a 2026 list also expires it.
- **tools.result** — The whole result goes to the model as one JSON string inside an envelope: {"server", "tool", "result": {content, structuredContent, isError}}. Since #2830, a non-error result that fits the tool result cap drops each content text item (without annotations or _meta) that is the same JSON as structuredContent; nothing else compares the two fields. Through v0.0.20 an envelope over 16 KiB is stored, and the model gets a 4 KiB preview of its start with a handle for read_tool_result. Since v0.0.21 (#5853, #5942) a saved session keeps every result, an envelope over 16 KiB (or a lower max_tool_result_bytes) reaches the model as a preview of its start and end with a handle, and a --no-save run gets the same preview without one.
- **tools.result.content** — Text blocks stay as block objects in the envelope, with their annotations and _meta. A result with no content key, or a content that is not an array, is invalid and the model gets a failure text. An empty array is sent as "content":[] with no placeholder.
- **tools.result.structuredContent** — A JSON value in the envelope next to content, unvalidated, non-object values included. Content comes first in the envelope. Through v0.0.20 a stored result's 4 KiB preview keeps only the start, so a text mirror longer than that leaves no structuredContent in the preview; since v0.0.21 (#5853) the preview keeps the start and end, so the tail of structuredContent shows and the middle is cut.
- **tools.result.outputSchema** — Stored and hashed into the tool's definition digest, never checked against structuredContent. A tool whose outputSchema is not an object, or names a dialect other than 2020-12 or draft-07, is left out of the catalog.
- **tools.result.audience** — Checked for shape only. A block addressed to the user still reaches the model with the annotation visible in the envelope. A malformed audience fails the whole result.
- **tools.result.isError** — The same envelope, structuredContent included, returned as a tool failure.
- **tools.result.media** — Image blocks and image/ embedded blobs (png, jpeg, gif, webp) reach a vision model as image parts. Audio and other binary blocks keep their block with the data removed and a delivery note. resource_link blocks and embedded text resources stay in the envelope as JSON. In a saved session, a tool result that carries images reaches the model with the line 'Saved images: <handle>. Use read_tool_result with this handle to load them again.' ahead of the envelope (v0.0.20 and later).
- **tools.result._meta** — Result-level _meta is dropped where the answer is read. Block-level _meta stays in the envelope text. Tool-level _meta is only hashed, so _meta.ui.visibility has no effect.
- **resources** — The engine sends five kinds of request: server/discover, initialize, tools/list, tools/call and subscriptions/listen. The changelog lists the removal of resources and the resource command under 0.0.15.
- **resources.listChanged** — The listen filter asks for toolsListChanged only, and a resources/list_changed notice has nothing to refresh.
- **resources.subscribe** — No resources/subscribe request, and the listen filter never names resourceSubscriptions.
- **prompts** — No prompts/list or prompts/get request. Removed with resources in 0.0.15.
- **prompts.listChanged** — The listen filter asks for toolsListChanged only.
- **completions** — No completion/complete request.
- **sampling** — Never declared. A 2026 input_required round that asks for sampling ends the call as unsupported input. A 2025 sampling/createMessage request gets -32601.
- **elicitation** — Declared per surface. The terminal app declares form and url. fx ask declares both only when the output mode is a terminal and stdin and stderr are TTYs, and nothing otherwise. An ACP session declares the modes the editor declared and forwards the questions to it. On 2026-07-28 the questions arrive as input_required rounds on tools/call, on 2025 as elicitation/create requests.
- **elicitation.form** — A flat object of string, number, integer, boolean, single-select and multi-select properties, at most 32. The answer is checked against the schema before it is sent. A form the client cannot read gets -32602 on 2025 and ends the call as malformed on 2026. fx refuses a server's form when a field's name or title names a secret, such as a password, token, API key or card number, and tells the user that it never takes a secret in a form.
- **elicitation.url** — Only HTTPS URLs, or HTTP to a loopback host. fx asks before opening the link and flags a Punycode or non-ASCII host. On 2025 it waits for notifications/elicitation/complete and handles the -32042 error that lists required URL elicitations.
- **roots** — Never declared. A 2026 round that asks for roots ends the call as unsupported input, and a 2025 roots/list request gets -32601.
- **roots.listChanged** — Nothing sends notifications/roots/list_changed.
- **logging** — No logging/setLevel, and the per-request _meta carries no logLevel key. The notification handler has no branch for notifications/message, so one is dropped. A stdio server's stderr goes to the debug log, which is a separate channel.
- **instructions** — Kept from the last discover or initialize result. They reach the model with a tool's schema when the toolbox opens or runs that server's tool, cut at the mcp_server_instructions_bytes limit. They are not in the system prompt.
- **icons** — A tool's icons are validated, stored and hashed into the definition digest. Nothing renders them.
- **jsonSchema** — A tool schema that names any other $schema is rejected and the tool is left out. Elicitation forms accept only a flat object of primitive properties. How much of a tool's inputSchema is checked before a call was not read.
- **extensions.io.modelcontextprotocol/ui** — The declared capability object holds elicitation or nothing. No file under src/ names ui:// or resourceUri, and a tool marked app-only stays available to the model.
- **extensions.io.modelcontextprotocol/tasks** — No tasks request. A result whose resultType is anything but complete or input_required, "task" included, is read as unrecognized and treated as invalid.
- **extensions.io.modelcontextprotocol/skills** — Not declared and not implemented. The engine sends only server/discover, initialize, tools/list, tools/call and subscriptions/listen, and has had no resources/read since 0.0.15. fx's own skills load from SKILL.md files on disk.
- **extensions.io.modelcontextprotocol/events** — Not declared and not implemented. No events/* request is written and no notifications/events/* handler exists.
- **bonusFeatures.modelInitiatedResourceRead** — fx reads no resources at all.
- **bonusFeatures.deferredToolLoading** — MCP servers are listed in a toolbox menu and their tools stay out of the tool list, so every request sends the same tools. The toolbox tool searches, opens and runs them. Since v0.0.21 a server's line in the menu also carries its tool count and the first tool names, up to 100 bytes of them and fewer when the menu is over its size limit, when fx holds its list, in memory or saved from its last list. Up to 0.0.16, capability_search and mcp_select_tool did this job.
- **bonusFeatures.lazyServerStart** — Each server starts when something first needs its tool list or calls it. Through v0.0.20 the terminal app asks for every server's list in the background at launch. Since v0.0.21 a launch of the terminal app starts no server: the first prompt or /mcp command starts in the background each server whose tool names fx holds none of, in memory or saved from its last list, and a server with saved names starts when something needs it. A stdio server that stays idle for the idle limit, 10 minutes, is stopped and starts again at the next need. An HTTP server is kept until a reload drops it. Since 0.0.20 a server that gave up after 8 failed starts gets one more try at each new call or tool list need. On main and not in v0.0.21, the background start skips a server that needs a login or has a sign-in in progress (04db2ab4f), and a search or tool lookup made for a caller with a limited view, such as a subagent, starts only the servers that view allows (bcd8e733c).
- **bonusFeatures.standardRequestHeaders** — On 2026-07-28 over HTTP: Mcp-Method on every request, Mcp-Name on tools/call, and Mcp-Param-* headers from a tool's x-mcp-header annotations. A tool with an invalid annotation is dropped from the list.
- **bonusFeatures.cacheableResult** — A 2026 tool list is served from cache only while every page's ttlMs holds, capped at 24 hours. A 2025 list stays fresh until it is invalidated or the process restarts.
- **bonusFeatures.progressNotifications** — Every request carries a progressToken equal to its id. Accepted progress on a call reaches the host as a progress event, which the changelog says is shown in the terminal and in fx ask.
- **bonusFeatures.shellToolCalls** — fx mcp call TOOL runs one of the session's MCP tools from a command the shell tool runs, through a Unix-socket bridge to the same engine, and prints only the tool's data. It is not a second MCP client.

## Verified by the probe

39 records from the live probe (`probe/`), client versions `0.0.16`, `0.0.21`. Each row is one run against the instrumented fixture server with the model mocked; a tool-result verdict says which fixture fields reached the model. Glyphs: `[…]` content, `{…}` structuredContent, `⟨…⟩` the whole envelope, `"…"` a placeholder. Rows whose scenario starts with `conformance/` come from the MCP conformance suite, run through the same adapter; their verdict counts the checks. A config name is followed by its kind when the two differ: `setting` is a switch the client documents, `harness` is probe-written code that uses an API the client leaves to the application. A config that turns on the client's experimental flags names them, and what it shows is experimental behaviour of the build. OS is the system the client ran on, with runs in Docker or WSL counted as Linux. The scenario link opens the record; the raw captures sit next to a probe record, and a conformance link opens the run summary. Overlay: `data/verified/fx.json`.

| Scenario | Config | Run | At | Version | OS | Verdict |
|---|---|---|---|---|---|---|
| **apps.visibility** | | | | | | |
| [app_only](../probe/runs/fx@0.0.16/default/both-stdio/tools.result.app_only/record.json) | default | stdio | `2026-07-28` | 0.0.16 | Linux | ⟨…⟩ envelope (content 1x, structuredContent 1x) |
| **elicitation.form** | | | | | | |
| [conformance/elicitation-sep1034-client-defaults](../probe/conformance/summary/fx.json) | default | http | `2025-11-25` | 0.0.16 | Linux | conformance elicitation-sep1034-client-defaults at 2025-11-25: 0/6 checks pass; failed client-elicitation-sep1034-general, client-elicitation-sep1034-string-default, client-elicitation-sep1034-integer-default, client-elicitation-sep1034-number-default, client-elicitation-sep1034-enum-default, client-elicitation-sep1034-boolean-default |
| **protocol.initializeHandshake** | | | | | | |
| [conformance/initialize](../probe/conformance/summary/fx.json) | default | http | `2025-06-18` | 0.0.16 | Linux | conformance initialize at 2025-06-18: 1/1 checks pass |
| [conformance/initialize](../probe/conformance/summary/fx.json) | default | http | `2025-11-25` | 0.0.16 | Linux | conformance initialize at 2025-11-25: 1/1 checks pass |
| **protocol.mrtr** | | | | | | |
| [conformance/sep-2322-client-request-state](../probe/conformance/summary/fx.json) | default | http | `2026-07-28` | 0.0.16 | Linux | conformance sep-2322-client-request-state at 2026-07-28: 1/4 checks pass; failed sep-2322-client-request-state-echoed, sep-2322-client-jsonrpc-id-different, sep-2322-client-no-state-omitted |
| **protocol.protocolVersionHeader** | | | | | | |
| [conformance/request-metadata](../probe/conformance/summary/fx.json) | default | http | `2026-07-28` | 0.0.16 | Linux | conformance request-metadata at 2026-07-28: 2/2 checks pass |
| **protocol.resultType** | | | | | | |
| [conformance/sep-2322-client-request-state](../probe/conformance/summary/fx.json) | default | http | `2026-07-28` | 0.0.16 | Linux | conformance sep-2322-client-request-state at 2026-07-28: 1/1 checks pass; only absence checks passed, which a client that ignores the feature also passes |
| **protocol.serverDiscover** | | | | | | |
| [conformance/request-metadata](../probe/conformance/summary/fx.json) | default | http | `2026-07-28` | 0.0.16 | Linux | conformance request-metadata at 2026-07-28: 1/1 checks pass |
| **protocol.sseResumability** | | | | | | |
| [conformance/sse-retry](../probe/conformance/summary/fx.json) | default | http | `2025-11-25` | 0.0.16 | Linux | conformance sse-retry at 2025-11-25: 3/3 checks pass |
| **protocol.standardRequestHeaders** | | | | | | |
| [conformance/http-custom-headers](../probe/conformance/summary/fx.json) | default | http | `2026-07-28` | 0.0.16 | Linux | conformance http-custom-headers at 2026-07-28: 18/18 checks pass |
| [conformance/http-invalid-tool-headers](../probe/conformance/summary/fx.json) | default | http | `2026-07-28` | 0.0.16 | Linux | conformance http-invalid-tool-headers at 2026-07-28: 12/12 checks pass |
| [conformance/http-standard-headers](../probe/conformance/summary/fx.json) | default | http | `2026-07-28` | 0.0.16 | Linux | conformance http-standard-headers at 2026-07-28: 4/4 checks pass |
| **tools** | | | | | | |
| [conformance/tools_call](../probe/conformance/summary/fx.json) | default | http | `2025-06-18` | 0.0.16 | Linux | conformance tools_call at 2025-06-18: 1/1 checks pass |
| [conformance/tools_call](../probe/conformance/summary/fx.json) | default | http | `2025-11-25` | 0.0.16 | Linux | conformance tools_call at 2025-11-25: 1/1 checks pass |
| [conformance/tools_call](../probe/conformance/summary/fx.json) | default | http | `2026-07-28` | 0.0.16 | Linux | conformance tools_call at 2026-07-28: 1/1 checks pass |
| [tools.discovery.large](../probe/runs/fx@0.0.21/default/both-http/tools.discovery.large/record.json) | default | http | `2026-07-28` | 0.0.21 | Linux | request 1: 0 of 100 extra tools declared; no trace of the others \| fixture tool called |
| [tools.discovery.large](../probe/runs/fx@0.0.21/default/both-stdio/tools.discovery.large/record.json) | default | stdio | `2026-07-28` | 0.0.21 | Linux | request 1: 0 of 100 extra tools declared; no trace of the others \| fixture tool called |
| [tools.discovery.large](../probe/runs/fx@0.0.21/saved-list/both-http/tools.discovery.large/record.json) | saved-list (setting) | http | `2026-07-28` | 0.0.21 | Linux | request 1: 0 of 100 extra tools declared; the system prompt has 6 names, 0 descriptions, 0 schemas \| fixture tool called |
| [tools.discovery.large](../probe/runs/fx@0.0.21/saved-list/both-stdio/tools.discovery.large/record.json) | saved-list (setting) | stdio | `2026-07-28` | 0.0.21 | Linux | request 1: 0 of 100 extra tools declared; the system prompt has 6 names, 0 descriptions, 0 schemas \| fixture tool called |
| [tools.discovery.small](../probe/runs/fx@0.0.21/default/both-http/tools.discovery.small/record.json) | default | http | `2026-07-28` | 0.0.21 | Linux | request 1: 0 of 8 extra tools declared; no trace of the others \| fixture tool called |
| [tools.discovery.small](../probe/runs/fx@0.0.21/default/both-stdio/tools.discovery.small/record.json) | default | stdio | `2026-07-28` | 0.0.21 | Linux | request 1: 0 of 8 extra tools declared; no trace of the others \| fixture tool called |
| [tools.discovery.small](../probe/runs/fx@0.0.21/saved-list/both-http/tools.discovery.small/record.json) | saved-list (setting) | http | `2026-07-28` | 0.0.21 | Linux | request 1: 0 of 8 extra tools declared; the system prompt has 6 names, 0 descriptions, 0 schemas \| fixture tool called |
| [tools.discovery.small](../probe/runs/fx@0.0.21/saved-list/both-stdio/tools.discovery.small/record.json) | saved-list (setting) | stdio | `2026-07-28` | 0.0.21 | Linux | request 1: 0 of 8 extra tools declared; the system prompt has 6 names, 0 descriptions, 0 schemas \| fixture tool called |
| **tools.result._meta** | | | | | | |
| [meta_only](../probe/runs/fx@0.0.16/default/both-stdio/tools.result.meta_only/record.json) | default | stdio | `2026-07-28` | 0.0.16 | Linux | ⟨…⟩ envelope (content 1x, structuredContent 0x, _meta did not reach the model) |
| [with_meta](../probe/runs/fx@0.0.16/default/both-stdio/tools.result.with_meta/record.json) | default | stdio | `2026-07-28` | 0.0.16 | Linux | ⟨…⟩ envelope (content 1x, structuredContent 1x, _meta did not reach the model) |
| **tools.result.audience** | | | | | | |
| [audience_user](../probe/runs/fx@0.0.16/default/both-stdio/tools.result.audience_user/record.json) | default | stdio | `2026-07-28` | 0.0.16 | Linux | ⟨…⟩ envelope (content 1x, structuredContent 1x); user-only block reached the model |
| **tools.result.content** | | | | | | |
| [empty_object](../probe/runs/fx@0.0.16/default/both-stdio/tools.result.empty_object/record.json) | default | stdio | `2026-07-28` | 0.0.16 | Linux | "…" no marker reached the model; payload: "[\"MCP server 'probe' ended the call: the server's answer was malformed. The tool" |
| [large](../probe/runs/fx@0.0.16/default/both-stdio/tools.result.large/record.json) | default | stdio | `2026-07-28` | 0.0.16 | Linux | ⟨…⟩ envelope (content 1x, structuredContent 0x); large result intact: 41152 bytes reached the model (the fixture's content text is 40996 bytes) |
| [no_content_key](../probe/runs/fx@0.0.16/default/both-stdio/tools.result.no_content_key/record.json) | default | stdio | `2026-07-28` | 0.0.16 | Linux | "…" no marker reached the model; payload: "[\"MCP server 'probe' ended the call: the server's answer was malformed. The tool" |
| **tools.result.isError** | | | | | | |
| [is_error](../probe/runs/fx@0.0.16/default/both-stdio/tools.result.is_error/record.json) | default | stdio | `2026-07-28` | 0.0.16 | Linux | ⟨…⟩ envelope (content 1x, structuredContent 1x) |
| **tools.result.media** | | | | | | |
| [with_image](../probe/runs/fx@0.0.16/default/both-stdio/tools.result.with_image/record.json) | default | stdio | `2026-07-28` | 0.0.16 | Linux | ⟨…⟩ envelope (content 1x, structuredContent 1x); image replaced by a notice |
| **tools.result.outputSchema** | | | | | | |
| [schema_match](../probe/runs/fx@0.0.16/default/both-stdio/tools.result.schema_match/record.json) | default | stdio | `2026-07-28` | 0.0.16 | Linux | ⟨…⟩ envelope (content 1x, structuredContent 1x) |
| [schema_mismatch](../probe/runs/fx@0.0.16/default/both-stdio/tools.result.schema_mismatch/record.json) | default | stdio | `2026-07-28` | 0.0.16 | Linux | ⟨…⟩ envelope (content 1x, structuredContent 1x) |
| **tools.result.structuredContent** | | | | | | |
| [mirror](../probe/runs/fx@0.0.16/default/both-stdio/tools.result.mirror/record.json) | default | stdio | `2026-07-28` | 0.0.16 | Linux | ⟨…⟩ envelope (payload 2x) |
| [sc_empty](../probe/runs/fx@0.0.16/default/both-stdio/tools.result.sc_empty/record.json) | default | stdio | `2026-07-28` | 0.0.16 | Linux | ⟨…⟩ envelope (content 1x, structuredContent 0x) |
| [sc_null](../probe/runs/fx@0.0.16/default/both-stdio/tools.result.sc_null/record.json) | default | stdio | `2026-07-28` | 0.0.16 | Linux | ⟨…⟩ envelope (content 1x, structuredContent 0x) |
| [sc_string](../probe/runs/fx@0.0.16/default/both-stdio/tools.result.sc_string/record.json) | default | stdio | `2026-07-28` | 0.0.16 | Linux | ⟨…⟩ envelope (content 1x, structuredContent 1x) |
| [structured_only](../probe/runs/fx@0.0.16/default/both-stdio/tools.result.structured_only/record.json) | default | stdio | `2026-07-28` | 0.0.16 | Linux | ⟨…⟩ envelope (content 0x, structuredContent 1x) |
| [summary_and_data](../probe/runs/fx@0.0.16/default/both-stdio/tools.result.summary_and_data/record.json) | default | stdio | `2026-07-28` | 0.0.16 | Linux | ⟨…⟩ envelope (content 1x, structuredContent 1x) |

## Research notes

- [fx removed resources, prompts and HTTP+SSE in 0.0.15](../research/fx-removed-resources-prompts-and-sse-in-0-0-15.md) — *idiosyncrasy*. fx 0.0.15 dropped MCP resources, prompts and the HTTP+SSE transport. At c3dc80c4 its engine sends `server/discover`, `initialize`, `tools/list`, `tools/call` and `subscriptions/listen`, and no other request.
- [fx declares elicitation per surface, and declares nothing when no one can answer](../research/fx-declares-elicitation-only-where-someone-can-answer.md) — *idiosyncrasy*. fx builds its capability object per surface. The terminal app declares elicitation with form and url, `fx ask` declares them only when it runs on a terminal, and an ACP session copies the editor's modes. The probe drove `fx ask --json` and saw `{}`.
- [fx sends server/discover at 2026-07-28 before it tries initialize](../research/fx-probes-server-discover-before-initialize.md) — *idiosyncrasy*. fx's hand-written Zig client opens every server with `server/discover` at `2026-07-28` and falls back to `initialize` at `2025-11-25` on a non-modern answer or after 10 seconds. The handshake also accepts `2025-06-18` and `2025-03-26`, and refuses `2024-11-05`.
- [research/tool-results/fx-tool-result-handling.md](https://github.com/olaservo/canimcp/blob/7b846008eedbeb5e2a22883e16e31069b0acc8ae/research/tool-results/fx-tool-result-handling.md) — *tools.result*, read 2026-11-16 at `7b846008eedbeb5e2a22883e16e31069b0acc8ae` in olaservo/canimcp. The read tier for tool result handling is recorded in the linked client note; this entry summarises its note, which read the fx source at 3fd4905.

## Provenance

Read at `a20bde5e` on 2026-12-25, from `main` of https://github.com/vercel-labs/fx.git. That commit was authored 2026-12-25.

**SDK.** Hand-written in Zig under src/mcp/, whose files import only std and each other. build.zig.zon has an empty dependencies table, so there is no SDK, no lockfile and nothing to patch. fx names its own revisions in src/mcp/core/era.zig. @modelcontextprotocol/sdk 1.30.0 appears in tests/e2e/conformance/package-lock.json as a dependency of the official conformance runner that tests fx. The schema's language enum has no value for Zig, so language is left out. c3dc80c4 is 88 commits after the v0.0.17 tag.

Paths read:

- `src/mcp/`
- `src/core/mcp_host/`
- `src/core/mcp/`
- `src/core/tooling/toolbox.zig`
- `src/tools/capabilities/toolbox.zig`
- `src/builtins/mcp.zig`
- `src/acp/mcp_servers.zig`
- `src/core/cli/cli_ask.zig`
- `src/main.zig`
- `build.zig.zon`
- `CHANGELOG.md`

Source is not vendored. To reproduce any claim above, check out that commit in the client's repository.

---

Generated from `data/clients.json`, `data/verified/fx.json` by `scripts/build-cards.js`. Edit the registry, rerun the probe or the ingest, not this file.
