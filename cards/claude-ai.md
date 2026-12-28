# Claude.ai

Claude on the web uses remote connectors. Availability varies by plan, model, organization and chat type. Desktop extensions, Claude Code and the Messages API are separate clients. The scope here is the web client. Vendor guides count as declared evidence. Older lists and traffic are retained for comparison. A missing flag or a low declaration rate cannot establish lack of support.

## At a glance

| | |
|---|---|
| Registry id | `claude-ai` |
| Vendor | Anthropic |
| Curated declarations | [Apify’s client capability index at 2b28e97](https://github.com/apify/mcp-client-capabilities/blob/2b28e97/src/mcp_client_capabilities/mcp-clients.json) |
| Kind | host. A shipped application. A capability row is what it declares and implements. |
| Category | chat |
| Platforms | web |
| Licence | closed source |
| Home | <https://claude.ai> |
| Wire names | `Anthropic/ClaudeAI`, `claude-ai` |
| Speaks | `2025-06-18`, `2025-11-25`, `2026-07-28` |
| Rows describe | Web support on `2026-07-28`. See the sections below for `2025-11-25`, `2025-06-18`. |
| In traffic | evalstate/mcp-clients, window ending 2026-12-09 (see below) |

## Capabilities

| Capability | Status | Known by | At |
|---|---|---|---|
| **Protocol** |  |  |  |
| &nbsp;&nbsp;↳ mrtr | ◐ partial | declared | `2026-07-28` |
| &nbsp;&nbsp;↳ protocolVersionHeader | · untested |  |  |
| &nbsp;&nbsp;↳ resultType | ◐ partial | declared | `2026-07-28` |
| &nbsp;&nbsp;↳ serverDiscover | ● full | declared | `2026-07-28` |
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
| &nbsp;&nbsp;&nbsp;&nbsp;↳ issuerIdentification | · untested | declared ⇧ |  |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ openIdConnectDiscovery | ● full | declared |  |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ protectedResourceMetadata | ● full | declared |  |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ resourceIndicators | ● full | declared |  |
| &nbsp;&nbsp;↳ header | ◐ partial | declared |  |
| &nbsp;&nbsp;↳ headers | ◐ partial | declared |  |
| &nbsp;&nbsp;↳ none | ● full | declared |  |
| **Tools** | ● full | declared | `2025-06-18` |
| &nbsp;&nbsp;↳ listChanged | · untested | declared |  |
| &nbsp;&nbsp;↳ result | ◐ partial | declared |  |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ _meta | · untested | declared ⇧ |  |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ audience | · untested | declared ⇧ |  |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ content | ◐ partial | declared |  |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ isError | ◐ partial | declared |  |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ media | ◐ partial | declared |  |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ outputSchema | · untested | declared ⇧ |  |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ structuredContent | · untested | declared |  |
| **Resources** | ● full | declared | `2025-06-18` |
| &nbsp;&nbsp;↳ listChanged | · untested | declared ⇧ | `2025-06-18` |
| &nbsp;&nbsp;↳ subscribe | ○ unsupported | declared |  |
| **Prompts** | ● full | declared | `2025-06-18` |
| &nbsp;&nbsp;↳ listChanged | · untested | declared ⇧ | `2025-06-18` |
| **Completions** | · untested |  |  |
| **Sampling** | ○ unsupported | declared | `2025-06-18` |
| &nbsp;&nbsp;↳ context | ○ unsupported | declared |  |
| &nbsp;&nbsp;↳ tools | ○ unsupported | declared |  |
| **Elicitation** | ◐ partial | declared | `2025-06-18`, `2026-07-28` |
| &nbsp;&nbsp;↳ form | ◐ partial | declared | `2026-07-28` |
| &nbsp;&nbsp;↳ url | ◐ partial | declared | `2026-07-28` |
| **Roots** | · untested | declared | `2025-06-18` |
| &nbsp;&nbsp;↳ listChanged | · untested | declared ⇧ | `2025-06-18` |
| **Logging** | · untested |  |  |
| **Instructions** | · untested |  |  |
| **Icons** | · untested |  |  |
| **JSON Schema** | · untested |  |  |
| **Extensions** | | | |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/ui | ● full | observed, declared |  |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ visibility | · untested | declared |  |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ resourceUri | ● full | declared |  |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/tasks | ◐ partial | observed, declared | `2026-07-28` |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ list | · untested | observed, declared ⇧ | `2026-07-28` |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ cancel | ◐ partial | declared | `2026-07-28` |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/skills | ◐ partial | declared | `2026-07-28` |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/events | · untested | declared |  |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ poll | · untested | declared ⇧ |  |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ push | · untested | declared ⇧ |  |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ webhook | · untested | declared ⇧ |  |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/enterprise-managed-authorization | ◐ partial | declared |  |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/oauth-client-credentials | ○ unsupported | declared |  |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/files | ◐ partial | declared | `2026-07-28` |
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
| &nbsp;&nbsp;↳ deferredToolLoading | ◐ partial | declared |  |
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
| &nbsp;&nbsp;↳ pinnedToolContracts | · untested |  |  |
| &nbsp;&nbsp;↳ platformManagedServers | ● full | declared |  |
| &nbsp;&nbsp;↳ pooledSessions | · untested |  |  |
| &nbsp;&nbsp;↳ progressNotifications | · untested |  |  |
| &nbsp;&nbsp;↳ projectConfigTrustGate | · untested |  |  |
| &nbsp;&nbsp;↳ projectServerApproval | · untested |  |  |
| &nbsp;&nbsp;↳ protocolEraForcing | · untested |  |  |
| &nbsp;&nbsp;↳ providerManagedMcp | · untested |  |  |
| &nbsp;&nbsp;↳ remoteFileUriSanitization | · untested |  |  |
| &nbsp;&nbsp;↳ replaceableBuiltInClient | · untested |  |  |
| &nbsp;&nbsp;↳ requestCorrelationMeta | · untested |  |  |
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
| &nbsp;&nbsp;↳ toolCallRetry | ◐ partial | declared |  |
| &nbsp;&nbsp;↳ toolCallTracing | · untested |  |  |
| &nbsp;&nbsp;↳ toolDescriptionFencing | · untested |  |  |
| &nbsp;&nbsp;↳ toolDescriptionScrubbing | · untested |  |  |
| &nbsp;&nbsp;↳ toolFiltering | ● full | declared |  |
| &nbsp;&nbsp;↳ toolResultAuthChallenge | ○ unsupported | declared |  |
| &nbsp;&nbsp;↳ traceContextInMeta | · untested |  |  |
| &nbsp;&nbsp;↳ traceContextInRequestMeta | · untested |  |  |
| &nbsp;&nbsp;↳ traceContextPropagation | · untested |  |  |
| &nbsp;&nbsp;↳ transportDiagnostics | · untested |  |  |
| &nbsp;&nbsp;↳ trustTiers | · untested |  |  |

`●` full  `◐` partial  `◇` opt-in  `○` unsupported  `·` untested  `—` not recorded  `⇧` rests on the parent capability's evidence

Not recorded means nobody has looked, which is not the same claim as unsupported. Under tools.result, full means the field reaches the model on the default conversational path, partial means it does under a condition the notes name, and unsupported means it never does.

## On 2025-11-25

When a server's newest revision is `2025-11-25`, Claude.ai negotiates it and these rows differ from the table above. Every other row holds on `2025-11-25` too.

| Capability | Status | Known by | At |
|---|---|---|---|
| **Protocol** |  |  |  |
| &nbsp;&nbsp;↳ initializeHandshake | ◐ partial | declared |  |
| &nbsp;&nbsp;↳ serverDiscover | · untested |  |  |
| &nbsp;&nbsp;↳ mrtr | · untested |  |  |
| &nbsp;&nbsp;↳ resultType | · untested |  |  |
| **Elicitation** | · untested | declared |  |
| &nbsp;&nbsp;↳ form | · untested | declared ⇧ |  |
| &nbsp;&nbsp;↳ url | · untested | declared ⇧ |  |
| **Extensions** | | | |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/tasks | · untested | declared |  |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ cancel | · untested | declared ⇧ |  |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/skills | · untested | declared |  |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/files | · untested | declared |  |

- **protocol.initializeHandshake** — Claude uses initialize on older connections. The guide identifies the handshake without specifying the full notification sequence.
- **protocol.serverDiscover** — The published discovery example targets 2026-07-28.
- **extensions.io.modelcontextprotocol/tasks** — The web documentation describes this path on 2026-07-28. Earlier support is unconfirmed.
- **extensions.io.modelcontextprotocol/skills** — The web documentation describes this path on 2026-07-28. Earlier support is unconfirmed.
- **extensions.io.modelcontextprotocol/files** — The web documentation describes this path on 2026-07-28. Earlier support is unconfirmed.
- **elicitation** — The web documentation describes this path on 2026-07-28. Earlier support is unconfirmed.

## On 2025-06-18

When a server's newest revision is `2025-06-18`, Claude.ai negotiates it and these rows differ from the table above. Every other row holds on `2025-06-18` too.

| Capability | Status | Known by | At |
|---|---|---|---|
| **Protocol** |  |  |  |
| &nbsp;&nbsp;↳ initializeHandshake | ◐ partial | declared |  |
| &nbsp;&nbsp;↳ serverDiscover | · untested |  |  |
| &nbsp;&nbsp;↳ mrtr | · untested |  |  |
| &nbsp;&nbsp;↳ resultType | · untested |  |  |
| **Authentication** |  |  |  |
| **Elicitation** | · untested | declared |  |
| &nbsp;&nbsp;↳ form | · untested | declared ⇧ |  |
| &nbsp;&nbsp;↳ url | · untested | declared ⇧ |  |
| **Extensions** | | | |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/ui | · untested |  |  |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ resourceUri | · untested |  |  |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ visibility | · untested |  |  |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/tasks | · untested | declared |  |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ cancel | · untested | declared ⇧ |  |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/skills | · untested | declared |  |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/files | · untested | declared |  |

- **protocol.initializeHandshake** — Claude uses initialize on older connections. The guide identifies the handshake without specifying the full notification sequence.
- **protocol.serverDiscover** — The published discovery example targets 2026-07-28.
- **extensions.io.modelcontextprotocol/tasks** — The web documentation describes this path on 2026-07-28. Earlier support is unconfirmed.
- **extensions.io.modelcontextprotocol/skills** — The web documentation describes this path on 2026-07-28. Earlier support is unconfirmed.
- **extensions.io.modelcontextprotocol/files** — The web documentation describes this path on 2026-07-28. Earlier support is unconfirmed.
- **elicitation** — The web documentation describes this path on 2026-07-28. Earlier support is unconfirmed.

## How tool deferral works

While deferral is on. More than one value means it changes with the model, a setting, the product or the size of the catalog.

| | |
|---|---|
| Model sees first | names and descriptions |
| Starts | not known |
| Search run by | not known |
| Found tool called | not known |

## Web documentation

Links include guidance on related features where the specific web capability remains untested.

- [tools, tools.result, tools.result.content, tools.result.media, resources, resources.subscribe, prompts, sampling, sampling.context, sampling.tools, transports.stdio, transports.streamableHttp, transports.sse](https://claude.com/docs/connectors/building) (claude.com)
- [tools, transports.stdio, authentication.oauth, authentication.header, authentication.headers, authentication.none, bonusFeatures.platformManagedServers, bonusFeatures.toolFiltering](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp) (support.claude.com)
- [tools.listChanged, tools.result.structuredContent, apps.visibility, bonusFeatures.deferredToolLoading](https://claude.com/docs/connectors/building/mcp-apps/app-tools) (claude.com)
- [tools.result, tools.result.content, tools.result.isError, bonusFeatures.toolCallRetry, bonusFeatures.toolResultAuthChallenge](https://claude.com/docs/connectors/building/lazy-authentication) (claude.com)
- [tools.result.structuredContent, resources, apps, apps.resourceUri](https://claude.com/docs/connectors/building/mcp-apps/quickstart) (claude.com)
- [elicitation, elicitation.form, elicitation.url, protocol.mrtr, protocol.resultType, protocol.serverDiscover, protocol.initializeHandshake](https://claude.com/docs/connectors/building/elicitation) (claude.com)
- [elicitation](https://claude.com/changelog/mcp-elicitation) (claude.com)
- [roots, tasks, tasks.cancel, protocol.resultType](https://code.claude.com/docs/en/mcp#mcp-tasks-in-cloud-sessions-and-claudeai-chats) (code.claude.com)
- [apps](https://claude.com/docs/connectors/building/mcp-apps/getting-started) (claude.com)
- [tasks.cancel](https://code.claude.com/docs/en/mcp#report-status-results-and-questions) (code.claude.com)
- [skills](https://claude.com/docs/connectors/building/skills) (claude.com)
- [skills](https://claude.com/changelog/skills-from-mcp-servers-are-generally-available) (claude.com)
- [events](https://claude.com/changelog/mcp-event-subscriptions-in-claude-code) (claude.com)
- [extensions.io.modelcontextprotocol/enterprise-managed-authorization](https://support.claude.com/en/articles/15537633-auto-connect-your-organization-s-apps-to-claude) (support.claude.com)
- [extensions.io.modelcontextprotocol/enterprise-managed-authorization](https://claude.com/docs/connectors/building/enterprise-managed-auth) (claude.com)
- [extensions.io.modelcontextprotocol/oauth-client-credentials, authentication.oauth, authentication.oauth.clientIdMetadataDocument, authentication.oauth.dynamicRegistration, authentication.oauth.openIdConnectDiscovery, authentication.oauth.protectedResourceMetadata, authentication.header, authentication.headers, authentication.none](https://claude.com/docs/connectors/building/authentication) (claude.com)
- [files](https://claude.com/docs/connectors/building/files) (claude.com)
- [files](https://support.claude.com/en/articles/18534325-send-files-to-connected-apps-and-save-files-from-them) (support.claude.com)
- [authentication.oauth.resourceIndicators](https://claude.com/docs/connectors/building/troubleshooting) (claude.com)
- [bonusFeatures.platformManagedServers, bonusFeatures.toolFiltering](https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities) (support.claude.com)
- [bonusFeatures.toolAnnotationPolicies](https://claude.com/docs/connectors/building/review-criteria) (claude.com)
- [protocol.initializeHandshake](https://claude.com/docs/connectors/building/testing) (claude.com)

## What the table flattens

- **tools** — Claude discovers and calls connector tools. The hosted guide lists a 240-second tool timeout and an approximate result limit of 150,000 characters.
- **tools.listChanged** — Views can signal changes to their own tools. The guide does not establish remote server list-change handling.
- **tools.result** — Claude supports text and image results and returns application errors to the model. The exact handling of combined fields is unconfirmed.
- **tools.result.content** — Text results and error messages are documented. The handling of empty lists and mixed blocks is unconfirmed.
- **tools.result.isError** — With HTTP 200 and isError set, Claude passes the error text to the model. The guide does not say whether the model receives the flag separately.
- **tools.result.media** — Image results are documented. Audio and the precise representation passed to the model are unconfirmed.
- **tools.result.outputSchema** — The documentation does not establish client-side validation or what the model receives on a mismatch.
- **tools.result.structuredContent** — A loaded app view can use structured data. For tools registered by the view, the model gets JSON only in the absence of text. Ordinary server tool results remain unconfirmed.
- **resources** — Claude supports text and binary resources. MCP Apps load their UI from a resource URI.
- **resources.subscribe** — Anthropic explicitly excludes resource subscriptions.
- **prompts** — Remote servers can offer MCP prompts to Claude.
- **sampling** — Anthropic explicitly excludes sampling on hosted connectors.
- **sampling.context** — Unavailable because Claude does not support sampling.
- **sampling.tools** — Unavailable because Claude does not support sampling.
- **elicitation** — On 2026-07-28, an eligible chat can collect input during a tool call. Check each call for the capability. The older traffic sample predates the current web guidance.
- **elicitation.form** — Chat can validate and return a flat form. Field, size and time limits apply.
- **elicitation.url** — Chat previews HTTPS destinations and can refuse links to restricted hosts.
- **roots** — The cloud guidance cautions against relying on roots/list in chat. No general web verdict is documented.
- **extensions.io.modelcontextprotocol/ui** — MCP Apps can render interactive views in conversations. Some additional view features depend on organization access.
- **extensions.io.modelcontextprotocol/ui.visibility** — Registering tools inside a view does not establish enforcement of server tool visibility.
- **extensions.io.modelcontextprotocol/ui.resourceUri** — The tool links to its UI resource through ui.resourceUri. Claude loads it and the view can read the structured result.
- **extensions.io.modelcontextprotocol/tasks** — Requires a compatible connector on 2026-07-28. New unified chats on Pro, Max, Ultra, Team and Enterprise qualify, as do some Free accounts. Existing chats, some incognito sessions and organizations with HIPAA or zero data retention have limits.
- **extensions.io.modelcontextprotocol/tasks.list** — The 2026 extension does not establish support for the older experimental tasks/list method.
- **extensions.io.modelcontextprotocol/tasks.cancel** — Users can ask Claude to stop a running task or use Stop when available. The server may still finish the work.
- **extensions.io.modelcontextprotocol/skills** — Unified web chats on eligible models load connector skills by default on Pro, Max and Ultra. Most Auto chats and some connectors are excluded. Team and Enterprise require admin enablement until the planned January 21, 2027 default change for eligible members.
- **extensions.io.modelcontextprotocol/events** — The announced beta covers local Claude Code terminals. Web chat delivery remains unconfirmed.
- **extensions.io.modelcontextprotocol/enterprise-managed-authorization** — Team and Enterprise administrators can set up auto-connect for compatible connectors and providers.
- **extensions.io.modelcontextprotocol/oauth-client-credentials** — Anthropic excludes machine-to-machine client_credentials grants for these connectors.
- **extensions.io.modelcontextprotocol/files** — Eligible unified web chats can upload and download through directory connectors with approved file hosts. Manually added servers and incognito chats are excluded. Team and Enterprise require an owner to enable transfers.
- **transports.stdio** — Web connections originate in Anthropic infrastructure. Local processes belong to desktop or terminal clients.
- **transports.streamableHttp** — Streamable HTTP is the recommended transport for remote connectors.
- **transports.sse** — Claude still accepts the legacy HTTP plus SSE transport.
- **authentication.oauth** — Claude uses authorization code with S256 PKCE. It supports registration, metadata documents and preconfigured clients.
- **authentication.oauth.clientIdMetadataDocument** — Claude can use a published metadata document when the provider advertises the compatible authentication method.
- **authentication.oauth.dynamicRegistration** — Claude can register a client dynamically when the authorization server offers DCR.
- **authentication.oauth.openIdConnectDiscovery** — Claude accepts OpenID Connect discovery as an alternative to OAuth server metadata.
- **authentication.oauth.protectedResourceMetadata** — Claude reads the protected resource metadata and uses its first authorization server.
- **authentication.oauth.resourceIndicators** — Claude sends the MCP server URL, including its path, as the resource on both authorization and token requests.
- **authentication.header** — Custom connectors can send fixed credentials and extra headers. Some header names require approval.
- **authentication.headers** — Custom connectors can send fixed credentials and extra headers. Some header names require approval.
- **authentication.none** — The custom connector setup offers a no-sign-in option.
- **protocol.mrtr** — An eligible call can return input_required and receive another tool call after the user answers. Chat limits the number and size of rounds.
- **protocol.resultType** — Input requests and task results are documented for eligible calls. Handling of other result types is unconfirmed.
- **protocol.serverDiscover** — Claude requests supported versions before selecting 2026-07-28 and can fall back to initialize.
- **protocol.initializeHandshake** — The initialize exchange belongs to handshake-era connections. See the older revision rows.
- **bonusFeatures.deferredToolLoading** — For tools registered by an open remote app view, Claude sees names and up to 200 characters of the first description line before lookup. General server tool deferral remains unconfirmed.
- **bonusFeatures.platformManagedServers** — An organization can provide connectors to its members.
- **bonusFeatures.toolAnnotationPolicies** — Claude can consider read-only and destructive hints when asking for confirmation.
- **bonusFeatures.toolCallRetry** — With lazy authentication Claude can repeat the protected call after sign-in.
- **bonusFeatures.toolFiltering** — Members can disable tools. Organization policy can further restrict access.
- **bonusFeatures.toolResultAuthChallenge** — An application error in a successful HTTP response does not trigger sign-in. Claude uses HTTP 401 for sign-in and can request additional scopes after an insufficient_scope challenge on HTTP 403.
- **jsonSchema** — Untested. The web documentation does not establish which JSON Schema dialects the client validates.

## Observed in traffic

From [evalstate’s MCP client dataset on Hugging Face](https://huggingface.co/datasets/evalstate/mcp-clients) at [`6a13a612`](https://huggingface.co/datasets/evalstate/mcp-clients/blob/6a13a612cc942d55a1cfff8b0e5e9e8d87f2755a/reports/dashboard-v1.json), report generated 2026-12-10, window 2026-10-11 to 2026-12-09. Grouped as `claude-ai` from wire names `Anthropic/ClaudeAI`. Tool calls by revision over the 30 days to 2026-12-09: `2026-07-28` 99%, `2025-11-25` 1%.

| Capability | Observed | At | Registry | Note |
|---|---|---|---|---|
| elicitation | ○ unsupported | `2026-07-28` | ◐ partial ≠ | At most 50% of this client's 2026-07-28 tool calls in the window declared it, and the initialize-era backfill does not have it. |
| elicitation.url | ○ unsupported | `2026-07-28` | ◐ partial ≠ | At most 50% of this client's 2026-07-28 tool calls in the window declared it, and the initialize-era backfill does not have it. |
| apps | ● full | ? | ● full | Set because the initialize-era backfill (2026-06-07/2026-07-26) has it, or because more than 50% of 2026-07-28 tool calls declared it; the report does not say which, so no revision is recorded. |
| tasks | ○ unsupported | `2026-07-28` | ◐ partial ≠ | At most 50% of this client's 2026-07-28 tool calls in the window declared it. |

`≠` the observed status differs from the registry's. The registry status may be about a different revision; compare the At column with the evidence above. Every row is read against the source's policy block, carried verbatim in `data/observed/hf-mcp-clients.json`.

## Where the evidence disagrees

- **extensions.io.modelcontextprotocol/tasks** — recorded as `partial`, but observed-tier evidence at `2026-07-28` says `unsupported`.
  <br>evalstate/mcp-clients 2026-09-27/2026-11-25 (2026-11-26) — At most 50% of this client's 2026-07-28 tool calls in the window declared it.
- **extensions.io.modelcontextprotocol/tasks** — recorded as `partial`, but declared-tier evidence at `?` says `full`.
  <br>modelcontextprotocol/modelcontextprotocol `f6120005` (2026-12-18) — The extension client matrix has a check for Claude (web) under Tasks, with no plan condition.
- **extensions.io.modelcontextprotocol/skills** — recorded as `partial`, but declared-tier evidence at `?` says `full`.
  <br>modelcontextprotocol/modelcontextprotocol `f6120005` (2026-12-18) — The extension client matrix has a check for Claude (web) under Skills, with no plan condition.

## Provenance

No source read is recorded for this client. Every claim above comes from another tier.

---

Generated from `data/clients.json`, `data/observed/hf-mcp-clients.json` by `scripts/build-cards.js`. Edit the registry, rerun the probe or the ingest, not this file.
