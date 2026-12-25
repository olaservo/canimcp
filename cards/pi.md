# pi

TypeScript coding agent CLI from Earendil Works, formerly badlogic/pi-mono. Its README said "No MCP" until September 2026. Since 0.99.0 it ships its own hand-written MCP client, @earendil-works/pi-mcp, as a built-in extension that is on by default and loads when a server is configured. By default MCP tools are not declared to the model: scripts the model writes for the codemode tool call them. Since 1.8.0 it also speaks the stateless 2026-07-28 revision, with servers that reject initialize or when an entry sets protocol.

## At a glance

| | |
|---|---|
| Registry id | `pi` |
| Vendor | Earendil Works |
| Kind | host. A shipped application. A capability row is what it declares and implements. |
| Category | cli |
| Platforms | windows, macos, linux |
| Licence | MIT |
| Source | <https://github.com/earendil-works/pi> |
| Home | <https://pi.dev> |
| Wire names | `pi` |
| SDK | `none` · unpatched |
| Prefers | `2025-11-25` |
| Speaks | `2024-11-05`, `2025-03-26`, `2025-06-18`, `2025-11-25`, `2026-07-28` |
| Rows describe | `2026-07-28`. What differs on `2025-11-25` is listed under "On 2025-11-25" below |
| Source last updated | 2026-12-25 |
| Last read | 2026-12-25 |
| Probed | `1.11.0`, `1.5.0`, `1.8.0` (see below) |

## Capabilities

| Capability | Status | Known by | At |
|---|---|---|---|
| **Transports** |  |  |  |
| &nbsp;&nbsp;↳ stdio | ● full | read | `2025-11-25`, `2026-07-28` |
| &nbsp;&nbsp;↳ sse | ○ unsupported | read | `2025-11-25` |
| &nbsp;&nbsp;↳ streamableHttp | ● full | read | `2025-11-25`, `2026-07-28` |
| **Authentication** |  |  |  |
| &nbsp;&nbsp;↳ oauth | ● full | read | `2025-11-25` |
| &nbsp;&nbsp;↳ header | ● full | read | `2025-11-25` |
| **Tools** | ● full | read | `2025-11-25`, `2026-07-28` |
| &nbsp;&nbsp;↳ listChanged | ● full | read | `2025-11-25`, `2026-07-28` |
| &nbsp;&nbsp;↳ result | ● full | read | `2025-11-25` |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ content | ● full | read ⇧ | `2025-11-25` |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ structuredContent | ◐ partial | read ⇧ | `2025-11-25` |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ outputSchema | ○ unsupported | read ⇧ | `2025-11-25` |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ audience | ○ unsupported | read ⇧ | `2025-11-25` |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ isError | ● full | read ⇧ | `2025-11-25` |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ media | ◐ partial | read ⇧ | `2025-11-25` |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ _meta | ○ unsupported | read ⇧ | `2025-11-25` |
| **Resources** | ● full | read | `2025-11-25`, `2026-07-28` |
| &nbsp;&nbsp;↳ listChanged | ○ unsupported | read | `2025-11-25` |
| &nbsp;&nbsp;↳ subscribe | ○ unsupported | read | `2025-11-25`, `2026-07-28` |
| **Prompts** | ○ unsupported | read | `2025-11-25` |
| &nbsp;&nbsp;↳ listChanged | ○ unsupported | read | `2025-11-25` |
| **Completions** | ○ unsupported | read | `2025-11-25` |
| **Sampling** | ○ unsupported | read | `2025-11-25`, `2026-07-28` |
| **Elicitation** | ○ unsupported | read | `2025-11-25`, `2026-07-28` |
| &nbsp;&nbsp;↳ form | ○ unsupported | read | `2025-11-25` |
| &nbsp;&nbsp;↳ url | ○ unsupported | read | `2025-11-25` |
| **Roots** | ● full | read | `2025-11-25`, `2026-07-28` |
| &nbsp;&nbsp;↳ listChanged | ○ unsupported | read | `2025-11-25` |
| **Logging** | ◐ partial | read | `2025-11-25`, `2026-07-28` |
| **Instructions** | ◐ partial | read | `2025-11-25` |
| **Icons** | ○ unsupported | read | `2025-11-25` |
| **JSON Schema** |  |  |  |
| **Extensions** | | | |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/ui | ○ unsupported | read | `2025-11-25`, `2026-07-28` |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/tasks | ○ unsupported | read | `2025-11-25` |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/skills | ○ unsupported | read | `2025-11-25` |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/events | ○ unsupported | read | `2025-11-25` |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ poll | ○ unsupported | read ⇧ | `2025-11-25` |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ push | ○ unsupported | read ⇧ | `2025-11-25` |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ webhook | ○ unsupported | read ⇧ | `2025-11-25` |
| **Beyond the spec** |  |  |  |
| &nbsp;&nbsp;↳ modelInitiatedResourceRead | ● full | read | `2025-11-25` |
| &nbsp;&nbsp;↳ codeModeToolExposure | ● full | read | `2025-11-25` |
| &nbsp;&nbsp;↳ deferredToolLoading | ● full | read, verified | `2025-11-25` |
| &nbsp;&nbsp;↳ protocolEraForcing | ◐ partial | read | `2026-07-28` |
| &nbsp;&nbsp;↳ standardRequestHeaders | ● full | read | `2026-07-28` |
| &nbsp;&nbsp;↳ projectConfigTrustGate | ● full | read | `2025-11-25` |
| &nbsp;&nbsp;↳ replaceableBuiltInClient | ● full | read | `2025-11-25` |
| &nbsp;&nbsp;↳ conformanceSuiteInCi | ● full | read | `2025-11-25`, `2026-07-28` |

`●` full  `◐` partial  `◇` opt-in  `○` unsupported  `·` untested  `—` not recorded  `⇧` rests on the parent capability's evidence

Not recorded means nobody has looked, which is not the same claim as unsupported. Under tools.result, full means the field reaches the model on the default conversational path, partial means it does under a condition the notes name, and unsupported means it never does.

## On 2025-11-25

When a server's newest revision is `2025-11-25`, pi negotiates it and these rows differ from the table above. Every other row holds on `2025-11-25` too.

| Capability | Status | Known by | At |
|---|---|---|---|
| **Transports** |  |  |  |
| &nbsp;&nbsp;↳ streamableHttp | ● full | read | `2025-11-25` |
| **Tools** |  |  |  |
| &nbsp;&nbsp;↳ listChanged | ● full | read | `2025-11-25` |
| **Beyond the spec** |  |  |  |
| &nbsp;&nbsp;↳ sessionRecovery | ● full | read | `2025-11-25` |
| &nbsp;&nbsp;↳ standardRequestHeaders | ○ unsupported | read | `2025-11-25` |

- **transports.streamableHttp** — The only remote transport. A response may be JSON or SSE. After notifications/initialized the client opens the GET stream and treats 405 as no stream. A dropped GET stream, or a response stream that carried event ids, is resumed with Last-Event-ID under exponential backoff, five attempts by default. MCP-Protocol-Version carries the negotiated version on every request after initialize, and Mcp-Session-Id is echoed. Close sends DELETE with a one second limit. A connect is retried twice after a network error or a 408, 429 or 5xx other than 501.
- **tools.listChanged** — A listener added after connect calls tools/list again. New tools are registered. Tools the server dropped are re-registered as hidden, because pi cannot unregister a tool. The listener is added whether or not the server declared tools.listChanged.
- **bonusFeatures.sessionRecovery** — A 404 on a request that carried a session id raises McpSessionExpiredError. The connection opens a new session and retries the request once, tool calls included, on the reasoning that the server did not run it. Listing and reading resources are also retried once after a 408, 429 or 5xx other than 501; tool calls are not.
- **bonusFeatures.standardRequestHeaders** — After initialize the transport sends MCP-Protocol-Version and Mcp-Session-Id, and no Mcp-Method, Mcp-Name or Mcp-Param-* header.

## How tool deferral works

While deferral is on. More than one value means it changes with the model, a setting, the product or the size of the catalog.

| | |
|---|---|
| Model sees first | servers |
| Starts | always |
| Search run by | client |
| Found tool called | from a script, as an ordinary tool |

## What the table flattens

- **transports.stdio** — A command entry is spawned through cross-spawn with the parent environment plus the entry's env, in its own process group on POSIX. env values may reference ${NAME} or run a command with !cmd. stderr is piped, and its last 2000 characters are shown when a connect fails or the connection drops. Close ends stdin, sends SIGTERM to the group after 500 ms and SIGKILL 2 s later; on Windows it runs taskkill /T /F. A dropped connection reconnects on the next call. A server that rejects initialize is asked with server/discover on the same process. If it exits or refuses that, it is started once more and spoken to with 2026-07-28, unless the entry sets protocol. Since 1.8.0 on Windows a command with embedded arguments, such as npx -y foo, is quoted as one command and fails; the arguments go in args. Since 1.9.0 on POSIX the process group of a server that exits on its own is sent SIGTERM. Since 1.9.1 close ends at the SIGKILL deadline when another process still holds the server's output open, and on Windows, when pi exits without closing its servers, it runs taskkill /F /T on those still running.
- **transports.sse** — An entry with type sse is rejected when the config is validated, with a message that points at the Streamable HTTP URL. A url entry always uses Streamable HTTP, and there is no fallback to HTTP+SSE. The pi-mcp README lists legacy HTTP+SSE as outside the initial core.
- **transports.streamableHttp** — The only remote transport. A response may be JSON or SSE. A 2026-07-28 connection has no session and no GET stream. Every request carries MCP-Protocol-Version, Mcp-Method and, when it names a tool, prompt or resource, Mcp-Name. A response stream that breaks fails its request and is not resumed. A cancel closes the request's response stream, and notifications/cancelled is not sent. A 4xx other than 401 with a JSON-RPC error in its body is delivered as that request's error. The subscriptions/listen stream is a POST whose SSE response stays open. Close sends no DELETE. A connect is retried twice after a network error or a 408, 429 or 5xx other than 501. The session behaviour after initialize is under byProtocolVersion.
- **authentication.oauth** — Applies to a url server with no Authorization header and no auth block. A connection never opens a browser: it sends the stored access token, refreshes it 30 s before expiry or after a 401, and otherwise marks the server as needing sign-in until the user runs /mcp or pi mcp login. A 403 with insufficient_scope also asks for sign-in, with the challenged scopes added to the granted ones. Without a clientId pi offers its Client ID Metadata Document on pi.dev when the authorization server advertises client_id_metadata_document_supported and the none token auth method, and registers dynamically otherwise. The callback is a loopback server on 127.0.0.1, or a redirect URL the user pastes. Tokens are stored in mcp-auth.json in the agent directory, keyed by server name and URL, and refreshes are serialized across pi processes with a lock file. The flow code is adapted from typescript-sdk v1.29.0 src/client/auth.ts.
- **authentication.header** — A headers map is sent on every POST, GET and DELETE. Values may reference ${NAME} or run a command with !cmd. pi mcp add --bearer-token-env-var writes an Authorization: Bearer ${NAME} header. An Authorization header turns OAuth off for that server. An auth block with a provider name sends the current token of that pi /login provider as the bearer token; it is refused in project mcp.json files and needs https or a loopback host.
- **tools** — tools/list is called only when the server declares the tools capability. Every page is followed, with a duplicate-cursor guard and a cap of 1000 pages. Tools are registered as mcp__<server>__<tool>, with characters outside letters, digits and _ replaced by _ and a hash suffix past 64 characters or on a collision. The default exposure is codemode, so the model gets no declaration for an MCP tool. tools/call carries a progress token, a progress notification resets the per-request timeout of 60 s, and an abort or timeout sends notifications/cancelled, or on 2026-07-28 over HTTP closes the request's response stream. On 2026-07-28 every request carries the protocol version, client info and capabilities in _meta. Over HTTP a tool whose x-mcp-header annotations are invalid is left out, a call sends Mcp-Param-* headers for the annotated arguments, and a header mismatch error (-32020) lists the tools again inside the client and sends the call once more. That does not refresh the tools registered with pi, and a tool left out for its annotations is reported only to the client's error listeners, which the coding agent does not register. The four annotation hints are passed to permission extensions.
- **tools.listChanged** — On 2026-07-28, when the server declares tools.listChanged, the connection opens a subscriptions/listen stream for toolsListChanged and calls tools/list again on each notification. A stream that ends is reopened after 1 s, 5 s and 30 s, and the tools are listed again after a reopen. A fourth end in a row stops following changes until the next connection. If the server's acknowledgement leaves toolsListChanged out, the stream is closed and changes are not followed on that connection. New tools are registered. Tools the server dropped are re-registered as hidden, because pi cannot unregister a tool.
- **tools.result** — On the default codemode route the model never receives the result: a script gets the whole CallToolResult without _meta, uncut, and only what the script returns reaches the model. With exposure direct, or deferred once tool_search has loaded the tool, content reaches the model and structuredContent fills in only when content is empty.
- **tools.result.content** — On the direct and deferred routes text and image blocks reach the model. Text past 20 KB is cut in the middle and the full text is saved to a temp file named in the result. An empty content array with no structuredContent sends nothing from the adapter, and the provider layer supplies its own placeholder.
- **tools.result.structuredContent** — Reaches the model only when content is empty or absent, as one text block of pretty-printed JSON. Codemode scripts always receive it.
- **tools.result.outputSchema** — structuredContent is never validated against outputSchema. The schema is wrapped into the result type that codemode declarations show to scripts.
- **tools.result.audience** — annotations.audience is in the types and nothing reads it. A block addressed to the user reaches the model like any other.
- **tools.result.isError** — The content text carries the error. An isError result with no text gets the line "MCP tool <server>/<tool> returned an error". In a codemode script an isError result resolves and does not throw.
- **tools.result.media** — Images pass through as images. Audio becomes a text line saying it was omitted. A resource_link becomes a text line that names read_mcp_resource. Embedded text resources become text, and other blobs are saved to a temp file. A content array holding only non-text blocks counts as non-empty, so structuredContent is not used for it.
- **tools.result._meta** — Result _meta is not read on the model path and is removed before a script sees the result.
- **resources** — Reached through three tools, list_mcp_resources, list_mcp_resource_templates and read_mcp_resource, registered when a connected server declares the resources capability. Nothing is listed at connect. With a server argument a list call returns one page and hands nextCursor to the caller; without one it follows every page of every server. Resources with ui:// URIs or the mcp-app profile, _meta and icons are left out of listings. Text and images reach the model, text-like blobs are decoded, and other blobs are saved to a temp file. A server that answers resources/templates/list with method not found is treated as having no templates. No command or mention syntax for a person to attach a resource was found. Listing and reading are retried once after a 408, 429 or 5xx other than 501.
- **resources.listChanged** — No listener for notifications/resources/list_changed. The connection listens for notifications/message and notifications/tools/list_changed only.
- **resources.subscribe** — No resources/subscribe request and no listener for notifications/resources/updated. McpClient.listen takes resourceSubscriptions in its filter, and the coding agent asks for toolsListChanged only.
- **prompts** — No prompts/list or prompts/get request in pi-mcp or in the extension. McpClient has helpers for ping, tools, resources and subscriptions/listen, and none for prompts.
- **prompts.listChanged** — No listener for notifications/prompts/list_changed.
- **completions** — No completion/complete request.
- **sampling** — Not declared. The client registers handlers for ping and roots/list only, so sampling/createMessage is answered with -32601 Method not found. On 2026-07-28 a tool call whose result asks for sampling as input fails, because no handler answers it. The pi-mcp README lists sampling as outside the initial core.
- **elicitation** — Not declared, and no handler: elicitation/create is answered with -32601 Method not found, and on 2026-07-28 a tool call whose result asks for elicitation as input fails. pi's conformance README lists the elicitation scenario as a known failure with the reason that pi does not support elicitation, and sep-2322-client-request-state at 2026-07-28 for the same reason.
- **elicitation.form** — No elicitation capability is declared and no elicitation/create handler is registered.
- **elicitation.url** — Same as form: nothing is declared and the request is answered with -32601. On 2026-07-28 the tool call that asked for it fails.
- **roots** — The only capability the coding agent declares, as roots: {}, in initialize and in the _meta of every 2026-07-28 request. roots/list returns one root, the file URL of the session working directory, named after its last path segment. On 2026-07-28 it is answered as an input request of an input_required result, and the request is sent again with the answer, at most 16 times in all.
- **roots.listChanged** — listChanged is not declared and nothing sends notifications/roots/list_changed. The root is fixed when the connection opens.
- **logging** — notifications/message is appended to mcp.log in the agent directory, one line per message with time, server, level and logger, and the file rotates to mcp.log.1 past 5 MB. Nothing is shown in the session. logging/setLevel is never sent. On 2026-07-28 every request asks for level info in its _meta.
- **instructions** — One line reaches the prompt. For a server with codemode or deferred tools, the first line of its instructions that is not blank and does not end in a colon is the server's summary in the system prompt, cut to 250 characters, and only when the entry has no description of its own. Since 1.9.0 the summary is in the codemode section while the codemode tool is active, and in the mcp_servers section otherwise. In the codemode section the namespace lines share 4096 characters, and the summaries are shortened evenly to fit. Since 1.10.0 a server that is still connecting is listed without it. The full text is not placed in the prompt: codemode scripts read it with describeNamespace(), and tool_search ranks tools by it. Since 1.9.0 api() also prints instructions of 400 characters or fewer above the server's tools. A server whose tools are all direct is not listed in either section.
- **icons** — No icon is rendered. The Tool type has no icons field, and resource listings drop icons before the model sees them.
- **jsonSchema** — inputSchema goes to the provider with type defaulted to object and an empty properties added when missing; other keywords are kept. Tool arguments are validated before the call by pi's own validator, @earendil-works/pi-schema, which implements drafts 2020-12 and 7 and is called without a draft option, so 2020-12 applies. A $ref that names nothing rejects only the value at its place. Whether a $schema keyword changes the draft was not read. outputSchema is never used to validate a result.
- **extensions.io.modelcontextprotocol/ui** — The coding agent declares no extensions or experimental capability. pi-mcp takes capabilities.extensions from its caller since 1.8.0. Resources with ui:// URIs or the mcp-app profile are filtered out of resource listings because pi does not render them. _meta.ui is not read, so a tool marked app-only is registered like any other.
- **extensions.io.modelcontextprotocol/tasks** — No tasks capability and no tasks request. execution.taskSupport is in the Tool type and nothing reads it, so a tool that requires task augmentation is called with a plain tools/call. The pi-mcp README lists tasks as outside the initial core.
- **extensions.io.modelcontextprotocol/skills** — Not declared and not implemented. pi-mcp has no skills/list call, and neither the coding agent extension nor the Pi Roam MCP plugin (apps/roam) sends one through the generic request method. A skill:// resource a server lists would reach the model only as an ordinary resource through read_mcp_resource.
- **extensions.io.modelcontextprotocol/events** — Not declared and not implemented. No events/* request is sent and no notifications/events/* listener is registered.
- **bonusFeatures.modelInitiatedResourceRead** — The same three tool names as Codex and opencode, on purpose: the source says models trained on those tools use them unchanged. The tools take the widest exposure among the servers with resources, so on a default install a codemode script calls them and the model has no declaration for them. A resource_link block in a tool result names read_mcp_resource and the server.
- **bonusFeatures.codeModeToolExposure** — The default exposure. An MCP tool is callable as tools.mcp__<server>__<tool>() from JavaScript the model writes for the codemode tool. Scripts find tools with searchTools(), describeTool(), describeNamespace() and ALL_TOOLS, and since 1.9.0 with api(). Since 1.9.0 a script that writes a tool name in another case or punctuation calls the one tool the name matches. The codemode tool is activated when an enabled server has codemode tools, unless autoEnableCodemode is false. Other exposures are deferred, direct and hidden, set per server or per tool. Since 1.9.0 a direct tool whose input schema has a parameter name providers reject is not declared to the model and is callable from scripts only. Since 1.10.0 a script may call a tool of a server that is still connecting, and the call waits up to 60 s for it. Since 1.11.0, while the codemode tool is active, the model's direct call of a tool that only scripts reach fails with a message that says to call it from a codemode script.
- **bonusFeatures.deferredToolLoading** — MCP tools stay out of the tool list by default. The default exposure, codemode, lets scripts look them up and call them. With exposure deferred on a server or a tool, the tools are not declared until the tool_search tool, a BM25 ranker over tool and namespace text, loads matches for the next model call. Loaded tools are then called directly. Since 1.9.0 tool_search does not load a tool whose input schema has a parameter name providers reject.
- **bonusFeatures.protocolEraForcing** — protocol on a server entry takes 2026-07-28, which skips initialize and speaks only that revision, or auto, the default, which sends initialize first and turns to server/discover only when the server rejects it. Nothing restricts a connection to the handshake revisions.
- **bonusFeatures.standardRequestHeaders** — On 2026-07-28 over HTTP: Mcp-Method on every request, Mcp-Name on a request that names a tool, prompt or resource, and Mcp-Param-* headers from a tool's x-mcp-header annotations, with a value sent in the =?base64?...?= form when it is not plain printable ASCII, has leading or trailing whitespace, or already looks like that form. A tool with an invalid annotation is left out of the list. A server that answers initialize with a handshake revision gets none of them. The initialize request itself never carries Mcp-Method, which is the one check the conformance http-standard-headers scenario fails.
- **bonusFeatures.projectConfigTrustGate** — The project file .pi/mcp.json is read only after the project is trusted. A project entry without command, url or type may override enabled, exposure and toolExposure of a global server and nothing else. A project entry cannot use auth.provider.
- **bonusFeatures.replaceableBuiltInClient** — MCP is a built-in extension marked replaceable. An installed extension that registers /mcp takes over and the built-in one does not load. --no-mcp turns it off for one run, and -builtin:mcp in the extensions setting turns it off for good. Extensions add servers for a session with pi.registerMcpServer(). SDK sessions do not load built-in extensions.
- **bonusFeatures.conformanceSuiteInCi** — CI runs the client scenarios of @modelcontextprotocol/conformance 0.2.0-alpha.11 against pi's HTTP connection and sign-in code at four revisions, the stateless 2026-07-28 among them, and compares every check with a committed baseline.

## Verified by the probe

139 records from the live probe (`probe/`), client versions `1.11.0`, `1.5.0`, `1.8.0`. Each row is one run against the instrumented fixture server with the model mocked; a tool-result verdict says which fixture fields reached the model. Glyphs: `[…]` content, `{…}` structuredContent, `⟨…⟩` the whole envelope, `"…"` a placeholder. Rows whose scenario starts with `conformance/` come from the MCP conformance suite, run through the same adapter; their verdict counts the checks. A config name is followed by its kind when the two differ: `setting` is a switch the client documents, `harness` is probe-written code that uses an API the client leaves to the application. A config that turns on the client's experimental flags names them, and what it shows is experimental behaviour of the build. OS is the system the client ran on, with runs in Docker or WSL counted as Linux. The scenario link opens the record; the raw captures sit next to a probe record, and a conformance link opens the run summary. Overlay: `data/verified/pi.json`.

| Scenario | Config | Run | At | Version | OS | Verdict |
|---|---|---|---|---|---|---|
| **apps.visibility** | | | | | | |
| [app_only](../probe/runs/pi@1.5.0/default/both-http/tools.result.app_only/record.json) | default (setting) | http | `2025-11-25` | 1.5.0 | Windows | […] content only (1x, as text) |
| [app_only](../probe/runs/pi@1.5.0/default/both-stdio/tools.result.app_only/record.json) | default (setting) | stdio | `2025-11-25` | 1.5.0 | Windows | […] content only (1x, as text) |
| [app_only](../probe/runs/pi@1.5.0/anthropic/both-stdio/tools.result.app_only/record.json) | anthropic (setting) | stdio | `2025-11-25` | 1.5.0 | Windows | […] content only (1x, as text) |
| [app_only](../probe/runs/pi@1.5.0/codemode/both-stdio/tools.result.app_only/record.json) | codemode (default) | stdio | `2025-11-25` | 1.5.0 | Windows | ⟨…⟩ envelope (content 1x, structuredContent 1x); called through codemode, the client did not name the tool to the model and the mock supplied the name |
| [app_only](../probe/runs/pi@1.5.0/deferred/both-stdio/tools.result.app_only/record.json) | deferred (setting) | stdio | `2025-11-25` | 1.5.0 | Windows | […] content only (1x, as text) |
| **elicitation.form** | | | | | | |
| [conformance/elicitation-sep1034-client-defaults](../probe/conformance/summary/pi.json) | default (setting) | http | `2025-11-25` | 1.8.0 | Windows | conformance elicitation-sep1034-client-defaults at 2025-11-25: 0/6 checks pass; failed client-elicitation-sep1034-general, client-elicitation-sep1034-string-default, client-elicitation-sep1034-integer-default, client-elicitation-sep1034-number-default, client-elicitation-sep1034-enum-default, client-elicitation-sep1034-boolean-default |
| **protocol.initializeHandshake** | | | | | | |
| [conformance/initialize](../probe/conformance/summary/pi.json) | default (setting) | http | `2025-06-18` | 1.8.0 | Windows | conformance initialize at 2025-06-18: 1/1 checks pass |
| [conformance/initialize](../probe/conformance/summary/pi.json) | default (setting) | http | `2025-11-25` | 1.8.0 | Windows | conformance initialize at 2025-11-25: 1/1 checks pass |
| [protocol.initializeHandshake.echo](../probe/runs/pi@1.8.0/default/both-http/protocol.initializeHandshake.echo/record.json) | default (setting) | http | `2025-11-25` | 1.8.0 | Windows | initialize at 2025-11-25 → 2025-11-25; client continued at 2025-11-25 (notifications/initialized, tools/list, tools/call) |
| [protocol.initializeHandshake.echo](../probe/runs/pi@1.8.0/default/modern-http/protocol.initializeHandshake.echo/record.json) | default (setting) | http modern | `2026-07-28` | 1.8.0 | Windows | initialize at 2025-11-25 → error -32022; then server/discover at 2026-07-28 → supported 2026-07-28; client continued at 2026-07-28 (tools/list, tools/call) |
| [protocol.initializeHandshake.echo](../probe/runs/pi@1.8.0/default/both-stdio/protocol.initializeHandshake.echo/record.json) | default (setting) | stdio | `2025-11-25` | 1.8.0 | Windows | initialize at 2025-11-25 → 2025-11-25; client continued at 2025-11-25 (notifications/initialized, tools/list, tools/call) |
| [protocol.initializeHandshake.echo](../probe/runs/pi@1.8.0/default/modern-stdio/protocol.initializeHandshake.echo/record.json) | default (setting) | stdio modern | `2026-07-28` | 1.8.0 | Windows | initialize at 2025-11-25 → error -32022; then server/discover at 2026-07-28 → supported 2026-07-28; client continued at 2026-07-28 (tools/list, tools/call) |
| [protocol.initializeHandshake.echo](../probe/runs/pi@1.8.0/mcp-2026-07-28/both-http/protocol.initializeHandshake.echo/record.json) | mcp-2026-07-28 (setting) | http | `2026-07-28` | 1.8.0 | Windows | server/discover at 2026-07-28 → supported 2026-07-28; client continued at 2026-07-28 (tools/list, tools/call) |
| [protocol.initializeHandshake.echo](../probe/runs/pi@1.8.0/mcp-2026-07-28/legacy-http/protocol.initializeHandshake.echo/record.json) | mcp-2026-07-28 (setting) | http legacy | ? | 1.8.0 | Windows | server/discover at 2026-07-28 → error -32022; client sent nothing further |
| [protocol.initializeHandshake.echo](../probe/runs/pi@1.8.0/mcp-2026-07-28/both-stdio/protocol.initializeHandshake.echo/record.json) | mcp-2026-07-28 (setting) | stdio | `2026-07-28` | 1.8.0 | Windows | server/discover at 2026-07-28 → supported 2026-07-28; client continued at 2026-07-28 (tools/list, tools/call) |
| [protocol.initializeHandshake.echo](../probe/runs/pi@1.8.0/mcp-2026-07-28/legacy-stdio/protocol.initializeHandshake.echo/record.json) | mcp-2026-07-28 (setting) | stdio legacy | ? | 1.8.0 | Windows | server/discover at 2026-07-28 → error -32022; client sent nothing further |
| [protocol.initializeHandshake.reply_2024_11_05](../probe/runs/pi@1.8.0/default/both-http/protocol.initializeHandshake.reply_2024_11_05/record.json) | default (setting) | http | `2024-11-05` | 1.8.0 | Windows | initialize at 2025-11-25 → 2024-11-05; client continued at 2024-11-05 (notifications/initialized, tools/list, tools/call) |
| [protocol.initializeHandshake.reply_2024_11_05](../probe/runs/pi@1.8.0/default/both-stdio/protocol.initializeHandshake.reply_2024_11_05/record.json) | default (setting) | stdio | `2024-11-05` | 1.8.0 | Windows | initialize at 2025-11-25 → 2024-11-05; client continued at 2024-11-05 (notifications/initialized, tools/list, tools/call) |
| [protocol.initializeHandshake.reply_2025_11_25](../probe/runs/pi@1.8.0/default/both-http/protocol.initializeHandshake.reply_2025_11_25/record.json) | default (setting) | http | `2025-11-25` | 1.8.0 | Windows | initialize at 2025-11-25 → 2025-11-25; client continued at 2025-11-25 (notifications/initialized, tools/list, tools/call) |
| [protocol.initializeHandshake.reply_2025_11_25](../probe/runs/pi@1.8.0/default/both-stdio/protocol.initializeHandshake.reply_2025_11_25/record.json) | default (setting) | stdio | `2025-11-25` | 1.8.0 | Windows | initialize at 2025-11-25 → 2025-11-25; client continued at 2025-11-25 (notifications/initialized, tools/list, tools/call) |
| [protocol.initializeHandshake.reply_2026_07_28](../probe/runs/pi@1.8.0/default/both-http/protocol.initializeHandshake.reply_2026_07_28/record.json) | default (setting) | http | `2026-07-28` | 1.8.0 | Windows | initialize at 2025-11-25 → 2026-07-28; then server/discover at 2026-07-28 → supported 2026-07-28; client continued at 2026-07-28 (tools/list, tools/call) |
| [protocol.initializeHandshake.reply_2026_07_28](../probe/runs/pi@1.8.0/default/both-stdio/protocol.initializeHandshake.reply_2026_07_28/record.json) | default (setting) | stdio | `2026-07-28` | 1.8.0 | Windows | initialize at 2025-11-25 → 2026-07-28; then server/discover at 2026-07-28 → supported 2026-07-28; client continued at 2026-07-28 (tools/list, tools/call) |
| **protocol.mrtr** | | | | | | |
| [conformance/sep-2322-client-request-state](../probe/conformance/summary/pi.json) | default (setting) | http | `2026-07-28` | 1.8.0 | Windows | conformance sep-2322-client-request-state at 2026-07-28: 1/4 checks pass; failed sep-2322-client-request-state-echoed, sep-2322-client-jsonrpc-id-different, sep-2322-client-no-state-omitted |
| [conformance/sep-2322-client-request-state](../probe/conformance/summary/pi-mcp-2026-07-28.json) | mcp-2026-07-28 (setting) | http | `2026-07-28` | 1.8.0 | Windows | conformance sep-2322-client-request-state at 2026-07-28: 1/4 checks pass; failed sep-2322-client-request-state-echoed, sep-2322-client-jsonrpc-id-different, sep-2322-client-no-state-omitted |
| **protocol.protocolVersionHeader** | | | | | | |
| [conformance/request-metadata](../probe/conformance/summary/pi.json) | default (setting) | http | `2026-07-28` | 1.8.0 | Windows | conformance request-metadata at 2026-07-28: 1/2 checks pass; failed sep-2575-http-client-sends-version-header |
| [conformance/request-metadata](../probe/conformance/summary/pi-mcp-2026-07-28.json) | mcp-2026-07-28 (setting) | http | `2026-07-28` | 1.8.0 | Windows | conformance request-metadata at 2026-07-28: 2/2 checks pass |
| **protocol.resultType** | | | | | | |
| [conformance/sep-2322-client-request-state](../probe/conformance/summary/pi.json) | default (setting) | http | `2026-07-28` | 1.8.0 | Windows | conformance sep-2322-client-request-state at 2026-07-28: 1/1 checks pass; only absence checks passed, which a client that ignores the feature also passes |
| [conformance/sep-2322-client-request-state](../probe/conformance/summary/pi-mcp-2026-07-28.json) | mcp-2026-07-28 (setting) | http | `2026-07-28` | 1.8.0 | Windows | conformance sep-2322-client-request-state at 2026-07-28: 1/1 checks pass; only absence checks passed, which a client that ignores the feature also passes |
| **protocol.serverDiscover** | | | | | | |
| [conformance/request-metadata](../probe/conformance/summary/pi.json) | default (setting) | http | `2026-07-28` | 1.8.0 | Windows | conformance request-metadata at 2026-07-28: 1/1 checks pass |
| [conformance/request-metadata](../probe/conformance/summary/pi-mcp-2026-07-28.json) | mcp-2026-07-28 (setting) | http | `2026-07-28` | 1.8.0 | Windows | conformance request-metadata at 2026-07-28: 0/1 checks pass; warned sep-2575-client-retry-supported-version |
| [protocol.serverDiscover.method_not_found](../probe/runs/pi@1.8.0/default/both-http/protocol.serverDiscover.method_not_found/record.json) | default (setting) | http | `2025-11-25` | 1.8.0 | Windows | initialize at 2025-11-25 → 2025-11-25; client continued at 2025-11-25 (notifications/initialized, tools/list, tools/call) |
| [protocol.serverDiscover.method_not_found](../probe/runs/pi@1.8.0/default/both-stdio/protocol.serverDiscover.method_not_found/record.json) | default (setting) | stdio | `2025-11-25` | 1.8.0 | Windows | initialize at 2025-11-25 → 2025-11-25; client continued at 2025-11-25 (notifications/initialized, tools/list, tools/call) |
| **protocol.sseResumability** | | | | | | |
| [conformance/sse-retry](../probe/conformance/summary/pi.json) | default (setting) | http | `2025-11-25` | 1.8.0 | Windows | conformance sse-retry at 2025-11-25: 3/3 checks pass |
| **protocol.standardRequestHeaders** | | | | | | |
| [conformance/http-custom-headers](../probe/conformance/summary/pi.json) | default (setting) | http | `2026-07-28` | 1.8.0 | Windows | conformance http-custom-headers at 2026-07-28: 18/18 checks pass |
| [conformance/http-custom-headers](../probe/conformance/summary/pi-mcp-2026-07-28.json) | mcp-2026-07-28 (setting) | http | `2026-07-28` | 1.8.0 | Windows | conformance http-custom-headers at 2026-07-28: 18/18 checks pass |
| [conformance/http-invalid-tool-headers](../probe/conformance/summary/pi.json) | default (setting) | http | `2026-07-28` | 1.8.0 | Windows | conformance http-invalid-tool-headers at 2026-07-28: 12/12 checks pass |
| [conformance/http-invalid-tool-headers](../probe/conformance/summary/pi-mcp-2026-07-28.json) | mcp-2026-07-28 (setting) | http | `2026-07-28` | 1.8.0 | Windows | conformance http-invalid-tool-headers at 2026-07-28: 12/12 checks pass |
| [conformance/http-standard-headers](../probe/conformance/summary/pi.json) | default (setting) | http | `2026-07-28` | 1.8.0 | Windows | conformance http-standard-headers at 2026-07-28: 3/4 checks pass; failed sep-2243-client-includes-standard-headers |
| [conformance/http-standard-headers](../probe/conformance/summary/pi-mcp-2026-07-28.json) | mcp-2026-07-28 (setting) | http | `2026-07-28` | 1.8.0 | Windows | conformance http-standard-headers at 2026-07-28: 3/3 checks pass |
| **tools** | | | | | | |
| [conformance/tools_call](../probe/conformance/summary/pi.json) | default (setting) | http | `2025-06-18` | 1.8.0 | Windows | conformance tools_call at 2025-06-18: 1/1 checks pass |
| [conformance/tools_call](../probe/conformance/summary/pi.json) | default (setting) | http | `2025-11-25` | 1.8.0 | Windows | conformance tools_call at 2025-11-25: 1/1 checks pass |
| [conformance/tools_call](../probe/conformance/summary/pi.json) | default (setting) | http | `2026-07-28` | 1.8.0 | Windows | conformance tools_call at 2026-07-28: 1/1 checks pass |
| [conformance/tools_call](../probe/conformance/summary/pi-mcp-2026-07-28.json) | mcp-2026-07-28 (setting) | http | `2026-07-28` | 1.8.0 | Windows | conformance tools_call at 2026-07-28: 1/1 checks pass |
| [tools.discovery.large](../probe/runs/pi@1.11.0/codemode/both-stdio/tools.discovery.large/record.json) | codemode (default) | stdio | `2025-11-25` | 1.11.0 | Linux | request 1: 0 of 100 extra tools declared; no trace of the others \| fixture tool called |
| [tools.discovery.large](../probe/runs/pi@1.11.0/deferred/both-stdio/tools.discovery.large/record.json) | deferred (setting) | stdio | `2025-11-25` | 1.11.0 | Linux | request 1: 0 of 100 extra tools declared; no trace of the others \| request 2: 7 of 100 extra tools declared; a tool result has 7 names, 7 descriptions, 0 schemas; tool definitions has 7 names, 7 descriptions, 7 schemas \| fixture tool called |
| [tools.discovery.small](../probe/runs/pi@1.11.0/codemode/both-stdio/tools.discovery.small/record.json) | codemode (default) | stdio | `2025-11-25` | 1.11.0 | Linux | request 1: 0 of 8 extra tools declared; no trace of the others \| fixture tool called |
| [tools.discovery.small](../probe/runs/pi@1.11.0/deferred/both-stdio/tools.discovery.small/record.json) | deferred (setting) | stdio | `2025-11-25` | 1.11.0 | Linux | request 1: 0 of 8 extra tools declared; no trace of the others \| request 2: 7 of 8 extra tools declared; a tool result has 7 names, 7 descriptions, 0 schemas; tool definitions has 7 names, 7 descriptions, 7 schemas \| fixture tool called |
| **tools.result._meta** | | | | | | |
| [meta_only](../probe/runs/pi@1.5.0/default/both-http/tools.result.meta_only/record.json) | default (setting) | http | `2025-11-25` | 1.5.0 | Windows | […] content only (1x, as text, _meta did not reach the model) |
| [meta_only](../probe/runs/pi@1.5.0/default/both-stdio/tools.result.meta_only/record.json) | default (setting) | stdio | `2025-11-25` | 1.5.0 | Windows | […] content only (1x, as text, _meta did not reach the model) |
| [meta_only](../probe/runs/pi@1.5.0/anthropic/both-stdio/tools.result.meta_only/record.json) | anthropic (setting) | stdio | `2025-11-25` | 1.5.0 | Windows | […] content only (1x, as text, _meta did not reach the model) |
| [meta_only](../probe/runs/pi@1.5.0/codemode/both-stdio/tools.result.meta_only/record.json) | codemode (default) | stdio | `2025-11-25` | 1.5.0 | Windows | ⟨…⟩ envelope (content 1x, structuredContent 0x, _meta did not reach the model); called through codemode, the client did not name the tool to the model and the mock supplied the name |
| [meta_only](../probe/runs/pi@1.5.0/deferred/both-stdio/tools.result.meta_only/record.json) | deferred (setting) | stdio | `2025-11-25` | 1.5.0 | Windows | […] content only (1x, as text, _meta did not reach the model) |
| [with_meta](../probe/runs/pi@1.5.0/default/both-http/tools.result.with_meta/record.json) | default (setting) | http | `2025-11-25` | 1.5.0 | Windows | […] content only (1x, as text, _meta did not reach the model) |
| [with_meta](../probe/runs/pi@1.5.0/default/both-stdio/tools.result.with_meta/record.json) | default (setting) | stdio | `2025-11-25` | 1.5.0 | Windows | […] content only (1x, as text, _meta did not reach the model) |
| [with_meta](../probe/runs/pi@1.5.0/anthropic/both-stdio/tools.result.with_meta/record.json) | anthropic (setting) | stdio | `2025-11-25` | 1.5.0 | Windows | […] content only (1x, as text, _meta did not reach the model) |
| [with_meta](../probe/runs/pi@1.5.0/codemode/both-stdio/tools.result.with_meta/record.json) | codemode (default) | stdio | `2025-11-25` | 1.5.0 | Windows | ⟨…⟩ envelope (content 1x, structuredContent 1x, _meta did not reach the model); called through codemode, the client did not name the tool to the model and the mock supplied the name |
| [with_meta](../probe/runs/pi@1.5.0/deferred/both-stdio/tools.result.with_meta/record.json) | deferred (setting) | stdio | `2025-11-25` | 1.5.0 | Windows | […] content only (1x, as text, _meta did not reach the model) |
| **tools.result.audience** | | | | | | |
| [audience_user](../probe/runs/pi@1.5.0/default/both-http/tools.result.audience_user/record.json) | default (setting) | http | `2025-11-25` | 1.5.0 | Windows | […] content only (1x, as text); user-only block reached the model |
| [audience_user](../probe/runs/pi@1.5.0/default/both-stdio/tools.result.audience_user/record.json) | default (setting) | stdio | `2025-11-25` | 1.5.0 | Windows | […] content only (1x, as text); user-only block reached the model |
| [audience_user](../probe/runs/pi@1.5.0/anthropic/both-stdio/tools.result.audience_user/record.json) | anthropic (setting) | stdio | `2025-11-25` | 1.5.0 | Windows | […] content only (1x, as text); user-only block reached the model |
| [audience_user](../probe/runs/pi@1.5.0/codemode/both-stdio/tools.result.audience_user/record.json) | codemode (default) | stdio | `2025-11-25` | 1.5.0 | Windows | ⟨…⟩ envelope (content 1x, structuredContent 1x); user-only block reached the model; called through codemode, the client did not name the tool to the model and the mock supplied the name |
| [audience_user](../probe/runs/pi@1.5.0/deferred/both-stdio/tools.result.audience_user/record.json) | deferred (setting) | stdio | `2025-11-25` | 1.5.0 | Windows | […] content only (1x, as text); user-only block reached the model |
| **tools.result.content** | | | | | | |
| [empty_object](../probe/runs/pi@1.5.0/default/both-http/tools.result.empty_object/record.json) | default (setting) | http | `2025-11-25` | 1.5.0 | Windows | "…" no marker reached the model; payload: "(no tool output)" |
| [empty_object](../probe/runs/pi@1.5.0/default/both-stdio/tools.result.empty_object/record.json) | default (setting) | stdio | `2025-11-25` | 1.5.0 | Windows | "…" no marker reached the model; payload: "(no tool output)" |
| [empty_object](../probe/runs/pi@1.5.0/anthropic/both-stdio/tools.result.empty_object/record.json) | anthropic (setting) | stdio | `2025-11-25` | 1.5.0 | Windows | "…" no marker reached the model; payload: "" |
| [empty_object](../probe/runs/pi@1.5.0/codemode/both-stdio/tools.result.empty_object/record.json) | codemode (default) | stdio | `2025-11-25` | 1.5.0 | Windows | ⟨…⟩ envelope (content 0x, structuredContent 0x); called through codemode, the client did not name the tool to the model and the mock supplied the name |
| [empty_object](../probe/runs/pi@1.5.0/deferred/both-stdio/tools.result.empty_object/record.json) | deferred (setting) | stdio | `2025-11-25` | 1.5.0 | Windows | "…" no marker reached the model; payload: "(no tool output)" |
| [large](../probe/runs/pi@1.5.0/default/both-http/tools.result.large/record.json) | default (setting) | http | `2025-11-25` | 1.5.0 | Windows | […] content only (1x, as text); large result cut in the middle: 20679 bytes reached the model (the fixture's content text is 40996 bytes) |
| [large](../probe/runs/pi@1.5.0/default/both-stdio/tools.result.large/record.json) | default (setting) | stdio | `2025-11-25` | 1.5.0 | Windows | […] content only (1x, as text); large result cut in the middle: 20679 bytes reached the model (the fixture's content text is 40996 bytes) |
| [large](../probe/runs/pi@1.5.0/anthropic/both-stdio/tools.result.large/record.json) | anthropic (setting) | stdio | `2025-11-25` | 1.5.0 | Windows | […] content only (1x, as text); large result cut in the middle: 20679 bytes reached the model (the fixture's content text is 40996 bytes) |
| [large](../probe/runs/pi@1.5.0/codemode/both-stdio/tools.result.large/record.json) | codemode (default) | stdio | `2025-11-25` | 1.5.0 | Windows | […] content only (1x, as text); large result cut in the middle: 40250 bytes reached the model (the fixture's content text is 40996 bytes); called through codemode, the client did not name the tool to the model and the mock supplied the name |
| [large](../probe/runs/pi@1.5.0/deferred/both-stdio/tools.result.large/record.json) | deferred (setting) | stdio | `2025-11-25` | 1.5.0 | Windows | […] content only (1x, as text); large result cut in the middle: 20679 bytes reached the model (the fixture's content text is 40996 bytes) |
| [no_content_key](../probe/runs/pi@1.5.0/default/both-http/tools.result.no_content_key/record.json) | default (setting) | http | `2025-11-25` | 1.5.0 | Windows | {…} structuredContent only (1x, as json) |
| [no_content_key](../probe/runs/pi@1.5.0/default/both-stdio/tools.result.no_content_key/record.json) | default (setting) | stdio | `2025-11-25` | 1.5.0 | Windows | {…} structuredContent only (1x, as json) |
| [no_content_key](../probe/runs/pi@1.5.0/anthropic/both-stdio/tools.result.no_content_key/record.json) | anthropic (setting) | stdio | `2025-11-25` | 1.5.0 | Windows | {…} structuredContent only (1x, as json) |
| [no_content_key](../probe/runs/pi@1.5.0/codemode/both-stdio/tools.result.no_content_key/record.json) | codemode (default) | stdio | `2025-11-25` | 1.5.0 | Windows | ⟨…⟩ envelope (content 0x, structuredContent 1x); called through codemode, the client did not name the tool to the model and the mock supplied the name |
| [no_content_key](../probe/runs/pi@1.5.0/deferred/both-stdio/tools.result.no_content_key/record.json) | deferred (setting) | stdio | `2025-11-25` | 1.5.0 | Windows | {…} structuredContent only (1x, as json) |
| **tools.result.isError** | | | | | | |
| [is_error](../probe/runs/pi@1.5.0/default/both-http/tools.result.is_error/record.json) | default (setting) | http | `2025-11-25` | 1.5.0 | Windows | […] content only (1x, as text) |
| [is_error](../probe/runs/pi@1.5.0/default/both-stdio/tools.result.is_error/record.json) | default (setting) | stdio | `2025-11-25` | 1.5.0 | Windows | […] content only (1x, as text) |
| [is_error](../probe/runs/pi@1.5.0/anthropic/both-stdio/tools.result.is_error/record.json) | anthropic (setting) | stdio | `2025-11-25` | 1.5.0 | Windows | […] content only (1x, as text) |
| [is_error](../probe/runs/pi@1.5.0/codemode/both-stdio/tools.result.is_error/record.json) | codemode (default) | stdio | `2025-11-25` | 1.5.0 | Windows | ⟨…⟩ envelope (content 1x, structuredContent 1x); called through codemode, the client did not name the tool to the model and the mock supplied the name |
| [is_error](../probe/runs/pi@1.5.0/deferred/both-stdio/tools.result.is_error/record.json) | deferred (setting) | stdio | `2025-11-25` | 1.5.0 | Windows | […] content only (1x, as text) |
| **tools.result.media** | | | | | | |
| [with_image](../probe/runs/pi@1.5.0/default/both-http/tools.result.with_image/record.json) | default (setting) | http | `2025-11-25` | 1.5.0 | Windows | […] content only (1x, as text); image reached the model as an image part |
| [with_image](../probe/runs/pi@1.5.0/default/both-stdio/tools.result.with_image/record.json) | default (setting) | stdio | `2025-11-25` | 1.5.0 | Windows | […] content only (1x, as text); image reached the model as an image part |
| [with_image](../probe/runs/pi@1.5.0/anthropic/both-stdio/tools.result.with_image/record.json) | anthropic (setting) | stdio | `2025-11-25` | 1.5.0 | Windows | […] content only (1x, as blocks); image reached the model as an image part |
| [with_image](../probe/runs/pi@1.5.0/codemode/both-stdio/tools.result.with_image/record.json) | codemode (default) | stdio | `2025-11-25` | 1.5.0 | Windows | ⟨…⟩ envelope (content 1x, structuredContent 1x); image reached the model as base64 text; called through codemode, the client did not name the tool to the model and the mock supplied the name |
| [with_image](../probe/runs/pi@1.5.0/deferred/both-stdio/tools.result.with_image/record.json) | deferred (setting) | stdio | `2025-11-25` | 1.5.0 | Windows | […] content only (1x, as text); image reached the model as an image part |
| **tools.result.outputSchema** | | | | | | |
| [schema_match](../probe/runs/pi@1.5.0/default/both-http/tools.result.schema_match/record.json) | default (setting) | http | `2025-11-25` | 1.5.0 | Windows | […] content only (1x, as text) |
| [schema_match](../probe/runs/pi@1.5.0/default/both-stdio/tools.result.schema_match/record.json) | default (setting) | stdio | `2025-11-25` | 1.5.0 | Windows | […] content only (1x, as text) |
| [schema_match](../probe/runs/pi@1.5.0/anthropic/both-stdio/tools.result.schema_match/record.json) | anthropic (setting) | stdio | `2025-11-25` | 1.5.0 | Windows | […] content only (1x, as text) |
| [schema_match](../probe/runs/pi@1.5.0/codemode/both-stdio/tools.result.schema_match/record.json) | codemode (default) | stdio | `2025-11-25` | 1.5.0 | Windows | ⟨…⟩ envelope (content 1x, structuredContent 1x); called through codemode, the client did not name the tool to the model and the mock supplied the name |
| [schema_match](../probe/runs/pi@1.5.0/deferred/both-stdio/tools.result.schema_match/record.json) | deferred (setting) | stdio | `2025-11-25` | 1.5.0 | Windows | […] content only (1x, as text) |
| [schema_mismatch](../probe/runs/pi@1.5.0/default/both-http/tools.result.schema_mismatch/record.json) | default (setting) | http | `2025-11-25` | 1.5.0 | Windows | […] content only (1x, as text) |
| [schema_mismatch](../probe/runs/pi@1.5.0/default/both-stdio/tools.result.schema_mismatch/record.json) | default (setting) | stdio | `2025-11-25` | 1.5.0 | Windows | […] content only (1x, as text) |
| [schema_mismatch](../probe/runs/pi@1.5.0/anthropic/both-stdio/tools.result.schema_mismatch/record.json) | anthropic (setting) | stdio | `2025-11-25` | 1.5.0 | Windows | […] content only (1x, as text) |
| [schema_mismatch](../probe/runs/pi@1.5.0/codemode/both-stdio/tools.result.schema_mismatch/record.json) | codemode (default) | stdio | `2025-11-25` | 1.5.0 | Windows | ⟨…⟩ envelope (content 1x, structuredContent 1x); called through codemode, the client did not name the tool to the model and the mock supplied the name |
| [schema_mismatch](../probe/runs/pi@1.5.0/deferred/both-stdio/tools.result.schema_mismatch/record.json) | deferred (setting) | stdio | `2025-11-25` | 1.5.0 | Windows | […] content only (1x, as text) |
| **tools.result.structuredContent** | | | | | | |
| [mirror](../probe/runs/pi@1.5.0/default/both-http/tools.result.mirror/record.json) | default (setting) | http | `2025-11-25` | 1.5.0 | Windows | payload once (as json) |
| [mirror](../probe/runs/pi@1.8.0/default/modern-http/tools.result.mirror/record.json) | default (setting) | http modern | `2026-07-28` | 1.8.0 | Windows | payload once (as json) |
| [mirror](../probe/runs/pi@1.5.0/default/both-stdio/tools.result.mirror/record.json) | default (setting) | stdio | `2025-11-25` | 1.5.0 | Windows | payload once (as json) |
| [mirror](../probe/runs/pi@1.8.0/default/modern-stdio/tools.result.mirror/record.json) | default (setting) | stdio modern | `2026-07-28` | 1.8.0 | Windows | payload once (as json) |
| [mirror](../probe/runs/pi@1.5.0/anthropic/both-stdio/tools.result.mirror/record.json) | anthropic (setting) | stdio | `2025-11-25` | 1.5.0 | Windows | payload once (as json) |
| [mirror](../probe/runs/pi@1.8.0/codemode/modern-http/tools.result.mirror/record.json) | codemode (default) | http modern | `2026-07-28` | 1.8.0 | Windows | ⟨…⟩ envelope (payload 2x); called through codemode, the client did not name the tool to the model and the mock supplied the name |
| [mirror](../probe/runs/pi@1.5.0/codemode/both-stdio/tools.result.mirror/record.json) | codemode (default) | stdio | `2025-11-25` | 1.5.0 | Windows | ⟨…⟩ envelope (payload 2x); called through codemode, the client did not name the tool to the model and the mock supplied the name |
| [mirror](../probe/runs/pi@1.5.0/deferred/both-stdio/tools.result.mirror/record.json) | deferred (setting) | stdio | `2025-11-25` | 1.5.0 | Windows | payload once (as json) |
| [mirror](../probe/runs/pi@1.8.0/mcp-2026-07-28/both-http/tools.result.mirror/record.json) | mcp-2026-07-28 (setting) | http | `2026-07-28` | 1.8.0 | Windows | payload once (as json) |
| [sc_empty](../probe/runs/pi@1.5.0/default/both-http/tools.result.sc_empty/record.json) | default (setting) | http | `2025-11-25` | 1.5.0 | Windows | […] content only (1x, as text) |
| [sc_empty](../probe/runs/pi@1.5.0/default/both-stdio/tools.result.sc_empty/record.json) | default (setting) | stdio | `2025-11-25` | 1.5.0 | Windows | […] content only (1x, as text) |
| [sc_empty](../probe/runs/pi@1.5.0/anthropic/both-stdio/tools.result.sc_empty/record.json) | anthropic (setting) | stdio | `2025-11-25` | 1.5.0 | Windows | […] content only (1x, as text) |
| [sc_empty](../probe/runs/pi@1.5.0/codemode/both-stdio/tools.result.sc_empty/record.json) | codemode (default) | stdio | `2025-11-25` | 1.5.0 | Windows | ⟨…⟩ envelope (content 1x, structuredContent 0x); called through codemode, the client did not name the tool to the model and the mock supplied the name |
| [sc_empty](../probe/runs/pi@1.5.0/deferred/both-stdio/tools.result.sc_empty/record.json) | deferred (setting) | stdio | `2025-11-25` | 1.5.0 | Windows | […] content only (1x, as text) |
| [sc_null](../probe/runs/pi@1.5.0/default/both-http/tools.result.sc_null/record.json) | default (setting) | http | `2025-11-25` | 1.5.0 | Windows | […] content only (1x, as text) |
| [sc_null](../probe/runs/pi@1.5.0/default/both-stdio/tools.result.sc_null/record.json) | default (setting) | stdio | `2025-11-25` | 1.5.0 | Windows | […] content only (1x, as text) |
| [sc_null](../probe/runs/pi@1.5.0/anthropic/both-stdio/tools.result.sc_null/record.json) | anthropic (setting) | stdio | `2025-11-25` | 1.5.0 | Windows | […] content only (1x, as text) |
| [sc_null](../probe/runs/pi@1.5.0/codemode/both-stdio/tools.result.sc_null/record.json) | codemode (default) | stdio | `2025-11-25` | 1.5.0 | Windows | ⟨…⟩ envelope (content 1x, structuredContent 0x); called through codemode, the client did not name the tool to the model and the mock supplied the name |
| [sc_null](../probe/runs/pi@1.5.0/deferred/both-stdio/tools.result.sc_null/record.json) | deferred (setting) | stdio | `2025-11-25` | 1.5.0 | Windows | […] content only (1x, as text) |
| [sc_string](../probe/runs/pi@1.5.0/default/both-http/tools.result.sc_string/record.json) | default (setting) | http | `2025-11-25` | 1.5.0 | Windows | […] content only (1x, as text) |
| [sc_string](../probe/runs/pi@1.5.0/default/both-stdio/tools.result.sc_string/record.json) | default (setting) | stdio | `2025-11-25` | 1.5.0 | Windows | […] content only (1x, as text) |
| [sc_string](../probe/runs/pi@1.5.0/anthropic/both-stdio/tools.result.sc_string/record.json) | anthropic (setting) | stdio | `2025-11-25` | 1.5.0 | Windows | […] content only (1x, as text) |
| [sc_string](../probe/runs/pi@1.5.0/codemode/both-stdio/tools.result.sc_string/record.json) | codemode (default) | stdio | `2025-11-25` | 1.5.0 | Windows | ⟨…⟩ envelope (content 1x, structuredContent 1x); called through codemode, the client did not name the tool to the model and the mock supplied the name |
| [sc_string](../probe/runs/pi@1.5.0/deferred/both-stdio/tools.result.sc_string/record.json) | deferred (setting) | stdio | `2025-11-25` | 1.5.0 | Windows | […] content only (1x, as text) |
| [structured_only](../probe/runs/pi@1.5.0/default/both-http/tools.result.structured_only/record.json) | default (setting) | http | `2025-11-25` | 1.5.0 | Windows | {…} structuredContent only (1x, as json) |
| [structured_only](../probe/runs/pi@1.8.0/default/modern-http/tools.result.structured_only/record.json) | default (setting) | http modern | `2026-07-28` | 1.8.0 | Windows | {…} structuredContent only (1x, as json) |
| [structured_only](../probe/runs/pi@1.5.0/default/both-stdio/tools.result.structured_only/record.json) | default (setting) | stdio | `2025-11-25` | 1.5.0 | Windows | {…} structuredContent only (1x, as json) |
| [structured_only](../probe/runs/pi@1.8.0/default/modern-stdio/tools.result.structured_only/record.json) | default (setting) | stdio modern | `2026-07-28` | 1.8.0 | Windows | {…} structuredContent only (1x, as json) |
| [structured_only](../probe/runs/pi@1.5.0/anthropic/both-stdio/tools.result.structured_only/record.json) | anthropic (setting) | stdio | `2025-11-25` | 1.5.0 | Windows | {…} structuredContent only (1x, as json) |
| [structured_only](../probe/runs/pi@1.8.0/codemode/modern-http/tools.result.structured_only/record.json) | codemode (default) | http modern | `2026-07-28` | 1.8.0 | Windows | ⟨…⟩ envelope (content 0x, structuredContent 1x); called through codemode, the client did not name the tool to the model and the mock supplied the name |
| [structured_only](../probe/runs/pi@1.5.0/codemode/both-stdio/tools.result.structured_only/record.json) | codemode (default) | stdio | `2025-11-25` | 1.5.0 | Windows | ⟨…⟩ envelope (content 0x, structuredContent 1x); called through codemode, the client did not name the tool to the model and the mock supplied the name |
| [structured_only](../probe/runs/pi@1.5.0/deferred/both-stdio/tools.result.structured_only/record.json) | deferred (setting) | stdio | `2025-11-25` | 1.5.0 | Windows | {…} structuredContent only (1x, as json) |
| [structured_only](../probe/runs/pi@1.8.0/mcp-2026-07-28/both-http/tools.result.structured_only/record.json) | mcp-2026-07-28 (setting) | http | `2026-07-28` | 1.8.0 | Windows | {…} structuredContent only (1x, as json) |
| [summary_and_data](../probe/runs/pi@1.5.0/default/both-http/tools.result.summary_and_data/record.json) | default (setting) | http | `2025-11-25` | 1.5.0 | Windows | […] content only (1x, as text) |
| [summary_and_data](../probe/runs/pi@1.8.0/default/modern-http/tools.result.summary_and_data/record.json) | default (setting) | http modern | `2026-07-28` | 1.8.0 | Windows | […] content only (1x, as text) |
| [summary_and_data](../probe/runs/pi@1.5.0/default/both-stdio/tools.result.summary_and_data/record.json) | default (setting) | stdio | `2025-11-25` | 1.5.0 | Windows | […] content only (1x, as text) |
| [summary_and_data](../probe/runs/pi@1.8.0/default/modern-stdio/tools.result.summary_and_data/record.json) | default (setting) | stdio modern | `2026-07-28` | 1.8.0 | Windows | […] content only (1x, as text) |
| [summary_and_data](../probe/runs/pi@1.5.0/anthropic/both-stdio/tools.result.summary_and_data/record.json) | anthropic (setting) | stdio | `2025-11-25` | 1.5.0 | Windows | […] content only (1x, as text) |
| [summary_and_data](../probe/runs/pi@1.8.0/codemode/modern-http/tools.result.summary_and_data/record.json) | codemode (default) | http modern | `2026-07-28` | 1.8.0 | Windows | ⟨…⟩ envelope (content 1x, structuredContent 1x); called through codemode, the client did not name the tool to the model and the mock supplied the name |
| [summary_and_data](../probe/runs/pi@1.5.0/codemode/both-stdio/tools.result.summary_and_data/record.json) | codemode (default) | stdio | `2025-11-25` | 1.5.0 | Windows | ⟨…⟩ envelope (content 1x, structuredContent 1x); called through codemode, the client did not name the tool to the model and the mock supplied the name |
| [summary_and_data](../probe/runs/pi@1.5.0/deferred/both-stdio/tools.result.summary_and_data/record.json) | deferred (setting) | stdio | `2025-11-25` | 1.5.0 | Windows | […] content only (1x, as text) |
| [summary_and_data](../probe/runs/pi@1.8.0/mcp-2026-07-28/both-http/tools.result.summary_and_data/record.json) | mcp-2026-07-28 (setting) | http | `2026-07-28` | 1.8.0 | Windows | […] content only (1x, as text) |

## Research notes

- [pi signs in with a Client ID Metadata Document on pi.dev, and switches to a per-server document when the authorization server sends no iss](../research/pi-uses-a-per-server-client-id-document-without-iss.md) — *idiosyncrasy*. Since 1.5.0 pi prefers its Client ID Metadata Document on pi.dev over dynamic registration. When the authorization server does not advertise the RFC 9207 iss parameter, pi uses a document and a callback path derived from the MCP server URL.
- [pi does not declare MCP tools to the model by default](../research/pi-keeps-mcp-tools-out-of-the-models-tool-list.md) — *idiosyncrasy*. pi's default exposure for an MCP server is codemode. The model gets no declaration for the server's tools, only a codemode tool and one line per server in the system prompt, and reaches the tools from scripts it writes. deferred, direct and hidden are set per server or per tool.
- [pi runs the official client conformance suite in CI against a committed baseline](../research/pi-runs-the-official-conformance-suite-in-ci.md) — *nuance*. pi's CI runs the client scenarios of @modelcontextprotocol/conformance 0.2.0-alpha.11 at four revisions and compares each check with baseline.json. Three scenarios are baselined as failing at 2025-11-25 and twelve at 2026-07-28, and stdio is not exercised.
- [pi sends initialize first and speaks 2026-07-28 only with a server that rejects it](../research/pi-sends-initialize-first-and-turns-to-2026-07-28-only-when-rejected.md) — *nuance*. Since 1.8.0 pi speaks the stateless `2026-07-28` revision. By default it still opens with `initialize` and sends `server/discover` only after a rejection, so a server that speaks both gets the handshake unless its entry sets `protocol: "2026-07-28"`.
- [research/tool-results/pi-mono-tool-result-handling.md](https://github.com/olaservo/canimcp/blob/7b846008eedbeb5e2a22883e16e31069b0acc8ae/research/tool-results/pi-mono-tool-result-handling.md) — *tools.result*, read 2026-11-16 at `7b846008eedbeb5e2a22883e16e31069b0acc8ae` in olaservo/canimcp. The read tier for tool result handling is recorded in the linked client note; this entry summarises its note, which read the pi source at 8636e21.

## Provenance

Read at `e85bdbe1` on 2026-12-25, from `main` of https://github.com/earendil-works/pi.git. That commit was authored 2026-12-25.

**SDK.** Hand-written client, published as @earendil-works/pi-mcp (1.11.0 at this commit, declared 1.11.0). pi's own client, a workspace package in the same repo, published to npm at the version of the coding agent. It is hand-written and has two runtime dependencies, cross-spawn and pi's own @earendil-works/pi-schema; nothing in the repo imports an official MCP SDK. The only @modelcontextprotocol/sdk string in package-lock.json is an optional peer of @google/genai, and the lockfile has no entry that installs it. Only the OAuth code is derived: flow.ts and discovery.ts are adapted from typescript-sdk v1.29.0 src/client/auth.ts, with the licence in THIRD_PARTY_NOTICES. The lockfile resolves the package as a link to packages/mcp. No patches directory, patch-package or patchedDependencies; the one npm override is protobufjs. pinsProtocolVersion is left unset because LATEST_PROTOCOL_VERSION is pi's own constant. The coding agent never passes the protocolVersion option, and the option is typed to the four supported revisions. 2026-07-28 is a separate constant, STATELESS_PROTOCOL_VERSION, reached through server/discover.

Paths read:

- `packages/mcp/src/client.ts`
- `packages/mcp/src/protocol/types.ts`
- `packages/mcp/src/protocol/stateless.ts`
- `packages/mcp/src/protocol/http-headers.ts`
- `packages/mcp/src/config-schema.ts`
- `packages/mcp/src/config.ts`
- `packages/mcp/src/naming.ts`
- `packages/mcp/src/transports/`
- `packages/mcp/src/oauth/`
- `packages/mcp/package.json`
- `packages/coding-agent/src/extensions/mcp/`
- `packages/coding-agent/src/extensions/index.ts`
- `packages/coding-agent/src/extensions/codemode/`
- `packages/coding-agent/src/extensions/tool-search/`
- `packages/coding-agent/src/core/mcp-servers.ts`
- `packages/coding-agent/package.json`
- `packages/coding-agent/docs/mcp.md`
- `packages/coding-agent/test/mcp-conformance/`
- `apps/roam/plugins/mcp/`

Source is not vendored. To reproduce any claim above, check out that commit in the client's repository.

---

Generated from `data/clients.json`, `data/verified/pi.json` by `scripts/build-cards.js`. Edit the registry, rerun the probe or the ingest, not this file.
