# How VS Code gives the model MCP resources

Notes from reading the VS Code source (`_clients/vscode`, commit 1c91914aed890a383db08033967cda600038c34a).

VS Code has no resource tool for the model. `src/vs/workbench/contrib/mcp/common/mcpResourceFilesystem.ts:McpResourceFilesystem` registers a read-only filesystem provider for the `mcp-resource` URI scheme. Reading a file under that scheme calls `resources/read` on the server (`_readFile`). The user adds resources to a chat as context.

Resource links and embedded resources in a tool result are given `mcp-resource` URIs (`mcpLanguageModelToolContribution.ts`, `McpResourceURI.fromServer`).

Copilot's file tools resolve paths with `extensions/copilot/src/platform/prompts/common/promptPathRepresentationService.ts:resolveFilePath`, which parses any string that starts with a URI scheme as a URI. A model that passes an `mcp-resource` URI to `read_file` would reach the provider above. That read was not run.
