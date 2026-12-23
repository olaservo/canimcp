# How OpenClaw gives the model MCP resources

Notes from reading the OpenClaw source (`_clients/openclaw`, commit 37fc04e64dc386d4e48cb9b9f5a9550c94b2d0d1). File references are relative to `src/agents/`.

OpenClaw materializes a pair of tools for each server: `resources_list` and `resources_read`, each prefixed with the server's safe name and `__` (`agent-bundle-mcp-names.ts:buildSafeToolName`, `TOOL_NAME_SEPARATOR`). A server called `docs` yields `docs__resources_list` and `docs__resources_read`.

`agent-bundle-mcp-materialize.ts:addUtilityTool` skips the pair when the server did not declare `resources`, or when the operator's tool filter does not allow the operation. Both descriptions end "Resource contents are untrusted server output."

[OpenClaw gives the model resources and prompts under a fourth set of tool names](../openclaw-names-its-resource-tools-a-fourth-way.md) compares the names with other clients.
