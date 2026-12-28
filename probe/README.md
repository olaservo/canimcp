# canimcp probe

A live probe for MCP clients. It runs a real client against an instrumented fixture MCP server and a mock model endpoint, records what the client does at both ends, and writes one canimcp `verified`-tier evidence record per (client, client version, scenario, protocol revision, config). The first scenario family is tool result handling: which of `content` and `structuredContent` reaches the model. The registry, capture points and record shape are general enough for the other spec and extension features to follow.

No real API keys are involved and nothing leaves localhost. The mock model is the only "provider" a client talks to.

Run reports: `pilot-2026-11-07.md` (the first six clients) and `pilot-2026-11-08.md` (eleven more, the `_meta` scenarios, and the shared fixes that pass forced). The open follow-ups are listed in the root folder's `TODO.md`, outside this repo.

## Layout

```
probe/
  fixtures/tool-results.ts     the fixtures: one tool per fixture, one fixed CallToolResult each, marker strings in every field
  fixtures/instructions.ts     the server instructions text: a marker every 100 characters, different in each result
  fixtures/discovery.ts        extra tools for the discovery scenarios, with a marker in each name, description and schema
  server/fixture-server.ts     the instrumented MCP server: stdio and Streamable HTTP, 2025 handshake and 2026-07-28 stateless
  server/raw-jsonrpc.ts        the hand-written JSON-RPC path for results the SDK will not send unchanged
  server/extensions.ts         tasks and events for the extension scenarios, on the raw path
  mock-model/server.ts         the mock model: Chat Completions, Responses, Anthropic Messages; logs every request body
  mock-model/script.ts         the scripted turn: call the fixture tool, then end with text; adapters can supply their own script
  classify/classify.ts         captures in, observation out
  classify/negotiation.ts      the negotiation family's classifier: wire capture in, handshake observation out
  classify/extension.ts        the extension family's classifier: wire and model captures in, extension observation out
  classify/instructions.ts     the instructions family's classifier: wire and model captures in, where the text went and where it was cut out
  classify/discovery.ts        the discovery family's classifier: which tools, and which parts of them, each model request holds
  classify/guard.ts            says when a run's captures are too thin for a record
  registry/scenarios.json      scenario registry: capability id, revisions, fixture, capture, observation type
  registry/clients.json        every client the probe knows about: hosts, harnesses, frameworks, how each is driven
  registry/sdks.json           the MCP SDKs, and which clients sit on which
  registry/sdk-compat.json     generated: which fixtures each server path sends unchanged, per era
  hosts/<client>/adapter.ts    one adapter per client: install manifest, config writer, command line, extra mock script
  runner.ts                    takes a client and a scenario set, runs them, writes records
  scripts/sdk-compat.ts        regenerates registry/sdk-compat.json
  scripts/collect.ts           runs/ + conformance/ingest-preview/ -> data/verified/<client>.json
  scripts/reclassify.ts        recomputes records from captures after a classifier change
  runs/<client>@<version>/<config>/<era>-<transport>/<scenario>/   the raw captures and record.json for each run
```

## Running

```
cd probe
npm install
npm run build
node dist/scripts/sdk-compat.js                   # once per SDK version
node dist/runner.js --client goose --set core      # or --set tool-results, or --scenarios a,b,c
node dist/runner.js --client codex --set tool-results --config mcp-2026-07-28 --transport http
node dist/runner.js --client codex --set negotiation --config default
node dist/scripts/collect.js                       # writes ../data/verified/<client>.json, conformance included
cd .. && npm run validate
```

Runner options: `--mode sdk|mcpserver|raw|auto` (default `auto`: the raw path only where `sdk-compat.json` says the SDK changes the fixture), `--era both|legacy|modern` (default `both`: the server answers either and the client chooses; `legacy` hides `server/discover`, `modern` rejects the handshake), `--transport stdio|http`, `--config <name>` (default: every config the adapter declares), `--timeout <ms>`, `--keep-tmp`.

The runner writes no record for a run in which the client sent the fixture server nothing or, outside the negotiation family, made no model request. It names those runs at the end and exits non-zero.

Each run directory holds `wire.jsonl` (every JSON-RPC message in and out, captured before validation), `model.jsonl` (every model request body, the mock's decision, and its reply), the client's stdout and stderr, the config the adapter wrote, and `record.json`. `index.json` under the client directory lists the client's records.

## Platform notes

Everything here was learned on a Windows 11 machine with the repo under OneDrive.

- **Clients must not see the operator's machine.** codex, goose, opencode and fx each search upward from their working directory for skills and instruction files, and a working directory under the operator's home reaches `~/.claude/skills` and the like. The runner therefore puts each run's scratch directory (the client's cwd, HOME and config) outside the home tree: `C:\canimcp-probe` on Windows, `$TMPDIR/canimcp-probe` elsewhere, or `PROBE_TMP`. After a run it searches the captures for text from the operator's skills and global instruction files, read locally from `lib/operator-guard.ts`'s list, and exits non-zero naming the files if any turns up. The repo's pre-commit hook runs the same search over staged files. On Windows that is not enough for codex, goose and opencode, which find the user profile through the OS and list the skills in it whatever HOME says. Their captures for codex 0.169.0-alpha.3, goose 1.58.0 and opencode a98e3fa and 2.2.6 were made that way, and `scripts/strip-operator-skills.js` replaced each of the operator's skill entries with one `[canimcp removed N skills found on the operator's machine]` line, leaving the client's bundled skills. Verdicts were the same before and after. Re-runs in a container will replace them.

- **codex, goose and opencode run in Docker.** `docker/Dockerfile` builds goose and opencode from source (`GOOSE_COMMIT` defaulting to the v1.62.0 tag at `12226d47`, and `OPENCODE_COMMIT`, `OPENCODE_VERSION` and `OPENCODE_CHANNEL` defaulting to the v2.4.5 tag `891bb1b`, `2.4.5` and the release channel `latest`), installs codex from the host manifest with `CODEX_VERSION` (default 0.180.0) over it, installs the opencode npm release, and builds the probe. Goose source builds keep their captures, scratch space and index in a directory named `goose@<version>+source.<commit>`. The official release uses `goose@<version>` and a Goose binary without build metadata uses `goose@<version>+unidentified`. Each record keeps the client version reported by the binary. Codex 0.174.0-alpha.7 produced the records of 2026-11-26 and the opencode defaults those of 2026-12-07. Its entrypoint is the runner. `docker compose -f probe/docker/compose.yaml build`, then `docker compose -f probe/docker/compose.yaml run --rm probe --client goose --set core`. The container has no network beyond loopback, and `runs/` is mounted from the host, so records land where a Windows run puts them. Set the build args for other versions, and `-e PROBE_OPENCODE_BIN=/canimcp/probe/hosts/opencode/node_modules/@opencode/cli/bin/opencode` on `run` for the npm opencode. The image holds none of the operator's files, so there is nothing for a client to find and nothing for the operator guard to match. Records from the container describe Linux builds.
- **Clients with a published release run in a second image, which compiles nothing.** `docker/Dockerfile.releases` installs Claude Code 2.1.358, Codex 0.180.0, pi 1.11.0, Cline 3.0.77, Kilo Code 7.10.0, OpenClaw 2026.12.17 and opencode 2.6.7 from npm, goose 1.64.0 from its GitHub release, fast-agent 0.11.7 and deepagents-code 0.2.30 from PyPI, and Hermes Agent at tag v1.0.8 with its own `uv.lock`. The compose service is `releases`. On Windows `kilo run` puts `os.tmpdir()`, which carries the operator's home path, into the system prompt, and OpenClaw reads the account home from the OS as well as `HOME`, so both belong in a container.
- **Other clients run in the same image with their install mounted.** `docker/Dockerfile.releases` has no stage for eve, fx, Mastra, Agent Framework, crewAI, Strands (TypeScript), mcp-use and n8n. On a Linux machine, install each one in its `hosts/<client>/` directory as its `package.json` or `requirements.txt` says, build the probe, and mount the whole `probe/` directory: `docker run --rm --network none -v "$PWD/probe:/canimcp/probe" canimcp-probe:releases --client mastra --set discovery`. A Python venv has to be created at the path it is mounted on, `/canimcp/probe/hosts/<client>/.venv`, with its interpreter mounted too.
- **fx and libfx run only on Linux and macOS.** For the libfx 0.0.21 probe use `npm ci --prefix probe/hosts/libfx` from the repo root. The published package includes native bindings and uses the MCP client supplied by the host. On Windows run the runner from WSL Ubuntu: `wsl -d Ubuntu -e bash -lc 'cd /mnt/c/.../canimcp/probe && export PATH=$HOME/node/current/bin:$HOME/zig:$PATH && node dist/runner.js --client fx ...'`. That WSL has Node 24 at `~/node/current/bin/node` and Zig 0.17.0 at `~/zig`; the fx source checkout and build live at `~/fx-src`, the packaged libfx at `~/libfx-pkg`. WSL cannot reach ports on the Windows side (firewall), so for those hosts the whole stack runs inside WSL. fx ignores `settings.json` on a world-writable path, which every `/mnt/c` path is, so the adapter puts `FX_HOME` under Linux `/tmp`.
- **goose is built from source** when no release contains the pin: `cargo build --release -p goose-cli --bin goose` took 33 minutes; the binary goes to `hosts/goose/bin/` (gitignored) and the cargo target dir was `%LOCALAPPDATA%\canimcp-build\goose-target`, which can be deleted once the build is no longer needed.
- **hermes-agent** is an editable install of a detached git worktree at `%LOCALAPPDATA%\canimcp-build\hermes-agent`; `hosts/hermes-agent/requirements.txt` has the recipe. Deleting that worktree breaks the venv.
- **opencode is built from source** when no release contains the pin, from a detached worktree at `%LOCALAPPDATA%\canimcp-build\opencode` with bun 1.4.4 installed locally under `%LOCALAPPDATA%\canimcp-build\bun144` (the build script refuses older bun; the global bun here is 1.3.4). `hosts/opencode/package.json` has the recipe; the binary goes to `hosts/opencode/bin/` (gitignored) and the adapter prefers it over the npm install. The worktree and the local bun can be deleted once the binary exists.
- **Python clients** import slowly from a venv under OneDrive (10 to 60 s cold). Run `.venv/Scripts/python.exe -m compileall -q -j 4 .venv/Lib/site-packages` once after installing, and pass `--timeout 300000` (hermes: `--timeout 240000`) to the runner.
- **deepagents has two harnesses.** `default`, `hooks` and `interpreter` build an agent with `create_deep_agent` and deepagents-code's MCP loader (`agent.py`). The `dcode` configs run deepagents-code's own CLI, `dcode -n`, on the Responses API. Tool search is set up by the CLI, so run the discovery scenarios on the `dcode` configs only. Headless `dcode` refuses the fixture tool, which has no read-only annotation. The other `dcode-*` configs add a hook that lets it run.
- **Codex** at 0.169.0-alpha.3 speaks the Responses API only (`wire_api = "chat"` fails config loading), puts MCP tools in a `namespace` tool named `mcp__<server>`, and has an `mcp_2026_07_28` feature and a per-server `CODEX_MCP_PROTOCOL_VERSION=2026-07-28` `env` entry (the `mcp-2026-07-28-stdio-opt-in` config). In the saved 0.174.0-alpha.7 captures a stdio server gets `server/discover` at 2026-07-28 first under every config, the stock one included, and a Streamable HTTP server gets `initialize` at 2025-06-18 unless the feature is on. Its first turn may start before MCP tools are listed; the mock script spends a warm-up round trip.
- **Clients that split a stdio command line on whitespace** cannot take `C:\Program Files
odejs
ode.exe`; the runner passes `node` from PATH. crewAI also hashes long server names into the tool name, so its adapter spawns a one-line `srv.mjs` wrapper.
- **The Anthropic Python SDK** posts to `/v1/messages?beta=true`; the mock routes on the path for that reason. The Gemini endpoint in the mock exists for ADK.
- **Agents writing adapters** should use a file-writing tool for TypeScript: Bash heredocs on this machine break on backticks.

## How a run works

1. The runner picks a free port and starts the mock model with the fixture tool's name and, if the adapter has one, its script module.
2. For HTTP it starts the fixture server on another port; for stdio it hands the adapter the command line the client should spawn.
3. The adapter writes the client's config into a scratch directory under the run (home directory, settings, MCP server entry, model provider pointing at the mock) and runs the client once with a fixed prompt.
4. The mock answers the first model request that offers the fixture tool with a call to it, and the next request with text. Turn detection is by tool results in the request, so a client that makes extra calls (codex's warm-up, fx's tool selection) still converges.
5. The classifier reads the captures: was the tool offered, on a bridge-tool route did the client name the tool to the model or did only the mock's script (`toolNamedBy`), was it called, did a result reach the model, which markers are in the payload, how many times, in what form (`text`, `json`, `envelope`, `blocks`, `empty`), what the negotiated revision was, and whether the server sent the fixture unchanged.

## Fixtures

Every fixture is one tool. Each payload carries a unique marker: `MARK_CONTENT_7f3a` in the text block, `MARK_SC_91be` in `structuredContent`, `MARK_USER_5a1d` in the audience-[user] block, a known PNG prefix for the image, and start/end markers for the large result. The classifier attributes what reached the model by marker, so it never has to guess from shape alone. The one exception is `mirror`, where the text is an exact copy of the JSON; there the record says how many times the payload arrived and in what form.

`summary_and_data`, `mirror` and `structured_only` are the three results on the research clients page. The variants are `sc_empty`, `with_image`, `audience_user`, `is_error`, `schema_match`, `schema_mismatch`, `app_only`, `large`, `no_content_key`, `empty_object`, `sc_string`, `sc_null`, `with_meta` and `meta_only`. The two `_meta` fixtures carry `MARK_META_4d2e` under an application key in the result's `_meta`; `with_meta` has both payload fields and `meta_only` has `content` alone, so the pair shows whether `_meta` reaches the model and whether its presence alone changes the route. `large` is a 40,996-byte text block and 58,543 bytes of `structuredContent` as compact JSON, 99,599 bytes as one result, so neither field alone is over 64 KiB and only a client that forwards the whole result crosses that size.

## Which fixtures need the raw path

`scripts/sdk-compat.ts` runs the official TypeScript client against the fixture server in each mode and era and compares what went on the wire with the fixture. At `@modelcontextprotocol/server` 2.4.0:

| Fixture | low-level `Server` | `McpServer.registerTool` | raw |
|---|---|---|---|
| `no_content_key`, `empty_object` | normalized to `content: []` | normalized to `content: []` | sent as is; the SDK client rejects it on 2026-07-28 (`content` required) and accepts it on 2025-11-25 (defaults to `[]`) |
| `sc_string`, `sc_null` on 2025 | rejected (`structuredContent` must be an object) | wrapped as `{result: ...}` | sent as is; the SDK client rejects it on 2025 |
| `sc_string`, `sc_null` on 2026-07-28 | sent as is | sent as is | sent as is |
| `schema_mismatch` | sent as is | rejected (output schema validation) | sent as is |
| everything else | sent as is | sent as is | sent as is |

The full matrix with error texts is `registry/sdk-compat.json`. The runner's default mode reads the `sdk` rows and uses the raw path for `no_content_key`, `empty_object`, `sc_string` and `sc_null`.

The conformance suite's `src/mock-server/` was read first and not reused: it is built on the legacy `@modelcontextprotocol/sdk` 1.x, depends on the suite's own wire-schema validator, and has no stdio. Its two ideas carried over: record every request before validation, and build the stateless server by hand so it can front-run SDK support.

## Negotiation scenarios

The `protocol.negotiation` family records which version a client proposes, through `initialize` or `server/discover`, and what it does with the server's answer. It reads the wire capture only. The scenarios run on the raw server path with the `summary_and_data` fixture, so a run still ends with one tool call.

| Scenario | The server |
|---|---|
| `protocol.initializeHandshake.echo` | accepts whatever the client proposes |
| `protocol.initializeHandshake.reply_2024_11_05`, `reply_2025_11_25`, `reply_2026_07_28` | puts that version in the `initialize` result whatever was proposed (`--init-reply`) |
| `protocol.serverDiscover.method_not_found` | answers `server/discover` with `-32601`, as a server from before 2026-07-28 does (`--discover-not-found`) |

`--era legacy` on `echo` gives the other refusal: `server/discover` with an envelope gets `-32022` and a list of handshake-era versions.

The Codex records behind `research/codex-defaults-to-2025-06-18.md`:

```
E=protocol.initializeHandshake.echo
D=protocol.serverDiscover.method_not_found
node dist/runner.js --client codex --set negotiation --config default --transport stdio
node dist/runner.js --client codex --set negotiation --config default --transport http
node dist/runner.js --client codex --scenarios $E --config mcp-2026-07-28 --transport stdio
node dist/runner.js --client codex --scenarios $E --config stdio-opt-in-no-flag --transport stdio
node dist/runner.js --client codex --scenarios $E,$D --config mcp-2026-07-28-stdio-opt-in --transport stdio
node dist/runner.js --client codex --scenarios $E,$D --config mcp-2026-07-28 --transport http
node dist/runner.js --client codex --scenarios $E --config mcp-2026-07-28-stdio-opt-in --transport stdio --era legacy
node dist/runner.js --client codex --scenarios $E --config mcp-2026-07-28 --transport http --era legacy
```

On Windows, run `node scripts/strip-operator-skills.js <run-dir>...` and `node scripts/check-private.js --fix` from the repo root before collecting, as for any Codex capture.

## Extension scenarios

The `extension` family (`--set extensions`) records whether a client declares an MCP extension, which of its methods it sends, and whether what only the extension delivers gets through. The scenarios run on the raw server path. Tasks and events are served on 2026-07-28 requests only.

| Scenario | The server |
|---|---|
| `tasks.working_then_completed` | answers `tools/call` with a task when the call declares `io.modelcontextprotocol/tasks`, then `tasks/get` with `working` once and `completed` after that. A call that does not declare the extension gets the ordinary result |
| `events.push.one_event` | lists one event type that offers push alone, and sends one event 300 ms after `events/stream` opens |
| `events.poll.one_event` | lists one event type that offers poll alone, and returns one event on the first `events/poll` that carries a cursor |
| `apps.view_tool` | offers a tool with a `ui://` view, visible to the model and the app |

The event scenarios hold the mock model's first tool call for a few seconds (`holdMs`), so an event can arrive before the next model request. An event type has to be subscribed to: fast-agent does it from its config (the `events` config), the TypeScript SDK client from its host code (the `extensions` config). A client whose subscriptions start somewhere a one-shot run does not reach, such as opencode's automations, shows the declaration and no events method. The Apps scenario reads the wire, so it shows the declaration and any read of the view, and says nothing about rendering.

A client library with no model is judged on what it returned to its host, in `payloadReachedHost`.

## Instructions scenarios

The `instructions` family (`--set instructions`) records whether the server's instructions reach the model, where in the request, and where they are cut. The scenarios run on the raw server path, which sends the text in both the `initialize` and the `server/discover` result. The other families' servers send no instructions.

| Scenario | The server |
|---|---|
| `instructions.short` | sends about 220 characters |
| `instructions.long` | sends about 10,000 characters |
| `instructions.long_initialize` | sends the long text and answers `server/discover` with `-32601`, as a server from before 2026-07-28 does |

The text has a marker every 100 characters that carries its own offset, so a cut is located to within 100 characters. The markers in the two results differ, so the record says which copy the model got. A run shows what one server with one tool gets. It does not exercise a limit shared between servers, a limit above 10,000 characters, or a limit that depends on the wording. The classifier compares markers, not the text between them, and a cut inside the first marker reads as not reaching the model.

Where the text goes can depend on the model name. Codex defers MCP tools for the models in its catalog and lists them directly for a name it does not know, such as the mock's `gpt-probe`. Its `model-gpt-5.5` and `model-gpt-6.3-astra` configs send a real name to the mock, and the script then looks the tool up as Codex's own tool descriptions say to. Those records show what the model has from the start and what it has after the lookup.

## Discovery scenarios

The `tools.discovery` family (`--set discovery`) records which of a server's tools the model has from the start, how much of each definition, and what a lookup adds. The scenarios run on the raw server path. The server lists extra tools beside the fixture tool.

| Scenario | The server |
|---|---|
| `tools.discovery.small` | lists 9 tools, under 8 KB of definitions |
| `tools.discovery.large` | lists 101 tools, about 47 KB of definitions |

Each extra tool has a marker in its name, its description and its input schema. The record counts, for every model request, how many extra tools are declared as callable tools, and how many names, descriptions and schemas appear in each part of the request. The mock's lookup is scripted, so a run shows what a search returns for the fixture tool's own name. It does not measure how well a search ranks tools or whether a real model would use it. A tool the request marks `defer_loading` is counted as declared and again as `deferred`: the client sent it, and the provider keeps it from the model until the provider's own search finds it. The mock runs no such search, so a run shows what the client sends and not what the model sees.

The model name matters here as it does for the instructions scenarios. Codex needs its `model-*` configs, and OpenClaw's `code-mode-preferred` config sets the flag its bundled catalogs put on their preferred Code Mode models.

Claude Code runs without a model name, so its records use the model it picks for an API key. Its `ENABLE_TOOL_SEARCH=auto` threshold depends on a token count, which the mock answers with an estimate.

Claude Code is closed source. `lib/withhold.ts` replaces its system prompt, reminders and built-in tool definitions in `model.jsonl` with their lengths before the run is classified. Tool names, the probe's prompt, tool results and paragraphs that name the fixture server's tools stay.

## Builds and experimental flags

These apply to every client the probe runs.

- Probe what users install. A client built from source is built the way its releases are, on the release channel and with release defaults, and its records name the commit and channel in `evidence.build`. A build at a commit no release contains keeps the version `0.0.0-<commit>`.
- Probe an experimental switch only when a release build exposes it to users, through a config key, environment variable or command-line flag. Behaviour that only a development build turns on goes in a source-read note, not in a probe run.
- Give each experimental switch its own config, named after it, of kind `setting`, with `flags` set to the switch as the client names it. The runner records it in `evidence.build.flags`, and the cards show it beside the config name. The config's description cites where the release exposes the switch.
- A support status rests on the stock config and the documented settings. A result that needs an experimental flag is recorded as opt-in, with the flag named in the registry note.

## Adding a client

1. Add the client to `registry/clients.json`: title, kind (`host`, `harness`, `framework`), repo, `source` (its `_clients/repos.tsv` name), language, SDK, and `drive` (`cli`, `script`, or `gui`).
2. Create `hosts/<client>/`. Pin the install there: a `package.json` for npm clients, a `requirements.txt` plus a `uv venv` at `hosts/<client>/.venv` for Python clients (the adapter runs the venv interpreter directly, and `python -m compileall` over site-packages cuts the first import from tens of seconds to a few), a note on the build for compiled ones (the goose adapter expects `bin/goose` built at the pin; the fx adapter expects `bin/fx`). Everything but the manifest is gitignored.
3. Write `hosts/<client>/adapter.ts` exporting a `HostAdapter` (`lib/hosts.ts`): `id`, `configs` (`default` first, then one per switch the client's research note names, each with a `kind`: `default` for the stock setup, `setting` for a documented switch, `harness` for probe-written code that uses an API the client leaves to the application), `version()`, and `run(ctx)`. `run` writes the client's config into `ctx.tmpDir`, points its model provider at `ctx.mockUrl` and its MCP server at `ctx.serverCommand` or `ctx.serverUrl`, runs the client once with `ctx.prompt`, and returns stdout, stderr and exit code. Set `platforms` when the client does not run everywhere; the fx adapters run from WSL on Windows. Set `transports` when the client lacks one; eve has no stdio MCP client, and the runner then refuses that transport instead of writing failed records.
4. If the client needs the model to do something before the tool is reachable (tool search, deferred loading, a warm-up round trip, or a script tool such as pi's `codemode`, opencode's `execute`, goose's `execute_javascript`, eve's `eve__tool` or deepagents' `js_eval`), add `hosts/<client>/mock-script.ts` and name it in the adapter's `mockScript`. If the script reaches the fixture tool through a script or bridge tool, list that tool in the adapter's `bridgeTools`. The classifier treats a call to a listed tool whose arguments name the fixture tool, or whose call id starts with `call_probe_fixture`, as the fixture tool reached indirectly. A call to any other tool does not count, whatever its arguments say. The script sees every request's offered tools and tool results and returns a decision; returning `undefined` falls through to the default.
5. `npm run build`, then `node dist/runner.js --client <client> --set core`. Read `model.jsonl` for the first run: the tool names and the shape the client uses tell you whether the default matcher finds the tool.

## Adding a scenario

1. Add the fixture to `fixtures/tool-results.ts` (or a new fixtures file for a new family), with a marker in every field the classifier should attribute.
2. Add the scenario to `registry/scenarios.json` with its capability id from `data/spec-versions.json`, the revisions it applies to, the fixture, and the question it answers. Add the capability id to `spec-versions.json` if it is new.
3. For a new family, add an observation type to `schema/mcp-client-registry.schema.json` under `ProbeObservation`, a classifier for it, and a `families` entry in the scenario registry naming the capture it reads. The wire capture already covers initialize capabilities, roots, list-changed handling, and elicitation and sampling replies; those families need a scenario handler on the server side and a classifier, not new capture points.
4. Rerun `scripts/sdk-compat.ts` if the fixture is a tool result.

## Records

Each `record.json` carries a canimcp `Evidence` object: `tier: verified`, `at` (the revision seen on the wire, left out when the client never acted on one), `source: canimcp-probe`, `date`, `scenario`, `clientVersion`, `config`, `configKind`, `platform` (`linux`, `macos` or `windows`, the system the client ran on; Docker and WSL runs are `linux`), `artifact` (the run directory), `note` (a one-line verdict in the clients page glyphs), and `observation`, the typed detail. `scripts/collect.ts` writes them per client into `data/verified/<client>.json`, validated by `schema/verified-evidence.schema.json`. `npm run build:cards` at the repo root renders the overlay into each client card (a *Verified by the probe* section) and into `cards/tool-results.md`, the cross-client matrix.

## Related work

The capture-before-validation idea is the conformance suite's (`modelcontextprotocol/conformance`, `src/mock-server/`), and the scenario and requirement vocabulary should stay aligned with it so a probe record can cite the conformance requirement it exercises. Three people and one project to talk to as this grows: MCPJam, whose inspector drives hosts interactively and could run these fixtures; Alex Akimov; Shaun Smith (evalstate), whose fast-agent and HF telemetry are the `observed` tier here; and Jan Curn (Apify), whose `mcp-client-capabilities` is the `declared` tier. The aim is one shared fixture set that the conformance suite, an interactive inspector, and this probe all run, so a client's declared, verified and observed rows come from the same scenarios.
