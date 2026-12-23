# How Cline gives the model MCP resources

Notes from reading the Cline source (`_clients/cline`, commit 9989d14323e87ca176c90916100e9437751b9129).

Cline has no resource tool for the model. `access_mcp_resource` remains as an enum value in `apps/vscode/src/shared/tools.ts` and as a message type the chat view can render, with no tool definition behind it.

`McpHub.readResource` in `apps/vscode/src/services/mcp/McpHub.ts` sends `resources/read`. Its callers lead to the MCP Apps runtime. `sdk/packages/core/src/extensions/mcp/session-apps.ts:readResource` rejects any URI that is not `ui://` with "MCP Apps can only read ui:// resources".

[Cline lists resources and prompts into a UI tab and gives the model no way to fetch either](../cline-lists-resources-and-prompts-but-never-reads-them.md) covers the listing side.
