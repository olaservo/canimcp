# Kilo Code

Open-source coding agent for VS Code, JetBrains and the terminal. Now built on opencode, not Cline: the CLI is a fork of opencode's, and the VS Code and JetBrains extensions both spawn `kilo serve`, so one MCP client sits behind every surface. Ships a patched SDK 1.32.1 on main; the v2 branch has moved to the split SDK.

## At a glance

| | |
|---|---|
| Registry id | `kilocode` |
| Vendor | Kilo Code |
| Kind | host. A shipped application. A capability row is what it declares and implements. |
| Category | ide |
| Platforms | windows, macos, linux |
| Licence | MIT |
| Source | <https://github.com/Kilo-Org/kilocode> |
| Home | <https://kilo.ai> |
| Wire names | `kilo` |
| SDK | `@modelcontextprotocol/sdk` 1.32.1 · official TypeScript SDK · **patched** · pins `2025-11-25` |
| Prefers | `2025-11-25` |
| Speaks | `2024-11-05`, `2025-03-26`, `2025-06-18`, `2025-11-25` |
| Rows describe | `2025-11-25`, the newest revision it speaks |
| Source last updated | 2026-12-06 |
| Last read | 2026-12-06 |
| Probed | `7.10.0`, `7.8.40` (see below) |

## Capabilities

| Capability | Status | Known by | At |
|---|---|---|---|
| **Transports** |  |  |  |
| &nbsp;&nbsp;↳ stdio | ● full | read | `2025-11-25` |
| &nbsp;&nbsp;↳ sse | ● full | read | `2025-11-25` |
| &nbsp;&nbsp;↳ streamableHttp | ● full | read | `2025-11-25` |
| **Authentication** |  |  |  |
| &nbsp;&nbsp;↳ oauth | ● full | read | `2025-11-25` |
| &nbsp;&nbsp;↳ header | ● full | read | `2025-11-25` |
| **Tools** | ● full | read | `2025-11-25` |
| &nbsp;&nbsp;↳ listChanged | ● full | read | `2025-11-25` |
| &nbsp;&nbsp;↳ result | ● full | read | `2025-11-25` |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ content | ● full | read ⇧ | `2025-11-25` |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ structuredContent | ◐ partial | read ⇧ | `2025-11-25` |
| **Resources** | ● full | read | `2025-11-25` |
| &nbsp;&nbsp;↳ listChanged | ○ unsupported | read | `2025-11-25` |
| &nbsp;&nbsp;↳ subscribe | ○ unsupported | read | `2025-11-25` |
| **Prompts** | ◐ partial | read | `2025-11-25` |
| &nbsp;&nbsp;↳ listChanged | ○ unsupported | read ⇧ | `2025-11-25` |
| **Completions** | ○ unsupported | read | `2025-11-25` |
| **Sampling** | ○ unsupported | read | `2025-11-25` |
| **Elicitation** | ○ unsupported | read | `2025-11-25` |
| **Roots** | ● full | read | `2025-11-25` |
| &nbsp;&nbsp;↳ listChanged | ○ unsupported | read ⇧ | `2025-11-25` |
| **Logging** | ◐ partial | read | `2025-11-25` |
| **Instructions** | ● full | read | `2025-11-25` |
| **Icons** | ○ unsupported | read | `2025-11-25` |
| JSON Schema | — not recorded | | |
| **Extensions** | | | |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/ui | ◇ opt-in | read | `2025-11-25` |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/tasks | ○ unsupported | read | `2025-11-25` |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/skills | ○ unsupported | read | `2025-11-25` |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/events | ○ unsupported | read | `2025-11-25` |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ poll | ○ unsupported | read ⇧ | `2025-11-25` |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ push | ○ unsupported | read ⇧ | `2025-11-25` |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ webhook | ○ unsupported | read ⇧ | `2025-11-25` |
| **Beyond the spec** |  |  |  |
| &nbsp;&nbsp;↳ modelInitiatedResourceRead | ● full | read | `2025-11-25` |
| &nbsp;&nbsp;↳ patchedSdkSessionRecovery | ● full | read | `2025-11-25` |

`●` full  `◐` partial  `◇` opt-in  `○` unsupported  `·` untested  `—` not recorded  `⇧` rests on the parent capability's evidence

Not recorded means nobody has looked, which is not the same claim as unsupported. Under tools.result, full means the field reaches the model on the default conversational path, partial means it does under a condition the notes name, and unsupported means it never does.

## What the table flattens

- **transports.stdio** — Docker and podman commands get --rm injected. The child environment is rebuilt without Kilo backend credentials, and stderr is piped and drained into the log.
- **transports.sse** — Fallback when Streamable HTTP fails, against the same URL. Not tried after an auth failure. Same order as opencode.
- **transports.streamableHttp** — Tried first for every remote server. Requests go through a fetch wrapper that normalises the optional GET stream probe.
- **authentication.oauth** — CIMD is Kilo's addition: clientMetadataUrl is https://kilo.ai/docs/oauth/kilo/client.json, offered only when no clientId or clientSecret is configured and the redirect URI is the default. The SDK uses it when the authorization server supports URL-based client ids and falls back to DCR otherwise. A stored token that has expired is refreshed before connecting, bounded by the connect timeout, because some servers answer an expired token with 403 and the SDK only retries 401. The callback is a loopback server on 127.0.0.1.
- **authentication.header** — A headers map on a remote server is passed as requestInit headers on both transports.
- **tools** — tools/list is called only when the server declares tools. Paginated with a duplicate-cursor guard. A page whose outputSchema fails to compile is re-requested without outputSchema.
- **tools.listChanged** — Re-lists the catalog and publishes ToolsChanged. Registered only when the server declared tools.
- **tools.result** — The direct path is the default: Code Mode is opt-in here (KILO_EXPERIMENTAL_CODE_MODE or experimental.code_mode), where opencode made it the default route. On the direct path content wins and structuredContent fills in as one JSON text block only when content is empty.
- **tools.result.content** — Text blocks reach the model joined and truncated at 2000 lines or 50 KB. Images become attachments. audio and resource_link blocks are dropped.
- **tools.result.structuredContent** — Reaches the model only when content is empty, as JSON.stringify of the object. With Code Mode on, scripts receive it as the return value.
- **resources** — Exposed as three built-in tools, list_mcp_resources, list_mcp_resource_templates and read_mcp_resource, registered only when a connected server declares resources. Same as opencode.
- **resources.listChanged** — Only logging and tools/list_changed handlers are registered.
- **resources.subscribe** — No resources/subscribe call and no resources/updated handler.
- **prompts** — Every server prompt becomes a slash command. Only text content survives, and arguments are filled positionally as $1, $2. Same as opencode.
- **prompts.listChanged** — No prompts/list_changed handler is registered.
- **completions** — No completion/complete call.
- **sampling** — Commented out in the capability object, against opencode issue 11948. Kilo kept opencode's comments and links.
- **elicitation** — Commented out against opencode issue 23066.
- **roots** — The only capability Kilo declares. list_roots returns one root, the file URL of the instance directory.
- **roots.listChanged** — Declared as a bare roots:{}. Nothing sends notifications/roots/list_changed.
- **logging** — Receives notifications/message into the log. Never calls logging/setLevel.
- **instructions** — Server instructions are trimmed and carried per server.
- **icons** — No icon handling in the client.
- **extensions.io.modelcontextprotocol/ui** — Behind KILO_EXPERIMENTAL_MCP_APPS. KILO_EXPERIMENTAL=true also turns it on when that variable is not set. A tool with _meta.ui.resourceUri gets mcpApp metadata on its tool part, and two experimental HTTP endpoints read a resource and call a tool for a widget. The resource endpoint has no permission check. The extension is not declared in the capability object, and no widget host is in the repo. On main and not yet in a release (v7.9.3 lacks it), the tool endpoint calls only a tool in that server's listed catalog, and answers 400 when organization policy or a matching permission rule in the config does not allow the call without a prompt.
- **extensions.io.modelcontextprotocol/tasks** — Commented out against opencode issue 28567.
- **extensions.io.modelcontextprotocol/skills** — Not declared and not implemented. The client capabilities declare roots only, nothing sends skills/list, skills/get or resources/directory/read, and the patched @modelcontextprotocol/sdk 1.32.1 has no skills client.
- **extensions.io.modelcontextprotocol/events** — Not declared and not implemented. The client capabilities declare roots only, nothing sends events/list, events/poll, events/stream or events/subscribe, and the patched @modelcontextprotocol/sdk 1.32.1 has no events client.
- **bonusFeatures.modelInitiatedResourceRead** — The same three tool names as opencode and Codex, each permission-gated. On main and not yet in a release (v7.9.3 lacks it), an organization permission policy can allow, ask or deny MCP tool and resource calls by tool name and server URL. A rule that names a server URL never matches a stdio server, which has no URL bound to it.
- **bonusFeatures.patchedSdkSessionRecovery** — opencode's session-recovery patch carried forward onto SDK 1.32.1: a 404 on a request carrying a session id re-initializes and retries once. The patch also adds offline_access scope selection and keeps output validators across paginated tools/list pages.

## Verified by the probe

150 records from the live probe (`probe/`), client versions `7.10.0`, `7.8.40`. Each row is one run against the instrumented fixture server with the model mocked; a tool-result verdict says which fixture fields reached the model. Glyphs: `[…]` content, `{…}` structuredContent, `⟨…⟩` the whole envelope, `"…"` a placeholder. Rows whose scenario starts with `conformance/` come from the MCP conformance suite, run through the same adapter; their verdict counts the checks. A config name is followed by its kind when the two differ: `setting` is a switch the client documents, `harness` is probe-written code that uses an API the client leaves to the application. A config that turns on the client's experimental flags names them, and what it shows is experimental behaviour of the build. OS is the system the client ran on, with runs in Docker or WSL counted as Linux. The scenario link opens the record; the raw captures sit next to a probe record, and a conformance link opens the run summary. Overlay: `data/verified/kilocode.json`.

| Scenario | Config | Run | At | Version | OS | Verdict |
|---|---|---|---|---|---|---|
| **apps** | | | | | | |
| [apps.view_tool](../probe/runs/kilocode@7.10.0/default/both-http/apps.view_tool/record.json) | default | http | `2025-11-25` | 7.10.0 | Linux | not declared; tool called; view not read |
| [apps.view_tool](../probe/runs/kilocode@7.10.0/default/both-stdio/apps.view_tool/record.json) | default | stdio | `2025-11-25` | 7.10.0 | Linux | not declared; tool called; view not read |
| [apps.view_tool](../probe/runs/kilocode@7.10.0/code-mode/both-http/apps.view_tool/record.json) | code-mode (setting) | http | `2025-11-25` | 7.10.0 | Linux | not declared; tool called; view not read |
| [apps.view_tool](../probe/runs/kilocode@7.10.0/code-mode/both-stdio/apps.view_tool/record.json) | code-mode (setting) | stdio | `2025-11-25` | 7.10.0 | Linux | not declared; tool called; view not read |
| **apps.visibility** | | | | | | |
| [app_only](../probe/runs/kilocode@7.10.0/default/both-http/tools.result.app_only/record.json) | default | http | `2025-11-25` | 7.10.0 | Linux | […] content only (1x, as text) |
| [app_only](../probe/runs/kilocode@7.10.0/default/both-stdio/tools.result.app_only/record.json) | default | stdio | `2025-11-25` | 7.10.0 | Linux | […] content only (1x, as text) |
| [app_only](../probe/runs/kilocode@7.10.0/code-mode/both-http/tools.result.app_only/record.json) | code-mode (setting) | http | `2025-11-25` | 7.10.0 | Linux | {…} structuredContent only (1x, as json); called through execute, the client named the tool to the model outside the tool list |
| [app_only](../probe/runs/kilocode@7.10.0/code-mode/both-stdio/tools.result.app_only/record.json) | code-mode (setting) | stdio | `2025-11-25` | 7.10.0 | Linux | {…} structuredContent only (1x, as json); called through execute, the client named the tool to the model outside the tool list |
| **elicitation.form** | | | | | | |
| [conformance/elicitation-sep1034-client-defaults](../probe/conformance/summary/kilocode@7.10.0.json) | default | http | `2025-11-25` | 7.10.0 | Linux | conformance elicitation-sep1034-client-defaults at 2025-11-25: 0/6 checks pass; failed client-elicitation-sep1034-general, client-elicitation-sep1034-string-default, client-elicitation-sep1034-integer-default, client-elicitation-sep1034-number-default, client-elicitation-sep1034-enum-default, client-elicitation-sep1034-boolean-default |
| **events.poll** | | | | | | |
| [events.poll.one_event](../probe/runs/kilocode@7.10.0/default/both-http/events.poll.one_event/record.json) | default | http | `2025-11-25` | 7.10.0 | Linux | not declared; client sent no events method; the server sent no event |
| [events.poll.one_event](../probe/runs/kilocode@7.10.0/default/both-stdio/events.poll.one_event/record.json) | default | stdio | `2025-11-25` | 7.10.0 | Linux | not declared; client sent no events method; the server sent no event |
| [events.poll.one_event](../probe/runs/kilocode@7.10.0/code-mode/both-http/events.poll.one_event/record.json) | code-mode (setting) | http | `2025-11-25` | 7.10.0 | Linux | not declared; client sent no events method; the server sent no event |
| [events.poll.one_event](../probe/runs/kilocode@7.10.0/code-mode/both-stdio/events.poll.one_event/record.json) | code-mode (setting) | stdio | `2025-11-25` | 7.10.0 | Linux | not declared; client sent no events method; the server sent no event |
| **events.push** | | | | | | |
| [events.push.one_event](../probe/runs/kilocode@7.10.0/default/both-http/events.push.one_event/record.json) | default | http | `2025-11-25` | 7.10.0 | Linux | not declared; client sent no events method; the server sent no event |
| [events.push.one_event](../probe/runs/kilocode@7.10.0/default/both-stdio/events.push.one_event/record.json) | default | stdio | `2025-11-25` | 7.10.0 | Linux | not declared; client sent no events method; the server sent no event |
| [events.push.one_event](../probe/runs/kilocode@7.10.0/code-mode/both-http/events.push.one_event/record.json) | code-mode (setting) | http | `2025-11-25` | 7.10.0 | Linux | not declared; client sent no events method; the server sent no event |
| [events.push.one_event](../probe/runs/kilocode@7.10.0/code-mode/both-stdio/events.push.one_event/record.json) | code-mode (setting) | stdio | `2025-11-25` | 7.10.0 | Linux | not declared; client sent no events method; the server sent no event |
| **protocol.initializeHandshake** | | | | | | |
| [conformance/initialize](../probe/conformance/summary/kilocode@7.10.0.json) | default | http | `2025-06-18` | 7.10.0 | Linux | conformance initialize at 2025-06-18: 1/1 checks pass |
| [conformance/initialize](../probe/conformance/summary/kilocode@7.10.0.json) | default | http | `2025-11-25` | 7.10.0 | Linux | conformance initialize at 2025-11-25: 1/1 checks pass |
| [protocol.initializeHandshake.echo](../probe/runs/kilocode@7.10.0/default/both-http/protocol.initializeHandshake.echo/record.json) | default | http | `2025-11-25` | 7.10.0 | Linux | initialize at 2025-11-25 → 2025-11-25; client continued at 2025-11-25 (notifications/initialized, tools/list, tools/call, notifications/cancelled) |
| [protocol.initializeHandshake.echo](../probe/runs/kilocode@7.8.40/default/both-http/protocol.initializeHandshake.echo/record.json) | default | http | `2025-11-25` | 7.8.40 | ? | initialize at 2025-11-25 → 2025-11-25; client continued at 2025-11-25 (notifications/initialized, tools/list, tools/call, notifications/cancelled) |
| [protocol.initializeHandshake.echo](../probe/runs/kilocode@7.10.0/default/both-stdio/protocol.initializeHandshake.echo/record.json) | default | stdio | `2025-11-25` | 7.10.0 | Linux | initialize at 2025-11-25 → 2025-11-25; client continued at 2025-11-25 (notifications/initialized, tools/list, tools/call, notifications/cancelled) |
| [protocol.initializeHandshake.echo](../probe/runs/kilocode@7.8.40/default/both-stdio/protocol.initializeHandshake.echo/record.json) | default | stdio | `2025-11-25` | 7.8.40 | ? | initialize at 2025-11-25 → 2025-11-25; client continued at 2025-11-25 (notifications/initialized, tools/list, tools/call, notifications/cancelled) |
| [protocol.initializeHandshake.echo](../probe/runs/kilocode@7.10.0/code-mode/both-http/protocol.initializeHandshake.echo/record.json) | code-mode (setting) | http | `2025-11-25` | 7.10.0 | Linux | initialize at 2025-11-25 → 2025-11-25; client continued at 2025-11-25 (notifications/initialized, tools/list, tools/call, notifications/cancelled) |
| [protocol.initializeHandshake.echo](../probe/runs/kilocode@7.8.40/code-mode/both-http/protocol.initializeHandshake.echo/record.json) | code-mode (setting) | http | `2025-11-25` | 7.8.40 | ? | initialize at 2025-11-25 → 2025-11-25; client continued at 2025-11-25 (notifications/initialized, tools/list, tools/call, notifications/cancelled) |
| [protocol.initializeHandshake.echo](../probe/runs/kilocode@7.10.0/code-mode/both-stdio/protocol.initializeHandshake.echo/record.json) | code-mode (setting) | stdio | `2025-11-25` | 7.10.0 | Linux | initialize at 2025-11-25 → 2025-11-25; client continued at 2025-11-25 (notifications/initialized, tools/list, tools/call, notifications/cancelled) |
| [protocol.initializeHandshake.echo](../probe/runs/kilocode@7.8.40/code-mode/both-stdio/protocol.initializeHandshake.echo/record.json) | code-mode (setting) | stdio | `2025-11-25` | 7.8.40 | ? | initialize at 2025-11-25 → 2025-11-25; client continued at 2025-11-25 (notifications/initialized, tools/list, tools/call, notifications/cancelled) |
| [protocol.initializeHandshake.reply_2024_11_05](../probe/runs/kilocode@7.10.0/default/both-http/protocol.initializeHandshake.reply_2024_11_05/record.json) | default | http | `2024-11-05` | 7.10.0 | Linux | initialize at 2025-11-25 → 2024-11-05; client continued at 2024-11-05 (notifications/initialized, tools/list, tools/call, notifications/cancelled) |
| [protocol.initializeHandshake.reply_2024_11_05](../probe/runs/kilocode@7.8.40/default/both-http/protocol.initializeHandshake.reply_2024_11_05/record.json) | default | http | `2024-11-05` | 7.8.40 | ? | initialize at 2025-11-25 → 2024-11-05; client continued at 2024-11-05 (notifications/initialized, tools/list, tools/call, notifications/cancelled) |
| [protocol.initializeHandshake.reply_2024_11_05](../probe/runs/kilocode@7.10.0/default/both-stdio/protocol.initializeHandshake.reply_2024_11_05/record.json) | default | stdio | `2024-11-05` | 7.10.0 | Linux | initialize at 2025-11-25 → 2024-11-05; client continued at 2024-11-05 (notifications/initialized, tools/list, tools/call, notifications/cancelled) |
| [protocol.initializeHandshake.reply_2024_11_05](../probe/runs/kilocode@7.8.40/default/both-stdio/protocol.initializeHandshake.reply_2024_11_05/record.json) | default | stdio | `2024-11-05` | 7.8.40 | ? | initialize at 2025-11-25 → 2024-11-05; client continued at 2024-11-05 (notifications/initialized, tools/list, tools/call, notifications/cancelled) |
| [protocol.initializeHandshake.reply_2024_11_05](../probe/runs/kilocode@7.10.0/code-mode/both-http/protocol.initializeHandshake.reply_2024_11_05/record.json) | code-mode (setting) | http | `2024-11-05` | 7.10.0 | Linux | initialize at 2025-11-25 → 2024-11-05; client continued at 2024-11-05 (notifications/initialized, tools/list, tools/call, notifications/cancelled) |
| [protocol.initializeHandshake.reply_2024_11_05](../probe/runs/kilocode@7.8.40/code-mode/both-http/protocol.initializeHandshake.reply_2024_11_05/record.json) | code-mode (setting) | http | `2024-11-05` | 7.8.40 | ? | initialize at 2025-11-25 → 2024-11-05; client continued at 2024-11-05 (notifications/initialized, tools/list, tools/call, notifications/cancelled) |
| [protocol.initializeHandshake.reply_2024_11_05](../probe/runs/kilocode@7.10.0/code-mode/both-stdio/protocol.initializeHandshake.reply_2024_11_05/record.json) | code-mode (setting) | stdio | `2024-11-05` | 7.10.0 | Linux | initialize at 2025-11-25 → 2024-11-05; client continued at 2024-11-05 (notifications/initialized, tools/list, tools/call, notifications/cancelled) |
| [protocol.initializeHandshake.reply_2024_11_05](../probe/runs/kilocode@7.8.40/code-mode/both-stdio/protocol.initializeHandshake.reply_2024_11_05/record.json) | code-mode (setting) | stdio | `2024-11-05` | 7.8.40 | ? | initialize at 2025-11-25 → 2024-11-05; client continued at 2024-11-05 (notifications/initialized, tools/list, tools/call, notifications/cancelled) |
| [protocol.initializeHandshake.reply_2025_11_25](../probe/runs/kilocode@7.10.0/default/both-http/protocol.initializeHandshake.reply_2025_11_25/record.json) | default | http | `2025-11-25` | 7.10.0 | Linux | initialize at 2025-11-25 → 2025-11-25; client continued at 2025-11-25 (notifications/initialized, tools/list, tools/call, notifications/cancelled) |
| [protocol.initializeHandshake.reply_2025_11_25](../probe/runs/kilocode@7.8.40/default/both-http/protocol.initializeHandshake.reply_2025_11_25/record.json) | default | http | `2025-11-25` | 7.8.40 | ? | initialize at 2025-11-25 → 2025-11-25; client continued at 2025-11-25 (notifications/initialized, tools/list, tools/call, notifications/cancelled) |
| [protocol.initializeHandshake.reply_2025_11_25](../probe/runs/kilocode@7.10.0/default/both-stdio/protocol.initializeHandshake.reply_2025_11_25/record.json) | default | stdio | `2025-11-25` | 7.10.0 | Linux | initialize at 2025-11-25 → 2025-11-25; client continued at 2025-11-25 (notifications/initialized, tools/list, tools/call, notifications/cancelled) |
| [protocol.initializeHandshake.reply_2025_11_25](../probe/runs/kilocode@7.8.40/default/both-stdio/protocol.initializeHandshake.reply_2025_11_25/record.json) | default | stdio | `2025-11-25` | 7.8.40 | ? | initialize at 2025-11-25 → 2025-11-25; client continued at 2025-11-25 (notifications/initialized, tools/list, tools/call, notifications/cancelled) |
| [protocol.initializeHandshake.reply_2025_11_25](../probe/runs/kilocode@7.10.0/code-mode/both-http/protocol.initializeHandshake.reply_2025_11_25/record.json) | code-mode (setting) | http | `2025-11-25` | 7.10.0 | Linux | initialize at 2025-11-25 → 2025-11-25; client continued at 2025-11-25 (notifications/initialized, tools/list, tools/call, notifications/cancelled) |
| [protocol.initializeHandshake.reply_2025_11_25](../probe/runs/kilocode@7.8.40/code-mode/both-http/protocol.initializeHandshake.reply_2025_11_25/record.json) | code-mode (setting) | http | `2025-11-25` | 7.8.40 | ? | initialize at 2025-11-25 → 2025-11-25; client continued at 2025-11-25 (notifications/initialized, tools/list, tools/call, notifications/cancelled) |
| [protocol.initializeHandshake.reply_2025_11_25](../probe/runs/kilocode@7.10.0/code-mode/both-stdio/protocol.initializeHandshake.reply_2025_11_25/record.json) | code-mode (setting) | stdio | `2025-11-25` | 7.10.0 | Linux | initialize at 2025-11-25 → 2025-11-25; client continued at 2025-11-25 (notifications/initialized, tools/list, tools/call, notifications/cancelled) |
| [protocol.initializeHandshake.reply_2025_11_25](../probe/runs/kilocode@7.8.40/code-mode/both-stdio/protocol.initializeHandshake.reply_2025_11_25/record.json) | code-mode (setting) | stdio | `2025-11-25` | 7.8.40 | ? | initialize at 2025-11-25 → 2025-11-25; client continued at 2025-11-25 (notifications/initialized, tools/list, tools/call, notifications/cancelled) |
| [protocol.initializeHandshake.reply_2026_07_28](../probe/runs/kilocode@7.10.0/default/both-http/protocol.initializeHandshake.reply_2026_07_28/record.json) | default | http | ? | 7.10.0 | Linux | initialize at 2025-11-25 → 2026-07-28; client sent nothing further |
| [protocol.initializeHandshake.reply_2026_07_28](../probe/runs/kilocode@7.8.40/default/both-http/protocol.initializeHandshake.reply_2026_07_28/record.json) | default | http | ? | 7.8.40 | ? | initialize at 2025-11-25 → 2026-07-28; client sent nothing further |
| [protocol.initializeHandshake.reply_2026_07_28](../probe/runs/kilocode@7.10.0/default/both-stdio/protocol.initializeHandshake.reply_2026_07_28/record.json) | default | stdio | ? | 7.10.0 | Linux | initialize at 2025-11-25 → 2026-07-28; client sent nothing further |
| [protocol.initializeHandshake.reply_2026_07_28](../probe/runs/kilocode@7.8.40/default/both-stdio/protocol.initializeHandshake.reply_2026_07_28/record.json) | default | stdio | ? | 7.8.40 | ? | initialize at 2025-11-25 → 2026-07-28; client sent nothing further |
| [protocol.initializeHandshake.reply_2026_07_28](../probe/runs/kilocode@7.10.0/code-mode/both-http/protocol.initializeHandshake.reply_2026_07_28/record.json) | code-mode (setting) | http | ? | 7.10.0 | Linux | initialize at 2025-11-25 → 2026-07-28; client sent nothing further |
| [protocol.initializeHandshake.reply_2026_07_28](../probe/runs/kilocode@7.8.40/code-mode/both-http/protocol.initializeHandshake.reply_2026_07_28/record.json) | code-mode (setting) | http | ? | 7.8.40 | ? | initialize at 2025-11-25 → 2026-07-28; client sent nothing further |
| [protocol.initializeHandshake.reply_2026_07_28](../probe/runs/kilocode@7.10.0/code-mode/both-stdio/protocol.initializeHandshake.reply_2026_07_28/record.json) | code-mode (setting) | stdio | ? | 7.10.0 | Linux | initialize at 2025-11-25 → 2026-07-28; client sent nothing further |
| [protocol.initializeHandshake.reply_2026_07_28](../probe/runs/kilocode@7.8.40/code-mode/both-stdio/protocol.initializeHandshake.reply_2026_07_28/record.json) | code-mode (setting) | stdio | ? | 7.8.40 | ? | initialize at 2025-11-25 → 2026-07-28; client sent nothing further |
| **protocol.mrtr** | | | | | | |
| [conformance/sep-2322-client-request-state](../probe/conformance/summary/kilocode@7.10.0.json) | default | http | `2026-07-28` | 7.10.0 | Linux | conformance sep-2322-client-request-state at 2026-07-28: 0/4 checks pass; failed sep-2322-client-request-state-echoed, sep-2322-client-jsonrpc-id-different, sep-2322-client-no-state-omitted, sep-2322-client-parallel-isolation |
| **protocol.protocolVersionHeader** | | | | | | |
| [conformance/request-metadata](../probe/conformance/summary/kilocode@7.10.0.json) | default | http | `2026-07-28` | 7.10.0 | Linux | conformance request-metadata at 2026-07-28: 0/1 checks pass; failed sep-2575-http-client-sends-version-header |
| **protocol.resultType** | | | | | | |
| [conformance/sep-2322-client-request-state](../probe/conformance/summary/kilocode@7.10.0.json) | default | http | `2026-07-28` | 7.10.0 | Linux | conformance sep-2322-client-request-state at 2026-07-28: 0/1 checks pass; failed sep-2322-default-result-type-complete |
| **protocol.serverDiscover** | | | | | | |
| [conformance/request-metadata](../probe/conformance/summary/kilocode@7.10.0.json) | default | http | `2026-07-28` | 7.10.0 | Linux | conformance request-metadata at 2026-07-28: 0/1 checks pass; warned sep-2575-client-retry-supported-version |
| [protocol.serverDiscover.method_not_found](../probe/runs/kilocode@7.10.0/default/both-http/protocol.serverDiscover.method_not_found/record.json) | default | http | `2025-11-25` | 7.10.0 | Linux | initialize at 2025-11-25 → 2025-11-25; client continued at 2025-11-25 (notifications/initialized, tools/list, tools/call, notifications/cancelled) |
| [protocol.serverDiscover.method_not_found](../probe/runs/kilocode@7.8.40/default/both-http/protocol.serverDiscover.method_not_found/record.json) | default | http | `2025-11-25` | 7.8.40 | ? | initialize at 2025-11-25 → 2025-11-25; client continued at 2025-11-25 (notifications/initialized, tools/list, tools/call, notifications/cancelled) |
| [protocol.serverDiscover.method_not_found](../probe/runs/kilocode@7.10.0/default/both-stdio/protocol.serverDiscover.method_not_found/record.json) | default | stdio | `2025-11-25` | 7.10.0 | Linux | initialize at 2025-11-25 → 2025-11-25; client continued at 2025-11-25 (notifications/initialized, tools/list, tools/call, notifications/cancelled) |
| [protocol.serverDiscover.method_not_found](../probe/runs/kilocode@7.8.40/default/both-stdio/protocol.serverDiscover.method_not_found/record.json) | default | stdio | `2025-11-25` | 7.8.40 | ? | initialize at 2025-11-25 → 2025-11-25; client continued at 2025-11-25 (notifications/initialized, tools/list, tools/call, notifications/cancelled) |
| [protocol.serverDiscover.method_not_found](../probe/runs/kilocode@7.10.0/code-mode/both-http/protocol.serverDiscover.method_not_found/record.json) | code-mode (setting) | http | `2025-11-25` | 7.10.0 | Linux | initialize at 2025-11-25 → 2025-11-25; client continued at 2025-11-25 (notifications/initialized, tools/list, tools/call, notifications/cancelled) |
| [protocol.serverDiscover.method_not_found](../probe/runs/kilocode@7.8.40/code-mode/both-http/protocol.serverDiscover.method_not_found/record.json) | code-mode (setting) | http | `2025-11-25` | 7.8.40 | ? | initialize at 2025-11-25 → 2025-11-25; client continued at 2025-11-25 (notifications/initialized, tools/list, tools/call, notifications/cancelled) |
| [protocol.serverDiscover.method_not_found](../probe/runs/kilocode@7.10.0/code-mode/both-stdio/protocol.serverDiscover.method_not_found/record.json) | code-mode (setting) | stdio | `2025-11-25` | 7.10.0 | Linux | initialize at 2025-11-25 → 2025-11-25; client continued at 2025-11-25 (notifications/initialized, tools/list, tools/call, notifications/cancelled) |
| [protocol.serverDiscover.method_not_found](../probe/runs/kilocode@7.8.40/code-mode/both-stdio/protocol.serverDiscover.method_not_found/record.json) | code-mode (setting) | stdio | `2025-11-25` | 7.8.40 | ? | initialize at 2025-11-25 → 2025-11-25; client continued at 2025-11-25 (notifications/initialized, tools/list, tools/call, notifications/cancelled) |
| **protocol.sseResumability** | | | | | | |
| [conformance/sse-retry](../probe/conformance/summary/kilocode@7.10.0.json) | default | http | `2025-11-25` | 7.10.0 | Linux | conformance sse-retry at 2025-11-25: 3/3 checks pass |
| **protocol.standardRequestHeaders** | | | | | | |
| [conformance/http-custom-headers](../probe/conformance/summary/kilocode@7.10.0.json) | default | http | `2026-07-28` | 7.10.0 | Linux | conformance http-custom-headers at 2026-07-28: 0/5 checks pass; failed sep-2243-client-supports-custom-headers, sep-2243-client-mirrors-designated-params, sep-2243-client-encode-values, sep-2243-client-base64-unsafe, sep-2243-client-omit-null; client exited 124 |
| [conformance/http-invalid-tool-headers](../probe/conformance/summary/kilocode@7.10.0.json) | default | http | `2026-07-28` | 7.10.0 | Linux | conformance http-invalid-tool-headers at 2026-07-28: 11/13 checks pass; failed sep-2243-invalid-tool-tools-list-gate, sep-2243-client-reject-invalid-tool; only absence checks passed, which a client that ignores the feature also passes; client exited 124 |
| [conformance/http-standard-headers](../probe/conformance/summary/kilocode@7.10.0.json) | default | http | `2026-07-28` | 7.10.0 | Linux | conformance http-standard-headers at 2026-07-28: 0/1 checks pass; failed sep-2243-client-includes-standard-headers; client exited 124 |
| **tasks** | | | | | | |
| [tasks.working_then_completed](../probe/runs/kilocode@7.10.0/default/both-http/tasks.working_then_completed/record.json) | default | http | `2025-11-25` | 7.10.0 | Linux | not declared; client sent no tasks method; the server answered the call without a task |
| [tasks.working_then_completed](../probe/runs/kilocode@7.10.0/default/both-stdio/tasks.working_then_completed/record.json) | default | stdio | `2025-11-25` | 7.10.0 | Linux | not declared; client sent no tasks method; the server answered the call without a task |
| [tasks.working_then_completed](../probe/runs/kilocode@7.10.0/code-mode/both-http/tasks.working_then_completed/record.json) | code-mode (setting) | http | `2025-11-25` | 7.10.0 | Linux | not declared; client sent no tasks method; the server answered the call without a task |
| [tasks.working_then_completed](../probe/runs/kilocode@7.10.0/code-mode/both-stdio/tasks.working_then_completed/record.json) | code-mode (setting) | stdio | `2025-11-25` | 7.10.0 | Linux | not declared; client sent no tasks method; the server answered the call without a task |
| **tools** | | | | | | |
| [conformance/tools_call](../probe/conformance/summary/kilocode@7.10.0.json) | default | http | `2025-06-18` | 7.10.0 | Linux | conformance tools_call at 2025-06-18: 1/1 checks pass |
| [conformance/tools_call](../probe/conformance/summary/kilocode@7.10.0.json) | default | http | `2025-11-25` | 7.10.0 | Linux | conformance tools_call at 2025-11-25: 1/1 checks pass |
| [conformance/tools_call](../probe/conformance/summary/kilocode@7.10.0.json) | default | http | `2026-07-28` | 7.10.0 | Linux | conformance tools_call at 2026-07-28: 0/1 checks pass; failed tool-add-numbers |
| **tools.result._meta** | | | | | | |
| [meta_only](../probe/runs/kilocode@7.10.0/default/both-http/tools.result.meta_only/record.json) | default | http | `2025-11-25` | 7.10.0 | Linux | […] content only (1x, as text, _meta did not reach the model) |
| [meta_only](../probe/runs/kilocode@7.10.0/default/both-stdio/tools.result.meta_only/record.json) | default | stdio | `2025-11-25` | 7.10.0 | Linux | […] content only (1x, as text, _meta did not reach the model) |
| [meta_only](../probe/runs/kilocode@7.10.0/code-mode/both-http/tools.result.meta_only/record.json) | code-mode (setting) | http | `2025-11-25` | 7.10.0 | Linux | […] content only (1x, as text, _meta did not reach the model); called through execute, the client named the tool to the model outside the tool list |
| [meta_only](../probe/runs/kilocode@7.10.0/code-mode/both-stdio/tools.result.meta_only/record.json) | code-mode (setting) | stdio | `2025-11-25` | 7.10.0 | Linux | […] content only (1x, as text, _meta did not reach the model); called through execute, the client named the tool to the model outside the tool list |
| [with_meta](../probe/runs/kilocode@7.10.0/default/both-http/tools.result.with_meta/record.json) | default | http | `2025-11-25` | 7.10.0 | Linux | […] content only (1x, as text, _meta did not reach the model) |
| [with_meta](../probe/runs/kilocode@7.10.0/default/both-stdio/tools.result.with_meta/record.json) | default | stdio | `2025-11-25` | 7.10.0 | Linux | […] content only (1x, as text, _meta did not reach the model) |
| [with_meta](../probe/runs/kilocode@7.10.0/code-mode/both-http/tools.result.with_meta/record.json) | code-mode (setting) | http | `2025-11-25` | 7.10.0 | Linux | {…} structuredContent only (1x, as json, _meta did not reach the model); called through execute, the client named the tool to the model outside the tool list |
| [with_meta](../probe/runs/kilocode@7.10.0/code-mode/both-stdio/tools.result.with_meta/record.json) | code-mode (setting) | stdio | `2025-11-25` | 7.10.0 | Linux | {…} structuredContent only (1x, as json, _meta did not reach the model); called through execute, the client named the tool to the model outside the tool list |
| **tools.result.audience** | | | | | | |
| [audience_user](../probe/runs/kilocode@7.10.0/default/both-http/tools.result.audience_user/record.json) | default | http | `2025-11-25` | 7.10.0 | Linux | […] content only (1x, as text); user-only block reached the model |
| [audience_user](../probe/runs/kilocode@7.10.0/default/both-stdio/tools.result.audience_user/record.json) | default | stdio | `2025-11-25` | 7.10.0 | Linux | […] content only (1x, as text); user-only block reached the model |
| [audience_user](../probe/runs/kilocode@7.10.0/code-mode/both-http/tools.result.audience_user/record.json) | code-mode (setting) | http | `2025-11-25` | 7.10.0 | Linux | {…} structuredContent only (1x, as json); user-only block did not reach the model; called through execute, the client named the tool to the model outside the tool list |
| [audience_user](../probe/runs/kilocode@7.10.0/code-mode/both-stdio/tools.result.audience_user/record.json) | code-mode (setting) | stdio | `2025-11-25` | 7.10.0 | Linux | {…} structuredContent only (1x, as json); user-only block did not reach the model; called through execute, the client named the tool to the model outside the tool list |
| **tools.result.content** | | | | | | |
| [empty_object](../probe/runs/kilocode@7.10.0/default/both-http/tools.result.empty_object/record.json) | default | http | `2025-11-25` | 7.10.0 | Linux | "…" no marker reached the model; payload: "" |
| [empty_object](../probe/runs/kilocode@7.10.0/default/both-stdio/tools.result.empty_object/record.json) | default | stdio | `2025-11-25` | 7.10.0 | Linux | "…" no marker reached the model; payload: "" |
| [empty_object](../probe/runs/kilocode@7.10.0/code-mode/both-http/tools.result.empty_object/record.json) | code-mode (setting) | http | `2025-11-25` | 7.10.0 | Linux | "…" no marker reached the model; payload: "null"; called through execute, the client named the tool to the model outside the tool list |
| [empty_object](../probe/runs/kilocode@7.10.0/code-mode/both-stdio/tools.result.empty_object/record.json) | code-mode (setting) | stdio | `2025-11-25` | 7.10.0 | Linux | "…" no marker reached the model; payload: "null"; called through execute, the client named the tool to the model outside the tool list |
| [large](../probe/runs/kilocode@7.10.0/default/both-http/tools.result.large/record.json) | default | http | `2025-11-25` | 7.10.0 | Linux | […] content only (1x, as text); large result intact: 40996 bytes reached the model (the fixture's content text is 40996 bytes) |
| [large](../probe/runs/kilocode@7.10.0/default/both-stdio/tools.result.large/record.json) | default | stdio | `2025-11-25` | 7.10.0 | Linux | […] content only (1x, as text); large result intact: 40996 bytes reached the model (the fixture's content text is 40996 bytes) |
| [large](../probe/runs/kilocode@7.10.0/code-mode/both-http/tools.result.large/record.json) | code-mode (setting) | http | `2025-11-25` | 7.10.0 | Linux | {…} structuredContent only (1x, as text); large result cut at the end: 48159 bytes reached the model (the fixture's structuredContent is 58543 bytes); called through execute, the client named the tool to the model outside the tool list |
| [large](../probe/runs/kilocode@7.10.0/code-mode/both-stdio/tools.result.large/record.json) | code-mode (setting) | stdio | `2025-11-25` | 7.10.0 | Linux | {…} structuredContent only (1x, as text); large result cut at the end: 48160 bytes reached the model (the fixture's structuredContent is 58543 bytes); called through execute, the client named the tool to the model outside the tool list |
| [no_content_key](../probe/runs/kilocode@7.10.0/default/both-http/tools.result.no_content_key/record.json) | default | http | `2025-11-25` | 7.10.0 | Linux | {…} structuredContent only (1x, as json) |
| [no_content_key](../probe/runs/kilocode@7.10.0/default/both-stdio/tools.result.no_content_key/record.json) | default | stdio | `2025-11-25` | 7.10.0 | Linux | {…} structuredContent only (1x, as json) |
| [no_content_key](../probe/runs/kilocode@7.10.0/code-mode/both-http/tools.result.no_content_key/record.json) | code-mode (setting) | http | `2025-11-25` | 7.10.0 | Linux | {…} structuredContent only (1x, as json); called through execute, the client named the tool to the model outside the tool list |
| [no_content_key](../probe/runs/kilocode@7.10.0/code-mode/both-stdio/tools.result.no_content_key/record.json) | code-mode (setting) | stdio | `2025-11-25` | 7.10.0 | Linux | {…} structuredContent only (1x, as json); called through execute, the client named the tool to the model outside the tool list |
| **tools.result.isError** | | | | | | |
| [is_error](../probe/runs/kilocode@7.10.0/default/both-http/tools.result.is_error/record.json) | default | http | `2025-11-25` | 7.10.0 | Linux | […] content only (1x, as text) |
| [is_error](../probe/runs/kilocode@7.10.0/default/both-stdio/tools.result.is_error/record.json) | default | stdio | `2025-11-25` | 7.10.0 | Linux | […] content only (1x, as text) |
| [is_error](../probe/runs/kilocode@7.10.0/code-mode/both-http/tools.result.is_error/record.json) | code-mode (setting) | http | `2025-11-25` | 7.10.0 | Linux | […] content only (1x, as text); called through execute, the client named the tool to the model outside the tool list |
| [is_error](../probe/runs/kilocode@7.10.0/code-mode/both-stdio/tools.result.is_error/record.json) | code-mode (setting) | stdio | `2025-11-25` | 7.10.0 | Linux | […] content only (1x, as text); called through execute, the client named the tool to the model outside the tool list |
| **tools.result.media** | | | | | | |
| [with_image](../probe/runs/kilocode@7.10.0/default/both-http/tools.result.with_image/record.json) | default | http | `2025-11-25` | 7.10.0 | Linux | […] content only (1x, as text); image reached the model as an image part |
| [with_image](../probe/runs/kilocode@7.10.0/default/both-stdio/tools.result.with_image/record.json) | default | stdio | `2025-11-25` | 7.10.0 | Linux | […] content only (1x, as text); image reached the model as an image part |
| [with_image](../probe/runs/kilocode@7.10.0/code-mode/both-http/tools.result.with_image/record.json) | code-mode (setting) | http | `2025-11-25` | 7.10.0 | Linux | {…} structuredContent only (1x, as json); image reached the model as an image part; called through execute, the client named the tool to the model outside the tool list |
| [with_image](../probe/runs/kilocode@7.10.0/code-mode/both-stdio/tools.result.with_image/record.json) | code-mode (setting) | stdio | `2025-11-25` | 7.10.0 | Linux | {…} structuredContent only (1x, as json); image reached the model as an image part; called through execute, the client named the tool to the model outside the tool list |
| **tools.result.outputSchema** | | | | | | |
| [schema_match](../probe/runs/kilocode@7.10.0/default/both-http/tools.result.schema_match/record.json) | default | http | `2025-11-25` | 7.10.0 | Linux | […] content only (1x, as text) |
| [schema_match](../probe/runs/kilocode@7.10.0/default/both-stdio/tools.result.schema_match/record.json) | default | stdio | `2025-11-25` | 7.10.0 | Linux | […] content only (1x, as text) |
| [schema_match](../probe/runs/kilocode@7.10.0/code-mode/both-http/tools.result.schema_match/record.json) | code-mode (setting) | http | `2025-11-25` | 7.10.0 | Linux | {…} structuredContent only (1x, as json); called through execute, the client named the tool to the model outside the tool list |
| [schema_match](../probe/runs/kilocode@7.10.0/code-mode/both-stdio/tools.result.schema_match/record.json) | code-mode (setting) | stdio | `2025-11-25` | 7.10.0 | Linux | {…} structuredContent only (1x, as json); called through execute, the client named the tool to the model outside the tool list |
| [schema_mismatch](../probe/runs/kilocode@7.10.0/default/both-http/tools.result.schema_mismatch/record.json) | default | http | `2025-11-25` | 7.10.0 | Linux | "…" client error text, no fixture field: "MCP error -32602: Structured content does not match the tool's output schema: da" |
| [schema_mismatch](../probe/runs/kilocode@7.10.0/default/both-stdio/tools.result.schema_mismatch/record.json) | default | stdio | `2025-11-25` | 7.10.0 | Linux | "…" client error text, no fixture field: "MCP error -32602: Structured content does not match the tool's output schema: da" |
| [schema_mismatch](../probe/runs/kilocode@7.10.0/code-mode/both-http/tools.result.schema_mismatch/record.json) | code-mode (setting) | http | `2025-11-25` | 7.10.0 | Linux | "…" client error text, no fixture field: "MCP error -32602: Structured content does not match the tool's output schema: da"; called through execute, the client named the tool to the model outside the tool list |
| [schema_mismatch](../probe/runs/kilocode@7.10.0/code-mode/both-stdio/tools.result.schema_mismatch/record.json) | code-mode (setting) | stdio | `2025-11-25` | 7.10.0 | Linux | "…" client error text, no fixture field: "MCP error -32602: Structured content does not match the tool's output schema: da"; called through execute, the client named the tool to the model outside the tool list |
| **tools.result.structuredContent** | | | | | | |
| [mirror](../probe/runs/kilocode@7.10.0/default/both-http/tools.result.mirror/record.json) | default | http | `2025-11-25` | 7.10.0 | Linux | payload once (as json) |
| [mirror](../probe/runs/kilocode@7.8.40/default/both-http/tools.result.mirror/record.json) | default | http | `2025-11-25` | 7.8.40 | ? | payload once (as json) |
| [mirror](../probe/runs/kilocode@7.10.0/default/both-stdio/tools.result.mirror/record.json) | default | stdio | `2025-11-25` | 7.10.0 | Linux | payload once (as json) |
| [mirror](../probe/runs/kilocode@7.8.40/default/both-stdio/tools.result.mirror/record.json) | default | stdio | `2025-11-25` | 7.8.40 | ? | payload once (as json) |
| [mirror](../probe/runs/kilocode@7.10.0/code-mode/both-http/tools.result.mirror/record.json) | code-mode (setting) | http | `2025-11-25` | 7.10.0 | Linux | payload once (as json); called through execute, the client named the tool to the model outside the tool list |
| [mirror](../probe/runs/kilocode@7.8.40/code-mode/both-http/tools.result.mirror/record.json) | code-mode (setting) | http | `2025-11-25` | 7.8.40 | ? | payload once (as json); called through execute, the client named the tool to the model outside the tool list |
| [mirror](../probe/runs/kilocode@7.10.0/code-mode/both-stdio/tools.result.mirror/record.json) | code-mode (setting) | stdio | `2025-11-25` | 7.10.0 | Linux | payload once (as json); called through execute, the client named the tool to the model outside the tool list |
| [mirror](../probe/runs/kilocode@7.8.40/code-mode/both-stdio/tools.result.mirror/record.json) | code-mode (setting) | stdio | `2025-11-25` | 7.8.40 | ? | payload once (as json); called through execute, the client named the tool to the model outside the tool list |
| [sc_empty](../probe/runs/kilocode@7.10.0/default/both-http/tools.result.sc_empty/record.json) | default | http | `2025-11-25` | 7.10.0 | Linux | […] content only (1x, as text) |
| [sc_empty](../probe/runs/kilocode@7.10.0/default/both-stdio/tools.result.sc_empty/record.json) | default | stdio | `2025-11-25` | 7.10.0 | Linux | […] content only (1x, as text) |
| [sc_empty](../probe/runs/kilocode@7.10.0/code-mode/both-http/tools.result.sc_empty/record.json) | code-mode (setting) | http | `2025-11-25` | 7.10.0 | Linux | "…" no marker reached the model; payload: "{}"; called through execute, the client named the tool to the model outside the tool list |
| [sc_empty](../probe/runs/kilocode@7.10.0/code-mode/both-stdio/tools.result.sc_empty/record.json) | code-mode (setting) | stdio | `2025-11-25` | 7.10.0 | Linux | "…" no marker reached the model; payload: "{}"; called through execute, the client named the tool to the model outside the tool list |
| [sc_null](../probe/runs/kilocode@7.10.0/default/both-http/tools.result.sc_null/record.json) | default | http | `2025-11-25` | 7.10.0 | Linux | "…" no marker reached the model; payload: "[\n  {\n    \"expected\": \"record\",\n    \"code\": \"invalid_type\",\n    \"path\": [\n      " |
| [sc_null](../probe/runs/kilocode@7.10.0/default/both-stdio/tools.result.sc_null/record.json) | default | stdio | `2025-11-25` | 7.10.0 | Linux | "…" no marker reached the model; payload: "[\n  {\n    \"expected\": \"record\",\n    \"code\": \"invalid_type\",\n    \"path\": [\n      " |
| [sc_null](../probe/runs/kilocode@7.10.0/code-mode/both-http/tools.result.sc_null/record.json) | code-mode (setting) | http | `2025-11-25` | 7.10.0 | Linux | "…" no marker reached the model; payload: "[\n  {\n    \"expected\": \"record\",\n    \"code\": \"invalid_type\",\n    \"path\": [\n      "; called through execute, the client named the tool to the model outside the tool list |
| [sc_null](../probe/runs/kilocode@7.10.0/code-mode/both-stdio/tools.result.sc_null/record.json) | code-mode (setting) | stdio | `2025-11-25` | 7.10.0 | Linux | "…" no marker reached the model; payload: "[\n  {\n    \"expected\": \"record\",\n    \"code\": \"invalid_type\",\n    \"path\": [\n      "; called through execute, the client named the tool to the model outside the tool list |
| [sc_string](../probe/runs/kilocode@7.10.0/default/both-http/tools.result.sc_string/record.json) | default | http | `2025-11-25` | 7.10.0 | Linux | "…" no marker reached the model; payload: "[\n  {\n    \"expected\": \"record\",\n    \"code\": \"invalid_type\",\n    \"path\": [\n      " |
| [sc_string](../probe/runs/kilocode@7.10.0/default/both-stdio/tools.result.sc_string/record.json) | default | stdio | `2025-11-25` | 7.10.0 | Linux | "…" no marker reached the model; payload: "[\n  {\n    \"expected\": \"record\",\n    \"code\": \"invalid_type\",\n    \"path\": [\n      " |
| [sc_string](../probe/runs/kilocode@7.10.0/code-mode/both-http/tools.result.sc_string/record.json) | code-mode (setting) | http | `2025-11-25` | 7.10.0 | Linux | "…" no marker reached the model; payload: "[\n  {\n    \"expected\": \"record\",\n    \"code\": \"invalid_type\",\n    \"path\": [\n      "; called through execute, the client named the tool to the model outside the tool list |
| [sc_string](../probe/runs/kilocode@7.10.0/code-mode/both-stdio/tools.result.sc_string/record.json) | code-mode (setting) | stdio | `2025-11-25` | 7.10.0 | Linux | "…" no marker reached the model; payload: "[\n  {\n    \"expected\": \"record\",\n    \"code\": \"invalid_type\",\n    \"path\": [\n      "; called through execute, the client named the tool to the model outside the tool list |
| [structured_only](../probe/runs/kilocode@7.10.0/default/both-http/tools.result.structured_only/record.json) | default | http | `2025-11-25` | 7.10.0 | Linux | {…} structuredContent only (1x, as json) |
| [structured_only](../probe/runs/kilocode@7.8.40/default/both-http/tools.result.structured_only/record.json) | default | http | `2025-11-25` | 7.8.40 | ? | {…} structuredContent only (1x, as json) |
| [structured_only](../probe/runs/kilocode@7.10.0/default/both-stdio/tools.result.structured_only/record.json) | default | stdio | `2025-11-25` | 7.10.0 | Linux | {…} structuredContent only (1x, as json) |
| [structured_only](../probe/runs/kilocode@7.8.40/default/both-stdio/tools.result.structured_only/record.json) | default | stdio | `2025-11-25` | 7.8.40 | ? | {…} structuredContent only (1x, as json) |
| [structured_only](../probe/runs/kilocode@7.10.0/code-mode/both-http/tools.result.structured_only/record.json) | code-mode (setting) | http | `2025-11-25` | 7.10.0 | Linux | {…} structuredContent only (1x, as json); called through execute, the client named the tool to the model outside the tool list |
| [structured_only](../probe/runs/kilocode@7.8.40/code-mode/both-http/tools.result.structured_only/record.json) | code-mode (setting) | http | `2025-11-25` | 7.8.40 | ? | {…} structuredContent only (1x, as json); called through execute, the client named the tool to the model outside the tool list |
| [structured_only](../probe/runs/kilocode@7.10.0/code-mode/both-stdio/tools.result.structured_only/record.json) | code-mode (setting) | stdio | `2025-11-25` | 7.10.0 | Linux | {…} structuredContent only (1x, as json); called through execute, the client named the tool to the model outside the tool list |
| [structured_only](../probe/runs/kilocode@7.8.40/code-mode/both-stdio/tools.result.structured_only/record.json) | code-mode (setting) | stdio | `2025-11-25` | 7.8.40 | ? | {…} structuredContent only (1x, as json); called through execute, the client named the tool to the model outside the tool list |
| [summary_and_data](../probe/runs/kilocode@7.10.0/default/both-http/tools.result.summary_and_data/record.json) | default | http | `2025-11-25` | 7.10.0 | Linux | […] content only (1x, as text) |
| [summary_and_data](../probe/runs/kilocode@7.8.40/default/both-http/tools.result.summary_and_data/record.json) | default | http | `2025-11-25` | 7.8.40 | ? | […] content only (1x, as text) |
| [summary_and_data](../probe/runs/kilocode@7.10.0/default/both-stdio/tools.result.summary_and_data/record.json) | default | stdio | `2025-11-25` | 7.10.0 | Linux | […] content only (1x, as text) |
| [summary_and_data](../probe/runs/kilocode@7.8.40/default/both-stdio/tools.result.summary_and_data/record.json) | default | stdio | `2025-11-25` | 7.8.40 | ? | […] content only (1x, as text) |
| [summary_and_data](../probe/runs/kilocode@7.10.0/code-mode/both-http/tools.result.summary_and_data/record.json) | code-mode (setting) | http | `2025-11-25` | 7.10.0 | Linux | {…} structuredContent only (1x, as json); called through execute, the client named the tool to the model outside the tool list |
| [summary_and_data](../probe/runs/kilocode@7.8.40/code-mode/both-http/tools.result.summary_and_data/record.json) | code-mode (setting) | http | `2025-11-25` | 7.8.40 | ? | {…} structuredContent only (1x, as json); called through execute, the client named the tool to the model outside the tool list |
| [summary_and_data](../probe/runs/kilocode@7.10.0/code-mode/both-stdio/tools.result.summary_and_data/record.json) | code-mode (setting) | stdio | `2025-11-25` | 7.10.0 | Linux | {…} structuredContent only (1x, as json); called through execute, the client named the tool to the model outside the tool list |
| [summary_and_data](../probe/runs/kilocode@7.8.40/code-mode/both-stdio/tools.result.summary_and_data/record.json) | code-mode (setting) | stdio | `2025-11-25` | 7.8.40 | ? | {…} structuredContent only (1x, as json); called through execute, the client named the tool to the model outside the tool list |

## Research notes

- [Kilo Code adds CIMD and a pre-connect token refresh to opencode's OAuth path](../research/kilocode-adds-cimd-and-pre-connect-token-refresh.md) — *nuance*. Kilo offers a hosted client metadata document as its OAuth client id when no client is configured, ahead of DCR. It refreshes an expired stored token before connecting, because some servers answer an expired token with 403 and SDK 1.32.1 only retries 401.
- [opencode declares roots and nothing else, with sampling, elicitation and tasks commented out](../research/opencode-declares-only-roots.md) — *idiosyncrasy*. The client capability object lists sampling, elicitation and tasks, each commented out above a link to the issue tracking it. Only roots is live, so a server that offers any of the other three never gets asked.
- [opencode ships a patched MCP SDK that recovers an expired HTTP session](../research/opencode-patches-its-sdk-for-session-recovery.md) — *idiosyncrasy*. opencode applies a bun patch to @modelcontextprotocol/sdk 1.29.0 that clears the session and retries once when a request carrying a session id gets a 404. Stock 1.29.0 has no recovery path, so opencode's Streamable HTTP behaviour is not the SDK's.
- [dist/esm/client/auth.js](https://www.npmjs.com/package/@modelcontextprotocol/sdk/v/1.32.1) — *authentication.oauth*, read 2026-11-10 at `?` in @modelcontextprotocol/sdk.
- [research/tool-results/kilocode-tool-result-handling.md](https://github.com/olaservo/canimcp/blob/165731077ce6fa3863b775bbd55e405a284f8788/research/tool-results/kilocode-tool-result-handling.md) — *tools.result*, read 2026-11-08 at `165731077ce6fa3863b775bbd55e405a284f8788` in olaservo/canimcp. The read tier for tool result handling is recorded in the linked client note; this entry summarises its note, which read the Kilo Code source at b6a49d0.
- [dist/esm/types.js](https://www.npmjs.com/package/@modelcontextprotocol/sdk/v/1.32.1) — *extensions.io.modelcontextprotocol/skills*, read 2026-11-26 at `?` in modelcontextprotocol/typescript-sdk. @modelcontextprotocol/sdk 1.32.1, the pinned version. Its dist has no skills/* or events/* methods.
- [dist/esm/types.js](https://www.npmjs.com/package/@modelcontextprotocol/sdk/v/1.32.1) — *extensions.io.modelcontextprotocol/events*, read 2026-11-26 at `?` in modelcontextprotocol/typescript-sdk. @modelcontextprotocol/sdk 1.32.1, the pinned version. Its dist has no skills/* or events/* methods.

## Provenance

Read at `8bcf55bd` on 2026-12-06, from `main` of https://github.com/Kilo-Org/kilocode.git. That commit was authored 2026-12-06.

**SDK.** Pinned exactly in packages/opencode and patched through bun's patchedDependencies. 1.32.1 sets LATEST_PROTOCOL_VERSION to 2025-11-25 and supports back to 2024-10-07, so the SDK decides the revision. Upstream opencode has since moved to @modelcontextprotocol/client 2.4.0; Kilo's v2 branch is on @modelcontextprotocol/client 2.4.0 at efd2a06b, also patched, and main has not followed.

Paths read:

- `packages/opencode/src/mcp/index.ts`
- `packages/opencode/src/mcp/catalog.ts`
- `packages/opencode/src/mcp/oauth-provider.ts`
- `packages/opencode/src/session/tools.ts`
- `packages/opencode/src/command/index.ts`
- `packages/opencode/src/kilocode/mcp/`
- `packages/opencode/src/kilocode/tool/code-mode.ts`
- `packages/opencode/src/effect/runtime-flags.ts`
- `packages/kilo-vscode/src/services/cli-backend/server-manager.ts`
- `packages/kilo-jetbrains/backend/src/main/kotlin/ai/kilocode/backend/cli/KiloBackendCliManager.kt`
- `patches/@modelcontextprotocol%2Fsdk@1.32.1.patch`

Source is not vendored. To reproduce any claim above, check out that commit in the client's repository.

---

Generated from `data/clients.json`, `data/verified/kilocode.json` by `scripts/build-cards.js`. Edit the registry, rerun the probe or the ingest, not this file.
