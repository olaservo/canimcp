# How Codex gives the model MCP resources

Notes from reading the Codex source (`_clients/codex`, commit dbce6dd1268cd8011f2beddd7da1c0d862a609a1). File references are relative to `codex-rs/core/src/tools/`.

Codex registers three tools: `list_mcp_resources`, `list_mcp_resource_templates` and `read_mcp_resource`. The names are constants in `handlers/mcp_resource_spec.rs`. One set covers every server, and the model names the server in an argument.

`spec_plan.rs:add_mcp_resource_tools` registers them when at least one MCP server is configured (`context.mcp.has_servers()`), or when the tool mode is code mode only. It does not check whether a server declared the `resources` capability.

`read_mcp_resource` takes `server` and `uri` (`handlers/mcp_resource_spec.rs:create_read_mcp_resource_tool`). Its description is "Read a specific resource from an MCP server given the server name and resource URI." The two list tools take an opaque `cursor` from a previous call.

The tools are normally exposed directly. When the model lists deferred MCP resource tools among its `experimental_supported_tools`, and no MCP tool already uses that namespace, they are placed in a separate namespace and exposed through tool search.
