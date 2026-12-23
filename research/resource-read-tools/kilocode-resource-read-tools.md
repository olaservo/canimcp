# How Kilo Code gives the model MCP resources

Notes from reading the Kilo Code source (`_clients/kilocode`, commit ad34562c6cbb2d7e9e646ee54696f44ee7cc8273). The code is in `packages/opencode/src/session/tools.ts`, in Kilo's copy of an older opencode tree.

Kilo Code defines the same three tool names as Codex in `MCP_RESOURCE_TOOLS`: `list_mcp_resources`, `list_mcp_resource_templates` and `read_mcp_resource`. One set covers every server.

The tools are added when two conditions hold. The session is not network restricted (`SandboxPolicy.networkRestricted`), and at least one connected server declared the `resources` capability (`hasMcpResourceServer`). With no such server the model gets none of the three.

`list_mcp_resources` takes an optional `server` and lists every connected resource server when it is omitted. `read_mcp_resource` requires `server` and `uri`. A binary resource over 10 MiB (`MAX_MCP_RESOURCE_BLOB_BYTES`) is replaced by a one-line notice that names its URI, type and size.

The same three names are in the permission table in `packages/opencode/src/permission/index.ts`, each mapped to `read`.
