# ChatGPT

ChatGPT on the web uses remote MCP servers through plugins. Access depends on the plan, workspace and installed plugin. Desktop and Codex configuration options have separate documentation. The scope here is the web client. Vendor guides count as declared evidence. Older lists and traffic are retained for comparison. A missing flag or a low declaration rate cannot establish lack of support.

## At a glance

| | |
|---|---|
| Registry id | `chatgpt` |
| Vendor | OpenAI |
| Curated declarations | [Apify’s client capability index at 2b28e97](https://github.com/apify/mcp-client-capabilities/blob/2b28e97/src/mcp_client_capabilities/mcp-clients.json) |
| Kind | host. A shipped application. A capability row is what it declares and implements. |
| Category | chat |
| Platforms | web |
| Licence | closed source |
| Home | <https://chatgpt.com> |
| Wire names | `openai-mcp`, `ChatGPT` |
| Speaks | `2025-06-18`, `2025-11-25`, `2026-07-28` |
| Rows describe | Web support on `2026-07-28`. See the sections below for `2025-11-25`, `2025-06-18`. |
| In traffic | evalstate/mcp-clients, window ending 2026-12-09 (see below) |

## Capabilities

| Capability | Status | Known by | At |
|---|---|---|---|
| **Protocol** |  |  |  |
| &nbsp;&nbsp;↳ mrtr | · untested |  |  |
| &nbsp;&nbsp;↳ protocolVersionHeader | · untested |  |  |
| &nbsp;&nbsp;↳ resultType | · untested |  |  |
| &nbsp;&nbsp;↳ serverDiscover | ◐ partial | declared | `2026-07-28` |
| &nbsp;&nbsp;↳ standardRequestHeaders | · untested |  |  |
| &nbsp;&nbsp;↳ initializeHandshake | · untested |  |  |
| &nbsp;&nbsp;↳ sseResumability | · untested |  |  |
| **Transports** |  |  |  |
| &nbsp;&nbsp;↳ stdio | ○ unsupported | declared |  |
| &nbsp;&nbsp;↳ streamableHttp | ● full | declared |  |
| &nbsp;&nbsp;↳ websocket | · untested |  |  |
| &nbsp;&nbsp;↳ sse | ● full | declared |  |
| **Authentication** |  |  |  |
| &nbsp;&nbsp;↳ oauth | ● full | declared |  |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ clientIdMetadataDocument | ● full | declared |  |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ dynamicRegistration | ● full | declared |  |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ issuerIdentification | ● full | declared |  |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ openIdConnectDiscovery | ● full | declared |  |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ protectedResourceMetadata | ● full | declared |  |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ resourceIndicators | ● full | declared |  |
| &nbsp;&nbsp;↳ header | · untested | declared |  |
| &nbsp;&nbsp;↳ headers | · untested | declared |  |
| &nbsp;&nbsp;↳ none | ● full | declared |  |
| **Tools** | ● full | declared | `2025-06-18` |
| &nbsp;&nbsp;↳ listChanged | · untested | declared |  |
| &nbsp;&nbsp;↳ result | ● full | declared |  |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ _meta | ○ unsupported | declared |  |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ audience | · untested | declared ⇧ |  |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ content | ● full | declared |  |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ isError | · untested | declared ⇧ |  |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ media | · untested | declared ⇧ |  |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ outputSchema | · untested | declared ⇧ |  |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ structuredContent | ● full | declared |  |
| **Resources** | ◐ partial | declared | `2025-06-18` |
| &nbsp;&nbsp;↳ listChanged | · untested | declared ⇧ | `2025-06-18` |
| &nbsp;&nbsp;↳ subscribe | · untested | declared ⇧ | `2025-06-18` |
| **Prompts** | · untested | declared | `2025-06-18` |
| &nbsp;&nbsp;↳ listChanged | · untested | declared ⇧ | `2025-06-18` |
| **Completions** | · untested |  |  |
| **Sampling** | · untested | declared | `2025-06-18` |
| &nbsp;&nbsp;↳ context | · untested | declared ⇧ | `2025-06-18` |
| &nbsp;&nbsp;↳ tools | · untested | declared ⇧ | `2025-06-18` |
| **Elicitation** | · untested | declared | `2025-06-18` |
| &nbsp;&nbsp;↳ form | · untested | declared ⇧ | `2025-06-18` |
| &nbsp;&nbsp;↳ url | · untested | declared ⇧ | `2025-06-18` |
| **Roots** | · untested | declared | `2025-06-18` |
| &nbsp;&nbsp;↳ listChanged | · untested | declared ⇧ | `2025-06-18` |
| **Logging** | · untested |  |  |
| **Instructions** | ● full | declared |  |
| **Icons** | · untested |  |  |
| **JSON Schema** | · untested |  |  |
| **Extensions** | | | |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/ui | ● full | observed, declared |  |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ visibility | ● full | declared |  |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ resourceUri | ● full | declared |  |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/tasks | · untested | observed, declared | `2026-07-28` |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ list | · untested | observed, declared ⇧ | `2026-07-28` |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ cancel | · untested | observed, declared ⇧ | `2026-07-28` |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/skills | · untested | declared |  |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/events | ◐ partial | declared |  |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ poll | ○ unsupported | declared |  |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ push | ○ unsupported | declared |  |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ webhook | ◐ partial | declared |  |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/enterprise-managed-authorization | ◐ partial | declared |  |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/oauth-client-credentials | · untested |  |  |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/files | · untested | declared |  |
| &nbsp;&nbsp;↳ openai/elicitation | · untested |  |  |
| &nbsp;&nbsp;↳ openai/form | · untested |  |  |
| &nbsp;&nbsp;↳ openai/standard-form-input | · untested |  |  |
| **Beyond the spec** |  |  |  |
| &nbsp;&nbsp;↳ bundledServers | · untested |  |  |
| &nbsp;&nbsp;↳ cacheableResult | · untested |  |  |
| &nbsp;&nbsp;↳ cachedToolDefinitions | · untested |  |  |
| &nbsp;&nbsp;↳ callCancellation | · untested |  |  |
| &nbsp;&nbsp;↳ codeModeToolExposure | · untested |  |  |
| &nbsp;&nbsp;↳ conformanceSuiteInCi | · untested |  |  |
| &nbsp;&nbsp;↳ declaredToolCosts | · untested |  |  |
| &nbsp;&nbsp;↳ deferredToolLoading | · untested |  |  |
| &nbsp;&nbsp;↳ devReachabilityProbe | · untested |  |  |
| &nbsp;&nbsp;↳ gracefulToolErrors | · untested |  |  |
| &nbsp;&nbsp;↳ healthPing | · untested |  |  |
| &nbsp;&nbsp;↳ hostAllowlist | · untested |  |  |
| &nbsp;&nbsp;↳ importsOtherClientConfigs | · untested |  |  |
| &nbsp;&nbsp;↳ lazyServerStart | · untested |  |  |
| &nbsp;&nbsp;↳ lifecycleEvents | · untested |  |  |
| &nbsp;&nbsp;↳ mcpRemoteProxyRewrite | · untested |  |  |
| &nbsp;&nbsp;↳ mcpRouterTool | · untested |  |  |
| &nbsp;&nbsp;↳ modelInitiatedResourceRead | · untested |  |  |
| &nbsp;&nbsp;↳ nonMcpEndpointDetection | · untested |  |  |
| &nbsp;&nbsp;↳ openTelemetryTraceContext | · untested |  |  |
| &nbsp;&nbsp;↳ patchedSdkSessionRecovery | · untested |  |  |
| &nbsp;&nbsp;↳ pinnedToolContracts | ◐ partial | declared |  |
| &nbsp;&nbsp;↳ platformManagedServers | ● full | declared |  |
| &nbsp;&nbsp;↳ pooledSessions | · untested |  |  |
| &nbsp;&nbsp;↳ progressNotifications | · untested |  |  |
| &nbsp;&nbsp;↳ projectConfigTrustGate | · untested |  |  |
| &nbsp;&nbsp;↳ projectServerApproval | · untested |  |  |
| &nbsp;&nbsp;↳ protocolEraForcing | · untested |  |  |
| &nbsp;&nbsp;↳ providerManagedMcp | · untested |  |  |
| &nbsp;&nbsp;↳ remoteFileUriSanitization | · untested |  |  |
| &nbsp;&nbsp;↳ replaceableBuiltInClient | · untested |  |  |
| &nbsp;&nbsp;↳ requestCorrelationMeta | ◐ partial | declared |  |
| &nbsp;&nbsp;↳ resultSpillover | · untested |  |  |
| &nbsp;&nbsp;↳ serverInstallLink | · untested |  |  |
| &nbsp;&nbsp;↳ sessionPerToolCall | · untested |  |  |
| &nbsp;&nbsp;↳ sessionRecovery | · untested |  |  |
| &nbsp;&nbsp;↳ sessionReusePerExecution | · untested |  |  |
| &nbsp;&nbsp;↳ sharedSettingsFile | · untested |  |  |
| &nbsp;&nbsp;↳ shellToolCalls | · untested |  |  |
| &nbsp;&nbsp;↳ standardRequestHeaders | · untested |  |  |
| &nbsp;&nbsp;↳ stdioEnvFilterHook | · untested |  |  |
| &nbsp;&nbsp;↳ toolAnnotationPolicies | ● full | declared |  |
| &nbsp;&nbsp;↳ toolCallCancellation | · untested |  |  |
| &nbsp;&nbsp;↳ toolCallRetry | · untested |  |  |
| &nbsp;&nbsp;↳ toolCallTracing | · untested |  |  |
| &nbsp;&nbsp;↳ toolDescriptionFencing | · untested |  |  |
| &nbsp;&nbsp;↳ toolDescriptionScrubbing | · untested |  |  |
| &nbsp;&nbsp;↳ toolFiltering | ● full | declared |  |
| &nbsp;&nbsp;↳ toolResultAuthChallenge | ● full | declared |  |
| &nbsp;&nbsp;↳ traceContextInMeta | · untested |  |  |
| &nbsp;&nbsp;↳ traceContextInRequestMeta | · untested |  |  |
| &nbsp;&nbsp;↳ traceContextPropagation | · untested |  |  |
| &nbsp;&nbsp;↳ transportDiagnostics | · untested |  |  |
| &nbsp;&nbsp;↳ trustTiers | · untested |  |  |

`●` full  `◐` partial  `◇` opt-in  `○` unsupported  `·` untested  `—` not recorded  `⇧` rests on the parent capability's evidence

Not recorded means nobody has looked, which is not the same claim as unsupported. Under tools.result, full means the field reaches the model on the default conversational path, partial means it does under a condition the notes name, and unsupported means it never does.

## On 2025-11-25

When a server's newest revision is `2025-11-25`, ChatGPT negotiates it and these rows differ from the table above. Every other row holds on `2025-11-25` too.

| Capability | Status | Known by | At |
|---|---|---|---|
| **Protocol** |  |  |  |
| &nbsp;&nbsp;↳ initializeHandshake | ◐ partial | declared |  |
| &nbsp;&nbsp;↳ serverDiscover | · untested |  |  |
| **Authentication** |  |  |  |

- **protocol.initializeHandshake** — OpenAI documents initialize for handshake-era HTTP connections, including mixed authentication. The complete notification sequence is unconfirmed.
- **protocol.serverDiscover** — The published discovery example targets 2026-07-28.
- **authentication.oauth.issuerIdentification** — No separate confirmation on this revision.

## On 2025-06-18

When a server's newest revision is `2025-06-18`, ChatGPT negotiates it and these rows differ from the table above. Every other row holds on `2025-06-18` too.

| Capability | Status | Known by | At |
|---|---|---|---|
| **Protocol** |  |  |  |
| &nbsp;&nbsp;↳ initializeHandshake | ◐ partial | declared |  |
| &nbsp;&nbsp;↳ serverDiscover | · untested |  |  |
| **Authentication** |  |  |  |
| **Extensions** | | | |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/ui | · untested |  |  |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ resourceUri | · untested |  |  |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ visibility | · untested |  |  |

- **protocol.initializeHandshake** — OpenAI documents initialize for handshake-era HTTP connections, including mixed authentication. The complete notification sequence is unconfirmed.
- **protocol.serverDiscover** — The published discovery example targets 2026-07-28.
- **authentication.oauth.issuerIdentification** — No separate confirmation on this revision.

## Web documentation

Links include guidance on related features where the specific web capability remains untested.

- [tools, instructions, transports.streamableHttp, transports.sse, authentication.none, bonusFeatures.toolFiltering, protocol.initializeHandshake](https://developers.openai.com/api/docs/guides/custom-mcp-server) (developers.openai.com)
- [tools, elicitation, apps, transports.stdio, bonusFeatures.pinnedToolContracts, bonusFeatures.platformManagedServers, bonusFeatures.toolFiltering](https://help.openai.com/en/articles/12584461-connecting-custom-mcp-servers-in-chatgpt) (help.openai.com)
- [tools.listChanged](https://learn.chatgpt.com/docs/enterprise/apps-and-connectors) (learn.chatgpt.com)
- [tools.result, tools.result._meta, tools.result.content, tools.result.structuredContent, apps.visibility, apps.resourceUri, files, bonusFeatures.requestCorrelationMeta, bonusFeatures.toolResultAuthChallenge](https://developers.openai.com/plugins/reference) (developers.openai.com)
- [tools.result, instructions, bonusFeatures.toolAnnotationPolicies](https://developers.openai.com/plugins/build/mcp-server) (developers.openai.com)
- [resources, apps, apps.resourceUri](https://developers.openai.com/plugins/build/chatgpt-ui) (developers.openai.com)
- [resources](https://developers.openai.com/plugins/deploy/troubleshooting) (developers.openai.com)
- [apps.visibility](https://developers.openai.com/plugins/changelog) (developers.openai.com)
- [tasks, events, events.poll, events.push, events.webhook, protocol.serverDiscover, protocol.initializeHandshake](https://developers.openai.com/plugins/build/mcp-events) (developers.openai.com)
- [skills](https://developers.openai.com/plugins/build/skills) (developers.openai.com)
- [extensions.io.modelcontextprotocol/enterprise-managed-authorization](https://developers.openai.com/plugins/build/managed-authorization) (developers.openai.com)
- [transports.stdio](https://learn.chatgpt.com/docs/extend/mcp) (learn.chatgpt.com)
- [transports.streamableHttp](https://developers.openai.com/plugins/deploy/connect-chatgpt) (developers.openai.com)
- [authentication.oauth, authentication.oauth.clientIdMetadataDocument, authentication.oauth.dynamicRegistration, authentication.oauth.issuerIdentification, authentication.oauth.openIdConnectDiscovery, authentication.oauth.protectedResourceMetadata, authentication.oauth.resourceIndicators, bonusFeatures.toolResultAuthChallenge](https://developers.openai.com/plugins/build/auth) (developers.openai.com)
- [authentication.header, authentication.headers](https://developers.openai.com/plugins/build/plugins) (developers.openai.com)
- [bonusFeatures.pinnedToolContracts](https://developers.openai.com/plugins/deploy/app-review) (developers.openai.com)

## What the table flattens

- **tools** — ChatGPT discovers and calls read and write tools. New workspace plugins default to discovery per member. Administrators can choose a shared catalog.
- **tools.listChanged** — Per-member discovery and manual refresh are documented. Automatic handling of server list-change notifications remains unconfirmed.
- **tools.result** — ChatGPT gives the model content and structuredContent. A component also receives private metadata.
- **tools.result._meta** — Tool result metadata goes to the component and stays hidden from the model.
- **tools.result.content** — The model and component receive the content blocks alongside structuredContent.
- **tools.result.outputSchema** — The documentation does not establish client-side validation or what the model receives on a mismatch.
- **tools.result.structuredContent** — Both the model and the component receive the structured object alongside content.
- **resources** — ChatGPT loads UI resources referenced by MCP Apps. General resource browsing and arbitrary URI reads are unconfirmed.
- **prompts** — Plugin conversation starters do not establish prompts/list or prompts/get.
- **sampling** — No current confirmation of server-initiated model calls in ChatGPT web.
- **elicitation** — Write confirmations and app forms do not establish MCP elicitation. The historical traffic sample cannot rule it out.
- **roots** — No current confirmation of roots/list for hosted plugins.
- **extensions.io.modelcontextprotocol/ui** — ChatGPT renders an MCP App in an iframe alongside the chat and communicates through the MCP Apps bridge.
- **extensions.io.modelcontextprotocol/ui.visibility** — The ui.visibility field selects model access, app access or both.
- **extensions.io.modelcontextprotocol/ui.resourceUri** — ChatGPT uses the UI resource URI on a tool to load its component and sends the result through the Apps bridge.
- **extensions.io.modelcontextprotocol/tasks** — An event-triggered ChatGPT task does not establish MCP Tasks. The telemetry threshold does not distinguish zero declarations from occasional use.
- **extensions.io.modelcontextprotocol/skills** — OpenAI documents skills bundled in plugins. That packaging does not establish skills/list or skills/get from a remote server.
- **extensions.io.modelcontextprotocol/events** — Webhook delivery for eligible cloud tasks in ChatGPT web and desktop conversations and for dots. Workspace controls apply. The guide excludes polling, streaming and the gap and terminated control notifications. It does not specify what the client advertises. No live subscription was tested.
- **extensions.io.modelcontextprotocol/events.poll** — The ChatGPT plugin integration excludes polling.
- **extensions.io.modelcontextprotocol/events.push** — The ChatGPT plugin integration excludes streaming.
- **extensions.io.modelcontextprotocol/events.webhook** — ChatGPT supplies the HTTPS callback with events/subscribe, echoes the server’s verification challenge and accepts signed deliveries.
- **extensions.io.modelcontextprotocol/enterprise-managed-authorization** — Beta for selected plugins in eligible Business and Enterprise workspaces. The identity assertion can come from OpenAI or Okta.
- **extensions.io.modelcontextprotocol/files** — OpenAI documents component file APIs. Support for the experimental MCP files extension is unconfirmed.
- **instructions** — ChatGPT uses server instructions with tool metadata. OpenAI advises putting essential guidance in the first 512 characters.
- **transports.stdio** — ChatGPT web connects to remote servers. A tunnel can bridge a local process, but the web client does not launch it.
- **transports.streamableHttp** — Public plugin endpoints use HTTPS. A secure tunnel can reach private MCP servers.
- **transports.sse** — The custom MCP server guide also lists SSE as a transport.
- **authentication.oauth** — ChatGPT supports authorization code with PKCE, metadata-based clients, dynamic registration and predefined clients.
- **authentication.oauth.clientIdMetadataDocument** — ChatGPT can use its published client document when the provider advertises support.
- **authentication.oauth.dynamicRegistration** — ChatGPT can register and reuse an OAuth client through the registration endpoint.
- **authentication.oauth.issuerIdentification** — When issuer identification is advertised, a missing or mismatched iss value causes rejection.
- **authentication.oauth.openIdConnectDiscovery** — ChatGPT accepts OpenID Connect discovery or OAuth authorization server metadata.
- **authentication.oauth.protectedResourceMetadata** — The MCP server publishes its protected resource metadata for ChatGPT to find the authorization server.
- **authentication.oauth.resourceIndicators** — ChatGPT sends the resource identifier on authorization and token requests.
- **authentication.header** — Public remote submissions exclude fixed credentials. The manifest format alone does not confirm custom headers on ChatGPT web.
- **authentication.headers** — Public remote submissions exclude fixed credentials. The manifest format alone does not confirm custom headers on ChatGPT web.
- **authentication.none** — Servers may be anonymous or mix public tools with OAuth-protected tools.
- **protocol.serverDiscover** — The Events guide documents server/discover for 2026-07-28 HTTP. The scope of discovery on other plugin connections is unconfirmed.
- **protocol.initializeHandshake** — The initialize exchange belongs to handshake-era connections. See the older revision rows.
- **bonusFeatures.deferredToolLoading** — No web-specific confirmation of how the model discovers deferred tools.
- **bonusFeatures.pinnedToolContracts** — OpenAI periodically compares published definitions with live schemas. Changes await review and removals take effect on detection. Workspace plugins may use a shared snapshot or discover tools per connection.
- **bonusFeatures.platformManagedServers** — Workspace administrators can publish custom connections and control access.
- **bonusFeatures.requestCorrelationMeta** — The openai/session metadata value groups calls by conversation. It is not a unique request identifier.
- **bonusFeatures.toolAnnotationPolicies** — Tool annotations inform safety and confirmation decisions.
- **bonusFeatures.toolFiltering** — Workspace administrators can restrict individual tools.
- **bonusFeatures.toolResultAuthChallenge** — With the required security and resource metadata, a tool error carrying mcp/www_authenticate can trigger account linking.
- **jsonSchema** — Untested. The web documentation does not establish which JSON Schema dialects the client validates.

## Observed in traffic

From [evalstate’s MCP client dataset on Hugging Face](https://huggingface.co/datasets/evalstate/mcp-clients) at [`6a13a612`](https://huggingface.co/datasets/evalstate/mcp-clients/blob/6a13a612cc942d55a1cfff8b0e5e9e8d87f2755a/reports/dashboard-v1.json), report generated 2026-12-10, window 2026-10-11 to 2026-12-09. Grouped as `openai` from wire names `openai-mcp`. Tool calls by revision over the 30 days to 2026-12-09: `2026-07-28` 83.9%, `2025-11-25` 16.1%, `2025-03-26` <0.1%.

| Capability | Observed | At | Registry | Note |
|---|---|---|---|---|
| elicitation | ○ unsupported | `2026-07-28` | · untested ≠ | At most 50% of this client's 2026-07-28 tool calls in the window declared it, and the initialize-era backfill does not have it. |
| elicitation.url | ○ unsupported | `2026-07-28` | · untested ≠ | At most 50% of this client's 2026-07-28 tool calls in the window declared it, and the initialize-era backfill does not have it. |
| apps | ● full | ? | ● full | Set because the initialize-era backfill (2026-06-07/2026-07-26) has it, or because more than 50% of 2026-07-28 tool calls declared it; the report does not say which, so no revision is recorded. |
| tasks | ○ unsupported | `2026-07-28` | · untested ≠ | At most 50% of this client's 2026-07-28 tool calls in the window declared it. |

`≠` the observed status differs from the registry's. The registry status may be about a different revision; compare the At column with the evidence above. Every row is read against the source's policy block, carried verbatim in `data/observed/hf-mcp-clients.json`.

## Where the evidence disagrees

- **extensions.io.modelcontextprotocol/tasks** — recorded as `untested`, but observed-tier evidence at `2026-07-28` says `unsupported`.
  <br>evalstate/mcp-clients 2026-09-27/2026-11-25 (2026-11-26) — At most 50% of this client's 2026-07-28 tool calls in the window declared it.

## Provenance

No source read is recorded for this client. Every claim above comes from another tier.

---

Generated from `data/clients.json`, `data/observed/hf-mcp-clients.json` by `scripts/build-cards.js`. Edit the registry, rerun the probe or the ingest, not this file.
