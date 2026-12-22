# How opencode gives the model MCP resources

Notes from reading the opencode source (`_clients/opencode`, commit 626ef411be6c1dd01c5a10c94b52a9364207f3cb). The code is in `packages/core/src/tool/plugin/mcp-resource.ts`.

The `opencode.tools.mcp-resources` plugin adds two tools: `list_mcp_resources` and `read_mcp_resource`. There is no separate template tool. The list tool returns `resources` and `templates` together. Nothing in this file gates the tools on a server declaring resources.

`list_mcp_resources` takes an optional `server`. Its description tells the model to use it "when the user refers to something that is not a local file, such as a URI with a custom scheme". Entries whose URI starts with `ui://` are left out of both lists.

`read_mcp_resource` takes `server` and `uri`. Its description starts "Read one MCP resource by server and URI. Not for local files." It goes on to say oversized output is truncated and the full content is saved to a file the model can read, and that images and PDFs are shown directly. A URI that addresses a file of a virtual skill is refused with a message pointing at the `read` tool.

Both tools ask for permission, under the actions `opencode_list_mcp_resources` and `opencode_read_mcp_resource`. A read is saved per server as `<server>:*`.
