---
id: eve-patches-ai-sdk-mcp-at-build-time
title: eve bundles @ai-sdk/mcp into its package and patches three parts of it
kind: idiosyncrasy
summary: "@ai-sdk/mcp is a devDependency that eve compiles into its own package. A pnpm patch of the SDK's dist adds a fallback to initialize on -32022, keeps one GET stream per session, and puts a 5 second limit on the session DELETE."
capabilities:
  - transports.streamableHttp
clients:
  - eve
specVersions:
  - 2026-07-28
  - 2025-11-25
sources:
  - url: https://github.com/vercel/eve
    title: "patches/@ai-sdk__mcp@2.0.122.patch, the pnpm patch"
    commit: 979f6252
    path: patches/@ai-sdk__mcp@2.0.122.patch
    date: 2026-12-25
  - url: https://github.com/vercel/eve
    title: packages/eve/package.json, dependencies and the devDependency on the SDK
    commit: 979f6252
    path: packages/eve/package.json
    date: 2026-12-25
  - url: https://github.com/vercel/eve
    title: pnpm-workspace.yaml, the catalog range
    commit: 979f6252
    path: pnpm-workspace.yaml
    date: 2026-12-25
  - url: https://github.com/vercel/eve
    title: pnpm-lock.yaml, the resolved SDK version
    commit: 979f6252
    path: pnpm-lock.yaml
    date: 2026-12-25
  - url: https://github.com/vercel/eve
    title: packages/eve/scripts/build-vendor.mjs, the bundling entry point
    commit: 979f6252
    path: packages/eve/scripts/build-vendor.mjs:runStagedVendorBuild
    date: 2026-12-25
  - url: https://www.npmjs.com/package/@ai-sdk/mcp/v/2.0.99
    title: "@ai-sdk/mcp 2.0.99, protocol constants, init, tryProtocolDiscovery and the HTTP transport"
    path: dist/index.js
    date: 2026-11-16
  - url: https://github.com/vercel/ai
    title: "packages/mcp/src/tool/mcp-client.ts at tag @ai-sdk/mcp@2.0.114, init and tryProtocolDiscovery"
    commit: 73405df9
    path: packages/mcp/src/tool/mcp-client.ts:DefaultMCPClient.init,DefaultMCPClient.tryProtocolDiscovery
    date: 2026-12-18
  - url: https://github.com/vercel/ai
    title: "packages/mcp/src/tool/mcp-http-transport.ts at tag @ai-sdk/mcp@2.0.114, close and the inbound GET stream"
    commit: 73405df9
    path: packages/mcp/src/tool/mcp-http-transport.ts:HttpMCPTransport.close,HttpMCPTransport.openInboundSse
    date: 2026-12-18
  - url: https://www.npmjs.com/package/@ai-sdk/mcp/v/2.0.99
    title: "@ai-sdk/mcp CHANGELOG.md, the 2.0.86 entry on unsupported-version discovery errors"
    path: CHANGELOG.md
    date: 2026-11-16
  - url: https://github.com/vercel/eve
    title: packages/eve/src/execution/session/step-scope/providers/connection.ts, clients returned to the pool at the end of each step
    commit: 979f6252
    path: packages/eve/src/execution/session/step-scope/providers/connection.ts:createStepConnectionRegistry,connectionProvider
    date: 2026-12-25
status: current
lastVerified: 2026-12-25
related:
  - eve-goes-on-the-wire-as-ai-sdk-mcp-client
  - opencode-patches-its-sdk-for-session-recovery
---

# eve bundles @ai-sdk/mcp into its package and patches three parts of it

`@ai-sdk/mcp` is listed under `devDependencies` of `packages/eve` as `catalog:`. `pnpm-workspace.yaml` sets that to `^2.0.114` in eve 1.13.0 to 1.27.0, and to `^2.0.122` on main at 979f6252 (unreleased). The SDK code described below was read at 2.0.99 and again, as source, at the `@ai-sdk/mcp@2.0.114` tag of vercel/ai. The package's `dependencies` are `@opentelemetry/api`, `nitro`, `rolldown` and `zod`. `scripts/build-vendor.mjs` bundles the package entries that eve's source imports, which for the SDK is the main one. The published package does not depend on `@ai-sdk/mcp`.

Since eve 1.22.0 the changes are a pnpm patch registered under `patchedDependencies`: `patches/@ai-sdk__mcp@2.0.114.patch` through 1.27.0, and `patches/@ai-sdk__mcp@2.0.122.patch` on main, which also adds `skills/list` and `skills/get`. In eve 1.19.0 to 1.21.x they were three rolldown transform plugins in `packages/eve/scripts/vendor-compiled/@ai-sdk/mcp.mjs`, whose names are used below.

- `supported-protocol-version-fallback`. The SDK throws when `server/discover` is answered with `-32022` and the error lists a handshake-era version. Its message tells the caller to set `protocolVersionDiscovery: false`, and the 2.0.86 changelog entry describes that release as "avoiding automatic legacy fallback". eve's patch picks the newest listed version the client supports and returns to the `initialize` path. It also makes `initialize` send that version, where the SDK always sends `2025-11-25`.
- `single-inbound-sse-stream`. The comment says one connect could send up to three standalone GET requests on a handshake-era session, and cites eve issue 4379. The patch makes `inboundSseConnection` a slot that is taken when a GET starts, so one session has one stream. After `initialize` the stream opens only when there is a session id. The SDK's separate path that opens the stream after a 202 response is not patched and does not check for one.
- `bounded-session-termination`. The SDK's `close()` sends the session `DELETE` with no signal. The patch gives it a 5 second deadline. Since eve 1.10.0 clients are pooled, and eve awaits `close()` when it closes one, after 60 idle seconds or a failure.

The protocol default is the SDK's. `protocolVersionDiscovery` defaults to `true` in the SDK constructor and eve forwards the connection's value unchanged. An HTTP connection starts with `server/discover` at `2026-07-28`, with no timeout. A JSON-RPC error other than `-32020`, `-32021` and `-32022`, or an HTTP error status other than 401, leads to `initialize`. A 401 goes to eve's sign-in flow. A network failure fails the connection. The SSE fallback transport has no discovery support and always uses `initialize`.

The bundle in the probe's install of eve `1.0.0-rc.6` contains the three patched snippets over SDK 2.0.73. The probe's capture from that build shows `server/discover` first by default and `initialize` at `2025-11-25` with `protocolVersionDiscovery: false`, which is what this read finds for 2.0.99 and 2.0.114.
