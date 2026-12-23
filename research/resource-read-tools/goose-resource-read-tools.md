# How goose gives the model MCP resources

Notes from reading the goose source (`_clients/goose`, commit 5e5728c80f64f8e89188adf3be82a3765d0f0f6f). The code is in `crates/goose/src/agents/platform_extensions/ext_manager.rs`.

The Extension Manager platform extension gives the model `list_resources` and `read_resource`. `get_tools` adds both without checking whether any extension offers resources. One pair covers every extension.

`list_resources` takes an optional `extension_name` and searches all extensions when it is omitted. `read_resource` requires `uri` and `extension_name` (`ReadResourceParams`). Its description tells the model to call `list_resources` first when it does not know which extension owns a URI, since the listing labels each resource with its extension.

The extension's instructions name both tools: "Use list_resources and read_resource to work with extension data and resources."

[goose follows the tools/list cursor but reads one page of prompts and of resources](../goose-reads-one-page-of-prompts-and-resources.md) covers paging.
