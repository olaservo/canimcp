# Resource read tools, read from source

Whether an agent client gives the model a tool that reads an MCP resource, and what that tool is called. The MCP specification defines `resources/read` and leaves it to the client to decide who calls it.

| Client | What the model gets | Tool names |
| :-- | :-- | :-- |
| Codex | Shared tools with a `server` argument | `list_mcp_resources`, `list_mcp_resource_templates`, `read_mcp_resource` |
| Kilo Code | Shared tools with a `server` argument | `list_mcp_resources`, `list_mcp_resource_templates`, `read_mcp_resource` |
| opencode | Shared tools with a `server` argument | `list_mcp_resources`, `read_mcp_resource` |
| pi | Shared tools with a `server` argument | `list_mcp_resources`, `list_mcp_resource_templates`, `read_mcp_resource` |
| goose | Shared tools with an `extension_name` argument | `list_resources`, `read_resource` |
| Claude Code | Shared tools with a `server` argument | `ListMcpResourcesTool`, `ReadMcpResourceTool`, `ReadMcpResourceDirTool` |
| Hermes Agent | One pair of tools per server | `mcp__<server>__list_resources`, `mcp__<server>__read_resource` |
| OpenClaw | One pair of tools per server | `<server>__resources_list`, `<server>__resources_read` |
| fast-agent | One tool, off by default | `get_resource` |
| VS Code | No tool. Resources are mounted as a read-only filesystem | |
| Cline | No tool | |
| Zed | No tool | |
| deepagents | No tool | |

The sample is thirteen clients. Twelve were read from source at the commits in `sources.json`. Claude Code is closed source and was observed in one session's tool list. No client was run against a server for these notes, and they are separate from the probe's records.
