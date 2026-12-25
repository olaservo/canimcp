# How warp handles MCP tool results

Notes from reading the Warp source (`_clients/warp`, at commit dff4ea8e19162c5d5cbe8cadefa9ff623582d67f (dff4ea8e), read on 2026-12-25). The repository has no release tag after `v0.2026.06.09.19.54.dev_00` and no changelog file, so the build this commit ships in was not identified. File references are relative to the repository root.

Warp's client does not build the model request. It converts each tool result into a protobuf message (`warp_multi_agent_api`, from `warpdotdev/warp-proto-apis`, pinned in the root `Cargo.toml`) and sends it to Warp's server, which is not in this repository. Everything below says what the client sends to that server. What the server puts in front of the model was not read.

## Entry: results enter through rmcp; structuredContent survives parsing

Warp uses the official Rust SDK. The workspace `Cargo.toml` declares `rmcp = "3.5"` and `Cargo.lock` resolves 3.9.0. The SDK was read at the `rmcp-v3.9.0` tag of `modelcontextprotocol/rust-sdk`. `CallToolResult` in `crates/rmcp/src/model.rs` has `content: Vec<ContentBlock>`, `structured_content: Option<Value>`, `is_error: Option<bool>`, `meta` and `result_type`. Its hand-written `Deserialize` defaults `content` to an empty list when the key is missing, keeps an explicit `"structuredContent": null` as `Some(Value::Null)`, and fails when none of `content`, `structuredContent` and `isError` is present. `ContentBlock` in `crates/rmcp/src/model/content.rs` has `Text`, `Image`, `Audio`, `Resource` and `ResourceLink` variants and no catch-all.

`CallMCPToolExecutor::execute` in `app/src/ai/blocklist/action_model/execute/call_mcp_tool.rs` sends `tools/call` through the reconnecting peer and passes the outcome to `handle_call_tool_result` in the same file. A result without `isError: true` becomes `CallMCPToolResult::Success { result }`, which holds the whole rmcp `CallToolResult` (`crates/ai/src/agent/action_result/mod.rs`). An `isError: true` result and a transport or JSON-RPC error both become `CallMCPToolResult::Error(String)`.

## Model path: content items, then structuredContent as one more text item

`convert_mcp_tool_call_result` in `crates/ai/src/agent/action_result/convert.rs` builds the message for Warp's server. It walks `content` in order. A `Text` block becomes a text item, an `Image` block becomes an image item with its data and MIME type, and a `Resource` block goes through `convert_mcp_resource_content`, which keeps the URI, the MIME type and the text or blob. `Audio` and `ResourceLink` blocks are logged with `log::warn!` and dropped. After the content items it appends `structuredContent`, when present, as one more text item whose text is `content.to_string()`, the compact JSON.

When both fields are present, the server receives the content items followed by the JSON text. When the text mirrors `structuredContent` exactly, the server receives the payload twice, because nothing compares the two. When the text differs, both are sent. With `content: []` and `structuredContent`, the server receives the JSON text alone. No step removes a duplicate. With an empty `content` and no `structuredContent` the list of items is empty, and the client substitutes no placeholder. Non-text blocks do not change which field is sent: the images and embedded resources stay, and the JSON text still follows them.

No file under `app/src/ai/mcp`, `crates/mcp/src`, `app/src/ai/agent/api` or `crates/ai/src/agent` reads `annotations` or `audience` (a grep for both returns no MCP hit), so a text block annotated `audience: ["user"]` is sent like any other. `result.meta` is not read on this path.

## outputSchema: not read, not sent

`convert_mcp_tool` in `app/src/ai/agent/api/convert_to.rs` sends each tool to the server as `name`, `description` and `input_schema`. A grep for `output_schema` across `app/src`, `crates/ai/src` and `crates/mcp/src` returns no hit, so the client does not validate `structuredContent` against the schema and the schema is not sent with the tool. With no validation step there is no failure text.

## Other paths: display, hooks, the headless CLI

There is no code mode or script route for MCP tools, and a grep for `resourceUri` and `visibility` in the MCP and agent API directories finds no MCP Apps code.

The app shows a result through `mcp_result_to_renderable` in `app/src/ai/blocklist/inline_action/requested_command.rs`. It shows `structuredContent` as a JSON tree when present. Otherwise it joins the text blocks, parses them as JSON when they parse, and shows the raw text when they do not. The fallback view prints the whole `CallToolResult` as pretty JSON.

Hooks see the result and cannot change it. `encode_after_mcp_execution` in `crates/ai/src/hooks/adapters/cursor/encode/mod.rs` gives an `afterMCPExecution` hook the whole serialized `CallToolResult` as the string `result_json`, or `{"error": message}` for a failed call. `observe_terminal_result` in `app/src/ai/blocklist/hooks/tool_result.rs` dispatches detached and does not hold the result. A `postToolUse` hook's `updated_mcp_tool_output` is decoded into `replacement_result`, and `unhonorable_channels` in `crates/ai/src/hooks/dispatch.rs` lists that effect as one the boundary cannot honor. When the hook runtime is active was not traced.

The headless driver in `app/src/ai/agent_sdk/driver/output.rs` prints one line per content block in text mode and does not print `structuredContent`. In JSON mode it serializes the whole `CallToolResult`.

No `_meta` key, per-server setting or schema changes which field is sent.

## Upstream history: structuredContent added to the model path on 2026-12-15

The append in `convert_mcp_tool_call_result` comes from [warpdotdev/warp#17205](https://github.com/warpdotdev/warp/pull/17205), "Preserve structured content in native MCP tool results", commit c9545fcc4, 2026-12-15. Warp's [published changelog](https://releases.warp.dev/channel_versions.json) lists it under stable v0.2026.12.16.08.18. Its description says native agents dropped `structuredContent`, "so they could miss record IDs needed for follow-up calls", and that the fix "appends the JSON as an existing `Text` result". It names a follow-up: a dedicated `structuredContent` protobuf field, "so it stays distinct from text until model rendering". The code carries a matching `TODO`. Before that commit a successful result's `structuredContent` reached the display path only. The error branch in `handle_call_tool_result` is older; its origin was not traced past the file's history in the clone, which starts at the initial public release on 2026-04-28. No GitHub search was run.

## Quirks

Error text comes from `structuredContent` first. For an `isError: true` result, `handle_call_tool_result` uses `structuredContent` serialized as compact JSON as the error message. It uses the text blocks joined with newlines only when `structuredContent` is absent, and `MCP tool call returned an error.` when that text is empty. So an error result that carries both fields loses its text. Non-text blocks in an error result are logged and dropped. The server receives the message as an error result, not as a success.

An explicit `"structuredContent": null` is kept by rmcp as a JSON null, so a successful result gains a text item `null`, and an error result's message is `null`.

Results restored from a saved conversation (`app/src/ai/agent/api/convert_conversation.rs`) are rebuilt from the stored items as content blocks, so the JSON text item comes back as a text block and `structured_content` is unset.
