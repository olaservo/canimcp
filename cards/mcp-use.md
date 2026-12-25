# mcp-use

Open source MCP framework from mcp-use, Inc. with a TypeScript binding and a Python binding in one repository. The client side is @mcp-use/client (MCPClient, connectors, OAuth, React hooks) and @mcp-use/agent (MCPAgent, a provider-neutral tool loop) in TypeScript, and the mcp-use PyPI package (MCPClient and a LangChain MCPAgent) in Python. The repository also holds an MCP server framework (the mcp-use npm package), an inspector, a CLI, a scaffolder, a tunnel and an MCP Apps view SDK, which are out of scope here. The rows describe a default MCPClient and MCPAgent construction of the TypeScript binding, which the root README presents as the framework and which runs on the v2 SDK. Row notes say where the Python binding differs. Since #3263 (2026-12-09) a workflow closes outside pull requests that touch only @mcp-use/agent, with a comment that the package is no longer supported. The package still releases, 2.0.31 at this commit. Both bindings send anonymized telemetry to PostHog by default.

## At a glance

| | |
|---|---|
| Registry id | `mcp-use` |
| Vendor | mcp-use, Inc. |
| Kind | framework. A library an application embeds. A capability row is what a default install declares, and the embedding application can change it. |
| Category | library |
| Platforms | windows, macos, linux, web |
| Licence | MIT |
| Source | <https://github.com/mcp-use/mcp-use> |
| Home | <https://mcp-use.com/> |
| Wire names | `mcp-use`, `http-connector`, `stdio-connector` |
| SDK | `@modelcontextprotocol/client` 2.5.0 · official TypeScript SDK · unpatched |
| Prefers | `2026-07-28` |
| Speaks | `2024-11-05`, `2025-03-26`, `2025-06-18`, `2025-11-25`, `2026-07-28` |
| Rows describe | `2026-07-28`. What differs on `2025-11-25` is listed under "On 2025-11-25" below |
| Source last updated | 2026-12-18 |
| Last read | 2026-12-25 |
| Probed | `1.7.1`, `2.0.31` (see below) |

## Capabilities

| Capability | Status | Known by | At |
|---|---|---|---|
| **Transports** |  |  |  |
| &nbsp;&nbsp;↳ stdio | ● full | read | `2025-11-25` |
| &nbsp;&nbsp;↳ sse | ○ unsupported | read | `2025-11-25`, `2026-07-28` |
| &nbsp;&nbsp;↳ streamableHttp | ● full | read | `2025-11-25`, `2026-07-28` |
| **Authentication** |  |  |  |
| &nbsp;&nbsp;↳ oauth | ● full | read | `2025-11-25`, `2026-07-28` |
| &nbsp;&nbsp;↳ header | ● full | read | `2025-11-25`, `2026-07-28` |
| **Tools** | ● full | read | `2026-07-28` |
| &nbsp;&nbsp;↳ listChanged | ◐ partial | read | `2025-11-25`, `2026-07-28` |
| **Resources** | ◐ partial | read | `2025-11-25`, `2026-07-28` |
| &nbsp;&nbsp;↳ listChanged | ◐ partial | read | `2026-07-28` |
| &nbsp;&nbsp;↳ subscribe | ◇ opt-in | read | `2026-07-28` |
| **Prompts** | ● full | read | `2026-07-28` |
| &nbsp;&nbsp;↳ listChanged | ◐ partial | read | `2026-07-28` |
| **Completions** | ◇ opt-in | read | `2026-07-28` |
| **Sampling** | ◇ opt-in | read | `2026-07-28` |
| **Elicitation** | ◇ opt-in | read | `2026-07-28` |
| &nbsp;&nbsp;↳ form | ◇ opt-in | read ⇧ | `2026-07-28` |
| &nbsp;&nbsp;↳ url | ◇ opt-in | read ⇧ | `2026-07-28` |
| **Roots** | ● full | read | `2025-11-25`, `2026-07-28` |
| &nbsp;&nbsp;↳ listChanged | ● full | read | `2026-07-28` |
| **Logging** | ◇ opt-in | read | `2026-07-28` |
| **Instructions** | ◇ opt-in | read | `2026-07-28` |
| **Icons** | ○ unsupported | read | `2026-07-28` |
| **JSON Schema** |  |  |  |
| **Extensions** | | | |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/ui | ◇ opt-in | read | `2026-07-28` |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/tasks | ○ unsupported | read | `2026-07-28` |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/skills | ◇ opt-in | read | `2026-07-28` |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/events | ◇ opt-in | read | `2025-11-25` |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ poll | ◇ opt-in | read | `2026-07-28` |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ push | ○ unsupported | read | `2026-07-28` |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ webhook | ◇ opt-in | read | `2026-07-28` |
| **Beyond the spec** |  |  |  |
| &nbsp;&nbsp;↳ modelInitiatedResourceRead | ◐ partial | read | `2026-07-28` |
| &nbsp;&nbsp;↳ deferredToolLoading | ◇ opt-in | read, verified | `2025-11-25`, `2026-07-28` |

`●` full  `◐` partial  `◇` opt-in  `○` unsupported  `·` untested  `—` not recorded  `⇧` rests on the parent capability's evidence

Not recorded means nobody has looked, which is not the same claim as unsupported. Under tools.result, full means the field reaches the model on the default conversational path, partial means it does under a condition the notes name, and unsupported means it never does.

## On 2025-11-25

When a server's newest revision is `2025-11-25`, mcp-use negotiates it and these rows differ from the table above. Every other row holds on `2025-11-25` too.

| Capability | Status | Known by | At |
|---|---|---|---|
| **Tools** |  |  |  |
| &nbsp;&nbsp;↳ listChanged | ◐ partial |  |  |
| **Elicitation** | ◇ opt-in |  |  |

- **tools.listChanged** — The server pushes the notification on the session and the connector cache refreshes. The agent still keeps its initial list.
- **elicitation** — Server-initiated elicitation/create requests go to onElicitation. Default stdio connections are on this revision.

## How tool deferral works

While deferral is on. More than one value means it changes with the model, a setting, the product or the size of the catalog.

| | |
|---|---|
| Model sees first | nothing |
| Starts | always |
| Search run by | client, no search |
| Found tool called | as an ordinary tool, from a script |

## What the table flattens

- **transports.stdio** — StdioConnector, Node only, built from a config entry with command, args, env, cwd and stderr. The child gets the SDK's safe default environment plus env, and stderr is piped to errlog by default. Its protocolNegotiation defaults to legacy, so a stdio server gets the initialize handshake at 2025-11-25 unless the entry sets auto or a pin. Python: StdioConnector on the SDK's stdio_client.
- **transports.sse** — The TypeScript HttpConnector creates only a StreamableHTTPClientTransport and has no SSE fallback. A failed streamable connection becomes an error. Python differs: HttpConnector tries streamable HTTP and falls back to SSE on any failure. Checked: the TypeScript client package and the Python connector.
- **transports.streamableHttp** — HttpConnector on the SDK's StreamableHTTPClientTransport, with a 10 second connect timeout and two reconnection retries by default. protocolNegotiation defaults to auto: the SDK sends server/discover at 2026-07-28 and falls back to initialize for a 2025-era server. A gatewayUrl option routes MCP requests through a proxy with X-Target-URL. A legacy session gets a DELETE on close. The browser MCPClient builds the same connector. Python: streamable HTTP on mcp 1.x, initialize only.
- **authentication.oauth** — On by default. MCPClient attaches an OAuth provider to every HTTP server whose entry has no authProvider, no authToken and no Authorization header, unless oauth is false. A connect or later request that needs authorization runs the flow and retries once. The Node provider listens on 127.0.0.1:33418 (walking up 10 ports, then an ephemeral port), opens the browser, and persists client registrations and tokens under ~/.mcp-use/oauth with mode 0600. Client metadata is a public client with authorization_code and refresh_token grants. DCR, PKCE, RFC 9728 discovery, the resource parameter and the RFC 9207 iss check run in the SDK. A Client ID Metadata Document is used only when the clientMetadataUrl option is set. After an anonymous connection, RFC 9728 metadata is probed for 2 seconds to mark mixed-auth servers. The browser entry uses a popup or redirect. Since @mcp-use/client 2.5.2 the browser provider also fetches the resource_metadata URL named in a 401 challenge as OAuth metadata when its path has no /.well-known/ segment, with no caching and through the OAuth proxy when one is configured. Python: the default auth {} also builds an OAuth helper, written by mcp-use on authlib, with a callback on localhost:8080, DCR, PKCE S256, CIMD when client_metadata_url is set and tokens under ~/.mcp_use/tokens. A server with no discoverable OAuth metadata connects without auth.
- **authentication.header** — headers on an HTTP entry are sent on every transport request, and authToken adds Authorization: Bearer. Either one turns off the default OAuth provider. Python: headers and a string auth as a bearer token.
- **tools** — The connector lists tools at connect and caches them. MCPAgent turns every tool from every server into a provider tool, renaming duplicates with a numeric suffix, and drops names in disallowedTools. The agent builds its tool list once at initialize.
- **tools.listChanged** — mcp-use passes listChanged with autoRefresh for tools to the SDK, so the connector cache is refreshed and the notification is forwarded to onNotification handlers. On a 2026-07-28 connection the SDK opens a subscriptions/listen stream for it when the server advertises tools.listChanged. MCPAgent does not rebuild its provider tools, so the model keeps the list from initialize. Python: the notification is logged and passed to message_handler, and nothing is refreshed.
- **resources** — MCPAgent reads resources by default (exposeResourcesAsTools true). At initialize it lists every resource across all pages and turns each concrete resource into a tool with no arguments that calls resources/read. Resource templates are not exposed. MCPClient also offers listResources, listResourceTemplates and readResource to the application. Python: the LangChain MCPAgent also exposes each resource as a tool, from the first page of resources/list.
- **resources.listChanged** — The SDK delivers the notification with autoRefresh off. mcp-use logs it and forwards it to onNotification handlers. The agent keeps the resource tools from initialize.
- **resources.subscribe** — subscribeToResource and unsubscribeFromResource exist on the connector and session. MCPAgent never calls them, and notifications/resources/updated reaches only an application onNotification handler. Not checked on a 2026-07-28 connection.
- **prompts** — MCPAgent exposes prompts by default (exposePromptsAsTools true). Each prompt becomes a tool whose arguments are strings, required unless the prompt marks them optional, and calling it runs prompts/get. MCPClient also offers listPrompts and getPrompt. Python: the same, through LangChain tools.
- **prompts.listChanged** — Delivered with autoRefresh off, logged and forwarded to onNotification handlers. The agent keeps the prompt tools from initialize.
- **completions** — complete() on the connector and session sends completion/complete. MCPAgent never calls it. The inspector uses it.
- **sampling** — Declared only when onSampling is passed to MCPClient, to a config root or to a server entry. The callback answers sampling/createMessage, and on a 2026-07-28 connection the SDK uses the same handler for input_required rounds. MCPAgent passes no callback. The option is marked deprecated in the source. Python: sampling_callback on MCPClient.
- **elicitation** — Declared only when onElicitation is passed. Form and url are declared together and both go to the one callback. mcp-use exports accept, decline, cancel and default-filling helpers for writing one. MCPAgent passes no callback. Python: elicitation_callback on MCPClient.
- **elicitation.form** — Through the application's onElicitation callback.
- **elicitation.url** — Declared with form whenever a callback is passed. The callback receives the URL request and has to open it itself.
- **roots** — Declared on every connection with listChanged true, by both bindings. roots/list returns the roots from the config entry, empty by default. setRoots replaces them and sends notifications/roots/list_changed. The TypeScript source marks roots as kept for v1 compatibility.
- **roots.listChanged** — Sent by setRoots on a connected client.
- **logging** — notifications/message falls through to the fallback notification handler and reaches only onNotification callbacks the application registers. Nothing is logged by default and logging/setLevel is never sent. Python: logging_callback on MCPClient, otherwise the SDK default.
- **instructions** — The connector exposes the server's instructions through an instructions getter. MCPAgent's system prompt is its own string or the application's, and server instructions are never added to it.
- **icons** — serverInfo.icons is cached on the connector and MCPAgent ignores it. The default clientInfo sends an icon, title, description and websiteUrl. The React useMcp hook uses the first server icon as a favicon, which is application code.
- **jsonSchema** — Both connectors install DialectJsonSchemaValidator, which maps a $schema URI to the matching @cfworker/json-schema draft and treats a schema with no $schema as 2020-12. An unknown $schema falls back to the SDK's strict validator. It exists because the v2 SDK rejects non-2020-12 output schemas from older servers. Used for tool output validation in the SDK.
- **extensions.io.modelcontextprotocol/ui** — clientOptions.capabilities.views true expands to the extension with mimeTypes text/html;profile=mcp-app. Off by default. The React entry renders views with @modelcontextprotocol/ext-apps. MCPAgent does not render them.
- **extensions.io.modelcontextprotocol/skills** — The session has listSkills, listAllSkills, getSkill and readResourceDirectory, sent as raw requests. Since @mcp-use/client 2.6.0 connection.skills returns the SDK's SkillsClient on a connected HTTP or stdio connection. Its list() walks the catalog's pages and throws on an invalid entry, and read() checks a static file's size and SHA-256 digest and the SKILL.md frontmatter against the entry. MCPAgent calls none of these and the client declares nothing for the extension by default. The React useMcp hook lists all skills at connect when the server advertises the extension.
- **extensions.io.modelcontextprotocol/tasks** — No code in either client package sends tasks/* or declares a tasks capability or extension.
- **extensions.io.modelcontextprotocol/events** — Since @mcp-use/client 2.5.0 (#3211) the TypeScript HTTP connector declares the extension, and @mcp-use/client/events exports listEvents, pollEvents, subscribeEvent, unsubscribeEvent and createWebhookReceiver for the application. They are marked experimental, and MCPAgent does not call them, so no event reaches a model unless the application wires it. The stdio connector declares nothing. The Python binding builds a ClientSession with no extension capabilities, and mcp 1.30.0, the newest release in its range, has no events code and cannot negotiate 2026-07-28. Since @mcp-use/client 2.6.0 an application can install SDK client extensions through clientOptions.extensions (experimental). An installed one with the events id replaces this default declaration.
- **extensions.io.modelcontextprotocol/events.poll** — pollEvents sends events/poll with the cursor the application passes. The application calls it.
- **extensions.io.modelcontextprotocol/events.push** — No code in the repo sends events/stream.
- **extensions.io.modelcontextprotocol/events.webhook** — subscribeEvent sends events/subscribe with delivery mode webhook, a callback URL and a secret. createWebhookReceiver verifies the signature, answers the verification challenge and drops duplicate deliveries. The application calls both and hosts the callback.
- **bonusFeatures.modelInitiatedResourceRead** — Each concrete resource listed at initialize becomes its own tool with no arguments. The model cannot read a URI that was not listed, and templates are not exposed.
- **bonusFeatures.deferredToolLoading** — Set use_server_manager on the Python MCPAgent, or useServerManager on the MCPAgent in the TypeScript package's @mcp-use/agent/langchain entry. The MCPAgent of @mcp-use/agent itself has no such option and declares every tool. The model starts with tools to list and connect to servers, and gets a server's tools in full once it connects to that server. One server is active at a time. The Python agent also has search_mcp_tools, a semantic search across all servers that needs the mcp-use[search] extra and returns names and descriptions, 100 tools by default. The TypeScript server manager has no search tool. Separately, code_mode on the Python MCPClient, or codeMode in TypeScript with the LangChain agent, gives the agent only execute_code and search_tools, and the model calls MCP tools from the code it writes. The probe did not run code mode.

## Verified by the probe

10 records from the live probe (`probe/`), client versions `1.7.1`, `2.0.31`. Each row is one run against the instrumented fixture server with the model mocked; a tool-result verdict says which fixture fields reached the model. Glyphs: `[…]` content, `{…}` structuredContent, `⟨…⟩` the whole envelope, `"…"` a placeholder. Rows whose scenario starts with `conformance/` come from the MCP conformance suite, run through the same adapter; their verdict counts the checks. A config name is followed by its kind when the two differ: `setting` is a switch the client documents, `harness` is probe-written code that uses an API the client leaves to the application. A config that turns on the client's experimental flags names them, and what it shows is experimental behaviour of the build. OS is the system the client ran on, with runs in Docker or WSL counted as Linux. The scenario link opens the record; the raw captures sit next to a probe record, and a conformance link opens the run summary. Overlays: `data/verified/mcp-use-py.json`, `data/verified/mcp-use.json`.

| Scenario | Config | Run | At | Version | OS | Verdict |
|---|---|---|---|---|---|---|
| **tools** | | | | | | |
| [tools.discovery.large](../probe/runs/mcp-use@2.0.31/default/both-stdio/tools.discovery.large/record.json) | default | stdio | `2025-11-25` | 2.0.31 | Linux | request 1: 100 of 100 extra tools declared; tool definitions has 100 names, 100 descriptions, 100 schemas \| fixture tool called |
| [tools.discovery.large](../probe/runs/mcp-use@2.0.31/langchain/both-stdio/tools.discovery.large/record.json) | langchain (setting) | stdio | `2025-11-25` | 2.0.31 | Linux | request 1: 100 of 100 extra tools declared; tool definitions has 100 names, 100 descriptions, 100 schemas; the system prompt has 100 names, 100 descriptions, 0 schemas \| fixture tool called |
| [tools.discovery.large](../probe/runs/mcp-use@2.0.31/langchain-server-manager/both-stdio/tools.discovery.large/record.json) | langchain-server-manager (setting) | stdio | `2025-11-25` | 2.0.31 | Linux | request 1: 0 of 100 extra tools declared; no trace of the others \| request 3: 100 of 100 extra tools declared; tool definitions has 100 names, 100 descriptions, 100 schemas; the system prompt has 100 names, 100 descriptions, 0 schemas \| fixture tool called |
| [tools.discovery.large](../probe/runs/mcp-use-py@1.7.1/python/both-stdio/tools.discovery.large/record.json) | python (default) | stdio | `2025-11-25` | 1.7.1 | Linux | request 1: 100 of 100 extra tools declared; the system prompt has 100 names, 100 descriptions, 0 schemas; tool definitions has 100 names, 100 descriptions, 100 schemas \| fixture tool called |
| [tools.discovery.large](../probe/runs/mcp-use-py@1.7.1/python-server-manager/both-stdio/tools.discovery.large/record.json) | python-server-manager (setting) | stdio | `2025-11-25` | 1.7.1 | Linux | request 1: 0 of 100 extra tools declared; no trace of the others \| request 2: 0 of 100 extra tools declared; a tool result has 99 names, 99 descriptions, 0 schemas \| request 3: 100 of 100 extra tools declared; the system prompt has 100 names, 100 descriptions, 0 schemas; a tool result has 99 names, 99 descriptions, 0 schemas; tool definitions has 100 names, 100 descriptions, 100 schemas \| fixture tool called |
| [tools.discovery.small](../probe/runs/mcp-use@2.0.31/default/both-stdio/tools.discovery.small/record.json) | default | stdio | `2025-11-25` | 2.0.31 | Linux | request 1: 8 of 8 extra tools declared; tool definitions has 8 names, 8 descriptions, 8 schemas \| fixture tool called |
| [tools.discovery.small](../probe/runs/mcp-use@2.0.31/langchain/both-stdio/tools.discovery.small/record.json) | langchain (setting) | stdio | `2025-11-25` | 2.0.31 | Linux | request 1: 8 of 8 extra tools declared; tool definitions has 8 names, 8 descriptions, 8 schemas; the system prompt has 8 names, 8 descriptions, 0 schemas \| fixture tool called |
| [tools.discovery.small](../probe/runs/mcp-use@2.0.31/langchain-server-manager/both-stdio/tools.discovery.small/record.json) | langchain-server-manager (setting) | stdio | `2025-11-25` | 2.0.31 | Linux | request 1: 0 of 8 extra tools declared; no trace of the others \| request 3: 8 of 8 extra tools declared; tool definitions has 8 names, 8 descriptions, 8 schemas; the system prompt has 8 names, 8 descriptions, 0 schemas \| fixture tool called |
| [tools.discovery.small](../probe/runs/mcp-use-py@1.7.1/python/both-stdio/tools.discovery.small/record.json) | python (default) | stdio | `2025-11-25` | 1.7.1 | Linux | request 1: 8 of 8 extra tools declared; the system prompt has 8 names, 8 descriptions, 0 schemas; tool definitions has 8 names, 8 descriptions, 8 schemas \| fixture tool called |
| [tools.discovery.small](../probe/runs/mcp-use-py@1.7.1/python-server-manager/both-stdio/tools.discovery.small/record.json) | python-server-manager (setting) | stdio | `2025-11-25` | 1.7.1 | Linux | request 1: 0 of 8 extra tools declared; no trace of the others \| request 2: 0 of 8 extra tools declared; a tool result has 8 names, 8 descriptions, 0 schemas \| request 3: 8 of 8 extra tools declared; the system prompt has 8 names, 8 descriptions, 0 schemas; a tool result has 8 names, 8 descriptions, 0 schemas; tool definitions has 8 names, 8 descriptions, 8 schemas \| fixture tool called |

## Research notes

- [mcp-use probes 2026-07-28 over HTTP and stays on the handshake over stdio](../research/mcp-use-picks-the-protocol-era-by-transport.md) — *idiosyncrasy*. The TypeScript MCPClient sets the SDK's auto negotiation on HTTP servers, so they get server/discover at 2026-07-28 first, and keeps the SDK's legacy default on stdio, so a local server gets initialize at 2025-11-25. One client, one config file, two eras.
- [The mcp-use Python binding is capped below mcp 2 and has a WebSocket connector that skips the handshake](../research/mcp-use-python-binding-runs-on-the-1x-sdk.md) — *idiosyncrasy*. mcp-use 1.7.1 for Python declares mcp>=1.24.0,<2.0.0, so it speaks the initialize handshake up to 2025-11-25 only. Its lists stop at the first page, HTTP falls back to SSE, and its WebSocket connector is hand-written and sends initialize with no protocol version or clientInfo.
- [dist/public-CDeESV79.mjs](https://www.npmjs.com/package/@modelcontextprotocol/client/v/2.5.0) — *transports.streamableHttp*, read 2026-12-18 at `?` in @modelcontextprotocol/client. @modelcontextprotocol/client 2.5.0. DEFAULT_VERSION_NEGOTIATION_MODE is legacy, so auto on HTTP is mcp-use's setting.
- [dist/public-CDeESV79.mjs](https://www.npmjs.com/package/@modelcontextprotocol/client/v/2.5.0) — *authentication.oauth*, read 2026-12-18 at `?` in @modelcontextprotocol/client. @modelcontextprotocol/client 2.5.0. CIMD when the provider has clientMetadataUrl, the iss check, OpenID discovery URLs and S256 PKCE.
- [dist/public-CDeESV79.mjs](https://www.npmjs.com/package/@modelcontextprotocol/client/v/2.5.0) — *tools*, read 2026-12-18 at `?` in @modelcontextprotocol/client. @modelcontextprotocol/client 2.5.0. listTools with no cursor walks every page, capped at 64 by default.
- [dist/public-CDeESV79.mjs](https://www.npmjs.com/package/@modelcontextprotocol/client/v/2.5.0) — *tools.listChanged*, read 2026-12-18 at `?` in @modelcontextprotocol/client. @modelcontextprotocol/client 2.5.0. List-changed handlers, and the subscriptions/listen stream opened at connect on a modern connection.
- [dist/public-CDeESV79.mjs](https://www.npmjs.com/package/@modelcontextprotocol/client/v/2.5.0) — *sampling*, read 2026-12-18 at `?` in @modelcontextprotocol/client. @modelcontextprotocol/client 2.5.0. input_required rounds are fulfilled through the registered handlers.

## Provenance

Read at `d514bd71` on 2026-12-25, from `main` of https://github.com/mcp-use/mcp-use.git. That commit was authored 2026-12-18.

**SDK.** This block is the TypeScript binding. @mcp-use/client 2.6.0 pins @modelcontextprotocol/client and @modelcontextprotocol/core at exactly 2.5.0, @mcp-use/agent 2.0.31 pins @modelcontextprotocol/client at exactly 2.5.0, and pnpm-lock.yaml resolves 2.5.0. The pins moved from 2.3.1 in @mcp-use/client 2.5.1 and @mcp-use/agent 2.0.29. The workspace patchedDependencies patches @modelcontextprotocol/server 2.5.0, which the server package uses, and typedoc. The client SDK is not patched. patches/@modelcontextprotocol__sdk.patch is still in the tree and is not listed in patchedDependencies, so pnpm does not apply it. @modelcontextprotocol/sdk ^1.32.1 is a dev dependency of the agent package, from the workspace catalog. The SDK's version negotiation default is legacy. mcp-use sets auto on HTTP and keeps legacy on stdio, so the era is mcp-use's choice and pinsProtocolVersion is left unset. The Python binding (mcp-use 1.7.1 on PyPI) declares mcp>=1.24.0,<2.0.0 as a base dependency and commits no lockfile. On 2026-11-20 the newest release in range is mcp 1.30.0, whose LATEST_PROTOCOL_VERSION is 2025-11-25, so the Python binding cannot reach 2026-07-28. Its wire name is mcp-use with the package version. No Python patch or vendored SDK was found.

Paths read:

- `libraries/typescript/packages/client/src/core`
- `libraries/typescript/packages/client/src/transport`
- `libraries/typescript/packages/client/src/auth`
- `libraries/typescript/packages/client/src/utils/json-schema-validator.ts`
- `libraries/typescript/packages/client/package.json`
- `libraries/typescript/packages/agent/src/agents/mcp_agent.ts`
- `libraries/typescript/packages/agent/src/adapters`
- `libraries/typescript/packages/agent/package.json`
- `libraries/typescript/pnpm-workspace.yaml`
- `libraries/typescript/pnpm-lock.yaml`
- `libraries/python/mcp_use/client`
- `libraries/python/mcp_use/agents/mcpagent.py`
- `libraries/python/mcp_use/agents/adapters`
- `libraries/python/pyproject.toml`

Source is not vendored. To reproduce any claim above, check out that commit in the client's repository.

---

Generated from `data/clients.json`, `data/verified/mcp-use-py.json`, `data/verified/mcp-use.json` by `scripts/build-cards.js`. Edit the registry, rerun the probe or the ingest, not this file.
