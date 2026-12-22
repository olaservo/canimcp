# How deepagents gives the model MCP resources

Notes from reading the deepagents source (`_clients/deepagents`, commit 5071b938ab28043e96f392651303a80a540f760f).

deepagents has no resource tool for the model. A search of `libs/` for `read_resource`, `list_resources`, `resources/read`, `get_resources`, `load_mcp_resources` and `ReadResource` finds nothing.

deepagents-code (`libs/code`) connects to MCP servers and loads their tools (`deepagents_code/mcp_tools.py`). In its MCP files the word "resource" refers to OAuth protected resource metadata and to closing connections.

The agent's file tools route by path prefix to backends (`libs/deepagents/deepagents/backends/composite.py`). The backends in that folder are local files, a shell, a sandbox, agent state, a store, LangSmith and Context Hub. None is an MCP server.
