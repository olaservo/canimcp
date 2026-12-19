# mcpx

A command-line MCP client that turns each configured server into a command: mcpx lists servers, mcpx <server> lists tools, and mcpx <server> <tool> calls one and prints the result to stdout. It has no model of its own. A person or an agent runs it from a shell and pipes the output. A local daemon holds the connections. Built on the official Go SDK: tools only, stdio and Streamable HTTP, server/discover first with an initialize fallback, and an empty capability object.

## At a glance

| | |
|---|---|
| Registry id | `mcpx` |
| Vendor | George Lydakis |
| Curated declarations | [Apify’s client capability index at 2b28e97](https://github.com/apify/mcp-client-capabilities/blob/2b28e97/src/mcp_client_capabilities/mcp-clients.json) |
| Kind | host. A shipped application. A capability row is what it declares and implements. |
| Category | cli |
| Platforms | macos, linux |
| Licence | MIT |
| Source | <https://github.com/lydakis/mcpx> |
| Home | <https://github.com/lydakis/mcpx> |
| Wire names | `mcpx` |
| SDK | `github.com/modelcontextprotocol/go-sdk` v1.7.0 · official Go SDK · unpatched · pins `2026-07-28` |
| Prefers | `2026-07-28` |
| Speaks | `2024-11-05`, `2025-03-26`, `2025-06-18`, `2025-11-25`, `2026-07-28` |
| Rows describe | `2026-07-28`. What differs on `2025-11-25` is listed under "On 2025-11-25" below |
| Source last updated | 2026-11-14 |
| Last read | 2026-12-18 |

## Capabilities

| Capability | Status | Known by | At |
|---|---|---|---|
| **Transports** |  |  |  |
| &nbsp;&nbsp;↳ stdio | ● full | read | `2026-07-28` |
| &nbsp;&nbsp;↳ streamableHttp | ● full | read | `2026-07-28` |
| &nbsp;&nbsp;↳ sse | ○ unsupported | read | `2026-07-28` |
| **Authentication** |  |  |  |
| &nbsp;&nbsp;↳ oauth | ◇ opt-in | read | `2026-07-28` |
| &nbsp;&nbsp;↳ header | ● full | read | `2026-07-28` |
| &nbsp;&nbsp;↳ none | ● full | read | `2026-07-28` |
| **Tools** | ● full | read, declared | `2026-07-28` |
| &nbsp;&nbsp;↳ listChanged | ○ unsupported | read | `2026-07-28` |
| **Resources** | ○ unsupported | read | `2026-07-28` |
| &nbsp;&nbsp;↳ listChanged | ○ unsupported | read | `2026-07-28` |
| &nbsp;&nbsp;↳ subscribe | ○ unsupported | read | `2026-07-28` |
| **Prompts** | ○ unsupported | read | `2026-07-28` |
| **Completions** | ○ unsupported | read | `2026-07-28` |
| **Sampling** | ○ unsupported | read | `2026-07-28` |
| **Elicitation** | ◐ partial | read | `2026-07-28` |
| &nbsp;&nbsp;↳ form | ◐ partial | read | `2026-07-28` |
| &nbsp;&nbsp;↳ url | ◐ partial | read | `2026-07-28` |
| **Roots** | ○ unsupported | read | `2026-07-28` |
| &nbsp;&nbsp;↳ listChanged | ○ unsupported | read | `2026-07-28` |
| **Logging** | ○ unsupported | read | `2026-07-28` |
| **Instructions** | ○ unsupported | read | `2026-07-28` |
| **Icons** | ○ unsupported | read | `2026-07-28` |
| JSON Schema | — not recorded | | |
| **Extensions** | | | |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/ui | ○ unsupported | read | `2026-07-28` |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/tasks | ○ unsupported | read | `2026-07-28` |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/skills | ○ unsupported | read | `2026-07-28` |
| &nbsp;&nbsp;↳ io.modelcontextprotocol/events | ○ unsupported | read | `2026-07-28` |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ poll | ○ unsupported | read | `2026-07-28` |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ push | ○ unsupported | read | `2026-07-28` |
| &nbsp;&nbsp;&nbsp;&nbsp;↳ webhook | ○ unsupported | read | `2026-07-28` |
| **Beyond the spec** |  |  |  |
| &nbsp;&nbsp;↳ cacheableResult | ● full | read | `2026-07-28` |
| &nbsp;&nbsp;↳ pooledSessions | ● full | read | `2026-07-28` |
| &nbsp;&nbsp;↳ importsOtherClientConfigs | ● full | read | `2026-07-28` |

`●` full  `◐` partial  `◇` opt-in  `○` unsupported  `·` untested  `—` not recorded  `⇧` rests on the parent capability's evidence

Not recorded means nobody has looked, which is not the same claim as unsupported. Under tools.result, full means the field reaches the model on the default conversational path, partial means it does under a condition the notes name, and unsupported means it never does.

## On 2025-11-25

When a server's newest revision is `2025-11-25`, mcpx negotiates it and these rows differ from the table above. Every other row holds on `2025-11-25` too.

| Capability | Status | Known by | At |
|---|---|---|---|
| **Elicitation** | ○ unsupported | read | `2025-11-25` |
| &nbsp;&nbsp;↳ form | ○ unsupported | read ⇧ | `2025-11-25` |
| &nbsp;&nbsp;↳ url | ○ unsupported | read ⇧ | `2025-11-25` |

- **elicitation** — After the initialize fallback nothing is declared and no ElicitationHandler is set, so the SDK refuses elicitation/create. The --interactive and --input-responses paths apply only to 2026-07-28 input_required results.

## What the table flattens

- **transports.stdio** — A server with a command runs as a child process over the SDK CommandTransport, with the configured args, env and cwd on top of the parent environment.
- **transports.streamableHttp** — A server with a url uses the SDK StreamableClientTransport. Redirects are followed only within the same origin, up to 10. The HTTP transport ignores environment proxies and checks each dialled address, so a server-chosen hostname cannot reach a loopback or private address the configured URL did not name. A URL given on the command line runs as an ephemeral server for the life of the daemon.
- **transports.sse** — The only HTTP transport constructed is StreamableClientTransport. A manifest that names transport sse, or a URL ending in /sse, becomes an ordinary url server and is spoken to with Streamable HTTP. The roadmap lists legacy HTTP+SSE as a non-goal.
- **authentication.oauth** — Off until a server has oauth = true (mcpx add --oauth) and a person runs mcpx auth login, which prints the authorization URL for the person to open and waits on a 127.0.0.1 loopback callback at a random port. mcpx never opens a browser. A call with no saved session fails and says to run the login. The flow is the SDK authorization-code handler: PKCE S256, a resource parameter, protected-resource metadata, and the iss check when the authorization server advertises it. Registration is Dynamic Client Registration as a public client named mcpx, or a Client ID Metadata Document when oauth_client_metadata_url is set. Tokens, the client registration and the issuer are kept in the OS credential store, refreshed tokens are saved back, and a saved session without an issuer binding is refused. An explicit Authorization header on the server wins over OAuth.
- **authentication.header** — A url server takes a headers table, written by hand or with mcpx add --header KEY=VALUE. The headers are added only to requests to the configured origin.
- **authentication.none** — A server with no Authorization header and no oauth setting is called without credentials.
- **tools** — tools/list follows nextCursor to the end, up to 256 pages and 10,000 tools, and fails on a repeated cursor. Tool names are used exactly as the server gives them. The catalog is cached per connection: on 2026-07-28 until the earliest ttlMs of any page and not at all when a page has no positive ttlMs, on older revisions for one minute. Arguments come from flags generated from inputSchema, or as positional or stdin JSON when the schema does not map to flags, and are coerced to the schema types before tools/call. --help prints the input schema, output schema, title and annotations. The result goes to stdout: structuredContent as JSON when present, and then content is not printed; otherwise text blocks joined by newlines, an image or embedded resource written to a temp file with its path printed, and any other block as JSON. isError keeps the same output and sets exit code 1. An optional response cache (--cache, default_cache_ttl) stores exit-0 output.
- **tools.listChanged** — No ToolListChangedHandler is set, so the SDK does not open subscriptions/listen on 2026-07-28 and has no handler for the notification on older revisions. A changed tool list is seen when the catalog cache expires.
- **resources** — A connection lists tools and calls tools and nothing else. No resources/* request is sent, and the roadmap lists a general resources client as a non-goal. An embedded resource inside a tool result is written to a temp file.
- **prompts** — No prompts/* request is sent, and the roadmap lists a general prompts client as a non-goal.
- **completions** — No completion/complete request is sent.
- **sampling** — Not declared: the capability object is empty and no CreateMessageHandler is set. A sampling input request inside a 2026-07-28 input_required result is printed for the caller to answer with --input-responses, and mcpx has no model to answer it with.
- **elicitation** — Never declared: both transports send an empty capability object. mcpx turns off the SDK multi-round-trip middleware and handles a 2026-07-28 input_required result itself. By default it prints the result as JSON with exit code 1, and the caller retries with --request-state and --input-responses. With --interactive on a terminal it prompts for each elicitation request, for up to 10 rounds. On revisions before 2026-07-28 no ElicitationHandler is set and the SDK refuses elicitation/create.
- **elicitation.form** — With --interactive, the message and the requested schema are printed as JSON on stderr and the person types a JSON object, accept, decline or cancel. No form is rendered and the answer is not checked against the schema.
- **elicitation.url** — With --interactive, the URL is printed after the message and mcpx waits for the same typed answer. It does not open the URL.
- **roots** — Passing an empty ClientCapabilities removes the SDK default of roots with listChanged, and no root is ever added.
- **logging** — No LoggingMessageHandler and no logging/setLevel request. The roadmap lists logging for new protocol versions as a non-goal.
- **instructions** — The discover or initialize result is read only for its protocol version, which mcpx doctor reports.
- **icons** — Only a tool name, title, description, input schema, output schema and annotations are kept.
- **extensions.io.modelcontextprotocol/ui** — Not declared and not rendered. Tool _meta is not kept, and the roadmap lists an Apps client as a non-goal.
- **extensions.io.modelcontextprotocol/tasks** — No tasks capability and no tasks/* request. The roadmap says the Tasks extension waits for support in the official Go SDK.
- **extensions.io.modelcontextprotocol/skills** — No skills/* request and no skills extension declared. mcpx skill install is unrelated: it writes a local SKILL.md that teaches an agent to use mcpx, or one generated from a server's tool list.
- **extensions.io.modelcontextprotocol/events** — Not declared and not implemented. No events/* request is sent.
- **bonusFeatures.cacheableResult** — A 2026-07-28 tool list is reused until the earliest ttlMs of its pages and mcpx does not cache it when any page has no positive ttlMs. Older revisions get a fixed one-minute cache.
- **bonusFeatures.pooledSessions** — A background daemon, reached over a Unix socket, keeps one connection per server and serves every mcpx invocation from it. Requests on a connection run one at a time. A connection idle for 60 seconds is closed, and a failed list or call drops it.
- **bonusFeatures.importsOtherClientConfigs** — With no managed servers, mcpx reads Claude, Cline, Codex, Cursor and Kiro MCP configs as a fallback. mcpx import previews a source with secrets redacted and copies selected servers into its own config. Connected Codex Apps appear as servers when Codex is signed in locally.

## Research notes

- [auth/authorization_code.go](https://github.com/modelcontextprotocol/go-sdk/blob/v1.7.0/auth/authorization_code.go) — *authentication.oauth*, read 2026-12-18 at `bc72835f` in modelcontextprotocol/go-sdk. go-sdk v1.7.0. S256 challenge, resource parameter and the RFC 9207 iss validation.
- [mcp/client.go:Connect](https://github.com/modelcontextprotocol/go-sdk/blob/v1.7.0/mcp/client.go) — *tools.listChanged*, read 2026-12-18 at `bc72835f` in modelcontextprotocol/go-sdk. go-sdk v1.7.0. subscriptions/listen is opened only when a list-changed handler is set.
- [mcp/client.go:elicit](https://github.com/modelcontextprotocol/go-sdk/blob/v1.7.0/mcp/client.go) — *elicitation*, read 2026-12-18 at `bc72835f` in modelcontextprotocol/go-sdk. go-sdk v1.7.0. Without an ElicitationHandler the client answers elicitation/create with an invalid-params error.
- [mcp/client.go:capabilities](https://github.com/modelcontextprotocol/go-sdk/blob/v1.7.0/mcp/client.go) — *roots*, read 2026-12-18 at `bc72835f` in modelcontextprotocol/go-sdk. go-sdk v1.7.0. A non-nil Capabilities replaces the default {"roots":{"listChanged":true}}.
- [mcp/client.go:elicit](https://github.com/modelcontextprotocol/go-sdk/blob/v1.7.0/mcp/client.go) — *byProtocolVersion.2025-11-25.elicitation*, read 2026-12-18 at `bc72835f` in modelcontextprotocol/go-sdk. go-sdk v1.7.0. Without an ElicitationHandler the client answers elicitation/create with an invalid-params error.

## Provenance

Read at `da8e1205` on 2026-12-18, from `main` of https://github.com/lydakis/mcpx.git. That commit was authored 2026-11-14.

**SDK.** go.mod requires v1.7.0 and go.sum carries its hashes. No replace directive and no vendor directory. The read is one commit after the v1.2.1 tag, a dependency bump. mcpx names no protocol revision, so the SDK decides: server/discover at 2026-07-28 first, then initialize offering 2025-11-25, accepting any revision back to 2024-11-05 in the reply. The client name is mcpx on both paths and the version is the release tag, or dev for an unversioned build. mcpx passes an empty ClientCapabilities, which removes the SDK default roots capability, and disables the SDK multi-round-trip middleware.

Paths read:

- `internal/mcppool`
- `internal/oauthclient`
- `internal/response`
- `internal/daemon`
- `internal/cli/mrtr.go`
- `internal/cli/root.go`
- `internal/cli/flags.go`
- `internal/cli/auth.go`
- `internal/config`
- `internal/safehttp`
- `internal/bootstrap/resolve.go`
- `docs/roadmap.md`
- `go.mod`
- `go.sum`

Source is not vendored. To reproduce any claim above, check out that commit in the client's repository.

---

Generated from `data/clients.json` by `scripts/build-cards.js`. Edit the registry, rerun the probe or the ingest, not this file.
