# Conformance suite as verified evidence (prototype)

This folder runs the client scenarios of the official MCP conformance suite (`@modelcontextprotocol/conformance` 0.2.0-alpha.12, npm gitHead `f44482b`) against clients the probe knows, maps every check to a canimcp capability id, and writes a preview of the `verified` evidence a run would add to `data/verified/<client>.json`. Nothing here is merged into `data/` yet.

Two ways in:

- **SDK clients** run the SDK's own everything-client. For `ts-sdk-client` that is `everything-client/`, the TypeScript SDK's `test/conformance/src` at the `@modelcontextprotocol/client@2.4.0` tag (`951fe56`), which pins this suite version. The conformance repo's own `examples/clients/typescript/everything-client.ts` is built on the 1.x `@modelcontextprotocol/sdk` and imports suite internals, so it does not fit 2.4.0.
- **Hosts and frameworks** run through `bridge/host-bridge.mjs <adapter>`, which hands the scenario URL to an existing probe adapter (`probe/hosts/<adapter>/adapter.ts`) and drives it with the probe's mock model and a scenario-aware script (`bridge/call-every-tool.mjs`).

## Layout

```
run.mjs                       runs every client scenario at every spec version it applies to; writes results/<client>/<runId>/runs.json
summarize.mjs                 runs.json + mapping.json -> version-specific summary and ingest preview (validated with the repo schemas)
mapping.json                  check id -> capability id rules, scenario defaults, proposed ids, client capabilities no scenario covers
build.mjs                     bundles the everything-client to dist/everything-client.mjs (no tsx at run time, runs under WSL)
everything-client/            the TypeScript SDK's conformance client at 951fe56, plus canimcp.patch
bridge/host-bridge.mjs        conformance --command for probe adapters
bridge/call-every-tool.mjs    mock-model script: plans tool calls from what the host offers and the suite's context
bridge/profiles.mjs           per-adapter settings: default config, client timeout, script profile (CONF_PROFILE)
bridge/adapters/<id>.mjs      conformance-only configs added to an adapter: `answer` for mastra, fast-agent, strands, agent-framework and adk-python (plus adk-python `answer-modern`)
summary/                      committed summaries per client, config and version
ingest-preview/               per-version evidence merged by the collector using registryId
results/                      raw checks.json, cli.log and bridge captures (gitignored)
```

## Running

```
cd probe/conformance
npm install
node build.mjs
npm run build --prefix ..          # the bridge loads the compiled probe from probe/dist
node run.mjs --client ts-sdk-client --command "node dist/everything-client.mjs" --concurrency 4
node run.mjs --client mastra --command "node bridge/host-bridge.mjs mastra" --concurrency 3 --timeout 60000
node summarize.mjs --client ts-sdk-client --client-version 2.4.0 --config default --harness "ts-sdk everything-client 951fe56 + canimcp.patch"
```

`run.mjs` lists the client scenarios with `conformance list --client` and runs each one with `--scenario <s> --spec-version <v>` once per version in its applicability tags. Extension scenarios have no tags, so they run at 2025-11-25 and at 2026-07-28 with `--force`, which matches the SDK's own CI legs. Options: `--only a,b`, `--exclude auth/` (scenario name prefixes; this one gives the no-auth set of 15 scored runs plus 8 skills runs), `--versions v1,v2`, `--concurrency`, `--timeout`. The suite splits `--command` on spaces and runs it through a shell, so no path in it may contain a space, and the command runs with this folder as its working directory. Python adapters need `BRIDGE_TIMEOUT_MS=80000` and `--timeout 100000` for their cold start.

The no-auth set for the bridged clients, as run on 2026-11-27 (Windows unless noted):

```
node run.mjs --client <id> --command "node bridge/host-bridge.mjs <id>" --exclude auth/ --concurrency 2 --timeout 110000
node run.mjs --client eve --command "node bridge/host-bridge.mjs eve" --exclude auth/ --concurrency 1 --timeout 90000
node run.mjs --client adk-python-modern --command "node bridge/host-bridge.mjs adk-python modern" --exclude auth/ --versions 2026-07-28 --timeout 110000
node run.mjs --client mastra-answer --command "node bridge/host-bridge.mjs mastra answer" --exclude auth/ --timeout 60000
node run.mjs --client fast-agent-answer --command "node bridge/host-bridge.mjs fast-agent answer" --exclude auth/ --timeout 110000
# 2026-11-27, later: answer configs for three Python frameworks, and hermes with discover first
node run.mjs --client <id>-answer --command "node bridge/host-bridge.mjs <id> answer" --exclude auth/ --concurrency 2 --timeout 110000   # strands, agent-framework, adk-python
node run.mjs --client adk-python-modern-answer --command "node bridge/host-bridge.mjs adk-python answer-modern" --exclude auth/ --versions 2026-07-28 --timeout 110000
node run.mjs --client hermes-agent-stateless --command "node bridge/host-bridge.mjs hermes-agent tool-search-off-stateless" --exclude auth/ --concurrency 2 --timeout 110000
# 2026-12-06: pi 1.8.0, the first release with 2026-07-28
node run.mjs --client pi --command "node bridge/host-bridge.mjs pi" --exclude auth/ --concurrency 2 --timeout 110000
node run.mjs --client pi-mcp-2026-07-28 --command "node bridge/host-bridge.mjs pi mcp-2026-07-28" --exclude auth/ --versions 2026-07-28 --concurrency 2 --timeout 110000
# fx and libfx, from WSL (see below):
node run.mjs --client fx --command "node bridge/host-bridge.mjs fx" --exclude auth/ --concurrency 2 --timeout 90000
# codex, goose and opencode, in the Docker image (see below):
docker compose -f probe/docker/compose.yaml build
docker compose -f probe/docker/compose.yaml run --rm conformance --client <id> --command "node bridge/host-bridge.mjs <id>" --exclude auth/ --concurrency 3 --timeout 110000   # codex, goose, opencode
docker compose -f probe/docker/compose.yaml run --rm conformance --client codex-mcp-2026-07-28 --command "node bridge/host-bridge.mjs codex mcp-2026-07-28" --exclude auth/ --concurrency 3 --timeout 110000
# 2026-12-07: opencode 2.4.5, a release build of the tag in the image, on sandyland, stock and with experimental flags
docker compose -f probe/docker/compose.yaml run --rm conformance --client opencode --command "node bridge/host-bridge.mjs opencode" --exclude auth/ --concurrency 3 --timeout 110000
docker compose -f probe/docker/compose.yaml run --rm conformance --client opencode-flags-all --command "node bridge/host-bridge.mjs opencode codemode-off-flags-all" --exclude auth/ --concurrency 3 --timeout 110000
# 2026-12-22: the opencode-flags-all command above again, then released builds in the releases image, on sandyland
docker compose -f probe/docker/compose.yaml build releases
docker compose -f probe/docker/compose.yaml run --rm --workdir /canimcp/probe/conformance --entrypoint node releases run.mjs --client <id> --command "node bridge/host-bridge.mjs <id>" --exclude auth/ --concurrency 3 --timeout 110000   # hermes-agent, openclaw, kilocode, opencode
docker compose -f probe/docker/compose.yaml run --rm --workdir /canimcp/probe/conformance --entrypoint node releases run.mjs --client hermes-agent-stateless --command "node bridge/host-bridge.mjs hermes-agent tool-search-off-stateless" --exclude auth/ --concurrency 3 --timeout 110000
docker compose -f probe/docker/compose.yaml run --rm --workdir /canimcp/probe/conformance --entrypoint node releases run.mjs --client opencode-flags-all --command "node bridge/host-bridge.mjs opencode codemode-off-flags-all" --exclude auth/ --concurrency 3 --timeout 110000
# 2026-12-25: deepagents-code 0.2.30 in the releases image, on sandyland
docker compose -f probe/docker/compose.yaml run --rm --workdir /canimcp/probe/conformance --entrypoint node releases run.mjs --client deepagents --command "node bridge/host-bridge.mjs deepagents" --exclude auth/ --concurrency 3 --timeout 110000
node summarize.mjs --client opencode --client-version 2.4.5 --config codemode-off --build-commit 891bb1ba27226896e237752663fa4d9e5067ed1d --build-channel latest --harness "..."
node summarize.mjs --client opencode-flags-all --registry-id opencode --client-version 2.4.5 --config codemode-off-flags-all --build-commit 891bb1ba27226896e237752663fa4d9e5067ed1d --build-channel latest --harness "..."
node summarize.mjs --client mastra-answer --registry-id mastra --client-version <v> --config answer --harness "..."
```

`<id>` is one of strands, agent-framework, adk-python, crewai, deepagents, hermes-agent, openclaw, kilocode, cline, pi, libfx. `bridge/profiles.mjs` picks each adapter's config and client timeout (Python adapters get 80 s), so the command needs no config argument; a second argument overrides it. A run under a different `--client` id (`mastra-answer`) keeps the default-config summary; `--registry-id` names the registry entry in the ingest preview. The eve runs above used concurrency 1. Two `eve dev` servers at once exited early ("Development server exited unexpectedly") because eve compiles the agent into `<app>/node_modules/.cache/eve/authored-modules`, and every app's `node_modules` was a junction to the one install in `hosts/eve`. `hosts/eve/agent.mjs` now gives each app its own `node_modules` with a junction per package, and six runs at concurrency 3 completed with the same results as the serial run.

codex, goose and opencode run in the probe's Docker image (`probe/docker/`), which has no network beyond loopback, so the suite runs in the container beside them. The image installs this folder's dependencies, and the compose service `conformance` runs `run.mjs` in it with `results/` mounted from the host. Run `summarize.mjs` on the host afterwards. Clients in the image: codex 0.174.0-alpha.7 (npm), goose pinned to the v1.62.0 source tag (the December 10 results used the official Linux release binary mounted over the source build), opencode built from source at the v2.4.5 tag (`2.4.5`) on the release channel `latest`. `--build-commit` and `--build-channel` put the build in each record's `build` field, and a config's experimental flags are added from the adapter. Create `results/` before the first run on a machine, or Docker creates it as root and the suite cannot write there. opencode logs a failed fetch of `models.opencode.ai` on every run, which changes nothing here.

On Windows, run SDK clients from WSL: `wsl -d Ubuntu -e bash -lc 'cd /mnt/c/.../probe/conformance && export PATH=$HOME/node/current/bin:$PATH && node run.mjs ...'`. Node 24.19.0 on Windows aborts at `process.exit` with `Assertion failed: !(handle->flags & UV_HANDLE_CLOSING), file src\win\async.c` (exit code 3221226505) after every 2026-07-28 run of the everything-client, after all checks have passed. The same bundle exits 0 under WSL. The suite counts the exit code, so on Windows those runs read as failures.

## Linux release checks, 2026-12-28 UTC

The [client scenarios](run.mjs) used the same conformance suite (0.2.0-alpha.12) and the local mock model. Codex ran in Docker. The Python clients used Python 3.13. libfx received a connected TypeScript MCP client 2.6.0. Each link names the build and configuration tested. Both ADK modern configurations ran only at 2026-07-28.

| Release | Configuration and summary | Suite passes / runs | Runs without a signal |
| --- | --- | --- | --- |
| adk-python 2.17.1 | [answer](summary/adk-python-answer@2.17.1.json) | 15/23 | 8 |
| adk-python 2.17.1 | [answer-modern](summary/adk-python-modern-answer@2.17.1.json) | 11/12 | 4 |
| adk-python 2.17.1 | [modern](summary/adk-python-modern@2.17.1.json) | 11/12 | 4 |
| adk-python 2.17.1 | [default](summary/adk-python@2.17.1.json) | 15/23 | 8 |
| codex 0.180.0 | [mcp-2026-07-28](summary/codex-mcp-2026-07-28@0.180.0.json) | 19/23 | 10 |
| codex 0.180.0 | [default](summary/codex@0.180.0.json) | 16/23 | 8 |
| fast-agent 0.11.7 | [answer](summary/fast-agent-answer@0.11.7.json) | 16/23 | 6 |
| fast-agent 0.11.7 | [default](summary/fast-agent@0.11.7.json) | 16/23 | 6 |
| libfx 0.0.21 | [default](summary/libfx@0.0.21.json) | 15/23 | 8 |
| strands 1.71.0+mcp-2.3.0 | [answer](summary/strands-answer@1.71.0+mcp-2.3.0.json) | 22/23 | 8 |
| strands 1.71.0+mcp-2.3.0 | [default](summary/strands@1.71.0+mcp-2.3.0.json) | 21/23 | 8 |

The suite can report a pass with no checks, so its pass total alone cannot establish support. On the shared non-authentication scenarios, the only pass/fail change was the default fast-agent request-state case at 2026-07-28. It passed five of five checks on Linux with 0.11.7, up from two on Windows with 0.10.53. The version and platform both changed.

The summaries exclude authentication. Separate fast-agent runs of `auth/metadata-default` at both revisions timed out after the authentication challenge, including a serial retry. Those attempts are inconclusive.

## The patch

`everything-client/canimcp.patch` changes four lines. The handlers for `auth/pre-registration`, `auth/client-credentials-jwt`, `auth/client-credentials-basic` and `auth/enterprise-managed-authorization` construct `Client` without `versionNegotiation`, so at 2026-07-28 the client completes the OAuth flow, then sends `initialize` and the stateless mock rejects it with `-32020 Missing MCP-Protocol-Version header`. The checks the suite has recorded by then all pass, and the client exits 1. The patch adds `versionNegotiation: { mode: 'auto' }` under `isModernConformanceRun()`, as the file's other 2026-capable handlers do. With it the four pass at 2026-07-28 and emit one or two more checks each (pre-registration 10 to 12). The SDK's own 2026 leg (`--suite all --spec-version 2026-07-28 --expected-failures`, empty baseline) scores suite runs by check status, so the unpatched exit does not show there.

## Results: TypeScript SDK client 2.4.0

79 runs over 48 scenarios, WSL Ubuntu, Node 24.19.0, 2026-11-27: 77 pass. The two failures are `auth/wif-jwt-bearer` at both versions (`wif-assertion-verified`: the client never sends the JWT-bearer token request), which the SDK baselines as an expected failure. Per scenario and capability: `summary/ts-sdk-client.json`.

## Results: the bridge

`mastra` (`@mastra/mcp` 2.9.0-alpha.1 on `@modelcontextprotocol/client` 2.4.0), all 79 runs, Windows: 17 pass. `initialize`, `tools_call` (three versions), `sse-retry`, `request-metadata`, `http-standard-headers`, `http-custom-headers`, `http-invalid-tool-headers` and `json-schema-ref-no-deref` pass. `json-schema-2020-12-preservation` fails on what the model is shown: `$schema` arrives as draft-07 and `allOf` is missing at both versions (the suite scores the `allOf` check only at 2026-07-28). The echo is built from the tool parameters in the mock's chat-completions request, so this is the schema the model received. The elicitation scenario fails because the adapter's agent sets no elicitation handler (`-32601`), every auth scenario fails because it sets no auth provider, MRTR fails three of five checks with `SdkError` on each tool call (its input-required results embed an elicitation request), and the eight skills runs record no checks.

`fast-agent` 0.10.53, 12 scenarios, Windows: 13 of 17 runs pass, including `json-schema-2020-12-preservation` at both versions. Elicitation fails because fast-agent opens an interactive form (`No Windows console found`), MRTR fails three of five checks, and `auth/metadata-default` gets through discovery and dynamic registration (3 and 4 checks pass) and then times out waiting for a browser.

## Control: the bridge against the SDK's own client

`hosts/sdk-host` is the TypeScript SDK `Client` (2.4.0) with a minimal agent loop on the mock model: it offers the server's tools as `probe__<name>`, calls what the model asks for and returns the results, with no elicitation, sampling or roots handlers. Run through the bridge and compared with the SDK's everything-client on the no-auth set, a check that differs for any other reason points at the bridge or the mock model.

```
node run.mjs --client control-everything --command "node dist/everything-client.mjs" --exclude auth/ --concurrency 3
node run.mjs --client control-sdk-host --command "node bridge/host-bridge.mjs sdk-host auto" --exclude auth/ --concurrency 3 --timeout 110000
```

sandyland, Node 24, 2026-12-06: the everything-client passes 23/23 runs. Through the bridge, `sdk-host` passes every run and check the everything-client does, except:

- `elicitation-sep1034-client-defaults` (0/6) and `sep-2322-client-request-state` (2/5): no elicitation handler, so no answer to the input request.
- `http-standard-headers`: the three `tools/*` header checks pass and the six for `resources/*` and `prompts/*` are skipped, because the host only lists and calls tools.
- `request-metadata`: the roots, sampling and elicitation capability checks are skipped, because the host declares none.
- The eight skills runs record no checks, because the mock model never loads a skill.

No check failed or passed because of the bridge. The same limits apply to every bridged host: a host's resources, prompts and skills reach the suite only where the host uses them on its own.

## Results: the no-auth set across the bridge, 2026-11-27

Suite 0.2.0-alpha.12, no-auth scenarios: 15 scored runs (11 scenarios across their spec versions) and 8 skills runs. "Runs pass" counts scored runs only. Every client recorded no signal on the 8 skills runs except fast-agent `answer` and opencode `codemode-off-flags-all` (below). Each version has a summary and matching ingest preview. Existing unversioned files keep their original client version and URL. New versions use `<client>@<version>.json`. Compound versions retain their literal plus sign. For Goose, pass the binary’s `--build-channel release|source` and `--build-commit <sha>`. The official release keeps the plain version link, source builds include `+source.<sha>`, and runs without build metadata include `+unidentified`. Earlier unversioned Goose files remain available at their original URLs.

| Client (config) | Runs pass | Checks pass/fail | Fails because |
|---|---|---|---|
| strands 1.64.0, mcp 2.3.0 | 13/15 | 70/9 | no elicitation handler (`-32600`); MRTR 2/5 |
| agent-framework 1.25.0 | 12/15 | 73/10 | no elicitation handler; MRTR 2/5; `omit-null`: the framework rejects the model's `verbose: null` ("Argument parsing failed") before calling the tool |
| adk-python 2.14.0 (default) | 7/15 | 32/26 | handshake only, so every 2026-07-28 run fails; no elicitation |
| adk-python 2.14.0 (`modern`, 2026-07-28 only) | 7/8 | 52/3 | MRTR 2/5: "Server returned InputRequiredResult; pass allow_input_required=True" |
| cline 3.0.74 | 6/15 | 31/27 | no 2026-07-28; elicitation `-32601`; drops `$schema` from the schema the model sees |
| pi 1.8.0 (`default`, direct exposure), run 2026-12-06 | 11/15 | 68/13 | sends `initialize` first, and `request-metadata` and `http-standard-headers` fail on that request (no `MCP-Protocol-Version` header, `_meta` or `Mcp-Method`) while their checks on the stateless requests that follow pass; elicitation `-32601`; MRTR 2/5, the scenario asks with `elicitation/create` |
| pi 1.8.0 (`mcp-2026-07-28`, 2026-07-28 only), run 2026-12-06 | 6/8 | 52/4 | MRTR 2/5 as above; `request-metadata` passes 5/5 with a warning on `sep-2575-client-retry-supported-version`: pi sent nothing further after the scenario answered `server/discover` with `-32022` |
| deepagents 0.7.34 + code 0.2.5 | 5/15 | 30/27 | no 2026-07-28; elicitation `-32603` "no back-channel for server-initiated requests"; inlines `$ref`, so `$defs` is gone |
| deepagents 0.7.56 + code 0.2.30, run 2026-12-25 on Linux | 5/15 | 30/27 | same result in every scenario as 0.2.5 ([summary](summary/deepagents@0.7.56+code-0.2.30.json)) |
| crewai 1.15.37 | 5/15 | 26/29 | no 2026-07-28; no elicitation; drops `$schema` and `$defs`; fetches a network `$ref` (`json-schema-ref-no-deref`) |
| hermes-agent a9ff979 (`tool-search-off`) | 9/15 | 65/16 | `protocol: auto` gives up on the 2026-07-28 servers that answer `initialize` with `-32020`; declines form elicitation; MRTR 1/5: no `allow_input_required`, and after three failed calls hermes marks the server unreachable and skips the fourth |
| eve 1.0.0-rc.6 | 8/15 | 54/22 | no elicitation handler; schema checks see a reconstruction (below); `omit-null` rejected by eve's input validation; no reconnect after an SSE stream closes (`sse-retry` timed out) |
| fx 0.0.16 (`default`, WSL) | 13/15 | 71/9 | declares no elicitation; MRTR 2/5 ("the server asked for input fx can't give") |
| libfx eab1401 (WSL) | 7/15 | 32/26 | no 2026-07-28 (legacy negotiation); elicitation `-32601` |
| mastra (`answer`) | 13/15 | 75/3 | `json-schema-2020-12-preservation` at both versions, as before; elicitation 5/5 and MRTR 5/5 now pass |
| fast-agent 0.10.53 (`answer`) | 14/15 | 79/5 incl. skills | elicitation defaults 0/5: the handler accepts with `{}` and nothing fills the defaults. Skills: no-prefetch passes at both versions; the six verify runs record "not testable" FAILUREs because the model never loads a skill, which the summary now lists under `notTestable` |
| strands (`answer`) | 14/15 | 74/5 | elicitation defaults 0/5, as fast-agent; MRTR 5/5 |
| agent-framework (`answer`) | 13/15 | 76/6 | elicitation defaults 0/5; `omit-null` as default; MRTR 5/5 |
| adk-python (`answer`) | 7/15 | 32/25 | handshake only, as default; elicitation answered, defaults 0/5 |
| adk-python (`answer-modern`, 2026-07-28 only) | 7/8 | 53/3 | MRTR 2/5, as `modern`: ADK passes no `allow_input_required` |
| hermes-agent a9ff979 (`tool-search-off-stateless`) | 12/15 | 75/11 | declines form elicitation; MRTR 1/5, as `tool-search-off`; drops `allOf` and the nested `anyOf` from the schema the model sees (2026-07-28 only, where the suite scores it) |
| codex 0.174.0-alpha.7 (default, Docker) | 8/15 | 52/20 | legacy handshake only, so the 2026-07-28 `tools_call`, `request-metadata`, MRTR and `json-schema-2020-12-preservation` runs fail; `http-standard-headers`: no `Mcp-Method` header on `initialize`; declines elicitation; drops `$schema` from the schema the model sees |
| codex 0.174.0-alpha.7 (`mcp-2026-07-28`, Docker) | 9/15 | 63/11 | MRTR 5/5 and every 2026-07-28 run but the schema one pass; `initialize` (no checks) and `sse-retry` fail at the handshake (below); declines elicitation; drops `$schema`, `if`/`then`/`else` and `$anchor` |
| [goose 1.61.0](summary/goose.json) at d1438fd (default, Docker) | 10/15 | 65/11 | `initialize` at both versions records no checks and `sse-retry` fails, both at the handshake (below); headless `goose run` aborts on any elicitation, which fails elicitation 0/5 and MRTR 0/5 |
| [goose 1.62.0](summary/goose@1.62.0.json), official Linux release (default, Docker), run 2026-12-10 | 10/15 | 65/12 | Same scenario outcomes as 1.61.0. The headless elicitation-defaults scenario now records six failed checks, including `client-elicitation-sep1034-general`. Ten of the 23 runs recorded no checks. |
| opencode 2.4.5 release build (`codemode-off`, Docker), run 2026-12-07 | 13/15 | 76/6 | Every verdict as at 82d8fc5. `opencode run` cancels elicitation ("Cancelled a request for input this run cannot answer") and exits 1. MRTR passes 5/5 checks and the run exits 1. The release build has the `mcp_skills` flag off and never calls `skills/list`, so the skills runs record no signal |
| opencode 2.4.5 release build (`codemode-off-flags-all`, Docker), run 2026-12-22 | 13/15 | 76/6 | As `codemode-off`. With `experimental.all_flags` opencode declares the skills extension, and all eight skills runs pass. In the 2026-12-07 run the script did not load the served skill, so the six verify runs were "not testable" |
| [opencode 2.6.7](summary/opencode@2.6.7.json), npm (`codemode-off`, Docker), run 2026-12-22 | 13/15 | 77/6 | Fails as 2.4.5. Skills need no flag from 2.6.0: all eight skills runs pass. When the model loads a skill whose digest, size or frontmatter does not match the server's entry, opencode returns an error that names the mismatch |
| [opencode 2.6.7](summary/opencode-flags-all@2.6.7.json), npm (`codemode-off-flags-all`, Docker), run 2026-12-22 | 13/15 | 77/6 | Every verdict as `codemode-off` |
| [hermes-agent 1.0.8](summary/hermes-agent@1.0.8.json) (`tool-search-off`, Docker), run 2026-12-22 | 13/15 | 79/7 | Up from 9/15 at a9ff979. `protocol: auto` sends `server/discover` first and every 2026-07-28 scenario connects. MRTR 5/5. Still declines form elicitation, and still drops `allOf` from the schema the model sees |
| [hermes-agent 1.0.8](summary/hermes-agent-stateless@1.0.8.json) (`tool-search-off-stateless`, Docker), run 2026-12-22 | 13/15 | 79/7 | As `tool-search-off` |
| [openclaw 2026.12.17](summary/openclaw@2026.12.17.json), npm (default, Docker), run 2026-12-22 | 9/15 | 60/24 | offers and calls the eleven tools with an invalid `x-mcp-header`, which a client must leave out; MRTR 2/5: "The MCP server requested client input. OpenClaw declined the request."; declines elicitation; drops `$defs`, and `$anchor` with it, from the schema the model sees; `omit-null`: the model's `verbose: null` goes out as `Mcp-Param-Verbose: false` |
| [kilocode 7.10.0](summary/kilocode@7.10.0.json), npm (default, Docker), run 2026-12-22 | 7/15 | 32/24 | handshake only, so every 2026-07-28 run but `json-schema-ref-no-deref` fails, the three header scenarios on the 60 s client timeout, before any model request; no elicitation |

Mastra `answer` passes the elicitation scenario with `capabilities.elicitation.form.applyDefaults: true`, as the SDK's own conformance client sets it. With Mastra's stock `{ form: {} }` (config `answer-no-defaults`) the five default checks fail. The Python SDK has no equivalent option, so fast-agent `answer` fails them, and so do the other Python answer configs.

The Python answer configs use each framework's own API for the handler, with packages as installed in each host's `.venv`:

- strands: `MCPClient(elicitation_callback=...)` (`strands/tools/mcp/mcp_client.py:318`), set by `PROBE_CONFIG=answer` in `hosts/strands/agent.py`. Strands already passes `allow_input_required=True` on tool calls under mcp 2.x (`strands/tools/mcp/_compat.py:177`) and answers embedded requests with the same callback, so the handler alone turns MRTR on.
- agent-framework: no elicitation option of its own; the client it builds sets none (`agent_framework/_mcp.py:2565`). `hosts/agent-framework/conformance_agent.py` hands `MCPStreamableHTTPTool(mcp_client=...)` an `mcp.Client` it built with `elicitation_callback`. `mcp.Client.call_tool` drives the input-required loop itself (`mcp/client/client.py:756`), so MRTR passes too.
- adk-python: `McpToolset(elicitation_callback=...)` (`google/adk/tools/mcp_tool/mcp_toolset.py:178`), set by `PROBE_ELICIT=accept` in `hosts/adk-python/agent.py`. ADK calls tools without `allow_input_required` (`mcp_tool.py:731`), so MRTR still fails with "Server returned InputRequiredResult; pass allow_input_required=True".
- crewai 1.15.37 has no config. Every session it builds is `ClientSession(read, write)` with no callbacks (`crewai/mcp/client.py:194`, `crewai/mcp/tool_resolver.py:667`, `crewai/tools/mcp_tool_wrapper.py:176`, and `mcpadapt/core.py:130` under `crewai_tools.MCPServerAdapter`), so the SDK's default answers `-32600` "Elicitation not supported" and elicitation is not declared. Same on crewai main at `77237aec`. Its SDK is mcp 1.30.0, which has no 2026-07-28 support.
- deepagents-code 0.2.5 has no config. It mounts each server through a FastMCP `ProxyClient` pinned to `mode="legacy"` (`fastmcp/server/providers/proxy.py:1742`) on an in-process router, and gives the tools a bare `FastMCPClient(router)` (`deepagents_code/mcp_tools.py:1954`). That client negotiates 2026-07-28 over the in-memory transport, which has no back-channel, so a forwarded `elicitation/create` fails with `NoBackChannelError` (`-32603`). Setting a callback on the router client changes nothing. Setting the client's `mode` to `legacy` as well makes the handler answer (1 pass, 5 default checks fail), but that edits an object the loader builds internally, so it is not a config here. FastMCP's own `MCPConfig` proxies avoid this with `transport.legacy_only = True` (`fastmcp/mcp_config.py:167`).

Findings from these runs, with the evidence under `results/` (gitignored):

- crewai 1.15.37 dereferences a network `$ref` in a tool `inputSchema`. The canary URL was fetched once with `python-requests/2.34.2`, and the fetched schema reached the model inlined. `crewai/utilities/pydantic_schema_utils.py:866` calls `jsonref.replace_refs(json_schema, proxies=False)` with the default loader; the same line is on crewai main at `77237aec`. Check `sep-2106-no-network-ref-deref`, `results/crewai/2026-11-27T14-14-24-915Z/2026-07-28/json-schema-ref-no-deref/`.
- The Python SDK (mcp and mcp_types 2.3.0) rejects a 2026-07-28 `CallToolResult` without `resultType` ("CallToolResult.resultType Field required"); `mcp_types/_v2026_07_28` declares it required. Observed through strands, adk-python `modern`, fast-agent `answer`, hermes-agent and agent-framework ("Function failed"). The suite still scores `sep-2322-default-result-type-complete` SUCCESS in each, since the check only records that the client did not retry. It is an absence check, so those runs give `protocol.resultType` no status (see Mapping). Evidence: the `test_mrtr_no_result_type` tool result in `results/bridge/<client>/sep-2322-client-request-state-*/model.jsonl`.
- hermes-agent at a9ff979, `protocol: auto` (v1.0.8 sends `server/discover` first and connects in every 2026-07-28 scenario) falls back to `server/discover` only on `-32022` or `-32601`. The suite's 2026-07-28 `tools_call` and `json-schema-2020-12-preservation` servers answer a header-less `initialize` with HTTP 400 `-32020` "Missing MCP-Protocol-Version header", so hermes ends up with no tools. The `request-metadata` server answers `-32022`, the MRTR server `-32601`, and the header scenarios' servers answer `initialize` itself; hermes gets through those. With `protocol: stateless` (config `tool-search-off-stateless`), hermes leads with `server/discover`, and the 2026-07-28 `tools_call`, `request-metadata` and `http-standard-headers` runs pass. `results/hermes-agent-stateless/2026-11-27T16-02-52-701Z/`.
- hermes-agent drops `allOf` and the nested `anyOf` from the tool schema the model is shown (`sep-2106-client-composition-keywords-preserved`: "allOf missing from echoed inputSchema"). The suite scores the check at 2026-07-28 only, which hermes reached only with `stateless`; mastra fails the same check. `results/hermes-agent-stateless/2026-11-27T16-02-52-701Z/2026-07-28/json-schema-2020-12-preservation/`. Where hermes rewrites the schema was not traced.
- goose and codex with `mcp-2026-07-28` lead with `server/discover`, and the suite's `initialize` and `sse-retry` servers answer any method they do not know with an empty success (`{"result":{}}`), not `-32601`. goose's rmcp 3.11.0 falls back to `initialize` only on a JSON-RPC error or a timeout, so it stops with "expect initialized result, but received: Some(EmptyResult(EmptyObject))" (`crates/rmcp/src/service/client.rs` `discover_startup`, tag `rmcp-v3.11.0`) and goose runs without the server. codex logs "MCP server unavailable ... initialization failed"; its path was not traced. The `initialize` runs then record no checks, since the server never sees `initialize`. goose's first request, captured with a stand-in server that answers as the suite's does, is `server/discover` at 2026-07-28 with `Mcp-Method: server/discover`. The rmcp error is in `results/bridge/goose/initialize-*/client.stderr.txt`.
- codex 0.174.0-alpha.7 drops `$schema` from the schema the model sees, and with `mcp-2026-07-28` also `if`/`then`/`else` and `$anchor` (2026-07-28 only, where the suite scores them). It deserializes each tool schema into its own `JsonSchema` type (`codex-rs/tools/src/json_schema.rs` `parse_tool_input_schema`, `json_schema/types.rs`). `results/codex-mcp-2026-07-28/2026-11-27T19-07-13-270Z/2026-07-28/json-schema-2020-12-preservation/`.
- opencode rejects the MRTR scenario's 2026-07-28 result without `resultType` ("missing required resultType — servers implementing protocol revision 2026-07-28 MUST include it"). The text comes from the TypeScript SDK 2.4.0 it bundles (`packages/core-internal/src/wire/rev2026-07-28/codec.ts` `decodeResult`), so this is the Python SDK finding above in the TypeScript SDK.
- eve does not reconnect after the server closes a `tools/call` SSE stream, and the run times out. The suite scores `client-sse-graceful-reconnect` SUCCESS and `client-sse-retry-timing` FAILURE at -98 ms because it counts the standalone GET eve opened before the close. `results/eve/2026-11-27T14-14-24-967Z/2025-11-25/sse-retry/`.

How the harness reaches each client:

- strands, agent-framework, adk-python and crewai offer the model nothing but the MCP tools, under bare or URL-derived names; their profile is `mcp: 'all'`. Every other client prefixes the server name `probe`, and the script calls only tools whose name carries it, so it never calls a host's built-in tools.
- cline loops on a plain text reply, so the script ends the run with `submit_and_exit` (profile `finish`).
- hermes-agent runs `tool-search-off`. The stock config defers MCP tools behind `tool_search`.
- eve lists no MCP tool to the model. The script calls `eve__search` with `probe__`, reads the tool names and TypeScript signatures from the result, builds arguments from the signatures, and calls each tool through `eve__tool`. The model never sees a JSON Schema, so the echo in `json-schema-2020-12-preservation` is rebuilt from the signature, and its `$schema`, `$defs` and `additionalProperties` failures describe eve's model-facing format.
- fx 0.0.16 defers MCP tools behind `capability_search` and `mcp_select_tool`. The search is lexical, so the script searches server `probe` with the words of every no-auth scenario's tool names, selects each quoted name, then calls the tools fx offers. fx also skips a `url` server entry without `"type": "http"`. `hosts/fx/adapter.ts` writes it for every HTTP run. The first run used a conformance-only `http` config for this; a re-run with the default config on 2026-11-27 gave the same 13/15 and 71/9.
- codex can start its first turn before MCP tools are listed, so its profile has the script call `list_mcp_resources` (up to three times, 1.5 s apart) while no `mcp__probe` tool is offered.
- goose names a `--with-streamable-http-extension` server after its URL (`localhost_<port>_mcp__<tool>`), and also offers `load_skill`. Its profile matches MCP tools by `^localhost_\d+`.
- opencode runs `codemode-off`, a setting config the adapter already had. The stock config offers MCP tools only through Code Mode's `execute` tool. `codemode-off-flags-all` adds `experimental.all_flags`, which turns on opencode's experimental flags in a release build. Its results are experimental behaviour.
- mastra `answer` runs `hosts/mastra/conformance-agent.mjs`: the adapter's agent plus an `inputRequests` handler that accepts with empty content. fast-agent `answer` runs `hosts/fast-agent/conformance_agent.py`, a FastAgent app with a decorator-supplied `elicitation_handler` that does the same; `fast-agent go` offers only an interactive form or auto-cancel.

## What blocks the bridge for other clients

- fx and libfx need WSL; codex, goose and opencode need the Docker image (above).
- Elicitation answer configs exist for mastra, fast-agent, strands, agent-framework and adk-python. crewai and deepagents give an application no way to answer (above); cline, pi, eve and libfx answer `-32601`; hermes and codex decline; fx declares none; headless goose and opencode cancel the run.
- The stock configs of hermes-agent (tool search), pi (`codemode`) and opencode (Code Mode) hide MCP tools from the model and are not run here.
- Clients without 2026-07-28 support (adk-python default, cline, deepagents, crewai, libfx) fail every 2026-07-28 scenario at the handshake, which hides what those scenarios test.
- Auth needs a headless user agent. Frameworks need an OAuth provider wired into their script that follows the authorization redirect, as the SDK's `ConformanceOAuthProvider` does. Hosts open a browser or print the URL and wait on a local callback; a `BROWSER`/`xdg-open` shim or a bridge that tails client output and fetches the URL would complete the flow, since the suite's authorization endpoint redirects without a login page. Hosts that keep tokens in a keyring or the home directory also need a fresh store per run. Client-credentials, enterprise-managed authorization, DPoP and WIF need application code most hosts do not expose.
- `sep-2322-client-request-state` returns input-required results that embed an elicitation request, so it needs the same elicitation answer.
- The skills scenarios record nothing unless the client implements the skills extension client side.
- Scenarios are HTTP only. eve already declares `transports: ['http']`; a stdio-only client cannot run them.

## Mapping

`mapping.json` maps by check id, first match wins, and falls back to the scenario's default. Ids the vocabulary lacks are listed under `proposed`: `protocol.requestMeta` (SEP-2575 per-request `_meta`), `authentication.oauth.scopes`, `authentication.oauth.refreshTokens` (SEP-2207), `authentication.oauth.dpop` (SEP-1932), `authentication.oauth.workloadIdentityFederation` (SEP-1933), aliases for the two auth extensions that have none in `extensions.known`, and `jsonSchemaDialect`. `wire-schema-valid` is kept in the record and mapped to nothing. `jsonSchemaDialect` is a top-level section of `spec-versions.json`, not a `capabilities` key. `probe/scripts/collect.ts` merges the ingest previews into `data/verified/` and leaves the proposed ids out.

Two kinds of check do not count as evidence of support:

- Absence checks (`absence` in `mapping.json`) pass when the client does nothing: `sep-2243-x-mcp-header-*` (the client did not call a tool with an invalid header definition), `sep-2640-host-no-prefetch`, `sep-2106-no-network-ref-deref`, and `sep-2322-default-result-type-complete` (the client did not retry, which a Python SDK client that rejects the result also satisfies). Their failures count. Their passes count only beside a passing check of the same capability in the same run that is not an absence check.
- Checks the suite emits as FAILURE with "Not testable:" (the client never reached the behaviour, such as the skills verify checks when no skill is loaded, or the issuer checks when the client never got through OAuth) are left out of the evidence and listed under `notTestable` in the summary.

No client scenario in this suite version exercises sampling, roots, roots.listChanged, tools.listChanged, resources, prompts, completions, logging, tasks, elicitation.url, stdio, or anything about tool results reaching the model. The `input-required-result-*` scenarios that involve sampling and roots are server scenarios. `notCovered` in `mapping.json` has the full list.

## Proposed ingest

One Evidence record per (capability, scenario, spec version, client version, config), in the existing schema, so each ingest preview validates against `schema/verified-evidence.schema.json` today:

- `tier: verified`, `source: modelcontextprotocol/conformance`, `url` the suite tree at its commit, `date`, `at` the spec version the scenario ran at, `scenario: conformance/<scenario>`, `clientVersion`, `config`, `artifact` the run directory.
- `status`: `full` when every check mapped to that capability passed and the suite accepted the client's exit, `partial` when some passed, and omitted when none did or when only absence checks did. A run with no passing check cannot tell a missing feature from an adapter that does not configure it (mastra's auth runs), so it carries the failure in `note` and leaves the status to the editor.
- `note`: `conformance <scenario> at <version>: n/m checks pass; failed <ids>; warned <ids>`. A WARNING check is listed as warned, not failed. It still keeps a run from `full`.
- `run`: suite, suite version, spec version, forced, harness, platform, exit codes, duration, and the checks (`id`, `status`, `errorMessage`).
- Runs that record no SUCCESS, FAILURE or WARNING check produce no evidence and are listed under `noSignal` in the summary.

For the merge, add a `ConformanceObservation` member to `ProbeObservation` (`type: conformance`, suite, suite version and commit, scenario, spec version, forced, checks, client exit code, harness) and move the checks there from `run`. Have `scripts/collect.ts` read `probe/conformance/runs/<client>@<version>/<config>/<specVersion>/<scenario>/checks.json` alongside `probe/runs`, committing `checks.json` and keeping `cli.log` and bridge captures out of git as the probe does with client output. Add the proposed ids to `spec-versions.json` first.
