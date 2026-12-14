# How pi (pi-mono) handles skill and tool context

Code studied: `packages/coding-agent/src/core/skills.ts`, `src/core/system-prompt.ts`, `src/core/agent-session.ts`, `src/core/resource-loader.ts`, `src/core/package-manager.ts`, `src/core/trust-manager.ts`, `src/extensions/mcp/`, `src/extensions/codemode/`, `src/extensions/tool-search/`, `docs/skills.md`, `docs/settings.md`, `docs/mcp.md`, `packages/coding-agent/README.md` (`clients/pi-mono`, checked out at commit 455dd48). Verified against the actual code on 2026-11-12 (see Verification).

## Skills: full metadata list in the system prompt, body behind `read`

At session start pi scans its skill locations (`~/.pi/agent/skills/`, `~/.agents/skills/`, project `.pi/skills/`, `.agents/skills/` in the cwd and every ancestor up to the git repo root, packages, settings `skills` array, `--skill` paths) and parses only the frontmatter of each `SKILL.md` (`loadSkills` in `skills.ts`, with the location list assembled in `package-manager.ts`). For each skill it keeps name, description, and file path. The project locations — `.pi/skills/` and every `.agents/skills/` under the project — load only after the folder is trusted; `~/.agents/skills/` is always treated as a user resource (`trust-manager.ts:190`).

`formatSkillsForPrompt` (`skills.ts:364`) renders every discovered skill into a single `<available_skills>` XML block appended near the end of the system prompt, after project context files and before the working-directory line (`system-prompt.ts:191-203`); like every non-preamble prompt section it is trimmed and wrapped in a tag named after the section, here `<skills>` (`system-prompt.ts:210`). Only three fields per skill go into context: `<name>`, `<description>`, `<location>`. The skill body is never loaded eagerly; the preamble tells the model to use the `read` tool on the location when a task matches the description (or `bash`, when `read` is not in the tool set; with no tool named, when the reader is selected but its declaration is hidden, as under `codemode.mode: "only"`). `docs/skills.md` describes this as keeping "detailed guidance out of context until it is needed," without using the term "progressive disclosure."

There is a second, explicit path: every skill also registers as a `/skill:name` slash command, unless `enableSkillCommands` is set to `false`, which drops them from the command list. `_expandSkillCommand` (`agent-session.ts:2386`) replaces the command with the full SKILL.md body (frontmatter stripped) wrapped in a `<skill name="..." location="...">` block in the user message, with any arguments appended after it.

## How pi bounds skill context growth

The levers are:

- Per-skill cost is capped by convention: name ≤64 chars, description ≤1024 chars. Both limits are warnings, not truncation — an over-length description loads anyway and is injected in full (verified with a 1100-char description). So the spec limits bound cost only for spec-compliant skills.
- `disable-model-invocation: true` frontmatter removes a skill from the system prompt entirely; it stays invocable via `/skill:name`. This is the main author-facing tool for trimming the list.
- The settings `skills` array doubles as a filter over discovered skills: `!pattern` excludes matching paths, `+path` force-includes an exact path, `-path` force-excludes one (`isEnabledByOverrides`, `package-manager.ts:819`). `pi config` writes those entries, so individual skills can be switched off from the UI. Object-form `packages` entries take a `skills` list that limits which of a package's skills load at all.
- Project trust gates project-local skills: an untrusted folder contributes no `.pi/skills/` or `.agents/skills/` entries.
- Name collisions keep the first skill found and warn; symlinked duplicates of the same file are deduped by realpath. Load order is package resources, then settings `skills` entries (project before user), then auto-discovered directories (project before user), with explicit `--skill` paths last — so a project skill wins a name collision against a user one.
- `--no-skills` disables discovery (explicit `--skill` paths still load).
- The whole section is omitted when neither the `read` nor the `bash` tool is in the session's tool set, since the model could not load a body anyway.

There is no cap on skill count, no ranking, and no relevance filtering — the filtering that exists is by path, decided ahead of the session, not by task. Nor is the metadata list itself lazily loaded. With N skills enabled, all N (name + description + path) are in every request's system prompt. The design accepts that as cheap because each entry is small, and pushes the real content behind `read`.

## Tools: built-in MCP client, kept out of the declarations by default

Pi ships MCP support as a built-in, replaceable extension (`src/extensions/mcp/`, registered in `src/extensions/index.ts` next to the `codemode` and `tool-search` built-ins, on top of the `@earendil-works/pi-mcp` package). Servers come from `~/.pi/agent/mcp.json` and, only once the project is trusted, `.pi/mcp.json`; `pi mcp add/remove/list/login/logout` and `/mcp` manage them (`docs/mcp.md`). Tools are registered as `mcp__<server>__<tool>`.

The tool-bloat question is answered with per-server `exposure` (default `codemode`, `mcp/index.ts:146`), with `toolExposure` overriding single tools by name or `*` pattern:

- `codemode` (default): the tools are not declared to the model; they are callable from scripts run by the `codemode` tool but not named in the `codemode` system prompt section (`createCodemodeSection`, `codemode/tool.ts:175`), which lists their namespace one line each (descriptions shrink so the namespace lines stay within 4096 chars) and names only non-MCP nested tools. Those declarations share a budget of 0 estimated tokens by default (`inlineBudget: 0`, `core/settings-defaults.ts:63`; chars/4; settings `codemode.inlineBudget`); tools that do not fit are only named in a `Tools scripts can call:` line, and scripts look up the rest — including every MCP tool — with `api()` (`searchTools()` (BM25, default limit 8) and `describeNamespace()` still answer). Pi activates `codemode` when such a server connects unless `autoEnableCodemode` is `false`.
- `codemode-deferred`: accepted as an alias for `codemode` (`MCP_EXPOSURE_ALIASES`, `core/mcp-servers.ts:65`).
- `deferred`: not declared until the `tool_search` tool (BM25 over tool metadata, `DEFAULT_TOOL_SEARCH_LIMIT = 8`) loads the matches, which are then declared from the next call on; pi activates `tool_search` when such a server connects.
- `direct`: declared to the model like built-in tools.
- `hidden`: registered but not callable.

Every enabled server with `codemode` or `deferred` tools whose namespace the `codemode` section does not already list (a server not yet connected, or every such server while `codemode` is inactive) gets one line in an `mcp_servers` system prompt section — its namespace, which of the two reaches it, and the first line of its configured `description` or server instructions (`renderServersSection`, `mcp/index.ts:207`). Each line's summary is capped at 250 chars and the section at 4096 chars (`MAX_SERVERS_SECTION_CHARS`); descriptions shrink to fit, then the last servers are dropped and counted in a closing `… N more servers; find their tools with api()` line.

MCP text results over 20KB (`MCP_OUTPUT_MAX_BYTES = 20 * 1024`, `packages/mcp/src/output-limit.ts:9`) reach the model with the middle cut out around a `…N chars truncated…` marker, with the full text saved to a temp file; codemode scripts get the whole result, and script output has its own 10000-token budget (`DEFAULT_MAX_OUTPUT_TOKENS`, `codemode/execute.ts:348`). Servers with resources add `list_mcp_resources`, `list_mcp_resource_templates`, and `read_mcp_resource`. An installed extension that registers `/mcp` (such as `pi-mcp-adapter`) replaces the built-in support, and `-builtin:mcp` in settings `extensions` turns it off.

The tool spec sent to the model therefore contains the built-in tools (`read`, `bash`, `powershell` (Windows), `edit`, `write`, `grep`, `find`, `ls` — `core/tools/index.ts:96-105`), any active extension tools (including `codemode`/`tool_search` once activated), and MCP tools only with `direct` exposure or after `tool_search` has loaded them. The pattern of a CLI program invoked through `bash`, documented by a skill, still keeps an integration at one description line until read.

The set can be trimmed per run: `--tools` is an allowlist, `--exclude-tools` a denylist, `--no-tools` drops everything, `--no-builtin-tools` keeps only extension and custom tools (`cli/args.ts:191-210`). All four apply to built-in and extension tools alike.

The system prompt's tool list is also gated: a tool appears in the `tools` section text only when its definition supplies a one-line `promptSnippet` (`system-prompt.ts:176-179`, collected in `_refreshToolRegistry` at `agent-session.ts:3777-3784`); the prompt then notes other custom tools may exist. Each definition can also contribute guideline bullets, which are deduped before rendering.

## Mid-session changes to the skill list

The system prompt is kept as named sections in the transcript. Before each turn pi rebuilds the sections and diffs them against the ones the model already has (`diffSystemPromptSections`, `system-prompt.ts:237`, called from `_preparePromptAndToolLoadout` at `agent-session.ts:1880`); only changed sections are appended as a system message that patches them by name, with `null` removing one. A change to the skill list therefore re-sends only the `<skills>` section, not the whole prompt.

## Skills vs tools, within this host

Both surfaces stay small the same way: fixed tiny overhead per item in every request (one XML entry per skill, one schema per built-in/extension tool), with the heavy content (skill bodies, CLI --help output) fetched on demand through `read`/`bash`. Skills scale as a flat list whose only selection mechanisms are the author opt-out flag and path-pattern config; MCP tools scale by staying undeclared by default — behind `codemode` scripts' `api()` or `tool_search`, with one namespace line per server in the `codemode` or `mcp_servers` section — and only a server set to `direct` exposure puts all its schemas into the declarations.

## Exact rendered context for skills

Verbatim output of `formatSkillsForPrompt` for one skill (appended to the system prompt; leading blank lines are part of the output):

```


The following skills provide specialized instructions for specific tasks.
Use the read tool to load a skill's file when the task matches its description.
Resolve relative paths against the skill's directory (parent of SKILL.md). Use absolute paths in tool calls.

<available_skills>
  <skill>
    <name>pdf-tools</name>
    <description>Extracts text and tables from PDF files, fills PDF forms, and merges multiple PDFs. Use when working with PDF documents.</description>
    <location>C:\skills\pdf-tools\SKILL.md</location>
  </skill>
</available_skills>
```

Name, description, and location are XML-escaped. Entries appear in load order. The second line reads `Use bash to load a skill's file when the task matches its description.` when `bash` is the declared reader, and `Load a skill's file when the task matches its description.` when the reader's declaration is hidden.

In the system prompt that output is trimmed and becomes the `skills` section, so the model sees it as:

```
<skills>
The following skills provide specialized instructions for specific tasks.
Use the read tool to load a skill's file when the task matches its description.
[...]
</available_skills>
</skills>
```

For comparison, `/skill:pdf-tools extract` expands in the user message to:

```
<skill name="pdf-tools" location="C:\skills\pdf-tools\SKILL.md">
References are relative to C:\skills\pdf-tools.

# PDF Tools

Run `./scripts/extract.sh <file>` to extract text.
</skill>

extract
```

## Verification

Ran `loadSkillsFromDir` + `formatSkillsForPrompt` directly (tsx) against a fixture directory containing a normal skill, a skill with `disable-model-invocation: true`, and a skill with an 1100-char description. Confirmed: the hidden skill loads but is excluded from the prompt output; the over-length description produces a `description exceeds 1024 characters (1100)` warning and is still injected untruncated; the rendered block matches the example above. Also ran the repo's own suites `test/skills.test.ts` and `test/system-prompt.test.ts` (36 tests, all passing). MCP client code lives in the built-in extension `src/extensions/mcp/` (see Tools above).