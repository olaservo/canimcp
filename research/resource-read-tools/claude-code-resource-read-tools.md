# How Claude Code gives the model MCP resources

Claude Code is closed source, so this note is an observation and not a source read. In a session on Claude Code 2.1.355 on 2026-12-22, the model's tool list held `ListMcpResourcesTool`, `ReadMcpResourceTool` and `ReadMcpResourceDirTool`. One set covers every connected server.

`ListMcpResourcesTool` takes an optional `server` and returns resources from all servers when it is omitted. Each resource carries a `server` field. `ReadMcpResourceTool` requires `server` and `uri`.

`ReadMcpResourceDirTool` requires `server` and `uri`. Its description says it lists "the direct children of a directory resource on an MCP server (`resources/directory/read`)", that the listing is not recursive, and that it is "only usable against a server that has declared support for directory listing".

The tools were listed as deferred, so their schemas were not in context until fetched by name. The condition under which they are registered was not observed. No tool was called.
