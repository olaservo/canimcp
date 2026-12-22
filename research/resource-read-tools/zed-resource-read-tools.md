# How Zed gives the model MCP resources

Notes from reading the Zed source (`_clients/zed`, commit f8d55a03a6e2e625a8e26b69aee45035e07a6e0f).

Zed has no resource tool for the model. `crates/context_server/src/types.rs` defines the `resources/list` and `resources/read` request types (`ResourcesList`, `ResourcesRead`). A search of `crates/` finds `ResourcesRead` in that file only, so nothing sends the request.

Resource content in a tool result is dropped. `crates/agent/src/tools/context_server_registry.rs` logs "Ignoring resource content from tool response" and continues.
