# Imported client refresh history

## 2026-12-25 — notes and registry

- Which field reaches the model by default did not change in any client, so no summary cell changed.
- eve: since 1.26.0 the default harness limits the text of a tool result to 48,000 UTF-8 bytes (100,000 on main), so a JSON value over the limit reaches the model as truncated text (#8253). Since 1.22.0 `executeTool` calls the SDK's `client.callTool` and the SDK changes are a pnpm patch. The note keeps its 4075e91 pin and lists what moved by 979f6252.
- crewAI: on main and not in 1.15.54 the native and `https://` paths use crewAI's own MCP client in place of the Python SDK, with no `outputSchema` validation. The note keeps its a991e3c pin and has a paragraph about main.
- codex: `mcp_direct_call_mixed_output` and MCP tasks are in stable rust-v0.180.0. From rust-v0.181.0-alpha.2 an oversized result keeps its `resource_link` blocks after the preview. `apps_resource_links` (off by default, on main) appends them for `codex_apps` results.
- goose: on main an ACP agent gets its own step list (#14351). The provider path is unchanged.
- hermes-agent: the raw result is parsed uncut since v1.1.0, and JSON is never cut at that step.
- fast-agent: truncation leaves media `ResourceLink` blocks out of the budget, and more catalog models have PTC on.
- fx: the note now records the "Saved images" line that starts a result with images in a saved session. v0.0.20 already had it.
- opencode: the env-secret plugin is gone, so nothing scrubs secrets from tool results.
- deepagents: on main, Talon's deferred tools moved to LangChain's `ToolSearchMiddleware` (#8864).
- pi: the p4 app is now `apps/roam`. warp: the `structuredContent` change (#17205) is in stable v0.2026.12.16.08.18.
- Commit pins moved with no change to the result path: adk-python, agent-framework, kilocode, mastra, strands, vscode, zed. cline was already at upstream HEAD. LibreChat was not read in this refresh.

## 2026-12-16 — notes and registry

- codex: the under-development, off-by-default feature `mcp_direct_call_mixed_output` (#68392) makes `as_function_call_output_payload` in `protocol/src/models.rs` send the serialized `structuredContent` first and then the `content` blocks, skipping a successful result's bare text block that equals the JSON (`is_json_fallback`). The default still replaces `content` with `structuredContent`. 2026-07-28 tool calls can return a task, polled through `tasks/get` in `rmcp-client/src/tool_task.rs` (#68372). rmcp moves to 3.14.0, with no change in what the `CallToolResult` deserializer accepts. The clients.json `content` row and the summary's "Who can change the answer" table gain the flag.
- opencode: for an `isError` result, `McpTool` in `packages/core/src/tool/mcp.ts` builds the error text from `JSON.stringify(structuredContent)` on the Code Mode route, and on the direct path when the result has no text (#71425). The clients.json `structuredContent` row is updated.
- adk-python: with the experimental, off-by-default feature `TOOL_OUTPUT_SCHEMA_IN_DESCRIPTION`, the Anthropic and Apigee adapters render `outputSchema` into the tool description (a646e88, 9c47fbb); LiteLLM's rendering moved to `utils/_schema_utils.py` and stays inside the MCP description fence. The clients.json `outputSchema` row is updated.
- deepagents: Talon's `DeferredMCPMiddleware` offers `list_mcp_tools`, `describe_mcp_tools` and `call_mcp_tool` and is on for any catalog; valid `call_mcp_tool` calls are rewritten to the real tool, so results take the same content/artifact split (#8521). Routing is unchanged.
- fast-agent: PTC sends a `<fastagent:tool-changes>` block with updated stubs when a tool's definition, `outputSchema` included, changes (#1172); the `exec_sandbox` result is a `SandboxResult` that serializes like a `CallToolResult` (#1173). Routing is unchanged.
- pi: the scope paragraph mentions the p4 app's MCP code-mode tools (`apps/p4/plugins/mcp/code-mode-tools.ts`), not read further. goose: 1.64.0.
- Commit pins bumped with no behavioral changes: agent-framework, crewAI, eve, fx, goose, hermes-agent, kilocode, LibreChat, mastra, pi, strands, vscode, zed. cline was already at upstream HEAD.

## 2026-12-15 — later heads, notes only

- goose: since #13624 (on main after 1.63.0), `emit_post_tool_use` in `goose/src/agents/state_machine/tool_hooks.rs` hands `PostToolUse` hooks, and `PostToolUseFailure` hooks when the tool returned a result, the whole serialized `CallToolResult` as `tool_output` (`content`, `structuredContent`, `isError`, `_meta`), and `PostToolUseFailure` an `error` string (the call's error message, or the joined text of an `isError` result). Hooks still run after the result is recorded and cannot change what the model gets. Routing is unchanged.
- opencode: with the experimental `session_asset` flag (on in local and dev builds, off in releases), `packages/core/src/session/asset.ts` indexes the `file` items of completed tool results, including MCP images and PDFs and files flattened onto `execute`, for `GET /api/experimental/session/:sessionID/asset` (#69730). Routing is unchanged.
- pi: the `audience` grep also finds a column name in `chord/test/store/read-plan.test.ts` (present before this range); no code reads `audience`. pi-mcp gains OAuth `fetch` options and stays at 1.10.0.
- Commit pins bumped with no behavioral changes: adk-python, agent-framework, codex, crewAI, deepagents, eve, fx, hermes-agent, kilocode (v7.9.0), mastra, vscode, zed. cline, fast-agent, LibreChat and strands were already at upstream HEAD.

## 2026-12-15 — notes and registry

- eve: `normalizeToolModelOutput` in `execution/tool-port/tool-model-output.ts` replaces the zod `toolModelOutputSchema` with the same rules; `capToolResults` became `capToolResult` through `mapToolResults`, and `moveToolResultFilesToUserMessages` moved to `execution/model-port/call/request.ts`. A harness with `extends: false` gets `standaloneCatalogLayer`, with no `eve__search` or `eve__tool` (#7750); the opt-in `referenceCompaction()` writes compacted transcripts with each tool output cut at 100,000 characters (#7261). Lockfile: `@ai-sdk/mcp` 2.0.114, `ai` 7.1.4. Which field reaches the model is unchanged. Separately, the clients.json `outputSchema` row said "Never validated"; it now says calls from `workflow({ mode: "execute", tools: true })` programs are validated (`programOutput` in `execution/code-mode/program-step.ts`), as the note already recorded.
- fx: hooks load only from the profile's `hooks.json` and the workspace's `.fx/hooks.json`; Claude Code settings files are no longer read (#6411). The ACP preview strips terminal escapes before its 200-byte cut. The result path is unchanged.
- mastra: `MessageList` passes a stored `providerMetadata.mastra.modelOutput` through `repairStoredToolModelOutput` before replay (#33219); tagged outputs, which cover everything the MCP mapper stores, are used unchanged. Routing is unchanged.
- opencode: the Code Mode `execute` tool erases type-only TypeScript syntax instead of rejecting it (#70955). Routing is unchanged.
- deepagents: deepagents-code declares placeholder tools for Anthropic models when earlier messages reference tools no longer offered (#8476). Tool results are unchanged.
- fast-agent: the `exec_sandbox` status text gains a `Media: N staged for next turn` line when a script calls the built-in `attach_media` (#1164). MCP result handling is unchanged.
- Commit pins bumped with no behavioral changes: adk-python, agent-framework, codex, crewAI, goose, hermes-agent, kilocode, LibreChat, pi, strands, vscode, zed. cline was already at upstream HEAD.

## 2026-12-13 — notes and registry

- fx: since #5853 and #5942 (on main, not in v0.0.20), every MCP result is kept when the session saves, and an envelope over 16 KiB (or a lower `max_tool_result_bytes`) reaches the model as a head-and-tail preview (`previewHeadTailText` in `src/core/session/result_store.zig`), with a handle when saved and without one under `--no-save`; `resultBytes` asks for 8 MiB in every run. A long text mirror no longer hides the end of `structuredContent`. The clients.json result and `structuredContent` rows and the summary's size cell are updated. Which fields reach the model is unchanged.
- opencode: `packages/session-ui` (with `mcpAppToolResult`) and `packages/app` were removed in 29e0256e; the core still records `metadata.mcpApp` and serves the experimental app resource and call endpoints, but no code in the tree hands a result to a view. The summary's MCP Apps cells now list opencode as dormant. Routing to the model is unchanged.
- deepagents: deepagents-code caches each server's tool list and declares stand-in tools for a server that fails to load (#8368), whose calls raise without a server result; the `js_eval` allowlist accepts `mcp:<server>` selectors for read-only tools (#8317). Routing is unchanged.
- LibreChat: `@librechat/agents` 4.2.29; the suffix-free `environment` error text applies only to workspace errors, and the new PreToolUse gate on programmatic calls sees inputs only. Routing is unchanged.
- Commit pins bumped with no behavioral changes: adk-python, cline, codex, eve, fast-agent, hermes-agent, kilocode, mastra, pi, vscode, zed. agent-framework, crewAI, goose and strands were already at upstream HEAD.

## 2026-12-12 — notes and registry

- agent-framework: under `structured_first` (and `structured_only`), a non-error result carrying a `url_citation` in `structuredContent.annotations` or a block's `_meta.annotations` goes through `_project_mcp_url_citations` in `python/packages/core/agent_framework/_mcp.py` (#10392): with any non-empty text item the model gets every `content` item followed by the JSON block, otherwise the JSON block alone, with the citations attached. The clients.json result, `structuredContent`, `content` and `media` rows now carry the exception.
- adk-python: `McpTool`, `McpToolset` and `McpToolsetConfig` gain `include_output_schema`; with the default `None` an `outputSchema` whose compact JSON exceeds 16,384 characters is no longer sent as `response_json_schema` or rendered into the LiteLLM description, `True` always sends it and `False` never does. The clients.json `outputSchema` row is updated. Result routing is unchanged.
- opencode: since #68798 the Code Mode catalog (`packages/core/src/codemode/catalog.ts` `build`) lists each MCP server namespace with no tool count; the clients.json result row and its `catalog.ts` citation are updated. Result routing is unchanged.
- fx: the clients.json result row now records the #2830 text-copy drop that the note already described. `PostToolUse` and `PostToolUseFailure` hooks for an MCP tool also get `mcp_permission_name`; routing is unchanged.
- codex: rmcp 3.12.1; `complete_tool_result` in `rmcp-client/src/request_input.rs` turns a successful reply without `content` into `content: []` keeping `_meta`, so an empty `{}` result reaches the model as the `Wall time` header alone instead of an `Unexpected response type` error. Which field reaches the model is unchanged.
- deepagents: langchain-quickjs 0.4.2's `render_result` sends a `js_eval` final value that is an image object, or an array of only images and strings, to the model as image blocks; langchain 1.6.0 and langchain-core 1.9.4, with `langchain/mcp/` unchanged.
- strands: image and embedded-blob MIME types are matched on the bare, lowercased media type (`_media_type` in `tools/mcp/mcp_client.py`), so `image/PNG` no longer fails the call; which field reaches the model is unchanged.
- goose: for MCP App results, ACP forwards the server's result `_meta` to the desktop view (#14150); tools with Unicode Tag characters in a name or schema are dropped at discovery (#14059); a stdio server that closes during discovery is restarted on 2025-11-25 (#13956). Model routing is unchanged.
- fast-agent: `gpt-6.3-astra` joins the PTC-default models (not on the OpenAI Chat Completions provider), and PTC stubs added after the first `exec_sandbox` description are announced in a `<fastagent:tool-definitions>` block. Routing is unchanged.
- Paths and names only: eve `definitions/catalog.ts` → `compiler/stack/catalog.ts`; pi-mcp 1.10.0 and `codemode/src/names.ts`; vscode 1.152.0, Copilot Chat 0.80.0.
- Commit pins bumped with no behavioral changes: crewAI, LibreChat, mastra, zed, kilocode, cline, hermes-agent. The clients page is unchanged; its pin bumps go in with the page rework.

## 2026-12-10 — notes only

- opencode: a Code Mode script can call a direct tool outside its catalog when the same request offers it, and gets its `structuredContent` as for catalog tools; an opt-in `env_secrets` flag (off in every build) scrubs stored secret values from `content` text blocks, `output` and `metadata` after execution.
- strands: the OpenAI Chat model's `_split_tool_message_media` moves PDF documents as well as images out of the tool message into the following user message; which field reaches the model is unchanged.
- deepagents: deepagents-code's `js_eval` cuts a returned result at 40,000 characters (`INTERPRETER_MAX_RESULT_CHARS_DEFAULT`).
- fast-agent: programmatic tool calling is on by default for `qwen/qwen4-35b-a3b` and `qwen/qwen4-35b-a3b-fp8`.
- Paths and names only: eve `connections/runtime/`, `instrumentation/tracing/`, `hosts/workflow/` and `definitions/authoring/` moves and its `research/` listing; goose 1.63.0; zed 1.34.0; LibreChat `@librechat/agents` 4.2.27; pi-mcp 1.9.0.
- Commit pins bumped with no behavioral changes: crewAI, kilocode, codex, mastra, vscode, adk-python, agent-framework, cline, hermes-agent, fx, sentry-mcp, github-mcp-server, playwright-mcp, serena. The clients page is unchanged; its pin bumps go in with the page rework.

## 2026-12-09 — notes only

- opencode: an experimental `mcp_apps` flag (on in local and dev builds, off in releases) hides tools whose `_meta.ui.visibility` leaves out `"model"`. For a tool with a `ui://` view, it keeps `structuredContent`, the server's blocks and `_meta` in `metadata.mcpApp` for the view, never for the model. The clients page's opencode row is now incomplete; it goes in with the page rework.
- deepagents: langchain 1.5.3 turns an `MCPError` or transport failure during a call into a `status="error"` `ToolMessage` (`_MCPToolError`). An error result with no `content` reaches the model as "MCP tool '…' failed with JSON-RPC error -32602.", and an `outputSchema` mismatch still raises with no `ToolMessage`.
- strands: the opt-in `programmatic_tool_caller` vended tool gives model-written code a called tool's `structuredContent` when present; the model sees only what the code prints.
- pi: an MCP tool with `direct` exposure is demoted to `codemode`, and `tool_search` skips it, when its input schema would make provider requests fail; which field reaches the model is unchanged.
- Paths and names only: eve hydration call site in `execution/model-port/call/run.ts` and its `research/` listing.
- Commit pins bumped with no behavioral changes: crewAI, goose, zed, kilocode, codex, fast-agent, mastra, vscode, adk-python, agent-framework, cline, hermes-agent, fx, typescript-sdk, sentry-mcp. The clients page is unchanged; its pin bumps go in with the page rework.

## 2026-12-08 — notes only

- hermes-agent: each MCP session's `validate_tool_result` is replaced by a lenient check (`tools/mcp/structured_output.py`), so a tool with a cached `outputSchema` whose `structuredContent` is missing or does not conform is logged and its result rendered as a success instead of a `tool_error` and a circuit-breaker strike; tools without a cached schema and the computer-use client keep the SDK's check.
- adk-python: `McpToolset.get_tools` pages through `tools/list` with `_list_all_tools` (up to 100 pages); which field reaches the model is unchanged.
- Paths and names only: deepagents langchain-core 1.9.2; vscode 1.151.0, Copilot Chat 0.79.0, `@modelcontextprotocol/sdk` 1.32.2; fx `fx mcp call` files under `src/core/tool_bridge/`; opencode `audience` grep (artifact-provider `audiences`) and `boundMedia` learned caps; eve `research/` listing.
- Commit pins bumped with no behavioral changes: strands, crewAI, goose, zed, kilocode, codex, mastra, agent-framework, cline, pi, typescript-sdk, blender-mcp, sentry-mcp, playwright-mcp. The clients page is unchanged; its pin bumps go in with the page rework.

## 2026-12-07 — notes only

- Paths and names only: deepagents langchain-core 1.9.1; mastra Studio's Knowledge pin audience badge in `knowledge-card.tsx`.
- Commit pins bumped with no behavioral changes: strands, crewAI, zed, kilocode, codex, fast-agent, vscode, adk-python, agent-framework, hermes-agent, opencode, pi, fx, eve, sentry-mcp. The clients page is unchanged; its pin bumps go in with the page rework.

## 2026-12-06 — notes only

- fx: `fx mcp call` returns the data whole or not at all against its 16 MiB cap; an over-cap `structuredContent` falls back to the server's text items when those fit, and otherwise the call fails with `tooLargeText` and exits 7 (`chosenForm`/`writeForm` replace `writeChosenData`). The model path is unchanged.
- Paths and names only: opencode `boundMedia` (drops the oldest images, audio and video past their byte targets).
- Commit pins bumped with no behavioral changes: deepagents, zed, kilocode, codex, mastra, vscode, hermes-agent, pi, eve, sentry-mcp. The clients page is unchanged; its pin bumps go in with the page rework.

## 2026-12-05 — notes only

- codex: two features that are off by default, `code_mode_mcp_result_dedup` and `connector_tool_result_passthrough`. With dedup on, a code-mode script's `text()` print leaves out `content` when its single text block is JSON-equivalent to `structuredContent`. With passthrough on, eligible ChatGPT Apps results get a `{content, structuredContent}` copy in the request's `executed_tool_calls` metadata. Neither changes `function_call_output`.
- fast-agent: an MCP Tasks client for 2026-07-28. A completed task's result is validated against `outputSchema` and returned as the `tools/call` result. A detached background task reaches the model as a user message built from its text blocks, falling back to `structuredContent` only when there are none.
- vscode: the MCP Gateway is gone. Agent hosts receive forwarded server configurations and connect to the servers themselves. The clients page's VS Code row ("The gateway republishes results…") is now wrong; it goes in with the page rework.
- fx: user command hooks run `PostToolUse` on every tool result, get the model text (for MCP, the whole envelope), and can replace it.
- Paths and names only: hermes-agent session setup in `tools/mcp/connection.py`; eve `harness/` files moved under `execution/`; deepagents langchain-core 1.9.0; goose 1.62.0.
- Commit pins bumped with no behavioral changes: strands, crewAI, zed, kilocode, mastra, adk-python, agent-framework, opencode, pi, sentry-mcp, github-mcp-server. The clients page is unchanged; its pin bumps go in with the page rework.

## 2026-12-04 — notes only

- LibreChat: `formatToolContent` falls back to `structuredContent` as pretty-printed JSON when `content` yields no text (LibreChat-AI/LibreChat#19385), so the model no longer gets `(No response)` for a non-empty object; `@librechat/agents` 4.2.22 adds `vertexai` to the recognized providers and an unrecognized provider can opt in through the endpoint's `supportedMimeTypes`. The clients page's LibreChat row and group are now wrong; they go in with the page rework.
- hermes-agent: `auto` protocol mode tries `server/discover` (2026-07-28) first and falls back to `initialize`; the MCP client modules are now `connection.py`, `models.py`, `schema.py` and `handlers.py`.
- opencode: MCP tools annotated `readOnlyHint` or `idempotentHint` are marked `{ idempotent: true }` for Code Mode; which field reaches the model is unchanged.
- vscode: the `run_program` setting is `chat.copilot.programmaticToolCalling.enabled` (default off).
- Paths and names only: codex `call_tool_with_admission`; mastra `getOutputValidator` with `DefaultJsonSchemaValidator` from `@modelcontextprotocol/client/_shims` and its `audience` grep list; eve `research/` listing. The clients page's eve row ("No script path exists") is now wrong, since `workflow` programs can call connection tools; it goes in with the page rework.
- Commit pins bumped with no behavioral changes: strands, crewAI, deepagents, zed, kilocode, adk-python, agent-framework, pi, fx, blender-mcp, sentry-mcp, github-mcp-server, serena, desktopcommandermcp. The clients page is unchanged; its pin bumps go in with the page rework.

## 2026-12-03 — notes only

- eve: compaction's `capToolResults` lives in `public/experimental/compaction/default-engine.ts` and caps oversized tool results across the whole conversation, including the recent messages compaction keeps; the marker text and head-and-tail clipping are unchanged.
- vscode: `chat.copilot.codeMode.enabled` (default off) turns on the Copilot SDK's `run_program` tool for agent-host sessions; what a script receives from an MCP tool there is in the SDK, not this clone. VS Code's own MCP client has no code-mode path.
- agent-framework: .NET `ModelContextProtocol` 2.4.0 (result rule unchanged), which skips `server/discover` on HTTP+SSE with no protocol version set; `OutputConverter.cs` is in `Microsoft.Agents.AI.Foundry.Hosting.Responses/`.
- Versions and grep lists only: zed 1.33.0; `@earendil-works/pi-mcp` 1.8.0; kilocode `audience` grep list.
- Commit pins bumped with no behavioral changes: strands, crewAI, deepagents, goose, codex, fast-agent, mastra, adk-python, hermes-agent, opencode, fx, blender-mcp, sentry-mcp, github-mcp-server, desktopcommandermcp. The clients page is unchanged; its pin bumps go in with the page rework.

## 2026-12-02 — notes only

- crewAI: a conversational agent replays tool-call messages and their results from its latest 10 replies on later chat turns, and a tool with `keep_across_turns=False` has its result replaced by a placeholder; MCP tools keep the default, so the replayed MCP result is the same extracted string and `structuredContent` still never reaches the model.
- deepagents: Talon's binary offload now applies to every tool result, MCP included, writing inline `base64`/`data:` media in `content` to `blobs/<sha256>` and leaving `artifact` alone; deepagents-code does not enable it.
- agent-framework: Foundry hosting shows results of locally run MCP tools (`ConsentAwareMcpClientAIFunction`, `AsLocalMcpTool`) to the Responses API caller as an `mcp_call` item whose `Output` is the JSON-serialized result; the Copilot agent project is `Microsoft.Agents.AI.Copilot` on `Microsoft.Copilot.SDK` 2.0.4 with no `EnableMcpApps` copy.
- Paths and names only: LibreChat `@librechat/agents` 4.2.20; codex `code_mode_result()` quote; kilocode and vscode grep lists; hermes-agent `is_deferrable_tool_name` in `tools/deferral.py` and `_emit_post_tool_call_hook` in `tools/calls.py`; opencode `toolExecution` in `publish-stream-event.ts`; fx `notSelectedOutputTexts` and libfx `observe` (deprecated alias `hooks`).
- Commit pins bumped with no behavioral changes: strands, goose, zed, fast-agent, mastra, adk-python, cline, pi, eve, exa-mcp-server, sentry-mcp, github-mcp-server, playwright-mcp. The clients page is unchanged; its pin bumps go in with the page rework.

## 2026-12-01 — notes only

- fx: on the model path a non-error result that fits the cap drops each plain text item whose JSON equals `structuredContent` (`serialize_for_model`, vercel-labs/fx#2830); `fx mcp call` prints through `commandData`. The clients page's fx row ("the whole result envelope") is now incomplete; it goes in with the page rework.
- pi: `@earendil-works/pi-mcp` 1.7.0 can fall back to the 2026-07-28 revision through `server/discover`, or use it when the per-server `protocol` key asks; complete results take the same `content`-first path.
- LibreChat: `@librechat/agents` 4.2.16 replaces images in tool-result artifacts with a text marker for an agent resolved to `vision: false`.
- opencode: the attached-client protocol default reads the attached client's own `protocol`, and `?codemode=false` is added by `McpTarget.dialUrl`, skipped also when the URL already has `codemode` or rejects unknown query parameters.
- codex: a server on enterprise-managed auth is forced onto the 2026-07-28 revision when `xaa_enabled` (feature `use_xaa`, off by default).
- mastra: code mode's optional `maxResultBytes` fails the whole run on an oversize tool result.
- Paths and names only: hermes-agent's MCP client moved into `tools/mcp/`; fast-agent's PTC code moved to `McpPtcCoordinator` and its settings to `config/`; kilocode and mastra `audience` grep lists; agent-framework `Microsoft.Extensions.AI` 11.0.1; vscode 1.150.0 with copilot-chat 0.78.0.
- Commit pins bumped with no behavioral changes: strands, crewAI, deepagents, goose, zed, adk-python, cline, eve, blender-mcp, exa-mcp-server, sentry-mcp, github-mcp-server, playwright-mcp, serena, desktopcommandermcp. The clients page is unchanged; its pin bumps go in with the page rework.

## 2026-11-26 — notes only

- fast-agent: the built-in `generate_image` and `edit_image` tools declare an `outputSchema`; they run locally so nothing validates it, and under PTC their `returns` schema types the sandbox function instead.
- opencode: `protocol` defaults to `legacy` only for an attached client and can be set; the `legacy` respawn after a failed `auto` probe happens only on an unshared connection (`roots` not `false`). Result routing is unchanged.
- eve: the events client lives in `runtime/subscriptions/actions.ts`, and OpenAI-compatible providers also get file parts in a user message outside the tool result.
- codex: the ``tool call failed for `{server}/{tool_name}` `` context is added in `PreparedMcpCall::call_with_admission`. deepagents: langchain-core 1.8.5, Talon class `TalonMCPMiddleware`. zed: version 1.32.0. No tool-result change.
- Commit pins bumped with no behavioral changes: strands, crewAI, goose, kilocode, mastra, vscode, adk-python, cline, hermes-agent, pi, fx, sentry-mcp, github-mcp-server, desktopcommandermcp. agent-framework could not be cloned and keeps its pin. The clients page is unchanged; its pin bumps go in with the page rework.

## 2026-11-25 — notes only

- opencode: a top-level call to a Code Mode tool's name, when the request offered `execute`, runs that tool with `codemode: true` and its result follows the direct Model path instead of being rejected. The clients page's opencode Code Mode cell ("reachable only through the `execute` script tool") is now incomplete; it goes in with the page rework.
- codex: `McpContent` also has `ResourceLink` and `Resource` variants whose `_link` and `_resource` fields are never read, so `annotations` is still not read on the model path.
- pi: `@earendil-works/pi-mcp` is version 1.6.1. No tool-result change.
- Commit pins bumped with no behavioral changes: strands, crewAI, deepagents, goose, zed, kilocode, mastra, vscode, adk-python, hermes-agent, fx, eve, sentry-mcp, github-mcp-server, serena. agent-framework could not be cloned and keeps its pin. The clients page is unchanged; its pin bumps go in with the page rework.

## 2026-11-24 — notes only

- eve: a connection's `toolCall.toModelOutput` replaces the default model output for its tools, and `workflow({ mode: "execute", tools: true })` programs can call connection tools, get the routed value with no `toModelOutput`, and have it checked against the tool's `outputSchema`. `toConnectionToolResult` is unchanged.
- fast-agent: with the shell off and PTC on, a truncated result is kept whole in the sandbox store under a `truncated_output_{n}` key (2 MiB cap, 8 entries) and the marker tells the model to `load()` it.
- Commit pins bumped with no behavioral changes: strands, crewAI, deepagents, goose, zed, codex, mastra, vscode, adk-python, hermes-agent, opencode, pi, fx, sentry-mcp, serena. agent-framework could not be cloned and keeps its pin. The clients page is unchanged; its pin bumps go in with the page rework.

## 2026-11-23 — notes only

- goose: `Cargo.lock` resolves rmcp 3.11.0; result routing is unchanged.
- vscode: `code-oss-dev` 1.149.0 and `copilot-chat` 0.77.0. cline: issue #14421 was closed as not planned on 2026-11-18 with no linked commit. pi: the `tool_search` header quote now matches the source. No tool-result change.
- Commit pins bumped with no behavioral changes: crewAI, deepagents, zed, kilocode, codex, mastra, adk-python, hermes-agent, opencode, fx, eve, sentry-mcp. agent-framework could not be cloned and keeps its pin. The clients page is unchanged; its pin bumps go in with the page rework.

## 2026-11-22 — notes only

- Commit pins bumped with no behavioral changes: deepagents, zed, kilocode, codex, fast-agent, mastra, vscode, hermes-agent, opencode, pi, fx, eve, sentry-mcp. agent-framework could not be cloned and keeps its pin. The clients page is unchanged; its pin bumps go in with the page rework.

## 2026-11-21 — notes only

- opencode: MCP protocol negotiation defaults to `auto`, which probes for the `2026-07-28` revision and falls back to legacy; attached clients stay on legacy. Result routing is unchanged.
- fast-agent: `DEFAULT_PTC_OUTPUT_BYTE_LIMIT`, the model-facing cap on `exec_sandbox` results, is 16,000 bytes.
- pi: `toMcpModelContent` (in `mcp/src/model-content.ts`) and `createMcpResultSchema` (in `mcp/src/result-schema.ts`) live in the `mcp` package; `structuredContent` still reaches the model only when `content` is empty.
- deepagents: Talon pins fastmcp 4.2.3. eve: `research/` holds `solid-support.md`. No tool-result change.
- Commit pins bumped with no behavioral changes: strands, crewAI, goose, zed, kilocode, codex, mastra, vscode, adk-python, cline, hermes-agent, fx, exa-mcp-server, sentry-mcp, github-mcp-server. agent-framework could not be cloned and keeps its pin. The clients page is unchanged; its pin bumps go in with the page rework.

## 2026-11-20 — notes only

- codex: `mcp_connection_sharing` is stable and on by default, so eligible local stdio servers use the `DiscoverLocalStdio` protocol mode; result routing is unchanged.
- mastra: when a cache-rebuilt tool's `structuredContent` fails its output schema, the model gets an `error-json` value from `validationErrorModelOutput` listing only the failing field paths, and `toModelOutput` is skipped.
- fast-agent: `exec_sandbox` output has its own 48,000-byte cap (`DEFAULT_PTC_OUTPUT_BYTE_LIMIT`), PTC is on by default for `gemini-4-neon`, `tencent/hy4` and `tencent/hy4-flash`, sandbox tool calls go through `_call_tool_route` or `_call_unrouted_tool`, and stub return types are built by `_Renderer(...).members` and `_union`.
- deepagents: langchain-core 1.8.4 and langgraph-prebuilt 1.1.3; the quickjs PTC helper is `uses_injected_tool_call_id` in `_ptc.py`. LibreChat: `@librechat/agents` 4.2.12, which uses `audience` only for the remote runtime JWT. pi: pi-mcp 1.6.0. eve: `ai` 7.0.177. No tool-result change.
- Commit pins bumped with no behavioral changes: strands, crewAI, goose, zed, kilocode, vscode, adk-python, cline, hermes-agent, opencode, exa-mcp-server, sentry-mcp, github-mcp-server, serena. agent-framework could not be cloned and keeps its pin. The clients page is unchanged; its pin bumps go in with the page rework.

## 2026-11-19 — notes only

- fast-agent: local function tools also set the `fast-agent-ptc-value` key when called from sandbox code, via `_program_value_meta` in `tools/function_tool_loader.py`.
- goose: the MCP client, lease, batch, resource-URI and streamable-HTTP code is in `oi-kit-agent/src/mcp/` (the `goose-agent` and `goose-provider-types` crates are now `oi-kit-agent` and `oi-kit-provider-types`), results are recorded by `BatchState::record` in `batch.rs`, and tool deferral is applied in `GooseExtensions::tools`. Routing is unchanged.
- deepagents: langchain 1.5.2 and langchain-core 1.8.3; `langchain/mcp/tools.py` is unchanged. zed: 1.31.0. No tool-result change.
- Commit pins bumped with no behavioral changes: strands, crewAI, kilocode, codex, mastra, vscode, adk-python, hermes-agent, opencode, pi, fx, eve, typescript-sdk, sentry-mcp, github-mcp-server, playwright-mcp, serena, DesktopCommanderMCP. agent-framework could not be cloned and keeps its pin. The clients page is unchanged; its pin bumps go in with the page rework.

## 2026-11-18 — notes only

- fast-agent: PTC is on by default for `gpt-6.2-astra`, `gpt-6.2-sol`, `gemini-4-argon`, `gemini-4-carbon` and `gemini-4-hydrogen` too, a resumed session's `restore_ptc` setting is checked before `--ptc`/`--no-ptc`, and `_decide_ptc` makes the call.
- opencode: Code Mode hands the model compact JSON of the script's return value; `tool-schema.ts` is at `packages/codemode/src/codemode/tool-schema.ts`.
- codex: rmcp 3.6.0; result routing is unchanged.
- pi: `createToolResultMessage` also copies `durationMs`; `structuredContent` still does not reach the model.
- goose: the extension call code (`lease.rs`, `get_tool_resource_uri`, `connect_with_legacy_retry`) is under `goose/src/agents/extension_runtime/`. Routing is unchanged.
- eve: the two code comments the note quoted are gone; hooks still get the value before `toModelOutput`, per `harness/call-executor.ts`.
- Commit pins bumped with no behavioral changes: strands, crewAI, deepagents, LibreChat, zed, kilocode, mastra, vscode, adk-python, hermes-agent, fx, blender-mcp, exa-mcp-server, sentry-mcp, github-mcp-server, playwright-mcp, DesktopCommanderMCP. agent-framework could not be cloned and keeps its pin. The clients page is unchanged; its pin bumps go in with the page rework.

## 2026-11-17 — notes only

- fast-agent: PTC stubs build each tool's return type from its output schema with `_union_members` (adding `dict[str, Any]` for `tool.output_schema`), and a FastMCP `x-fastmcp-wrap-result` schema makes `tool_result_to_value` hand the script the unwrapped `result` value.
- agent-framework: the .NET local-process CodeAct sandbox (`Microsoft.Agents.AI.LocalCodeAct`) also calls MCP tools and receives the same serialization as Hyperlight; `Microsoft.Extensions.AI` is 11.0.0.
- goose: post-tool hooks fire from `fire_post_tool_hooks` in `session.rs` after `with_recording` has recorded the result; rmcp resolves to 3.10.0 and goose is 1.60.0. Routing is unchanged.
- opencode: a Code Mode tool with no `outputSchema` gets the JSON Schema `{ type: ["string", "null"] }` as its output type; scripts still see `string | null`.
- cline: `tools/list` descriptors carry tool-level `annotations` (`title` and the four boolean hints); nothing reads `annotations` on result blocks.
- LibreChat: `@librechat/agents` 4.2.7. deepagents: langchain-core 1.8.1. No tool-result change.
- Commit pins bumped with no behavioral changes: strands, crewAI, zed, kilocode, codex, mastra, vscode, adk-python, hermes-agent, pi, fx, eve, sentry-mcp, playwright-mcp. The clients page is unchanged; its pin bumps go in with the page rework.

## 2026-11-16 — notes only

- LibreChat: an agent bound to a remote SDK runtime (`endpoints.agents.sdkRuntimes` with a `remote` entry) runs host tools through the same `ON_TOOL_EXECUTE` handler, so its model gets the `formatToolContent` string and `structuredContent` reaches the worker only inside the MCP Apps snapshot in `artifact`; `@librechat/agents` is 4.2.4.
- hermes-agent: the computer-use backend has no `launch_app` action; `cua_backend_capture.py` treats `structuredContent` as canonical and falls back to `data`.
- Commit pins bumped with no behavioral changes: crewAI, deepagents, goose, zed, kilocode, codex, mastra, vscode, adk-python, agent-framework, cline, opencode, pi, fx, eve, blender-mcp, sentry-mcp, github-mcp-server, serena. The clients page is unchanged; its pin bumps go in with the page rework.

## 2026-11-15 — notes only

- deepagents: the experimental Talon runtime (`libs/talon/deepagents_talon/mcp.py`) loads MCP tools through `MCPAdapter`, so it gets the same content/artifact split as deepagents-code and calls modern-revision servers through `_call_tool_with_interrupts`; deepagents-code's own routing is unchanged.
- Commit pins bumped with no behavioral changes: strands, crewAI, LibreChat, zed, codex, mastra, vscode, adk-python, hermes-agent, opencode, pi, fx, eve, sentry-mcp, serena. The clients page is unchanged; its pin bumps go in with the page rework.

## 2026-11-15 — clients 0.8.0

- Page restructured around the server author. Three example results (summary + data, mirror, content empty) list the clients by what the model reads. Sections follow on what scripts get, MCP Apps, who can change the answer and an all-clients table in glyph notation. Quirks stay in the notes and are not on the page.
- Added a method paragraph after the intro (default installation, read from source and not run, six implementations cross-checked by a live probe at the 2026-11-07 commits) and a "Closed source clients" section pointing at `notes/claude-tool-result-issues.md`.
- "Who can change the answer" has a result-size row for fx, VS Code, codex and hermes-agent.
- fast-agent is listed under "it depends" in the summary-and-data table: the script route is the default for six catalog models. mastra joins the clients that hide a tool when `_meta.ui.visibility` leaves out `model`. fx adds the `fx mcp call` route. The mirror section names hermes-agent and libfx as the two clients that compare the fields. The intro counts twenty implementations in nineteen repositories.
- The four detail rows (LibreChat, mastra, agent-framework Python, adk-python) are removed. Their content is in the notes.
- Pins at the notes' 2026-11-14 commits. Row links for strands and pi use the new repo names.
- The notes are rendered to `structured_content_notes/<name>.html` by `scripts/build-pages.py` (headings get anchors, `1.` lists render, the footer shows the note's commit and read date) and the page links to them by relative path. The intro links the notes checklist. The publish workflow copies the notes directory with the pages. `scripts/build-pages.py` also renders fenced code blocks outside tables.
- `AGENTS.md` records the split with the canimcp project. The `refresh-notes` skill asks for a probe re-run note when a pin moves for a client the probe covers. `TODO.md` brought up to date.

## 2026-11-14 — notes only

- hermes-agent: the model-facing handler also collapses the Python SDK's `{"result": value}` wrapper when a text block equals the wrapped value (or a list's items match the text blocks one to one), and the duplicate check compares JSON types so `1` no longer matches `true`; plugins calling `ctx.call_mcp` keep the wrapper.
- agent-framework: the .NET declarative `DefaultMcpToolHandler` caps the response body and each SSE event at 4 MiB and throws instead of producing outputs; the Python capture helpers were renamed to `_capture_mcp_result` and `_MCPResultCapture`.
- eve: `@ai-sdk/mcp` 2.0.99 waits for protocol discovery on HTTP itself, so eve's `wait-for-http-discovery` patch is gone; `withMcpToolCallSpan` moved to `runtime/connections/mcp-tracing.ts`. Routing is unchanged.
- goose: the post-tool hook runs from `with_hooks_and_recording` in `ops_toolcalling.rs` via `emit_post_tool_hooks` in `state_machine/tool_hooks.rs`, still after the result is recorded.
- deepagents: mcp and mcp-types 2.3.0, no tool-result change.
- mastra: the `audience` grep also hits OAuth token-audience docs in `packages/core/src/server/types.ts`; nothing on the model path reads it.
- Commit pins bumped with no behavioral changes: strands, crewAI, LibreChat, zed, kilocode, codex, vscode, adk-python, opencode, pi, fx, sentry-mcp, github-mcp-server, serena. The clients page is unchanged; its pin bumps go in with the page rework.

## 2026-11-13 — notes only

- goose: rmcp 3.9.0 rejects a result only when `content`, `structuredContent` and `isError` are all missing (`_meta` no longer counts), and keeps an explicit `structuredContent: null` as a null value, so a null-only result reaches the model as `(empty result)` and ACP `raw_output` carries the `null`.
- adk-python: the telemetry serializer masks credential values and credential-shaped dicts in the tool response before writing the span; what reaches the model is unchanged.
- deepagents: langchain 1.5.0 and langchain-core 1.8.0; the new interrupt branch in `as_langchain_tool` is never armed by deepagents, so results still go through `client.call_tool`.
- codex: a new TUI statusline provider reads a `ui://` resource from a tool's `_meta["openai/ui"]` entrypoints; it never touches tool results.
- Corrections to earlier readings, with no upstream change behind them. LibreChat: for an unrecognized provider `formatToolContent` still collects image blocks into `imageAttachments` for storage, though none reach the model. eve: `research/connection-execute.md` is not in the clone.
- Commit pins bumped with no behavioral changes: strands, crewAI, LibreChat, zed, kilocode, mastra, vscode, agent-framework, cline, hermes-agent, opencode, pi, fx, eve, blender-mcp, sentry-mcp, github-mcp-server. The clients page is unchanged; its pin bumps go in with the page rework.

## 2026-11-12 — notes only

- fx: custom model connections accept `openai-responses` and `anthropic-messages` alongside `openai-chat-completions`; the Anthropic path puts the same envelope in a `tool_result` block with `is_error` on failure, so the envelope still reaches the model on every backend.
- codex: the per-block conversion moved to `FunctionCallOutputContentItem::from_mcp_content_block` in `protocol/src/models/mcp_content.rs`, which reads `codex/encryptedContent` and `codex/imageDetail` from the raw `_meta`; code mode's `image()` goes through `parse_mcp_media_block`. Routing is unchanged.
- LibreChat: `@librechat/agents` 4.2.2, no tool-result change.
- deepagents: langchain 1.4.10 and langchain-core 1.7.7, no tool-result change. zed: version 1.30.0.
- Corrections to earlier readings, with no upstream change behind them. cline: `output: block.content` is set in `toolResultContentToAgentPart`, not `contentBlockToAgentPart`. LibreChat: the OAuth and JWT `audience` hits also include `schedules/`, `middleware/` and `packages/data-provider/src/mcp.ts`.
- Commit pins bumped with no behavioral changes: strands, crewAI, goose, kilocode, fast-agent, mastra, vscode, adk-python, agent-framework, hermes-agent, opencode, pi, eve, blender-mcp, sentry-mcp, playwright-mcp, DesktopCommanderMCP. The clients page is unchanged; its pin bumps go in with the page rework.

## 2026-11-10 — notes only

- strands: the Gemini converter's `_format_tool_result` sends image and document blocks as `FunctionResponse.parts`, referenced from `output` by `{"$ref": display_name}`; text and JSON blocks stay in `output`.
- fx: `capability_search` and `mcp_select_tool` are replaced by a single `toolbox` tool (`open`/`search`/`run`); a `run` becomes the agent's own direct call of the MCP tool and its result goes back under the `toolbox` call. The `fx mcp call` hint moved to `mcp_call_hint` in `src/core/tooling/toolbox.zig` with new wording.
- goose (1.59.0): with `GOOSE_TOOL_DEFERRAL=lookup`, a built-in `enable_tools` tool returns its own `structuredContent` and goose reads it back to track enabled tools; MCP server results are unaffected.
- opencode: `@modelcontextprotocol/client` and `core` 2.4.0; the SDK bundle filenames the note cites were renamed, with the same behavior.
- pi: pi-mcp 1.5.2, no tool-result change.
- Corrections to earlier readings, with no upstream change behind them. codex: the `audience` grep also hits a test fixture. zed: the `hook` grep hits one eval fixture. kilocode: `git blame` attributes lines to the new shallow commit.
- Commit pins bumped with no behavioral changes: crewAI, deepagents, LibreChat, mastra, vscode, adk-python, agent-framework, cline, hermes-agent, eve, typescript-sdk, sentry-mcp, github-mcp-server, playwright-mcp, serena, DesktopCommanderMCP. The clients page is unchanged.

## 2026-11-09 — notes only

- codex: `thread/items/list` has an experimental `deferOutput.mcpToolCall` option that returns a plain-text MCP result with empty `content` and `outputDeferred: true`; a result carrying `structuredContent` or `_meta` is never deferred, and the model payload is unaffected. An oversized plain-text result is truncated to a `Truncated tool output:` preview of the block texts.
- cline: the recovery notice on results over 8,000 characters adds "Use read_files with specific line ranges if omitted content is needed."
- fx: the MCP guidance shown to the model on Linux and macOS was reworded ("For a large result or one you need to filter, run the tool in a shell instead…").
- Corrections to earlier readings, with no upstream change behind them. goose: the `-32603` conversion lives in `call_resolved` in `lease.rs`, not `call_tool`. mastra: the `audience` grep also hits Knowledge pin storage and Studio components. adk-python: the constraints files pin `mcp==1.28.1` (Python 3.11–3.14) and `mcp==2.3.0` (3.15).
- Commit pins bumped with no behavioral changes: strands, crewAI, deepagents, zed, vscode, agent-framework, hermes-agent, opencode, pi, sentry-mcp. The clients page is unchanged; its pin bumps go in with the page rework.

## 2026-11-08 — notes only, probe reconciliation

The canimcp probe ran a build of each client against an instrumented MCP server and a mock model, and the notes were checked against its records. Each change below was confirmed in the source at the note's pin before it was written; the notes cite the source, not the probe.

- mastra: a result with no `content` key fails SDK parsing on 2026-07-28 and the model sees the zod error text; on 2025-11-25 the SDK defaults `content` to `[]` and rejects a non-object `structuredContent`. The Entry section had described the 2025-11-25 behaviour as revision-independent.
- fast-agent: non-text tool-result blocks are removed before the model call when the model's catalogue entry does not accept their MIME type, and an unknown model is text-only. The validation failure path differs by revision. A non-object `structuredContent` is rejected on 2025-11-25 and arrives as a quoted JSON string on 2026-07-28. The page row now names `exec_sandbox` and the per-model PTC default.
- deepagents: the backend session's pydantic error for a malformed result is mapped by the dispatcher to a bare `-32602 Invalid request parameters`, so the tool call raises `MCPError` with no `ToolMessage`. PostToolUse does not fire for an `isError` result. The interpreter renders results inside `<result>` tags and cuts them at 4,000 characters.
- adk-python: a result with no `content` key fails SDK validation against the negotiated revision's wire model and reaches the model as `{"error": "Unexpected error during MCP tool execution: …"}`, or as an exception with graceful handling off. A non-object `structuredContent` fails on 2025-11-25 and passes on 2026-07-28.
- hermes-agent: `client_info` names `hermes-agent` and the release version. `io.modelcontextprotocol/serverInfo` in result `_meta` reaches the model. Results over `tool_budget.mcp_result_size_chars` (50,000) spill to disk with a 1,500-character preview. MCP tools are deferred by default behind `tool_search`, `tool_describe` and `tool_call`. An empty `structuredContent: {}` is kept.
- strands: on Chat Completions an image block is moved into a following user message and the tool message keeps the text plus a notice sentence; Responses keeps it inline. The exact pydantic union error for a content-less result, and the empty string a structured-only result produces on Responses.
- opencode: on the direct path a tool failure reaches the model as `{"error":{"type":"tool.execution","message":…},"content":[]}`. On 2026-07-28 a result without `content` fails the wire schema and becomes such a failure.
- cline: an empty `{}` result arrives as `{}` from the stdio client and `{"content":[]}` from the SDK path. The truncation marker, the `cline://cache/…` URI, and the double-encoded `openai-chat` wire shape. Over HTTP the SDK rejects a non-object `structuredContent` and the model sees the zod error text.
- eve: a result with neither a `content` array nor `structuredContent` fails `@ai-sdk/mcp` parsing and reaches the model as `MCPClientError: Failed to parse server response`. The `error-text` encodings on the OpenAI and Anthropic providers.
- fx: the no-store branch is reached by `fx ask --no-save`. libfx replaces a result over `max_tool_result_bytes` (64 KiB) with `Host tool result exceeded the configured limit`.
- pi: a content-less result reaches codemode scripts with `content: []` added; script output is cut at 10,000 tokens, not by the 20 KB MCP cap; `deferred` tools are declared once `tool_search` activates them; the 20 KB cut mechanics.
- crewAI: an oversized native-loop result is deferred to a temp file and the model gets a 10-line preview plus a reader tool; the threshold is 25% of the usable window, about 1,740 tokens for a model the OpenAI provider does not know.
- goose: an empty `{}` result fails rmcp deserialization and reaches the model as the `-32603` error text; the OpenAI formatter's placeholder for an image when the model is not marked as supporting vision.
- codex: an empty `{}` result reaches the model as an `isError` text block ending in `Unexpected response type`.
- agent-framework: `_meta` reaches no provider arm; an empty `{}` result reaches the model as `Error: Function failed.`, the same text as an `isError` result.
- The clients page is unchanged. The pin bumps for all fifteen rows and the cell rewordings for fx, hermes-agent, pi, fast-agent and deepagents go in with the page rework.
- Probe builds against these pins: opencode and fx at the pin; goose one commit below; codex 9 below; mastra, strands, crewAI, deepagents, adk-python, eve, cline, pi, fast-agent, hermes-agent and agent-framework on the published release nearest below each pin, with no result-path change between. The records are in canimcp `probe/runs/`.

## 2026-11-08 — notes only

- opencode: `callTool` passes the tool definition with `outputSchema` removed, so the SDK never validates `structuredContent`. A result that misses or breaks the declared schema reaches the model as the server sent it.
- agent-framework: in Python declarative workflows an `outputSchema` failure fails the action, and the .NET Hyperlight sandbox hides tool error detail unless detailed errors are on.
- fx: the `fx mcp call` bridge runs over a Unix socket and meets the same permission check as a direct call. mastra: the single-tool `toolFromDefinition` does not apply the `_meta.ui.visibility` filter.
- Corrections to earlier readings, with no upstream change behind them. codex: `output_token_limit` is per tool, not per server. deepagents: langchain-ai/langchain#41566 closed unmerged. Path and name fixes for goose (post-tool hooks in `post_tool_hook.rs`), hermes-agent (`plugins_context.py`) and adk-python (`_call_tool_on_session`).
- Commit pins bumped with no behavioral changes: adk-python, cline, codex, crewAI, deepagents, eve, goose, hermes-agent, kilocode, pi, strands, VS Code, zed. Also six server pins.

## 2026-11-07 — notes only

Covers the daily refreshes of 2026-11-04 to 2026-11-07, read at the 2026-11-07 commits.

- fast-agent: programmatic tool calling follows a per-model default that is on for some models, and its code tool is renamed `exec_sandbox`. Oversized `read_text_file` results get line-based truncation first.
- mastra: honours `_meta.ui.visibility`, hiding app-only tools from the model and refusing app calls to model-only tools. Studio sends plain-object results to MCP Apps as text plus `structuredContent`.
- eve: its own published MCP tools set `isError` on failures, and the catalog tools moved to `execution/catalog/catalog-tools.ts`.
- Smaller note fixes with no change to which field reaches the model: adk-python (Interactions `is_error`, `_unwrap_enums`), agent-framework (.NET `ProtocolVersion` option), cline (grep hits), deepagents (langchain 1.4.9), hermes-agent (`PluginContext` moved), pi (`THIRD_PARTY_NOTICES/`), goose 1.58.0, zed 1.29.0.
- Found by the 2026-11-04 to 2026-11-06 runs and confirmed at the 2026-11-07 commits: adk-python wraps every `description` in a forwarded `outputSchema` in untrusted-description markers. mastra throws `MCP_CLIENT_OUTPUT_SCHEMA_TOO_COMPLEX` for a structured result whose schema is too complex. kilocode drops an image it cannot resize and notes it in the output. opencode says `on client` in errors from a client-attached server. codex's hosted Codex Apps server has its own 2026-07-28 protocol flag.
- Commit pins bumped with no behavioral changes: codex, crewAI, kilocode, opencode, strands, VS Code. Also the python-sdk and six server pins.

## 2026-11-03 — notes only

- fx: new `fx mcp call` route lets a shell command the model runs call MCP tools. It prints only `structuredContent`, or the bare string of a `{"result": <string>}` wrapper, and falls back to the text blocks only when `structuredContent` is missing or null.
- mastra: a finished deferred background task sends the agent a `background-task` notification that names the task and its status, never the result.
- VS Code: an MCP App's own tool calls go through a transport. For agent-host servers the result comes back over the agent-host channel as received.
- fast-agent: a `--ptc` script's `ToolCallFailed` carries the `fast-agent-ptc-error` `_meta` string when present, and `ptc.nested_tools` overrides a tool's own `direct`/`both` exposure.
- kilocode: the agent board, on by default, can append a notice paragraph to an MCP result's text on its way to the model. This was already present at the previous pin.
- Smaller note fixes with no change to tool-result handling: codex and adk-python grep hit lists completed, agent-framework `Microsoft.Extensions.AI` 10.11.0.
- Commit pins bumped with no behavioral changes: adk-python, agent-framework, cline, codex, deepagents, eve, goose, hermes-agent, opencode, pi, strands, zed. Also the python-sdk and three server pins.

## 2026-11-02 — notes only

- Added `notes/CHECKLIST.md` with 17 core items. Every client note now answers each one, including `audience` handling and upstream history. Only goose and VS Code drop a `["user"]` block on the model path.
- Added `notes/claude-tool-result-issues.md`, which tracks public issue reports for the closed source Claude clients.
- Corrections to earlier readings, with no upstream change behind them. LibreChat: with MCP Apps on and empty `content`, an unrecognized provider returns `(No response)`, not an empty string. hermes-agent: a result with no `content` key is rejected by the SDK before hermes sees it. adk-python and kilocode: the `audience` and `visibility` grep lists were incomplete.
- agent-framework Python: a failing MCP tool called from the Hyperlight or Monty sandbox gives the script "Host tool execution failed." unless `include_detailed_errors` is set.
- fast-agent: new `tool_call_review` plugin hook can deny a call before it runs, and the model gets the hook's error text as the result.
- strands and pi moved to new upstream names, `strands-agents/harness-sdk` and `earendil-works/pi`.
- Commit pins bumped with no behavioral changes: adk-python, codex, deepagents, fx, goose, hermes-agent, kilocode, mastra, opencode, pi, strands, VS Code, zed. Also the typescript-sdk, python-sdk and eight server pins.

## 2026-11-01 — clients 0.7.0

- Page restructured: new title, tagline and intro, and the two counts, the common-findings bullets and the related-work footnote are removed.
- Added two clients, both new `refresh: yes` rows in `clones.tsv` with new notes. eve goes in "structuredContent replaces content", except that any non-text block makes the blocks win and drops `structuredContent`. fx goes in "both fields reach the model", as a stringified envelope, and never validates `outputSchema`.
- crewAI: the native and HTTPS paths send every `content` block joined with newlines, with typed placeholders for non-text blocks, where they sent only the first block.
- fast-agent: new opt-in `--ptc` route gives scripts `structuredContent` and is a second reader of `outputSchema`.
- mastra: new opt-in `tasks` path, whose results skip the SDK's `outputSchema` check.
- opencode: when the `execute` permission is wholly denied, MCP tools become direct tools. SDK moved to 2.3.1, with a tool definition passed per call for validation.
- goose: the `_goose/acp-aware` flag is gone, so ACP tool updates always carry `content`. The agent loop entry moved to `services.rs`.
- adk-python: the Anthropic and Interactions paths set `is_error` from the result.
- cline: new `callMcpAppTool` host method behind an `mcpApps` option that no shipped app turns on.
- VS Code: tools an MCP App registers are published to agent host sessions, with both copies in the result.
- kilocode: SDK moved to 1.32.1 with no change to result handling.
- Corrections to earlier readings, with no upstream change behind them. LibreChat: the sandbox string is not parsed as JSON, and MCP Apps is off unless `mcpSettings.apps` is set. deepagents: an `outputSchema` mismatch raises out of the tool call and produces no `ToolMessage`, and backends connect in legacy mode. agent-framework Python: an MCP tool called from Monty gives the script an error. hermes-agent: the figure text now says an exact JSON mirror leaves one copy. Smaller note fixes for codex, strands, fast-agent and mastra.
- Commit pins bumped with no behavioral changes: agent-framework, codex, hermes-agent, pi, strands, zed.

## 2026-10-21 — clients 0.6.0

- Added a static figure after the intro: one tool result arrives at a host, the `content` stack goes to the model's context window and the `structuredContent` card goes to an app's rendered view, with the placeholder the model gets when `content` was empty. It is the MCP Apps case as goose and LibreChat implement it, drawn in the same card vocabulary as the interactive figure, and adapted from the illustration in "Humans are still the users".
- The intro links to that essay as the account of why the question matters for users.
- Interactive figure: the server is a small rack instead of an empty box, and dropped packets land on a floor line that appears only when a packet is outside model context, replacing the dashed box.
- Intro: the mirror guidance applies to any server returning `structuredContent`, not only to servers with an output schema. Added that the `audience` annotation is the protocol's only audience signal, sits on `content` blocks, and cannot reach `structuredContent`. Shortened the consumers paragraph.
- Common findings rewritten as four shorter points. New facts: codex, pi, opencode, kilocode and mastra render `outputSchema` as the TypeScript return type scripts see; goose and VS Code are the only clients that read the `audience` annotation.

## 2026-10-21 — clients 0.5.1

- codex: also hides tools whose `_meta.ui.visibility` lacks `"model"` (`tool_is_model_visible` in `codex-mcp/src/connection_manager/tool_catalog.rs`). Added to the codex notes and to the `_meta` finding, which now names six clients.

## 2026-10-21 — clients 0.5.0

- Added collapsed detail rows under crewAI, mastra, LibreChat, adk-python and agent-framework (Python): the source lines behind each row's claim, and for the last four the upstream pull requests, issues and commits that introduced the behaviour, with the rationale they record. mastra's change (#20176) and agent-framework's (#8274) both cite the specification and token cost; LibreChat's bypass of SDK validation and adk-python's Anthropic-only `content` branch have no recorded rationale.
- `scripts/build-pages.py`: an indented `::: detail <summary>` block inside a table renders as a `<details>` row under the preceding row.

## 2026-10-21 — clients 0.4.0

- Re-read the eight rows carried from the August 2026 survey (strands, crewAI, deepagents, LibreChat, mastra, adk-python, agent-framework Python and .NET) at today's commits, with a new notes file for each repository. All seven repositories are now `refresh: yes` in `clones.tsv`. No grey rows remain.
- mastra: moved from "structuredContent replaces content" to "content first". A tool that declares an `outputSchema` now gets a model mapper that sends the text of `content` and falls back to `structuredContent` only when there is none; a tool without a schema still hands the model `structuredContent` alone. Code mode gives scripts `structuredContent` with the schema as the TypeScript return type.
- agent-framework (Python): moved from "both fields reach the model" to "structuredContent replaces content". The default `tool_result_content="structured_first"` sends `structuredContent` as one JSON text block and drops every `content` block; `both` is now an opt-in mode.
- LibreChat: the result type now has a `structuredContent` member, read only for the MCP Apps snapshot. Empty `content` becomes the placeholder `(No response)`. `tools/call` goes through the raw request method on purpose, so the SDK's `outputSchema` check is skipped.
- deepagents: no longer uses langchain-mcp-adapters; tools come through a local FastMCP router and `langchain.mcp`. PostToolUse hooks receive the whole `ToolMessage`, artifact included, and the QuickJS interpreter receives `content` only.
- adk-python: the Anthropic backend sends `content` text only, while Gemini, LiteLLM, Interactions and Apigee receive the whole dict. LiteLLM now appends `outputSchema` to the tool description.
- strands and crewAI: mechanism unchanged. strands exports the sidecar to OpenTelemetry only under the default conventions. crewAI's vendored adapter sends a Python list of all text blocks and `[]` on empty content.
- Counts: 8 of 18 now discard the mirror or forward both copies (4 replace, 4 forward both). The "what the clients have in common" bullets were corrected for mastra's schema-gated mapper, the extra SDK validators, and the non-`_meta` switch in agent-framework Python.

## 2026-10-21 — clients 0.3.0

- Added an interactive figure, "The four behaviours, drawn", above the table: a server sends one tool result to a creature that stands for a client, and buttons pick the group and whether the server wrote the text mirror. The client lists under the buttons are generated from the table's group rows at build time.
- `scripts/build-pages.py`: a `::: html` block passes through verbatim, and `{{groups}}` inside it is replaced with the table's groups as JSON.

## 2026-10-20 — clients 0.2.0

- Re-verified the ten refreshed notes against their pinned commits with one subagent per repository. Commit pins unchanged.
- opencode: the `content`-first path applies only to servers configured `codemode: false`. By default every MCP tool is reachable only through the Code Mode `execute` tool, so the model sees the script's return value and scripts receive `structuredContent`. Row cells now say so.
- kilocode: no MCP Apps widget host exists in the repo; the call-tool endpoint serves a widget's own calls. Code mode replaces the direct tools when enabled. A `tool.execute.after` plugin can rewrite `content`.
- cline: VS Code hooks receive `String(output)`, the literal `[object Object]`; CLI hooks and ACP keep the raw object. Results over 8,000 characters become a two-part content array.
- codex: PostToolUse hooks run only on non-error results and can replace the model-visible output. rmcp 3.5.1 does no client-side `outputSchema` validation, closing the open question. Every `content` block is dropped when `structuredContent` wins, not only text, image and audio.
- VS Code: audio and non-image resources do not reach the model under Copilot Chat; `{}` also replaces text; the MCP Apps setting gates only the app UI data; the gateway fails on a result with no `content` key.
- hermes-agent: plugins get a reshaped envelope without `_meta`, cut at 64 KiB; whitespace-only content keeps both keys.
- Smaller note corrections with no page change: zed (ACP type names, placeholder method, server-side emission), goose (`_goose/acp-aware` key, protocol negotiation prefers 2026-07-28), fast-agent (visibility needs a resource URI, truncation folds link and text-resource blocks), kilocode (validator cache scope, `isError` bypass of the SDK check).

## 2026-10-20 — clients 0.1.0

- First version of the clients page: eighteen rows in four groups by what reaches the model when both fields are present. Ten rows read on 2026-10-19 from the notes in `notes/`; eight rows carried from the August 2026 survey at their August commits and marked as not re-read.
- Against the August survey: kilocode moves from "structuredContent replaces content" to "content first, structuredContent as fallback" (it is now an opencode fork with a non-empty guard). goose's code mode reads `content` only; the August claim that it preferred `structuredContent` is withdrawn. fast-agent runs on Python SDK 2.3.0 and the SDK validates every non-error result; the August claim of a validation bypass is withdrawn. hermes-agent drops the structured copy when a text block carries the same JSON. opencode runs on the v2 TypeScript client. cline forwards the envelope as one stringified text block rather than a JSON-typed part. pi is a new row.
