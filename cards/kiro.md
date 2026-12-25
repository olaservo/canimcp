# Kiro

AWS's coding agent: the Kiro IDE, the Kiro CLI, Kiro Web and Kiro Mobile on one agent. Closed source, so nothing here is a read. Every row is what Kiro's own documentation and the MCP docs extension matrix say, read on 2026-12-18. Kiro's docs name no protocol revision that Kiro negotiates. 2025-06-18 is listed because the docs link that specification. 2026-07-28 is listed because the IDE 1.0.395 changelog of 2026-08-27 (https://kiro.dev/changelog/ide/1-0-395/) says it "adds support for the latest MCP protocol revision", and 2026-07-28 was the latest on that date. The changelog covers the IDE only. Neither Apify's list nor the Hugging Face telemetry has a record for Kiro, so no wire name is known.

## At a glance

| | |
|---|---|
| Registry id | `kiro` |
| Vendor | Amazon Web Services |
| Kind | host. A shipped application. A capability row is what it declares and implements. |
| Category | ide |
| Platforms | windows, macos, linux, web, ios |
| Licence | closed source |
| Home | <https://kiro.dev> |
| Wire names | not recorded |
| Speaks | `2025-06-18`, `2026-07-28` |
| Rows describe | `2026-07-28` and every older revision it speaks, not yet split by revision |
| Last read | 2026-12-18 |

## Capabilities

| Capability | Status | Known by | At |
|---|---|---|---|
| **Transports** |  |  |  |
| &nbsp;&nbsp;↳ stdio | ● full | declared |  |
| &nbsp;&nbsp;↳ streamableHttp | ● full | declared |  |
| &nbsp;&nbsp;↳ sse | ● full | declared |  |
| **Authentication** |  |  |  |
| &nbsp;&nbsp;↳ oauth | ● full | declared |  |
| &nbsp;&nbsp;↳ header | ● full | declared |  |
| **Tools** | ● full | declared |  |
| **Resources** | ● full | declared |  |
| **Prompts** | ● full | declared |  |
| &nbsp;&nbsp;↳ listChanged | ● full | declared |  |
| Completions | — not recorded | | |
| **Sampling** | · untested |  |  |
| **Elicitation** | ● full | declared |  |
| &nbsp;&nbsp;↳ form | ● full | declared |  |
| &nbsp;&nbsp;↳ url | ● full | declared |  |
| **Roots** | · untested |  |  |
| Logging | — not recorded | | |
| Instructions | — not recorded | | |
| Icons | — not recorded | | |
| JSON Schema | — not recorded | | |
| **Extensions** | | | |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/ui | ◐ partial | declared |  |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/tasks | ● full | declared |  |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/skills | ● full | declared |  |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/events | · untested |  |  |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/oauth-client-credentials | ◇ opt-in | declared |  |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/enterprise-managed-authorization | ◇ opt-in | declared |  |
| **Beyond the spec** |  |  |  |
| &nbsp;&nbsp;↳ deferredToolLoading | ● full | declared |  |

`●` full  `◐` partial  `◇` opt-in  `○` unsupported  `·` untested  `—` not recorded  `⇧` rests on the parent capability's evidence

Not recorded means nobody has looked, which is not the same claim as unsupported. Under tools.result, full means the field reaches the model on the default conversational path, partial means it does under a condition the notes name, and unsupported means it never does.

## How tool deferral works

While deferral is on. More than one value means it changes with the model, a setting, the product or the size of the catalog.

| | |
|---|---|
| Model sees first | not known |
| Starts | always, past a size |
| Search run by | no search, client |
| Found tool called | through a call tool |

## What the table flattens

- **transports.stdio** — Local servers are a command, args and env in mcp.json, on the IDE, CLI, Web and Mobile.
- **transports.streamableHttp** — Kiro's pages call remote servers HTTP/SSE and configure them with a url and optional headers. The enterprise registry format names the remote type, which must be streamable-http or sse. The overview and the Web sandbox page say Kiro Web supports remote servers, and the Tools page says Web supports only local stdio servers.
- **transports.sse** — Listed beside HTTP for remote servers, and sse is one of the two remote types in the enterprise registry format. The docs do not say how Kiro chooses between the two for a url in mcp.json.
- **authentication.oauth** — Browser sign-in for remote servers in the IDE and CLI. Kiro tries Dynamic Client Registration first. A pre-registered oauth.clientId skips it, with a client secret entered in the IDE or in /mcp for confidential clients. Since CLI 3.2.0 and IDE 1.4.178 Kiro signs in with its own hosted Client ID Metadata Document when the authorization server supports CIMD and has no registration endpoint, and oauth.clientMetadataUrl points at a user-hosted one. Kiro compares the authorization server URL in the protected-resource metadata with the issuer in the RFC 8414 metadata, character for character. A server can ask for another scope mid-request in a V3 session. The client credentials grant is CLI 3.10.1 or later, in local V3 sessions. Kiro Web and Mobile ignore the oauth settings and offer OAuth only through Powers. The docs do not mention PKCE or resource indicators.
- **authentication.header** — A remote server entry takes a headers object. Kiro Web and Mobile use headers, such as an Authorization header built from a secret, where the IDE and CLI would use OAuth.
- **tools** — The agent picks MCP tools itself and asks for approval before each call, unless the tool is in autoApprove. disabledTools hides tools from the agent. A tool is dropped when its name with the server prefix passes 64 characters, does not match ^[a-zA-Z][a-zA-Z0-9_]*$, or has an empty description. Since IDE 1.7.43 and CLI 3.12.0 a call has a total limit of 24 hours and an idle limit of 5 minutes for remote and 30 minutes for local servers, both changed by requestTimeout, and Kiro asks the server to cancel a call that passes either.
- **resources** — The overview lists server-provided resources for IDE, CLI and Web. The Tools page describes resource templates only: they appear in the # mention list, a form collects the parameters, and Kiro resolves the URI and adds the content to the conversation. A person picks them. Kiro Mobile has no # menu. The docs do not mention subscriptions or list changes.
- **prompts** — Prompts from connected servers appear in the # mention list in chat. A prompt with arguments opens an inline form, and the resolved content is inserted into the chat context. A person always selects them. Not on Kiro Mobile, which has no # menu.
- **sampling** — Kiro's MCP documentation does not mention sampling. No source to read, and no probe or telemetry covers Kiro.
- **elicitation** — The IDE shows elicitation requests in chat. Kiro CLI supports them in local V3 sessions from 2.34, and from 3.12.0 also for a Power's MCP server. A person can submit, decline or dismiss. The docs do not say what the client declares on the wire.
- **elicitation.form** — An inline form in the execution timeline: text, number, checkbox and select fields, with required fields marked and defaults pre-filled.
- **elicitation.url** — Kiro shows the URL with an Open button, and the tool continues after the person finishes the external step.
- **roots** — Kiro's MCP documentation for the IDE and CLI does not mention roots. No source to read, and no probe or telemetry covers Kiro.
- **extensions.io.modelcontextprotocol/ui** — Kiro CLI 3.11.1 or later opens an MCP App view in the browser, from a page it serves on 127.0.0.1, in interactive V3 sessions. V2 sessions, Lite mode and --no-interactive runs show the tool result without a view. Kiro's docs do not describe MCP Apps in the IDE. The MCP docs extension matrix marks Kiro Partial and links Kiro Crew's MCP Apps page.
- **extensions.io.modelcontextprotocol/oauth-client-credentials** — Set per server with oauth.mode client-credentials, a client ID and an issuer, and a client secret entered in /mcp. Kiro's docs give it to local V3 sessions of Kiro CLI 3.10.1 or later, and say Kiro does not support private_key_jwt. The matrix PR also names Kiro IDE 1.7.2, which Kiro's configuration page does not.
- **extensions.io.modelcontextprotocol/enterprise-managed-authorization** — Kiro's docs call it organization sign-in: an identityProvider block with the issuer and client ID, and oauth.mode enterprise or auto on each server, in Kiro IDE 1.4.236 or later and Kiro CLI 3.5.0 or later V3 sessions. An organization's MCP registry can set it for a server. The docs do not name the extension. The matrix PR gives the same versions.
- **extensions.io.modelcontextprotocol/tasks** — Rests on the MCP docs extension matrix. Kiro's own docs mention MCP Tasks once: a call to a server that supports MCP Tasks has no idle limit. They do not say what Kiro declares or which task requests it sends.
- **extensions.io.modelcontextprotocol/skills** — When a configured server declares the io.modelcontextprotocol/skills extension, Kiro CLI 3.7 or later adds its skills to the catalog beside local skills. A skill loads by a namespaced handle such as mcp/docs::pdf-forms, Kiro asks before loading it, a local skill with the same handle wins, and supporting files are read from the server while the skill is loaded. The IDE lists MCP-served skills under Agent Steering & Skills from 1.7.2.
- **extensions.io.modelcontextprotocol/events** — The MCP docs extension matrix leaves Events blank for Kiro, and Kiro's docs do not mention MCP Events. No source to read.
- **bonusFeatures.deferredToolLoading** — Tool Search. The model gets a compact list of MCP tools, and Kiro loads a tool's description and input schema when it is needed. Automatic in Kiro IDE 1.3 and later and in local V3 sessions of Kiro CLI 2.31 and later, opt-in in V2 sessions, and not on Web or Mobile. A V2 session uses it once MCP tool definitions pass 5% of the context window or 50,000 tokens (toolSearch.minPct, toolSearch.minTokens). Kiro CLI 2.31.1 and later applies saved toolSearch settings to V3 as well. The IDE and V3 load tools with tool_load and run them with tool_call. V2 uses tool_search.

## Provenance

No source read is recorded for this client. Every claim above comes from another tier.

---

Generated from `data/clients.json` by `scripts/build-cards.js`. Edit the registry, rerun the probe or the ingest, not this file.
