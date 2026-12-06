---
id: pi-sends-initialize-first-and-turns-to-2026-07-28-only-when-rejected
title: pi sends initialize first and speaks 2026-07-28 only with a server that rejects it
kind: nuance
summary: Since 1.8.0 pi speaks the stateless `2026-07-28` revision. By default it still opens with `initialize` and sends `server/discover` only after a rejection, so a server that speaks both gets the handshake unless its entry sets `protocol: "2026-07-28"`.
capabilities:
  - protocolVersions
  - transports.streamableHttp
  - tools.listChanged
  - roots
clients:
  - pi
  - hermes-agent
specVersions:
  - 2025-11-25
  - 2026-07-28
sources:
  - url: https://github.com/earendil-works/pi
    title: packages/mcp/src/client.ts, the connect order and what counts as a rejected initialize
    commit: 2989ae11
    path: packages/mcp/src/client.ts:McpClient.connect,McpClient.initializeOrDiscover,McpClient.initialize,McpClient.discover,initializeRejection
    date: 2026-12-06
  - url: https://github.com/earendil-works/pi
    title: packages/mcp/src/client.ts, input rounds, extension results, listen and ping on the stateless revision
    commit: 2989ae11
    path: packages/mcp/src/client.ts:McpClient.requestConnected,McpClient.answerResult,McpClient.answerInputRequests,McpClient.listen,McpClient.ping
    date: 2026-12-06
  - url: https://github.com/earendil-works/pi
    title: packages/mcp/src/protocol/stateless.ts, the request _meta and the reserved error codes
    commit: 2989ae11
    path: packages/mcp/src/protocol/stateless.ts:withStatelessMeta,STATELESS_ERROR_CODES,readStatelessResult
    date: 2026-12-06
  - url: https://github.com/earendil-works/pi
    title: packages/coding-agent/src/extensions/mcp/runtime.ts, the stdio restart and the tool change subscription
    commit: 2989ae11
    path: packages/coding-agent/src/extensions/mcp/runtime.ts:McpServerConnection.open,McpServerConnection.connectOnce,McpServerConnection.watchToolChanges
    date: 2026-12-06
  - url: https://github.com/earendil-works/pi
    title: packages/mcp/src/transports/streamable-http.ts, the HTTP transport on the stateless revision
    commit: 2989ae11
    path: packages/mcp/src/transports/streamable-http.ts:StreamableHttpTransport.send,StreamableHttpTransport.setProtocolVersion
    date: 2026-12-06
  - url: https://github.com/earendil-works/pi
    title: packages/coding-agent/docs/mcp.md, Protocol versions
    commit: 2989ae11
    path: packages/coding-agent/docs/mcp.md:Protocol versions
    date: 2026-12-06
  - url: https://github.com/earendil-works/pi
    title: packages/mcp/README.md, Protocol versions and Extensions
    commit: 2989ae11
    path: packages/mcp/README.md:Protocol versions,Extensions
    date: 2026-12-06
  - url: https://github.com/earendil-works/pi
    title: packages/coding-agent/test/mcp-conformance/README.md, Known failures
    commit: 2989ae11
    path: packages/coding-agent/test/mcp-conformance/README.md:Known failures
    date: 2026-12-06
  - url: https://github.com/earendil-works/pi/commit/981a5ee96
    title: feat(mcp) Mcp 2026 07 28 Support (#12652), released in v1.8.0 on 2026-12-03
    commit: 981a5ee9
    date: 2026-12-06
status: current
lastVerified: 2026-12-06
related:
  - hermes-leads-with-the-legacy-handshake
  - fast-agent-leads-with-the-modern-discover-probe
  - pi-runs-the-official-conformance-suite-in-ci
  - pi-dropped-no-mcp-and-shipped-its-own-client
---

# pi sends initialize first and speaks 2026-07-28 only with a server that rejects it

At `cdf74062` (2026-11-27) pi's conformance README said "2026-07-28 is not covered: it is a stateless protocol pi does not implement". `981a5ee9` added the revision the next day and v1.8.0 shipped it on 2026-12-03.

## The order

`mcp.json` takes `protocol` on a server entry, with two values. `auto` is the default. `"2026-07-28"` skips `initialize`, sends `server/discover` and speaks only the stateless revision. There is no value that restricts a connection to the handshake revisions.

Under `auto`, `McpClient` sends `initialize` at `2025-11-25`. A server that answers with one of the four handshake revisions stays on it, which includes every server that speaks both. The docs give the reason: older servers break on a request they do not know, and Python servers before mcp 1.9.4 stop answering, so pi does not ask a server that answered `initialize` whether it also speaks `2026-07-28`.

`server/discover` follows only a rejection:

- a JSON-RPC error in answer to `initialize`, or an HTTP 400. A code of -32020, -32021 or -32022 marks the server as stateless, and `server/discover` gets the entry's full timeout. Any other error is tried too, with `server/discover` given at most 10 s. That includes errors the client raises itself, such as an `initialize` result that fails validation or an SSE response that ends without an answer.
- an `initialize` result that names `2026-07-28`.

A timeout, a closed connection, a 401 or 403, or any HTTP status other than 400 is not a rejection, and nothing further is sent.

When `server/discover` fails as well, `connect()` throws `McpInitializeRejectedError`. The exception is a server already marked stateless whose `server/discover` then fails without an answer on a live connection: that error is thrown as it is. After an `McpInitializeRejectedError` on a stdio entry with no `protocol` key, the coding agent starts the server once more and connects with `2026-07-28`, given at most 10 s. The source comment says rmcp servers exit after rejecting `initialize`. It does not restart after a `server/discover` timeout.

Hermes makes the same choice of order on a different client ([[hermes-leads-with-the-legacy-handshake]]), with a narrower fallback: -32022 or a missing `initialize` method. On 2026-11-27 Hermes under `auto` did not connect to conformance servers that answer `initialize` with HTTP 400 and -32020. pi's code treats that answer as a stateless rejection, and pi's own baseline has `tools_call` passing at `2026-07-28`.

## What pi does on the stateless revision

- Every request carries the protocol version, `clientInfo`, the client capabilities (`roots: {}` from the coding agent) and `logLevel: info` in `_meta`.
- A `tools/call` or `resources/read` result of type `input_required` is answered from the client's request handlers and the request is sent again, at most 16 times in all. The coding agent has a handler for `roots/list` only, so a server that asks for elicitation or sampling fails the call.
- When the server declares `tools.listChanged`, the coding agent opens a `subscriptions/listen` stream for `toolsListChanged` and reopens it after 1 s, 5 s and 30 s when it ends. If the acknowledgement leaves `toolsListChanged` out, it closes the stream and does not follow changes.
- Over HTTP there is no session, no GET stream and no DELETE on close. Requests carry `Mcp-Method`, `Mcp-Name` and `Mcp-Param-*` headers, and a cancel closes the response stream.
- pi-mcp's `ping()` sends `server/discover`. The coding agent never calls it.

pi-mcp also takes `capabilities.extensions` from its caller and an `onExtensionResult` request option, which answers an extension's own result type such as `upload_required` of `io.modelcontextprotocol/files`. The coding agent passes neither, so pi declares no extension.

## What follows for a support matrix

`protocolVersions` for pi now lists `2026-07-28` and `preferredProtocolVersion` stays `2025-11-25`. A server that answers `initialize` with a handshake revision sees none of pi's stateless behaviour on a default install. A server that rejects it still sees one `initialize` request first, with no `MCP-Protocol-Version` header, no `_meta` and no `Mcp-Method`. The conformance suite charges that request: `request-metadata` and `http-standard-headers` fail on it at `2026-07-28`, and their checks on the requests that follow pass.

## Observed on 1.8.0

The probe ran pi 1.8.0 on 2026-12-06 (`probe/runs/pi@1.8.0/`). On stdio and HTTP, with the default entry, pi sent `initialize` at `2025-11-25` and stayed on the version the server answered with. Against a server that rejects the handshake with -32022, and against one that answers `initialize` with `2026-07-28`, it then sent `server/discover` and continued at `2026-07-28`. With `protocol: "2026-07-28"` it sent `server/discover` first, and sent nothing further when a handshake-only server refused it.

The conformance no-auth set through the probe's bridge (`probe/conformance/README.md`) passed 11 of 15 scored runs on the default entry, failing the elicitation scenario and the same three `2026-07-28` scenarios pi's own baseline lists. In `request-metadata` and `http-standard-headers` every failing check names the `initialize` request. Both scenario servers turned pi to `server/discover`, and the checks on the stateless requests passed. With `protocol: "2026-07-28"` it passed 6 of 8. `http-standard-headers` passes there and `sep-2322-client-request-state` still fails. `request-metadata` passes its five checks and draws one warning, `sep-2575-client-retry-supported-version`, which the suite scores as a failed run: the scenario answered pi's `server/discover` with -32022 and pi sent nothing further.
