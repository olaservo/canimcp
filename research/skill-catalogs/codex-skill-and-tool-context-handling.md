# How Codex CLI keeps skills and MCP tools from bloating context

Notes from reading the `openai/codex` source (`clients/codex`, checked out at commit a7bb0088b71ee078364f8c5a94bfb3596878019d). File references are relative to `codex-rs/`.

## Skills: a budgeted one-line catalog, bodies loaded on demand

Discovery parses only the YAML frontmatter of each `SKILL.md` (`skills/src/parser.rs`). The catalog the model sees is one line per skill: `- name: (file: path)` by default (descriptions are dropped by the default-on `Feature::OmitSkillDescriptions`, `omit_skill_descriptions`), or `- name: description (file: path)` with that flag off, wrapped in a `<skills_instructions>` developer message together with usage instructions (`ext/skills/src/catalog_prompt.rs`, `render.rs`).

The full skill body is never injected up front. The prompt instructs the model to read `SKILL.md` itself (via file access or the `skills.read` tool) when a skill is triggered — the "progressive disclosure" section in `catalog_prompt.rs`. Exceptions: when the user explicitly invokes a skill (`$name` mention or structured selection), the body is injected as a `<skill>` fragment, truncated at 8,000 bytes with a user-visible warning (`ext/skills/src/extension.rs`, `render.rs:truncate_main_prompt_contents`).

### The metadata budget

`render.rs` gives the whole catalog a budget (`skill_metadata_budget`):

- 2% of the model's context window in tokens (100k window → 2,000 tokens; 400k → 8,000), using a 4-bytes-per-token approximation (`utils/string/src/truncate.rs`).
- If the user configures `max_context_tokens`, that value capped at 10,000 tokens.
- Fallback when no window is known: 8,000 characters.

Each description is also individually capped at 1,024 characters before budgeting.

When the catalog exceeds the budget, degradation happens in stages (`allocate_skill_lines`):

1. Everything fits → render fully.
2. Over budget but the minimum lines (name + path, no description) fit → distribute the remaining budget across descriptions one character at a time, round-robin, so no skill monopolizes it.
3. Even minimum lines don't fit → keep lines until the budget runs out, drop the rest, and append `- N additional skills omitted from this bounded skills list.`

A second lever is path aliasing: shared directory prefixes are replaced with short aliases (`r0`, `e0`, …) declared in a "Skill roots" table, and the renderer compares the aliased and absolute renders, keeping whichever includes more skills / truncates less (`aliased_render_is_better`). With three catalogs (executor, cloud, host) it tries aliasing each combination and picks the best (`render_prepared_skill_catalogs`, `combined_render_is_better`). An under-development, default-off flag (`Feature::CompressSkillPaths`) further shortens host rows whose folder matches the skill name to `- name [r0]: description`, with the intro replaced by a rule telling the model to read `r0/name/SKILL.md` (`host_aliases.rs:compact_root`, `catalog_prompt.rs:COMPACT_HOST_PATHS`). A second under-development, default-off flag (`Feature::PathlessHostSkills`, overridable per model by `model_info.pathless_host_skills`) drops host paths entirely when the `skills.read` tool is exposed: host rows render as `- name: description` (`SkillLineFormat::HostName`) and the model is told to pass the listed name as `package` to `skills.read` (`catalog_prompt.rs:HOST_READ_INSTRUCTIONS`).

The user is told when this machinery drops skills: `SkillRenderReport::warning_message` emits "Exceeded skills context budget. All skill descriptions were removed and N additional skills were not included..." when any skill is omitted; description shortening alone produces no warning.

### Injected once, not every turn

The catalog is a "world state" section (`ext/skills/src/world_state.rs`). On each turn the renderer compares against the previously injected snapshot and returns nothing if the body is unchanged, so the list appears once in history and is re-injected only when the catalog actually changes. An under-development, default-off flag (`Feature::SkillCatalogDeltas`, `ext/skills/src/catalog_delta.rs`) instead publishes only added or edited skills (`### Added or updated skills:`) against one cumulative metadata budget per context window, reset on compaction.

### Grouped catalog layout (opt-in)

A second catalog format exists behind `SkillCatalogLayout` (`legacy` default, `descriptions`, `descriptions_and_names`), chosen by `[skills] catalog_layout` in config or else the model catalog's `skill_catalog_layout`; "Defaults to legacy if neither specifies a layout" (`config/src/skills_config.rs`, `ext/skills/src/preparation.rs`). A non-legacy layout replaces the per-source catalogs with one `grouped_skills` world-state section (`ext/skills/src/prompt_catalog/`): one row per plugin or standalone skill under `### Available plugins and skills`, e.g. `- notes [cloud, executor via skills.installations, r0/notes:find/SKILL.md] (plugin, 1 skill) - Organize notes. | find` (child skill names appended only with `descriptions_and_names`). Budgeting (`prompt_catalog/budget.rs`) uses the same `skill_metadata_budget`, reserves every row's name + locations first, caps each row at 100 tokens (`ENTRY_TOKENS`), and binary-searches a common per-row ceiling for descriptions, clipping with `...`; rows whose minimum can't fit are dropped. Later turns append only new or changed rows under `## Added or updated plugins and skills` against the remaining window budget, reset when the full section re-renders (including compaction).

### No retrieval selection

The skills extension contains no selector that scores skills against the user's message: `ext/skills/src/lib.rs` declares no retrieval module, and the only selection logic (`ext/skills/src/selection.rs:collect_explicit_skill_mentions`) picks skills the user explicitly mentions. So today the mitigation is budgeted truncation, not retrieval.

## MCP tools: deferred by default, discovered via BM25 search

The skills catalog is a text list the model reads; MCP tools are actual tool definitions, and Codex avoids sending them at all when it can.

In `core/src/mcp_tool_exposure.rs`, every MCP tool is registered as `Deferred` when the model supports the search tool, `Direct` otherwise:

```rust
let exposure = if search_tool_enabled { ToolExposure::Deferred } else { ToolExposure::Direct };
```

`Deferred` means omitted from the initial model-visible tool list (`tools/src/tool_executor.rs`). Instead the model gets one `tool_search` tool (`core/src/tools/handlers/tool_search.rs`) that runs BM25 over the deferred tools' name/description metadata and returns up to 8 matching tool specs, which are added to the next model call with `defer_loading: true`. The `tool_search` description lists only the connected sources (server names plus a one-line description each, capped in aggregate), so with many servers the upfront cost is roughly one line per server rather than full schemas per tool. Whether that source list rides in the tool description or in a world-state section is feature-flagged (`Feature::DeferredToolWorldState`).

`search_tool_enabled` is the model catalog's `model_info.supports_search_tool` flag (`core/src/tools/spec_plan.rs`), so for models without it — unknown slugs on fallback metadata set it to `false`, while the Bedrock `global.`/`us.` routing variants inherit it from their base model — Codex falls back to sending all MCP tools directly; the deferral only protects models whose catalog entry enables the search tool.

Additional levers:

- Per-server config `enabled_tools` / `disabled_tools` filters tools, and `omit_tools_from` can remove a server's tools from specific surfaces (direct, deferred, code mode) (`core/src/tools/spec_plan.rs:apply_mcp_tool_exposure_policy`).
- Tools from a server are grouped into an `mcp__<server>` namespace, deduplicating shared description text.
- Agent-plugin MCP servers get hard byte caps on schemas: 8,000 bytes per tool spec, 64,000 bytes total; tools over the cap are dropped (`core/src/mcp_tool_exposure.rs`).
- In code mode, tools are not sent as tool definitions at all; they become callable functions inside a single `exec` freeform tool whose description lists them (`core/src/tools/code_mode/`).

## Exact rendered output

The catalog is one developer-role message, wrapped in literal marker tags (`context-fragments/src/fragment.rs` renders `{start_marker}{text}{end_marker}`; the body starts and ends with `\n`). The minimal form, asserted verbatim in `ext/skills/tests/skills_extension.rs:391`:

```
<skills_instructions>
## Skills
A skill is a set of instructions provided through a `SKILL.md` source. Below is the list of skills that can be used. Each entry includes a name, description, and source locator. `file` locators are on the host filesystem, `executor package` locators are owned by their execution environment, `cloud package` locators are opaque package identifiers, and `custom resource` locators use their provider's access mechanism.
### Available skills
- demo: Demo skill. (file: /path/to/.codex/skills/demo/SKILL.md)
</skills_instructions>
```

With the default-on `Feature::OmitSkillDescriptions`, the intro reads "Each entry includes a name and source locator." and the line renders as `- demo: (file: /path/to/.codex/skills/demo/SKILL.md)` (`catalog_prompt.rs:render_available_skills_body`, `render.rs:render_with_description`).

When the model supports skills usage instructions (`model_info.include_skills_usage_instructions`), a `### How to use skills` section follows the skill lines inside the same block, containing the trigger rules and progressive-disclosure steps from `catalog_prompt.rs` (`SkillPrompt::usage_instructions`, ~25 lines starting `- Discovery: The list above is the skills available in this session ...`).

Under budget pressure with a shared path prefix, the aliased variant swaps the intro text and inserts a roots table (formats asserted in `render_tests.rs:724-726`):

```
<skills_instructions>
## Skills
A skill is a set of local instructions to follow that is stored in a `SKILL.md` file. Below is the list of skills that can be used. Each entry includes a name, description, and a short path that can be expanded into an absolute path using the skill roots table.
### Skill roots
- `r0` = `/path/to/.codex/plugins/cache/openai-curated/example/hash1234567890/skills-with-a-very-long-shared-prefix`
### Available skills
- shared-root-skill-0: Description. (file: r0/skill-0/SKILL.md)
- shared-root-skill-1: Description. (file: r0/skill-1/SKILL.md)
</skills_instructions>
```

Other degraded forms keep the same shape: a truncated description is simply cut mid-string, a description-less line renders as `- name: (file: path)`, and omissions append `- N additional skills omitted from this bounded skills list.`

An explicitly invoked skill arrives as a separate user-role message (`ext/skills/src/fragments.rs:SkillInstructions`):

```
<skill>
<name>demo</name>
<path>/path/to/.codex/skills/demo/SKILL.md</path>
Full SKILL.md contents here, truncated at 8,000 bytes.
</skill>
```

## Comparison

| | Skills | MCP tools |
|---|---|---|
| Upfront cost | One line per skill (name + path by default; name + truncated description + path with `omit_skill_descriptions` off) | One line per server (source list); zero per tool when deferred |
| Budget | 2% of context window (cap 10k tokens), staged degradation | Not budgeted per se; avoided via deferral. Byte caps only for agent-plugin servers |
| Full detail loaded | Model reads `SKILL.md` on trigger; explicit mention injects body (8KB cap) | `tool_search` (BM25, default 8 results) loads specs for the next call |
| Retrieval | None | Live default whenever the model supports `tool_search` |

The asymmetry makes sense: skill descriptions are the trigger mechanism (the model must see them to know when to use a skill), so they can only be compressed, not hidden (the default-on `Feature::OmitSkillDescriptions` nonetheless drops them from the catalog, and the usage instructions then say "name shown above" instead of "description shown above"). Tool schemas are only needed at call time, so they can be hidden entirely behind search.

## Verification

- Budget values and staged degradation are asserted in `ext/skills/src/render_tests.rs` (`catalog_budget_uses_context_percentage_or_character_fallback`, `path_aliases_retain_every_skill_under_budget_pressure`, `catalog_emits_omission_marker_when_every_minimum_skill_line_exceeds_budget`, `catalog_report_counts_partial_description_truncation`). Ran `cargo test -p codex-skills-extension --lib render`: 23 passed, 0 failed.
- Deferred-by-default MCP exposure: `core/src/mcp_tool_exposure.rs:158` plus `tool_executor.rs` doc comments; BM25 + `defer_loading: true` output asserted in `core/src/tools/handlers/tool_search.rs` tests.
- One-time injection of the skills catalog: change-detection in `ext/skills/src/world_state.rs:180-193`.
