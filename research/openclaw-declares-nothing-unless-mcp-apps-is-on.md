---
id: openclaw-declares-nothing-unless-mcp-apps-is-on
title: A default OpenClaw install declares no client capabilities at all
kind: idiosyncrasy
summary: OpenClaw's client capabilities are elicitation and an MCP Apps UI extension, both built behind `mcp.apps.enabled`, which defaults to off. A default install sends an empty capability object. The node host declares elicitation under the same flag and nothing without it.
capabilities:
  - roots
  - sampling
  - elicitation
  - extensions
clients:
  - openclaw
specVersions:
  - 2025-11-25
sources:
  - url: https://github.com/openclaw/openclaw
    title: src/agents/mcp-metadata.ts, buildMcpClientCapabilities
    commit: c40d6968
    path: src/agents/mcp-metadata.ts:MCP_APPS_CLIENT_EXTENSION,MCP_APP_RESOURCE_MIME_TYPE,buildMcpClientCapabilities
    date: 2026-12-18
  - url: https://github.com/openclaw/openclaw
    title: src/agents/agent-bundle-mcp-runtime.ts, mcpAppsEnabled
    commit: 8abd3f3a
    path: src/agents/agent-bundle-mcp-runtime.ts:createServerMcpRuntime
    date: 2026-12-25
  - url: https://github.com/openclaw/openclaw
    title: src/agents/agent-bundle-mcp-runtime.ts, bundle client construction
    commit: 8abd3f3a
    path: src/agents/agent-bundle-mcp-runtime.ts:createServerMcpRuntime
    date: 2026-12-25
  - url: https://github.com/openclaw/openclaw
    title: src/node-host/mcp.ts, node host client construction
    commit: 8abd3f3a
    path: src/node-host/mcp.ts:connectionAdmission
    date: 2026-12-25
  - url: https://github.com/openclaw/openclaw
    title: src/node-host/runtime.ts, elicitationClient passed only when mcp.apps.enabled
    commit: 8abd3f3a
    path: src/node-host/runtime.ts:start
    date: 2026-12-25
  - url: https://github.com/openclaw/openclaw
    title: src/agents/mcp-client-elicitation.runtime.ts, bindMcpClientElicitation
    commit: 8abd3f3a
    path: src/agents/mcp-client-elicitation.runtime.ts:bindMcpClientElicitation
    date: 2026-12-25
  - url: https://github.com/openclaw/openclaw
    title: src/agents/native-mcp-runtime-client.ts, roots, elicitation and sampling handlers for a borrowed capability context
    commit: 8abd3f3a
    path: src/agents/native-mcp-runtime-client.ts:createNativeMcpClientBridge
    date: 2026-12-25
status: stale
lastVerified: 2026-11-26
related:
  - cline-declares-no-client-capabilities
  - opencode-declares-only-roots
---

Stale at c44c610d (2026-11-26): a default install now declares elicitation: { url: {} } and the agent bundle handles elicitation/create for every non-native session. Form elicitation and both extensions are still behind mcp.apps.enabled. The registry's elicitation and MCP Apps rows describe the current behaviour. On main at 68ea6206 (unreleased) a 2026-07-28 session also declares io.modelcontextprotocol/tasks by default.


# A default OpenClaw install declares no client capabilities at all

At `c40d6968` the capability object comes from `src/agents/mcp-metadata.ts:buildMcpClientCapabilities`, which takes the flag and an era:

```ts
export function buildMcpClientCapabilities(
  mcpAppsEnabled: boolean,
  era: "legacy" | "modern" = "legacy",
): ClientCapabilities {
  const appExtensions = mcpAppsEnabled
    ? { [MCP_APPS_CLIENT_EXTENSION]: { mimeTypes: [MCP_APP_RESOURCE_MIME_TYPE] } }
    : undefined;
  if (era === "modern") {
    return appExtensions ? { extensions: appExtensions } : {};
  }
  return appExtensions
    ? {
        elicitation: { form: {}, url: {} },
        extensions: {
          "openai/elicitation": { form: {} },
          ...appExtensions,
        },
      }
    : { elicitation: { url: {} } };
}
```

With the flag off, era `legacy` gives `elicitation: { url: {} }` and era `modern` gives `{}`. `src/agents/mcp-metadata.ts:buildMcpClientProtocol` builds the client options with the default era, and `src/agents/agent-bundle-mcp-runtime.ts:createServerMcpRuntime` passes the `modern` object to the transport as `modernClientCapabilities` when there is no native context.

`MCP_APPS_CLIENT_EXTENSION` is `io.modelcontextprotocol/ui` and the mime type is `text/html;profile=mcp-app` (`src/agents/mcp-metadata.ts:MCP_APPS_CLIENT_EXTENSION,MCP_APP_RESOURCE_MIME_TYPE`). The flag behind it is `mcp.apps.enabled === true`, read once per runtime in `src/agents/agent-bundle-mcp-runtime.ts:createServerMcpRuntime`, so a server sees the extension only when an operator has turned MCP Apps on in config. Since the August read the same flag also turns on elicitation: form and URL modes, plus an `openai/elicitation` extension.

The node host is a second MCP client surface and does not use this function. Its `new Client(...)` passes `jsonSchemaValidator` and a `listChanged` hook, and a `capabilities` key only when `mcp.apps.enabled` is true. With the flag on it declares `elicitation: { form: {}, url: {} }` and forwards each request to the Gateway. With the flag off it declares nothing.

Neither surface implements roots or sampling for a configured server. Elicitation is implemented on both, behind the flag: `bindMcpClientElicitation` registers `elicitation/create` and `openai/elicitation/create` handlers, and it is called only when `mcp.apps.enabled` is true. `native-mcp-runtime-client.ts` also registers `roots/list`, `elicitation/create` and `sampling/createMessage` handlers for a capability context supplied by a caller, added on 2026-10-19 as preparation. At `3e7c305f` nothing outside tests and one perf script acquires that view, so no server sees those declarations. As with Cline, the empty declaration is accurate rather than an oversight.

This is the second client entry where the recorded default differs from what the client can be configured to send, and the reason to ask what a default install declares rather than what the code can produce.
