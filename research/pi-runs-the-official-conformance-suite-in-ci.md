---
id: pi-runs-the-official-conformance-suite-in-ci
title: pi runs the official client conformance suite in CI against a committed baseline
kind: nuance
summary: pi's CI runs the client scenarios of @modelcontextprotocol/conformance 0.2.0-alpha.11 at four revisions and compares each check with baseline.json. Three scenarios are baselined as failing at 2025-11-25 and twelve at 2026-07-28, and stdio is not exercised.
capabilities:
  - elicitation
  - authentication.oauth
  - transports.streamableHttp
clients:
  - pi
specVersions:
  - 2025-03-26
  - 2025-06-18
  - 2025-11-25
  - 2026-07-28
sources:
  - url: https://github.com/earendil-works/pi
    title: packages/coding-agent/test/mcp-conformance/README.md
    commit: 38884a82
    path: packages/coding-agent/test/mcp-conformance/README.md:MCP client conformance
    date: 2026-12-06
  - url: https://github.com/earendil-works/pi
    title: packages/coding-agent/test/mcp-conformance/baseline.json
    commit: 38884a82
    path: packages/coding-agent/test/mcp-conformance/baseline.json
    date: 2026-12-06
  - url: https://github.com/earendil-works/pi
    title: packages/coding-agent/test/mcp-conformance/run.ts, the MODES list
    commit: 38884a82
    path: packages/coding-agent/test/mcp-conformance/run.ts:MODES
    date: 2026-12-06
  - url: https://github.com/earendil-works/pi
    title: packages/coding-agent/test/mcp-conformance/client.ts, the code under test
    commit: 38884a82
    path: packages/coding-agent/test/mcp-conformance/client.ts
    date: 2026-12-06
  - url: https://github.com/earendil-works/pi
    title: .github/workflows/ci.yml, the mcp-conformance job
    commit: 38884a82
    path: .github/workflows/ci.yml
    date: 2026-12-06
  - url: https://github.com/earendil-works/pi
    title: packages/mcp/src/protocol/types.ts, SUPPORTED_PROTOCOL_VERSIONS
    commit: 38884a82
    path: packages/mcp/src/protocol/types.ts:LATEST_PROTOCOL_VERSION,SUPPORTED_PROTOCOL_VERSIONS,SupportedProtocolVersion
    date: 2026-12-06
  - url: https://github.com/earendil-works/pi
    title: packages/mcp/src/client.ts, the rejection of a server version outside the list
    commit: 38884a82
    path: packages/mcp/src/client.ts:McpClient.connect
    date: 2026-12-06
  - url: https://github.com/earendil-works/pi/commit/a4715ec9bffbfcb8a32a1a4100dcfd06c12c93e4
    title: test(coding-agent) run the official MCP client conformance suite in CI, first released in v1.0.0
    commit: a4715ec9
    date: 2026-11-16
status: current
lastVerified: 2026-12-06
related:
  - pi-dropped-no-mcp-and-shipped-its-own-client
  - pi-uses-a-per-server-client-id-document-without-iss
  - pi-sends-initialize-first-and-turns-to-2026-07-28-only-when-rejected
---

# pi runs the official client conformance suite in CI against a committed baseline

Two days after MCP support landed, `a4715ec9` (2026-10-01) added a CI job that runs the official conformance suite's client scenarios against pi. At `07ece436` the job pins `@modelcontextprotocol/conformance@0.2.0-alpha.11`.

The harness does not drive the `pi` binary. `client.ts` builds the same `McpServerConnection` that a `url` entry in `mcp.json` gets, calls the scenario's tool, and runs `signInMcpServer` with a simulated browser that fetches the authorization URL and delivers the redirect to pi's loopback callback server. Every check the suite reports is compared with `baseline.json`. The run fails when a baselined pass fails or goes missing, when a check fails that the baseline does not list, or when a baselined scenario did not run.

## What the baseline records

| Revision | Scenarios | Baselined failures |
|---|---|---|
| `2025-03-26` | 2, both OAuth back-compat | none |
| `2025-06-18` | 5 | none |
| `2025-11-25` | 19 | 3 |
| `2026-07-28` | 33 | 12 |

The three at `2025-11-25`:

- `elicitation-sep1034-client-defaults` fails all six elicitation checks. The README gives the reason as "pi does not support elicitation".
- `auth/basic-cimd` fails `cimd-client-id-used`, because pi sends its own document URL on pi.dev and the suite expects its own.
- `auth/scope-retry-limit` fails the harness's own `pi-client` check by design: the scenario's server never accepts the granted scope, and the client gives up.

The twelve at `2026-07-28`, which pi 1.8.0 added to the run:

- `request-metadata` and `http-standard-headers` fail on pi's first request. pi sends `initialize`, which has no `MCP-Protocol-Version` header, no `_meta` and no `Mcp-Method`. pi's README says of `request-metadata` that these servers get no stateless requests. The baseline does not bear that out: `sep-2575-client-retry-supported-version` and `sep-2575-http-version-header-matches-meta` pass in it, and in the probe's run of 2026-12-06 both servers turned pi to `server/discover` and the checks on the requests that followed passed.
- `sep-2322-client-request-state` fails because the scenario asks for input with `elicitation/create`. The README says pi-mcp's own tests cover the retried requests with `roots/list`.
- `auth/authorization-server-migration` fails `sep-2352-reregister-on-as-change` and `pi-client`: pi does not register again when the protected resource names a new authorization server.
- `auth/resource-mismatch`, `auth/iss-supported-missing`, `auth/iss-wrong-issuer`, `auth/iss-unexpected`, `auth/iss-normalized` and `auth/metadata-issuer-mismatch` fail only the harness's `pi-client` check. pi refuses the sign-in, which is what the scenarios check.
- `auth/basic-cimd` and `auth/scope-retry-limit` fail as at `2025-11-25`.

Passing at `2026-07-28`: `tools_call`, `http-custom-headers`, `http-invalid-tool-headers`, `json-schema-ref-no-deref`, `auth/iss-supported`, `auth/iss-not-advertised` and the two offline-access scenarios, with the scenarios carried over from `2025-11-25`.

The passing set at `2025-11-25` includes `initialize`, `tools_call`, `sse-retry` with its Last-Event-ID and retry-timing checks, four metadata discovery variants, the scope scenarios including step-up, the three token endpoint auth methods, pre-registration, and `json-schema-2020-12-preservation`.

## What it does not cover

- stdio. The harness uses the HTTP connection path only.
- `2024-11-05`. The README and `run.ts` list three handshake revisions, while `SUPPORTED_PROTOCOL_VERSIONS` accepts four.
- The stateless request path against a server that speaks both revisions. Under the default `protocol: auto` such a server answers `initialize`, so the `2026-07-28` run exercises stateless requests only where a scenario server rejects the handshake.
- Logging. No scenario in the baseline names it. Roots are covered only by `sep-2575-client-declares-roots-capability` at `2026-07-28`, and resources only where the harness lists and reads one in `http-standard-headers`.

For this registry the baseline is a vendor-run record at a known suite version, keyed by scenario and check. A refresh can diff `baseline.json` between two commits to see which checks moved.
