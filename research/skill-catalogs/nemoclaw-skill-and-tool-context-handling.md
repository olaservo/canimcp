# NemoClaw: skill and tool context handling

NemoClaw (NVIDIA's stack for running OpenClaw and other always-on agents in OpenShell sandboxes) is not itself the harness that builds model context. It installs and configures the agent that does. The context behavior below therefore splits into two layers: what OpenClaw (the pinned agent, release 2026.11.13, whose `/app` is copied from OpenClaw's published image pinned by digest in `ARG OPENCLAW_IMAGE` in `image/fabric/Dockerfile`) does at session start, and what NemoClaw adds around it. NemoClaw itself is a desired-state deployer (Rust crates, one YAML `NemoClawConfig`); it starts the agent through NVIDIA NeMo Fabric's OpenClaw adapter (`nemo_fabric_adapters/openclaw/adapter.py` and `skills.py` at the Fabric revision pinned in `versions.json`, 1b200fa125a4), which generates OpenClaw's config. Claims about OpenClaw were verified against the extracted 2026.11.13 npm package (`dist/local-loader-*.mjs`, `dist/system-prompt-*.mjs`, `dist/skill-contract-*.mjs`, `dist/skill-prompt-limits-*.mjs`, `dist/skill-precedence-*.mjs`, `dist/skill-root-loader-*.mjs`, `dist/skill-paths-*.mjs`, `dist/workspace-skill-sources-*.mjs`, `dist/workspace-skill-prompt-*.mjs`, `dist/installed-skill-tools-*.mjs`, `dist/tool-search-*.mjs`); claims about NemoClaw against this repo (checked out at commit 314b5e22a33451f7e93f2ea857b4fb7c69fed505, 2026-12-12) and the pinned Fabric adapter source.

## How skills get into context

OpenClaw discovers skills at session start by scanning several roots, in ascending precedence: config `skills.load.extraDirs` and plugin skill dirs, bundled extension skills (plus `custodian-skills` for a custodian agent), the per-agent workshop skills dir (`<agent dir>/workshop-skills`), the managed skills dir (`<config dir>/skills`, i.e. `~/.openclaw/skills`), `~/.agents/skills` (personal, only when the state dir is the default one), `<workspace>/.agents/skills` (project), and `<workspace>/skills`. Records merge by skill name with later sources winning, then sort alphabetically (`resolveWorkspaceSkillSourcePlan` in `dist/workspace-skill-sources-*.mjs`, `loadWorkspaceSkillSourceEntries` in `dist/skill-root-loader-*.mjs`, `mergeSkillRecords` in `dist/skill-precedence-*.mjs`). NemoClaw writes to none of these roots; the skill folders a deployment declares reach OpenClaw as `skills.load.extraDirs`, the lowest-precedence root.

A skill is one directory with a `SKILL.md`. Only the YAML frontmatter is read for the catalog: `name` (falls back to the directory name) and `description` are both required, and a skill without a description is silently not loaded (`loadSingleSkillDirectory` in `dist/local-loader-*.mjs`).

Before rendering, entries pass through filters: per-skill `enabled: false` config, a bundled-skill allowlist, runtime eligibility (OS match, required binaries present, required env vars set, config paths truthy — `shouldIncludeSkill` in `dist/config-*.mjs`), an optional per-agent skill filter, and a `disableModelInvocation` frontmatter flag that keeps a skill user-invocable but out of the model-facing catalog.

What reaches the model is name + description + file path only (plus an optional location note); there is no per-skill version field in the rendered catalog. The SKILL.md body is never inlined; the system prompt instructs the model to read the file with the `read` tool when a skill applies, at most one up front. When the run also carries OpenClaw's `skills_search` / `skills_read` tools (created whenever the session has installed, model-invocable skills), the instruction switches to `skills_read` by exact name, and `skills_search` (up to 20 results) can find eligible skills that were cut from the prompt catalog (`createInstalledSkillTools` in `dist/installed-skill-tools-*.mjs`). This is the standard progressive-disclosure split: pay for one catalog line per skill, defer the body until a task matches.

## How skill bloat is bounded

OpenClaw has explicit budgets (defaults split between `dist/skill-root-discovery-*.mjs` for discovery caps and `dist/skill-prompt-limits-*.mjs` for prompt caps):

| Limit | Default |
|---|---|
| `maxSkillsInPrompt` | 150 |
| `maxSkillsPromptChars` | 18,000 chars |
| `maxSkillsLoadedPerSource` | 200 |
| `maxCandidatesPerRoot` | 300 |
| `maxSkillFileBytes` | 256,000 bytes |

The renderer degrades in four steps (`prepareSkillsForPrompt` in `dist/skill-prompt-limits-*.mjs`): render all eligible skills in full format; if that exceeds the char budget, re-render every skill in a compact format that drops `<description>` (keeping name + location so the model stays aware of everything), binary-searching the largest name-sorted prefix that fits if even that does not fit; if the compact-with-no-description prefix does fit, spend the remaining budget by binary-searching a per-description char cap between 4 and 220 chars. Compact or truncated output prepends a visible warning, e.g. `⚠️ Skills truncated: included N of M (compact format, descriptions omitted). Run \`openclaw skills check\` to audit.` (`descriptions shortened` instead of `descriptions omitted` when a description cap was found). When the run has a context-token budget, `resolveSkillsPrompt` additionally shortens catalog descriptions (binary search between 64 and 220 chars) to fit roughly budget/5 chars (`compactSkillsPromptForContext` in `dist/skill-contract-*.mjs`). Skill file paths under the home directory are rewritten to `~/...` (`compactPromptSkills`/`compactSkillPath` in `dist/skill-paths-*.mjs`), except for paths under the agent's workshop skills dir, `<config dir>/skills`, and `<config dir>/plugin-skills` when the config dir sits outside the home directory. NemoClaw's image sets `HOME=/sandbox` (`image/fabric/runtime.json`), the Fabric workspace is `/sandbox/workspace`, and Fabric's adapter sets `OPENCLAW_STATE_DIR` to the kept state folder (`/sandbox/artifacts/.fabric/state/nvidia.fabric.openclaw/<agent name>` when state is kept), all under home, so skills render as `~/...` paths, e.g. a mounted `/sandbox/skills/summarize/SKILL.md` as `~/skills/summarize/SKILL.md`.

The rendered skills prompt is also snapshotted per session (`skillsSnapshot.prompt`, `promptFormatVersion` 8 in this build): a run reuses the session's snapshot rather than re-scanning (`resolveSkillsPrompt`/`buildSkillSnapshot` in `dist/workspace-skill-prompt-*.mjs`), and snapshots between 512 chars and 512 KB are persisted as content-addressed sha256 blobs under `skills-prompts/` instead of inline in `sessions.json` (`dist/skill-prompt-blobs-*.mjs`). A skill whose secret becomes unavailable mid-session is spliced out of the cached prompt string rather than triggering a full rebuild. The rendered `<available_skills>` catalog carries no `<version>` tag in this build, so there is no per-skill version to compare across turns.

## NemoClaw's role on the skills side

NemoClaw never renders. It also generates no skills limits (`maxSkills*`) config, so OpenClaw's own limits and renderer apply unchanged; it has no `skill install`/`remove`/`list` commands, no staging, and writes into no skill root.

A deployment declares skills in the agent's `skills` section (`agent.skills` in YAML, `fabric_agent`'s `skills` block in HCL), which NemoClaw passes to Fabric unchanged (`skills: Option<FabricSection>` in `crates/nemoclaw-sdk/src/config/types.rs`, "Fabric's skills section, passed to Fabric unchanged, such as directories and duplicates"). Entries are absolute sandbox paths, `directories` of `folder: <dir of skills>` or `skill: <one skill dir>` (or legacy `paths`), plus an optional `duplicates` policy and a `bundled` selection; the documented way to get skills that outlive a sandbox is to mount a volume through OpenShell's `driverConfig` and point an entry at it (`docs/agents-inference/agents.md`, "Skills on a Mounted Volume").

Fabric's OpenClaw adapter (`skills.py`, `_skills_section` in `adapter.py`) turns that into OpenClaw's native config: the resolved skill folders become `skills.load.extraDirs`, and left-out bundled extension skills become `skills.entries.<name>.enabled: false`; when the `bundled` selection leaves out a shipped skill, the adapter copies the selected shipped skills into the runtime's own folder and points `OPENCLAW_BUNDLED_SKILLS_DIR` at it. Before start it re-implements OpenClaw's discovery to check the entries (2 levels deep, 6 in a folder named `skills`; `SKILL.md` at most 256,000 bytes; a non-empty `description` required; hidden dirs and `node_modules` skipped), running OpenClaw's own `parseSkillFrontmatter` through `node`, and fails start for a missing path, a `skill` entry without a readable `SKILL.md`, a `folder` entry that is itself a skill (`folder_is_skill`), or, under `duplicates: reject`, two entries sharing a name. At start it runs `openclaw skills list` (and `openclaw skills info`, at most 4 at once) to report which copy of each name OpenClaw actually loaded. Without `duplicates`, OpenClaw's precedence decides, and any workspace, state-folder, or shipped skill outranks a declared one. Nothing touches OpenClaw's session store; installed skills live in OpenClaw's native home under the kept state folder.

Hermes gets the same Fabric section mapped onto its own `skills.external_dirs` (`paths` entries pass through unchecked); it searches every level below a `folder` entry, loads skills without a `description`, and a skill in the Hermes home outranks an external one.

## How MCP tool bloat is handled, by contrast

Skills get an eager one-line-per-item catalog; MCP tools get full deferral. NemoClaw generates no `tools.toolSearch` block of its own: the deployment's `agent.mcp` section goes to Fabric unchanged, and Fabric's OpenClaw adapter writes it as OpenClaw's `mcp.servers` (stdio, SSE, or Streamable HTTP, with the server's allowed/blocked tool lists as a per-server `toolFilter`; `_mcp_config` in `adapter.py`). Native Tool Search is controlled only by the authored adapter setting `harness.settings.tools.toolSearch`, a boolean ("Whether OpenClaw compacts large tool catalogs behind search tools." in `image/fabric/catalog.json`), which the adapter merges into the generated config, e.g.:

```yaml
harness:
  kind: nvidia.fabric.openclaw
  settings:
    tools:
      toolSearch: true
```

That enables OpenClaw's native Tool Search (`dist/tool-search-*.mjs` in this build), which replaces the visible MCP/client tool inventory with three control tools — `tool_search`, `tool_describe`, `dispatch_action` — and holds the real definitions in a hidden per-session catalog. Nothing per-tool enters the initial context. `mode` is `"tools"` (the structured three-tool bridge) unless set to `directory`; the old JavaScript `code` bridge (`tool_search_code`) is retired, and `openclaw doctor --fix` rewrites `mode: "code"` to `"tools"`. A `directory` mode exists that keeps names visible while deferring schemas behind describe/call, with its own 18,000-char prompt cap (`MAX_TOOL_SCHEMA_DIRECTORY_PROMPT_CHARS`), the same budget number as the skills prompt. OpenClaw Code Mode (`tools.codeMode`, also an adapter setting) can take precedence over tool search.

Tool Search is on by default in stock OpenClaw — an absent `tools.toolSearch` or `true` resolves to `enabled: true`, and an object form defaults `enabled` to "any key other than `enabled` was configured" (`resolveToolSearchConfig`), with `searchDefaultLimit` 8 and `maxSearchLimit` 20 — so leaving the setting out keeps OpenClaw's default, `true` pins it, and `false` shows every tool directly. NemoClaw supplies no per-model or per-provider disclosure defaults; the v0 `progressive`/`direct` disclosure maps to `toolSearch: true`/`false` written explicitly (`.agents/skills/nemoclaw-v0-migration/SKILL.md`), and the maintained NIM example sets `toolSearch: false` (`crates/nemoclaw-e2e/cases/docker-openclaw-nim.yaml`).

Hermes gets the same treatment through its adapter setting `harness.settings.tools.tool_search.enabled` (`auto`, `on`, or `off`), written to Hermes's `config.yaml` only when authored; when omitted, Hermes's default applies.

## Summary of the two mechanisms

| | Skills | MCP tools |
|---|---|---|
| In initial context | name + description + path per skill | 3 control tools only |
| Deferred content | SKILL.md body, via `read` | names, descriptions, schemas, via `tool_search`/`tool_describe` |
| Budget | 150 skills / 18,000 chars, degrade to compact then truncate with warning | nothing to budget in prompt; search returns 8 (max 20) results |
| Who implements it | OpenClaw | OpenClaw native (on by default; `harness.settings.tools.toolSearch` pins it) |
| NemoClaw's contribution | passes the `skills` section to Fabric, whose adapter maps declared folders to `skills.load.extraDirs` | passes `mcp` and adapter settings to Fabric unchanged |

## Exact formatting of the skills catalog in context

Rendered `## Skills` section of the system prompt, assembled from `buildSkillsSection` (`dist/system-prompt-*.mjs`, five fixed instruction lines when the `skills_search`/`skills_read` tools are not available) followed by the trimmed catalog from `formatSkillsForPromptCore` (`dist/skill-contract-*.mjs`). The section is omitted entirely when no eligible skills exist.

```
## Skills
Scan <available_skills> for a matching workflow.
Clear match: read exact <location> with `read`; obey.
Several: most specific. No relevant skill: read none.
Up-front max one. Never invent paths.
External writes: batch safely; no tight loops; honor 429/Retry-After.

The following skills provide specialized instructions for specific tasks.
Read a skill's file at its listed location when the task matches its description.
When a skill file references a relative path, resolve it against the skill directory (parent of SKILL.md / dirname of the path) and use that absolute path in tool commands.

<available_skills>
  <skill>
    <name>github</name>
    <description>Interact with GitHub repos, issues, and PRs using the gh CLI.</description>
    <location>~/.openclaw/skills/github/SKILL.md</location>
  </skill>
  <skill>
    <name>weather</name>
    <description>Fetch current weather and forecasts.</description>
    <location>~/.openclaw/skills/weather/SKILL.md</location>
  </skill>
</available_skills>
```

Values are XML-escaped. There is no per-skill `<version>` field in this build's catalog. Skills whose files live on a remote workspace host render `<location>` as `workspace-skill://workspace/<name>/SKILL.md` instead of a filesystem path (`resolveSkillReadPath`). When `skills_search`/`skills_read` are available, the first instruction lines instead tell the model to use `skills_read` with the exact name and to search with `skills_search` before work involving files, specialized tools, or a reusable workflow. When the char budget forces compact format, the second instruction block's second line changes to "...when the task matches its name." ("...its name or description." when capped descriptions remain), each `<skill>` loses its `<description>` (or keeps a length-capped one when some description budget remains), and a `⚠️ Skills catalog using compact format (descriptions omitted). Run \`openclaw skills check\` to audit.` line (`descriptions shortened` when capped descriptions remain) appears above the whole catalog block. When entries were dropped the note is instead the single line `⚠️ Skills truncated: included N of M (compact format, descriptions omitted). Run \`openclaw skills check\` to audit.` (built inline in `prepareSkillsForPrompt` in `dist/skill-prompt-limits-*.mjs`).
