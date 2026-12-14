# opencode: skill and MCP tool context handling

Source: `clients/opencode` (sst/opencode, `dev` branch, checked out at commit 4fae53fc3a3e393fe80f52a28a45c601fc48a5f2). The `opencode` binary (`packages/cli`, `@opencode/cli`) runs the v2 implementation in `packages/core` via `packages/server`; the v1 `packages/opencode` package is no longer in the tree (see the note at the end).

## Skill discovery

`packages/core/src/config/plugin/skill.ts` (`Plugin` and `CompatibilityPlugin`) scan (`packages/core/src/config/plugin/skill-scan.ts`) for top-level `*.md` files and `SKILL.md` files up to 6 directories deep (hidden directories and `node_modules`, `venv`, `__pycache__` skipped, no descent below a directory holding a `SKILL.md`) with YAML frontmatter, parsed by `packages/core/src/config/plugin/skill-file.ts` (`name` optional, defaulting to the skill ID — the directory name, or the file name for a top-level `*.md`; `description` optional):

- `~/.claude/skills/` and `~/.agents/skills/`
- `.claude/skills/` and `.agents/skills/` in every directory walking up from the working directory to the filesystem root
- `{skill,skills}/` under opencode config directories
- extra paths and remote `http(s)` URLs from the config `skills` array (each URL serves an `index.json` listing skills and their files, downloaded into a local cache and scanned from there)

The global `~/.claude` and `~/.agents` sources are skipped by the config option `global: false` (`packages/core/src/config.ts:82`), and all `.claude` sources by `claude: false` (`packages/core/src/config.ts:85`, set by `OPENCODE_DISABLE_CLAUDE_CODE` or `OPENCODE_DISABLE_CLAUDE_CODE_SKILLS`). Two built-in skills (`opencode` and `report`, `packages/core/src/plugin/skill.ts`) are registered by a plugin that activates before config skill discovery, so a user skill with the same ID overrides them. Skill directories are watched and rescanned (debounced 100 ms) on file changes and on `config.updated`. A skill whose frontmatter sets `metadata.opencode/autoinvoke: false` or `disable-model-invocation: true` stays loadable but is left out of the model-facing list. Each skill's full markdown body is parsed and kept in server memory, but memory is not model context — the body never reaches the model until requested.

### Skills from MCP servers

opencode declares the MCP Skills extension (`io.modelcontextprotocol/skills`) and a built-in plugin (`packages/core/src/plugin/mcp-skill.ts`, activated after config skill discovery) registers each skill a connected server lists through `skills/list` as `<server>:<name>` (same-named skills of one server are told apart by differing path segments joined with `.`). The listed frontmatter `description` goes into the same skill list; nothing is read from the server until the skill or one of its files is used. A skill ID that is already registered (a local or built-in skill) is not taken, and skills whose resources are `dynamic` are not registered. The model can also load an unlisted skill by `<server>:<SKILL.md uri>`, which the server confirms through `skills/get`. Such skills have a `skill://<id>/SKILL.md` path, so their files are listed and read as `skill://` URIs; each file is fetched from the server on first use and checked against the listed size and digest. When loaded, the body is prefixed with `This skill comes from MCP server "<server>", not from this machine.`

## What goes into model context

Two things, and only two:

1. A static `skill` tool (`packages/core/src/tool/plugin/skill.ts`), whose description is two fixed sentences (the `description` constant) with a single `id` parameter. It does not enumerate skills.
2. A skill list in the system prompt (`packages/core/src/skill/instructions.ts`): three fixed intro lines plus one `<skill>` XML element per skill containing ID, name, and description. It is a tracked instruction: the session's first render goes into the system prompt, and later changes arrive mid-session as deltas (`New skills are available in addition to those previously listed:`, `The following skill IDs are no longer available and must not be used: ...`, or a full restatement prefixed `The available skills have changed.`).

The body of each skill is loaded only when the model calls the `skill` tool. The tool asks permission, then returns the full SKILL.md body, the skill's base directory, and a sampled file listing of up to 10 files from the skill directory (sorted glob, excluding SKILL.md itself; empty for a top-level `*.md` skill). In-memory skills registered with a `skill://<id>/SKILL.md` path (such as the two built-ins) instead get `skill://<id>` as the base directory and up to 10 of the extra in-memory files registered with them listed as `skill://<id>/<file>` URIs; the `read` tool resolves `skill://` URIs against that in-memory content, asserting both the `skill` and `read` permissions. An unknown ID fails with `Unable to load skill <id>`. The user can also attach skills to a prompt directly; their bodies are injected in the same `<skill_content>` shape (`packages/core/src/session/prompt.ts:74`).

## How skill bloat is bounded

- Per-skill cost in the system prompt is 5 XML lines: the open and close tags plus ID, name, and description. The body stays on disk.
- Skills without a `description` are excluded from the list entirely (`SkillInstructions.load` filters them), so they are effectively invisible to the model.
- Per-agent permission rules can deny individual skills (filtered out of the list) or the whole `skill` permission (the entire section and the tool are omitted).
- There is no tool-output pruning. Compaction (`packages/core/src/session/compaction.ts`) summarizes older messages and keeps the newest 15,000 tokens verbatim beside the summary; a loaded skill gets no special protection: in the summarized part skill outputs are sent whole when the history fits and otherwise, oldest exchanges first, cut to their first and last 1,000 chars and then left out like any other tool output, and in the kept part they are truncated to 1,250 chars like any other tool output. User-attached skills render in the kept part as `[Skill activated: <name>]` followed by the full body.

There is no cap, budget, or pagination on the list itself. With N described skills the system prompt grows linearly; the mitigation is entirely "metadata only, body on demand".

## MCP tools, by contrast

Default behavior (`packages/core/src/tool/mcp.ts:93-98`, `packages/core/src/tool/runtime.ts:410`, `packages/core/src/tool.ts:638`): MCP tools go through Code Mode. Individual MCP tools are not sent as function tools. A single `execute` tool (`packages/core/src/codemode/tool.ts`) runs a script in a confined JS interpreter where MCP tools appear as namespaced functions (`tools.server.tool(...)`). Its description is fixed; the catalog is a tracked `# Code Mode` system prompt instruction (`packages/core/src/codemode/instructions.ts`, built in `packages/core/src/codemode/catalog.ts`) in which only pinned tools get a full signature. Each namespace (one per MCP server) is listed by name and description only, with no tool count, marked ` (more: search)` when some but not all of its tools are pinned. Unpinned top-level (non-namespaced) tools are listed by name with the first sentence of their description, in registration order until a 2,000 estimated-token budget (chars/4, `BUDGET`, `packages/core/src/codemode/catalog.ts:141`) would be passed, then one fixed ``More tools aren't listed here: find them with `search(...)`.`` line; a `search(...)` function inside the sandbox covers whatever is not shown. Mid-session changes are sent as diffs of the rendered blocks, or as the whole catalog restated when that is shorter. A server with `codemode: false` in config instead has every tool registered as an individual function tool named `server_toolname`, full JSON schema included, on every request, with no deferral, no budget, and no search layer. A built-in plugin (`packages/core/src/plugin/mcp-codemode-defaults.ts`) sets `codemode: false` on servers with no `codemode` in config that are Code Mode themselves (an `executor mcp` local command or an `executor.sh` URL), so their own Code Mode is not nested inside opencode's. For PostHog MCP URLs with no `mode` query parameter or `x-posthog-mcp-mode` header, the same plugin instead adds the header `x-posthog-mcp-mode: tools`, so PostHog exposes its individual tools and opencode's Code Mode stays on. The controls are subtractive:

- per-server `disabled: true` in config
- permission rules (agent- or session-level) remove wholly denied tools from the request entirely (`packages/core/src/tool.ts:637`), rather than showing them and blocking at call time
- MCP server `instructions` go into an `<mcp_instructions>` system prompt block, but only for servers with at least one non-denied tool (and, for Code Mode servers, only when `execute` is not denied)

MCP *resources* are never enumerated in context; two fixed tools (`list_mcp_resources`, which also returns resource templates, and `read_mcp_resource`, `packages/core/src/tool/plugin/mcp-resource.ts`) are registered as Code Mode tools in the `opencode` namespace, and the model pages through them by calling those tools.

This is the only token-budgeted context surface in the codebase — skills got progressive disclosure from the start, while MCP tools get it by default through Code Mode.

## v2 note

The v1 implementation (`packages/opencode`) is no longer in the tree on `dev`; everything above describes `packages/core`, which the `opencode` binary runs. When the skill guidance goes away entirely, the tracked instruction emits `Skill guidance is no longer available. Do not use any previously listed skill.`

## Exact context formatting

System prompt block, built by `render` in `packages/core/src/skill/instructions.ts`. It is combined with the other tracked instructions into the system message, after the Code Mode catalog, MCP instructions, and references and before discovered instruction files and the environment (`packages/core/src/session/context.ts:257-271`):

```
Skills provide specialized instructions and workflows for specific tasks.
Use the skill tool to load a skill when a task matches its description.
The user may also invoke a skill directly. When that happens, its instructions appear in the conversation as a <skill_content> block, the same shape the skill tool returns. A skill that is already present this way does not need to be invoked again.
<available_skills>
  <skill>
    <id>my-skill</id>
    <name>my-skill</name>
    <description>Use when the user asks to frobnicate widgets.</description>
  </skill>
  <skill>
    <id>other-skill</id>
    <name>other-skill</name>
    <description>Use for other-task workflows.</description>
  </skill>
</available_skills>
```

With zero described skills the block is omitted from the system prompt entirely (`packages/core/src/skill/instructions.ts:72`).

The `skill` tool description, verbatim (`packages/core/src/tool/plugin/skill.ts:20-24`):

```
Load a specialized skill's instructions and resources into the current conversation when the task at hand matches its description.

The skill ID must match an available skill or a skill explicitly referenced by the user.
```

Tool output when the model calls `skill` with `{"id": "my-skill"}`:

```
<skill_content name="my-skill">
# Skill: my-skill

...full SKILL.md body after frontmatter...

Base directory for this skill: /path/to/.claude/skills/my-skill
Relative paths in this skill (e.g., scripts/, reference/) are relative to this base directory.
Note: file list is sampled.

<skill_files>
<file>/path/to/.claude/skills/my-skill/scripts/run.py</file>
<file>/path/to/.claude/skills/my-skill/reference/api.md</file>
</skill_files>
</skill_content>
```

## Verification

- Ran `Skill.fmt` directly with `bun` against the repo source (three sample skills, one without a description). The `<available_skills>` block above is the verbatim output; the undescribed skill was excluded, and a list of only undescribed skills rendered `No skills are currently available.`
- The `skill` tool description above is the verbatim content of the `description` constant in `packages/core/src/tool/plugin/skill.ts`.
- Ran the repo's own suites `test/skill/skill.test.ts`, `test/tool/skill.test.ts`, `test/session/system.test.ts`, `test/session/compaction.test.ts` with `bun test`: 80 passed, 1 skipped, 0 failed.
- Confirmed in source: `TOOL_OUTPUT_MAX_CHARS = 1_250` (`packages/core/src/session/recent-text.ts:6`), `TRANSCRIPT_CLIP = 2_000` (`packages/core/src/session/compaction.ts:147`), and default `keep: 15_000` (`packages/core/src/session/compaction.ts:275`); permission-denied tools removed from the request (`packages/core/src/tool.ts:637`); code-mode catalog budget `BUDGET = 2_000` estimated tokens for unpinned top-level tools (`packages/core/src/codemode/catalog.ts:141`) at `CHARS_PER_TOKEN = 4` (`packages/core/src/util/token.ts:3`); MCP tools default to Code Mode via `defaultCodeMode = (tool) => tool.options?.codemode !== false` (`packages/core/src/tool/runtime.ts:410`), with `codemode: tool.codemode === false ? false : ...` set for MCP tools (`packages/core/src/tool/mcp.ts:93-98`).
