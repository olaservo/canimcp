# How Hermes Agent handles skill and MCP tool context

Notes from reading the Hermes Agent source (`clients/hermes-agent`, checked out at commit c2269ee7d069adaa2be9bdeb1e35b8f6cf9c8fcb). File references are relative to the repo root. Rendered examples below were produced by running the repo's own code against a seeded skills directory and a synthetic tool catalog.

## Skills: a categorized index in the system prompt, bodies behind `skill_view`

Discovery scans, in precedence order: project-local dirs (`./.hermes/skills`, `./.agents/skills` at the git root, and only when that root is listed in `skills.trusted_project_dirs` — an untrusted checkout's skills are discoverable enough for the CLI to print a "run `hermes skills trust`" notice and nothing more), the profile-local `~/.hermes/skills/`, an optional `skills.create_dir` (when configured, follows immediately after the local dir so agent-created skills there are discovered, trusted, and modifiable — `agent/skill_utils.py:382`), and read-only external dirs from `skills.external_dirs` in config. Project skills shadow profile skills and list with a `[project]` tag; a lower-tier copy (e.g. an external skill whose name a local skill already owns) is shadowed and logged; a same-tier collision between two different skills is deliberately not resolved — each entry lists under its exact relative path (`agent/skill_utils.py:468`) — a copy that also shares that relative path is not listed, and the index carries a rename note for it instead — and `skill_view` refuses the bare name with an ambiguous-name error (`tools/skills_tool.py:685`).

The model sees an index built by `build_skills_system_prompt` (`agent/prompt_builder.py:1245`): skills grouped by category (the directory path under the skills root; a category holding a single skill collapses to that one top-level row with no header), one line per skill, wrapped in `<available_skills>` tags, preceded by a fixed ~260-token instruction block ("## Skills" — scan the list, load anything relevant with `skill_view(name)`, patch stale skills with `skill_manage`). A category can ship a `DESCRIPTION.md`, but the index does not render it: category headers are the bare category name. Full content loads through the `skill_view` tool, which returns SKILL.md plus a `linked_files` dict naming the skill's references/templates/scripts; those load individually via a `file_path` parameter, so disclosure is progressive inside a skill too.

### What keeps the index small

- **60-character descriptions.** `extract_skill_description` clips every description to `SKILL_PROMPT_DESC_LIMIT = 60` chars (`agent/skill_utils.py:846`) by default — a profile can widen this with `skills.index_desc_limit`, clamped to 60..1024 (`get_skill_desc_limit`), and `skill_manage` then accepts descriptions up to that width — cutting at the last word boundary before the limit and appending `...` (57 + `...` only when a single word has no boundary). This is the main bloat control: a skill author can write a long description but the index never pays for it.
- **Offer-time filtering.** Skills are dropped from the index (but stay loadable) when they fail platform gating, environment gating (e.g. kanban-only or s6-only skills outside those runtimes), per-platform disabled lists, or conditional-activation rules in frontmatter: `requires_tools`/`requires_toolsets` hides a skill whose tooling is absent, and `fallback_for_tools`/`fallback_for_toolsets` hides a fallback skill when the primary tool is present, and `session_platforms` hides a skill outside the gateway channels it is for (`agent/prompt_builder.py:1180`).
- **Posture demotion, never removal.** An opt-in "focus" mode while coding demotes non-coding categories to a single names-only line (`devops [names only]: a, b, c`). A comment at `agent/prompt_builder.py:1316` states the invariant: entries are never removed entirely, because agent-created skills are the model's project memory and models don't call `skills_list` to rediscover what the index stops showing them.
- **No overall budget.** There is no token cap on the index; n skills cost n lines. Measured over the 43 bundled skills (`find skills -name SKILL.md | wc -l`): the `<available_skills>` body is ~3.1KB (~0.8K tokens by the chars/4 rule). A `hermes prompt-size` diagnostic attributes bytes per skill (index line + on-disk SKILL.md size) so users can see what each skill costs.

### Caching and lifecycle

The index is expensive to build (a filesystem walk parsing every SKILL.md), so it is cached at three layers: an in-process LRU of 32 rendered prompts keyed by (skills dir, tiered project/create_dir/external roots, the mtime/size of every SKILL.md and DESCRIPTION.md under those roots, available tools/toolsets, platform, disabled set, demoted categories, one-shot variant, plugin-registered skill rows, index description limit); a disk snapshot (`~/.hermes/.skills_prompt_snapshot.json`) of parsed metadata, validated against an mtime/size manifest of every SKILL.md and DESCRIPTION.md (and the description limit it was clipped at) and rebuilt on any mismatch; and byte-stable ordering (sorted categories, sorted names) so identical inputs render identical bytes.

Placement interacts with prompt caching: the index renders at the front of the system prompt's "volatile" band, after the stable identity/tooling sections and context files, just before memory blocks (`agent/system_prompt.py:821`). The stated reason: skills are runtime-mutable (the agent creates and patches them mid-session), so putting the index in the stable band would bust the whole cached prefix on any skill change; at the front of the volatile band, an unchanged index still falls inside a longest-prefix cache hit and a changed one only re-prefills from there.

Loaded skill bodies are ordinary tool results, and two mechanisms reclaim them. A per-task dedup cache returns a small `{"status": "unchanged", "dedup": true}` stub when the same unchanged skill file is viewed twice (`tools/skills_tool_dedup.py:32`), invalidated by a change in the served result's content digest and cleared on compression and on a committed proactive prune. During context compaction, `skill_view` bodies over 200 chars (8,000 on the proactive prune pass) are demoted to a marker — `[SKILL_PRUNED: content lost in compression; reload with skill_view(name='X')]` — with recent calls protected (`agent/context_compressor.py:1032`); smaller bodies survive verbatim, since they are cheap to keep. Markers the summarizer paraphrases away are restored deterministically under a `## Pruned Skills` heading (newest 20 skills), and the compaction handoff carries a "Skill Safety Rule" (`agent/context_compressor_tail.py:122`) telling the model to reload before acting on a pruned skill. On the local terminal backend and on backends that publish the archive folder to the sandbox (docker, modal, ssh, daytona, vercel_sandbox — `_ARCHIVE_PUBLISHING_BACKENDS`), every tool result a prune or compaction shortens (skill bodies included) is first written byte-verified to `$HERMES_HOME/cache/pruned/` and its stub gains a ` — full result: <path>` pointer (`archive_pruned_originals`, `tools/results.py:657`); a result whose write fails, or on any other backend, stays whole.

## MCP tools: always deferred behind a three-tool bridge with a budgeted catalog listing

The mechanism is `tools/deferral.py`, applied as the last step of tool-definition assembly (`tools/schemas.py:364`). When any deferrable tool is present (default `enabled: auto`; `off` opts out), MCP and non-core plugin tools are removed from the model-visible tools array and replaced by three bridge tools: `tool_search` (BM25 over names/descriptions, plus a live merge of hosted connector-account tools when a `manage_connections` tool is in scope), `tool_describe` (returns one tool's full parameter schema), and `tool_call` (invokes a deferred tool, routing through the same handler path as a direct call so approval flows and result truncation behave identically). Core Hermes tools are never deferred, and neither are session-gated GUI toolsets once enabled — the module docstring is explicit that this targets MCP/plugin catalog bloat plus a curated set of event-triggered core tools, not the session's own surface.

`tool_call` takes a `calls` array rather than one invocation: a single local tool is one entry, but multiple `connectors__`-prefixed entries (remote connector accounts like Gmail, Linear, Notion) can be batched into one call and dispatched in parallel as a `connectors__execute` unit (`CONNECTOR_BATCH_SENTINEL` in `tools/connectors/gateway/names.py`); mixing a local entry into a multi-entry batch is rejected (`tools/deferral.py`), since local writers still need the per-tool admission/serialization a batch skips.

Discoverability is preserved by embedding a catalog listing inside the `tool_search` tool's description: one line per tool (`- name: short description`), grouped under a heading per MCP server or plugin toolset (a one-tool group drops its heading and its line moves to the top, straight under the catalog header). A declared MCP server whose tools are all hidden by their availability check still gets a row, in sorted position among the groups — `<server> (N tools unavailable: <reason>)` (`hidden_declared_sources`, `tools/tool_search_catalog.py:240`). The short description is the first sentence clipped to 80 chars on a word boundary (`CATALOG_SUMMARY_MAX_CHARS`) — the tests and docs call this "skills-style", i.e. the same manifest convention as the skills index. The listing has an explicit token budget, `min(listing_max_tokens=4000, threshold_pct=5% of the model's context)` (10K fallback when context size is unknown), and degrades through fixed forms (`build_catalog_listing_with_form`, `tools/tool_search_catalog.py:265`):

1. full — names + short descriptions
2. names — names only, still grouped per server
3. mixed — per-server degradation: the largest servers collapse to a one-line summary (`cloudflare (3320 tools — names not listed; discover via `tool_search`)`) while small servers keep per-tool lines, so one huge server doesn't cost a small one its listing
4. groups — every server summarized to name + tool count
5. none — bare bridge, search-only discovery

The bridge description also adapts its framing: per-tool forms tell the model it may skip `tool_search` and go straight to `tool_describe` when it sees the exact name; the summary form tells it which domains are reachable and that search is mandatory. The catalog is stateless — rebuilt from the live tool-defs list on every assembly — and rendering is deterministic and byte-stable for cache reuse.

### What a deferred call's result costs

The executor unwraps `tool_call` to the underlying tool before dispatch, so an MCP result is budgeted under its own `mcp_*` name rather than under the bridge, and three bounds apply. The MCP client caps a single text result at `_MCP_HARD_RESULT_CAP_CHARS = 2,000,000` chars, keeping a 40% head / 60% tail split around an omission notice (`tools/mcp/schema.py:487`); this only bites on pathological payloads. Below that, `maybe_persist_tool_result` spills any result past its per-tool threshold to `$HERMES_HOME/cache/spillover/<tool_use_id>.txt` and puts a `<persisted-output>` block in context instead: original size, the file path, a recovery line pointing at `read_file` with offset/limit, and a preview of up to 1,500 chars. Tools named `mcp_*` get a tighter threshold than the 100K generic default — `DEFAULT_MCP_RESULT_SIZE_CHARS = 50_000` (`tools/results.py:65`), overridable via `tool_budget.mcp_result_size_chars` — because MCP servers routinely return un-paginated 20-50K payloads that would otherwise sail under the generic cap. Both thresholds scale down with the model's window (15% of it per result, 30% per turn, floored at 8K/16K chars) and are clamped to the defaults above, so large models are unaffected. The third bound is the per-turn aggregate: `enforce_turn_budget` spills the largest un-spilled results until a turn's combined tool output is under 200K chars.

## Comparison

Both sides converge on the same shape: a one-line-per-capability manifest with clipped descriptions (60 chars by default for skills, 80 for tools) in always-visible context, full content behind an on-demand tool, deterministic rendering for prompt-cache stability. The differences: the skills index has no token budget and relies on the description clip, offer-time filtering, and names-only demotion, with the invariant that every name stays visible; the tool listing has an explicit budget with a degradation ladder that can drop names entirely (server-count summary). Skills get an extra reclamation layer the tools don't need — loaded bodies sit in history, so compression demotes them to reload markers, whereas deferred tool schemas are re-fetched via `tool_describe` at full fidelity any time.

## Exact rendered context

### Skills index

Output of `build_skills_system_prompt()` (run against a seeded `~/.hermes/skills/` with a `devops` category containing a frontmatter `DESCRIPTION.md` and three skills; the first skill's 103-char description shows the 60-char clip, and the one-skill `writing` category renders as a single headerless row):

```
## Skills
Before replying, scan the skills below. If a skill matches or is even partially relevant to your task, you MUST load it with skill_view(name) and follow its instructions. Err on the side of loading — it is always better to have context you don't need than to miss critical steps, pitfalls, or established workflows. Skills contain specialized knowledge — API endpoints, tool-specific commands, and proven workflows that outperform general-purpose approaches. Load the skill even if you think you could handle the task with basic tools like web_search or terminal. Skills also encode the user's preferred approach, conventions, and quality standards for tasks like code review, planning, and testing — load them even for tasks you already know how to do, because the skill defines how it should be done here.
If a skill has issues, fix it with skill_manage(action='patch').
After difficult/iterative tasks, offer to save as a skill. If a skill you loaded was missing steps, had wrong commands, or needed pitfalls you discovered, update it before finishing.

<available_skills>
  devops:
    - deploy-checklist: Pre-deploy verification steps for the staging and...
    - incident-response: Triage steps for production incidents
  - blog-voice: House style for blog posts
</available_skills>

Only proceed without loading a skill if genuinely none are relevant to the task.
```

With `writing` demoted by focus mode (`compact_categories=frozenset({"writing"})`), the category line becomes:

```
  writing [names only]: blog-voice
```

and this note is appended after the closing line:

```
(Categories marked [names only] are outside the current coding context, so their descriptions are omitted — the skills work normally and load with skill_view(name) as usual.)
```

In a single-query (`-q`) session (`HERMES_SINGLE_QUERY_SESSION=1`), the instruction block and closing line are replaced by a shorter `ONESHOT_SKILLS_LOAD_GUIDANCE` header (`agent/oneshot_footprint.py:55`) that says to load a skill only for domain knowledge the task lacks, not general process skills; the `<available_skills>` body is unchanged.

### Deferred tool catalog

The listing embedded in the `tool_search` bridge description (rendered by `build_catalog_listing_with_form` with two synthetic MCP servers registered under `mcp-github` and `mcp-linear`; the third description shows the 80-char clip):

```
Deferred tool catalog (call schemas via `tool_describe`, invoke via `tool_call`):
- create_ticket: Create a Linear ticket in a team's backlog with priority, labels, assignee…
github tools (2):
- create_issue: Open a new issue in a GitHub repository.
- merge_pull_request: Merge an open pull request after checks pass.
```

The full `tool_search` description the model sees wraps that listing:

```
Search 3 additional tools that are loaded on demand. Send one keyword query per capability you need; returns matching tool names and descriptions. Then `tool_describe` loads schemas and `tool_call` invokes. Tools already in your tool list need no search.

Every tool listed below exists: never call it unavailable, and go straight to `tool_describe` when you see the exact name.

Deferred tool catalog (call schemas via `tool_describe`, invoke via `tool_call`):
- create_ticket: Create a Linear ticket in a team's backlog with priority, labels, assignee…
github tools (2):
- create_issue: Open a new issue in a GitHub repository.
- merge_pull_request: Merge an open pull request after checks pass.
```

Under a tighter budget the same catalog renders names-only:

```
Deferred tool catalog (call schemas via `tool_describe`, invoke via `tool_call`):
- create_ticket
github tools (2):
create_issue, merge_pull_request
```
