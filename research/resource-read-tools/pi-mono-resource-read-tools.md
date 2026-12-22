# How pi gives the model MCP resources

Notes from reading the pi source (`_clients/pi-mono`, commit 7fd9cc8f0d1ce931ea27331793d38c812ed16497). File references are relative to `packages/coding-agent/src/`.

pi defines `list_mcp_resources`, `list_mcp_resource_templates` and `read_mcp_resource` (`core/mcp-servers.ts`). The header of `extensions/mcp/resources.ts` says the names were chosen to match Codex and opencode, "so models trained on those tools use them unchanged".

The two list tools take an optional `server` and a `cursor`. With a `server`, one page is listed and `cursor` continues it. Without one, every page of every server is listed. `read_mcp_resource` requires `server` and `uri`. The definitions are built in `extensions/mcp/resources.ts:createMcpResourceToolDefinitions`.

The same header says MCP App resources (`ui://` URIs and `profile=mcp-app` HTML) and icons are left out of listings, that read resources become text and images for the model, and that binary resources are saved to temp files.

A server's default exposure is `codemode` (`core/mcp-servers.ts:getMcpToolExposure`). In that mode the model reaches MCP tools from scripts it writes. The other exposures are `deferred`, `direct` and `hidden`. [pi does not declare MCP tools to the model by default](../pi-keeps-mcp-tools-out-of-the-models-tool-list.md) covers the exposure modes.
