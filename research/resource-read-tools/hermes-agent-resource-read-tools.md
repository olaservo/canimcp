# How Hermes Agent gives the model MCP resources

Notes from reading the Hermes Agent source (`_clients/hermes-agent`, commit 34b850e5dc7134e701c23cf66febac413fe89fe8). File references are relative to `tools/mcp/`.

Hermes registers a pair of tools for each server: `mcp__<server>__list_resources` and `mcp__<server>__read_resource`. The operation names come from `schema.py:_UTILITY_TOOL_SPECS` and the prefix is `MCP_TOOL_NAME_PREFIX`, `mcp__`. `read_resource` takes one argument, `uri`.

`handlers.py:_select_utility_schemas` decides which utility tools a server gets. The resource pair is registered when the server's `initialize` result declared the `resources` capability and the per-server config key `tools.resources` is not turned off. The key defaults to on.

A resource link in a tool result is rendered as its URI with a pointer to that server's `read_resource` tool (`schema.py`). The link is not fetched.

[Hermes gives the model resources and prompts under a fifth set of tool names](../hermes-names-its-resource-tools-a-fifth-way.md) compares the names with other clients.
