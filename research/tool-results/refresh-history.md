# Imported client refresh history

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
