# How goose handles skill and MCP tool context

Notes from reading the goose source (`clients/goose`, checked out at commit b87aff279222ebf269f228651120043023c749bf). File references are relative to `crates/goose/src/`. goose runs one agent loop — the state machine in `agents/state_machine/`, which `agents/services.rs:StateMachineServices::reply` always drives via `create_state_machine` — and skills are implemented there by the `oi-kit-agent` crate's `SkillOperation` (`crates/oi-kit-agent/src/skills/operation.rs`), fed by `agents/state_machine/ops_skills.rs:GooseSkillSource`.

## Skills: one line per skill in the system prompt, body behind `load_skill`

Discovery (`skills/mod.rs:discover_skills`) walks, in order: `<project>/.agents/skills`, `.goose/skills`, `.claude/skills`, then the skill dirs of enabled project-scoped plugins, then global `~/.agents/skills`, `<config-dir>/skills`, `~/.claude/skills`, `~/.config/agents/skills`, then the skill dirs of enabled user-scoped plugins, then built-ins. Every `SKILL.md` found recursively is parsed (frontmatter `name` and `description`; the body is kept in memory but not surfaced). First occurrence of a name wins, so project skills shadow global ones and both shadow built-ins.

The model sees two things up front:

1. One line per skill in the system prompt: name plus the full description.
2. A single `load_skill` tool, regardless of how many skills are installed.

There is no skills platform extension. `SkillOperation` is registered as a state-machine operation in `agents/state_machine_builder.rs`; what the model sees is the standalone `# Skills` section contributed by `SkillOperation::prompt_parts` and the `load_skill` tool from its `inference_tools`.

`load_skill(name)` returns the rendered skill body as a tool result. `load_skill(name: "skill/relative/path")` returns a supporting file; `skills/supporting_files.rs` rejects `..` and absolute path components and then opens the skill root and each component in turn with symlink-refusing opens, so reads stay inside the skill directory, and a supporting file longer than `GOOSE_MAX_TOOL_RESPONSE_SIZE` characters (200,000 by default) errors instead of truncating. Loaded content sits in conversation history like any tool result. There is no unload, and nothing pins it either.

Tool-pair summarization is the eviction path, and it is off by default; when enabled it treats a loaded skill as an ordinary tool response. `context_mgmt/mod.rs:tool_ids_to_summarize` picks the ten oldest agent-visible tool request/response pairs once the tool-call count outside the current turn exceeds `cutoff + 10` — the current turn's own tool calls are passed in as `protect_last_n` and are never eligible — and each pair is replaced by a one-sentence LLM summary (`summarize_tool_call`, driven by `agents/state_machine/ops_tool_pair_compaction.rs`). `cutoff` is `(3 * context_limit * threshold) / 20_000` clamped to 10..500 — 24 on a 200K-token model at the default 0.8 threshold — and `GOOSE_TOOL_CALL_CUTOFF` overrides it. It runs only when `GOOSE_TOOL_PAIR_SUMMARIZATION=true` (`context_mgmt/mod.rs:tool_pair_summarization_enabled` defaults to false), and never with a provider that manages its own context. So with it enabled, a skill body loaded early in a long session ends up as one sentence describing that a skill was loaded, with no way to mark it durable.

The catalog side of the design is one mechanism: metadata only until loaded. There is no token budget, no cap on skill count, no description truncation, and no relevance filtering or retrieval. n skills cost n system-prompt lines every turn, and a long description costs its full length. Discovery re-scans the filesystem on every prompt build and every `load_skill` call, so skills added mid-session appear on the next turn (asserted in `agents/state_machine/tests/prompt_skill_lifecycle.rs`).

Skills also double as slash commands: `/name args` renders the same loaded-skill block and injects it as an agent-visible user message, resolved host-side without a model round-trip (`SkillOperation::commands`, `crates/oi-kit-agent/src/skills/operation.rs:run_skill_command`). A skill whose name matches a built-in command or a recipe-mapped slash command is not reachable this way: `agents/state_machine_builder.rs` appends the skills operation last to the `SlashCommandOperation`, which runs the first command answering to the name (asserted in `prompt_skill_lifecycle.rs:builtin_commands_win_over_skills_and_recipes`). A skill invoked this way arrives as a user message rather than a tool response, so tool-pair summarization never touches it. `/skills` lists every installed skill with its description as a user-visible, agent-invisible assistant message (`SkillOperation::installed_skills`), so the listing costs the model nothing.

## MCP tools: every enabled extension's tools go in the tool spec

Each provider call collects all tools from all enabled extensions (MCP tools via `crates/oi-kit-agent/src/mcp/lease.rs:ExtensionLease::tools` (aliased as `McpLease`), called from `ops_toolcalling.rs:GooseExtensions::tools` and assembled per session lease by `crates/oi-kit-agent/src/mcp/lease.rs:ToolCatalog::build` from each extension's `public_tools`, cached per extension and invalidated on `tools/list_changed`; platform-extension tools via `agents/tool_snapshot.rs:ToolSnapshot::platform_tools`, called from `ops_platform_extensions.rs:inference_tools`). There is no per-tool cap, schema truncation, or search. Tools are sorted by name before sending — the comment in `reply_parts.rs:prepare_inference_tools` says stable ordering matters for prompt caching. Each extension's MCP `instructions` string is also injected into the system prompt's `# Extensions` section (built by `ops_toolcalling.rs:extension_prompt_parts`, called from `prompt_parts` there and in `ops_platform_extensions.rs`), one `## <name>` block per extension.

Three model-facing mitigations exist, the first two at extension granularity:

1. Runtime enable/disable. The Extension Manager platform extension (`agents/platform_extensions/ext_manager.rs`) exposes `search_available_extensions` (returns one `- name - description` line per disabled extension, plus the list of enabled ones) and `manage_extensions` (enable/disable by name). The system prompt primes this: "You can dynamically enable or disable extensions as needed" and warns that history may reference extensions that are no longer active. So the intended pattern is a small enabled set, with the model pulling in more when a task needs them.

2. Code mode (`agents/platform_extensions/code_execution.rs`, feature `code-mode`, compiled into goose-cli by default but `default_enabled: false`). When enabled, `prepare_inference_tools` drops every tool that doesn't belong to a first-class platform extension (developer, analyze, summon, and code_execution itself — those with `unprefixed_tools: true`) and doesn't carry an MCP-Apps `ui.resourceUri`. MCP tools become `await tools.call("extension__tool_name", { ... })` calls inside JavaScript run by `execute_javascript` (an embedded `boa_engine` interpreter, `agents/platform_extensions/javascript.rs`), discovered on demand via `list_functions` and `get_function_details`. Code mode also drops the `# Extensions` section entirely — `PromptManager::build_system_prompt` renders `prompts/system.md` `without_extensions()`, and `ops_toolcalling.rs:prompt_parts` and `ops_platform_extensions.rs:prompt_parts` return before building their own copies. The skill list survives, because `SkillOperation::prompt_parts` contributes it independently of the extensions block, and `load_skill` stays in the tool spec: it carries no extension owner, and the catalog filter in `prepare_inference_tools` keeps owner-less tools named `LOAD_SKILL_TOOL_NAME` (asserted in `prompt_skill_lifecycle.rs:load_skill_stays_a_direct_tool_in_code_mode`).

3. Tool deferral (`GOOSE_TOOL_DEFERRAL=lookup`, off when unset; read in `agents/services.rs`). `ops_toolcalling.rs:GooseExtensions::tools` removes every model-visible tool of a non-platform (MCP) extension from the tool spec unless it is named in `GOOSE_TOOL_DEFERRAL_ALWAYS_LOAD` (comma-separated exact model-visible names) or has been enabled, and `ToolDeferralOperation::inference_tools` adds an `enable_tools(tool_names)` tool ("Enable MCP tools listed in the system instructions. Call them in your next response."). Platform-extension tools stay eager. `prompt_parts` appends to the `# Extensions` block one line listing the deferred tools by name only — "MCP tools available to enable: <sorted names>. Call enable_tools with exact tool_names before using them. Their schemas become available on your next response. Enabling does not execute a tool." — and drops the "Each of these extensions provides tools that are in your tool specification." sentence. Enablement is not stored anywhere: `ops_toolcalling.rs:enabled_tools` re-derives it every call from successful `enable_tools` responses in the session conversation, so after `/compact` or `/clear` the schemas leave the spec again (asserted in `agents/state_machine/tests/tool_lifecycle.rs:deferred_tools_follow_the_conversation_lifecycle`). Deferral is off whenever code mode is enabled (`ToolDeferral::applies`).

Outside deferral, per-tool trimming exists only as static config: every extension config carries an `available_tools` allowlist (`agents/extension_config.rs:is_tool_available`), and `crates/oi-kit-agent/src/mcp/mod.rs:fetch_public_tools` skips any tool not in it. Empty means all tools, which is the default everywhere. The model cannot change it mid-session.

## Exact rendered context for skills

The skill list (`SkillOperation::prompt_parts`), which is what the model sees, is its own system-prompt section:

```
# Skills

You have these skills at your disposal. Load one when it can help with the task or when the user asks for it:
- review: Review newly added code
```

The single tool in the tool spec (bare name; `operation.rs:load_skill_tool`):

```
load_skill
Load a skill's full content into your context so you can follow its instructions.

Skills are listed in your system instructions. When you need to use one, load it first to get the detailed instructions.

parameters: { name: string (required), args?: string }
```

A `load_skill` call returns this as the tool result (`SkillOperation::load_skill`, which renders via `skill_content_with_args` and `loaded_skill_context` in `crates/oi-kit-agent/src/skills/mod.rs`); the Supporting Files section appears only when the skill directory contains files besides `SKILL.md`:

```
# Loaded Skill: review (skill)

Review newly added code

## Content

<full SKILL.md body; $ARGUMENTS, $ARGUMENTS[n], $1, and frontmatter-declared $name placeholders replaced when args were passed, or `ARGUMENTS: <raw args>` appended when the body has no placeholder>

## Supporting Files

Skill directory: /path/to/project/.agents/skills/review

Relative paths in this skill resolve from the skill directory. The shell tool runs in the session working directory, so use the resolved path below or `cd` into the skill directory before running supporting scripts.

- guide.txt → /path/to/project/.agents/skills/review/guide.txt (load_skill(name: "review/guide.txt"))
```

## Comparison

| | Skills | MCP tools |
|---|---|---|
| Upfront cost | one line per skill (name + full description), every turn | full schemas for every tool of every enabled extension, every call |
| Budget / truncation | none | none |
| Full detail loaded | `load_skill` tool result, summarized down once it ages past the tool-pair cutoff when `GOOSE_TOOL_PAIR_SUMMARIZATION` is on | already in the tool spec |
| Reduction lever | metadata-only disclosure; nothing else | disable extensions at runtime; opt-in code mode hides non-first-class tools behind `execute_javascript`; opt-in `GOOSE_TOOL_DEFERRAL=lookup` lists MCP tool names only and loads schemas via `enable_tools` |
| Granularity | per skill | per extension at runtime; per tool via `enable_tools` under deferral, otherwise only via a static `available_tools` allowlist |

## Verification

- Skill list and slash-command rendering: `crates/oi-kit-agent/tests/skill_operation.rs:lists_skills_in_the_prompt_and_runs_them_as_commands` asserts the `- review: Review a component` line in the `skills` prompt part.
- State machine: `prompt_skill_lifecycle.rs` asserts the description is in the system prompt while the body is not, that the body arrives as a tool response after `load_skill`, that supporting files load via `name/path`, and that a skill written to disk mid-session shows up without restart.
- No-cap claim: `SkillOperation::prompt_parts` formats all discovered skills with no length or count checks; `discover_skills` has no limit.
- All-tools-in-spec claim: `crates/oi-kit-agent/src/mcp/lease.rs:ToolCatalog::build` aggregates every enabled extension's `list_tools` (via `public_tools`) (subject to each config's `available_tools` allowlist); the only filters in `prepare_inference_tools` are code-mode disclosure and MCP-Apps model visibility.
- Skill-eviction claim: `tool_ids_to_summarize` selects by position among agent-visible tool requests with no exemption for `load_skill`, and `context_mgmt::tests::test_compute_tool_call_cutoff_scales_with_context` pins the cutoffs (10 at 50K context, 24 at 200K, 120 at 1M).
- Ran `cargo test -p goose --lib -- prompt_and_skill_lifecycle prompt_manager::tests skills::client` at this commit: 20 passed, 1 failed. The failure is environmental: `test_all_platform_extensions` fails on this machine because the goose crate's default features don't include `code-mode`, so the checked-in snapshot's `## code_execution` block never renders here even though the fixture enables all platform extensions (per-OS behavior and the code-mode feature gate account for the diff). The snapshot diff itself is a live demonstration of the no-cap claim: 20+ real skills rendered one bullet each with multi-hundred-word descriptions injected verbatim.
