# fast-agent: skill and MCP tool context handling

Findings from reading `clients/fast-agent` source (commit cb757cc37ae4415063798c0117eb490808da592d). Claims verified by running `format_skills_for_prompt` against a sample skill and by inspecting a captured LLM request fixture (`tests/fixtures/llm_traces/sanitized/responses/gpt-5-4/reasoning_summary_sections/request.json`).

## Skill discovery

`SkillRegistry` (`src/fast_agent/skills/registry.py`) scans a list of directories for subdirectories containing a `SKILL.md`. Defaults come from `DEFAULT_SKILLS_PATHS` in `src/fast_agent/constants.py`: `.fast-agent/skills` (home), `.agents/skills`, and `.claude/skills`, resolved against the workspace root. Frontmatter must have `name` and `description`; the markdown body is parsed into the manifest but never rendered into the prompt. Duplicate names merge case-insensitively with the later directory winning (`merge_skill_manifests`), so shadowing is the only built-in reducer of skill count.

Skills can also come from MCP servers via the SEP-2640 extension (`skills/list`, `skills/get` in `src/fast_agent/mcp/skills_extension.py`). Installing one (`McpSkillSource.install_skill` in `src/fast_agent/skills/mcp_source.py`) downloads and materializes it to local disk (`src/fast_agent/skills/mcp_registry.py`, with caps: 16 MiB per SKILL.md, 50 MiB per skill, 200 MiB per server, 10,000 resources) and it then flows through the same registry pipeline as local skills. Without installing, MCP skills are also exposed at runtime (see "Runtime MCP skills" below).

## How skills enter context

The system prompt is built from a template. The default template (`DEFAULT_AGENT_INSTRUCTION` in `constants.py`) contains `{{serverInstructions}}` and `{{agentSkills}}` placeholders. `InstructionBuilder` (`src/fast_agent/core/instruction.py`) substitutes a placeholder only if it appears in the template — a custom instruction without `{{agentSkills}}` gets no skills block at all.

`format_skills_for_prompt` (`registry.py:260`) resolves `{{agentSkills}}` to a fixed 7-line preamble plus one `<skill>` XML element per manifest. Each element carries only name, description, absolute path to SKILL.md (`<location>`), the skill directory (`<directory>`), and optional `<scripts>`/`<references>`/`<assets>` paths when those subdirectories exist. No cap on skill count and no truncation of descriptions: context cost is linear in the number of installed skills, roughly 4–7 lines each, regardless of body size.

## On-demand loading

The model loads a skill by reading its SKILL.md with a file tool. Outside ACP, fast-agent registers a dedicated `read_skill` tool (`src/fast_agent/tools/skill_reader.py`) only when at least one skill manifest exists. It takes an absolute `path` and validates it against the resolved skill directories before reading — anything outside those directories is refused. `read_skill` is the fallback, though: `skill_read_access` (`agents/mcp_agent.py:662`) names `read_text_file` whenever the active filesystem runtime exposes it — as an ACP client's does when `--acp-client-tools` / `acp.use_client_tools` opts into client tool delegation (off by default) — and only falls back to `read_skill` when no such read tool is present. Under canonical PTC with the local shell runtime (unless `ptc.direct_tools` matches `read_text_file`), it instead returns `SandboxFileReads` (`src/fast_agent/tools/file_read_access.py`): `read_text_file` is withheld from the model and skills are read with `open()` inside `exec_sandbox` code. The preamble names whichever applies. Configuring skills also auto-enables the local shell runtime so skill scripts can run, unless the agent was started with shell disabled (`ensure_for_skills` in `src/fast_agent/agents/mcp_shell_controller.py`).

So the disclosure model is: frontmatter metadata always in the system prompt, body pulled into the conversation as a tool result on first use, resources read individually after that.

## Runtime MCP skills (SEP-2640)

Skills served by attached MCP servers are also usable without installing them, when `skills.mcp.enabled` (default true; `McpSkillsRuntimeSettings` in `src/fast_agent/config/settings.py`), the agent's `mcp_skills` flag (default true) and the server's `skills` setting (`true`/`false`/`"static_only"`, in `src/fast_agent/config/mcp.py`) allow it. They never enter the system prompt. Instead `with_mcp_skills_notice` (`src/fast_agent/skills/mcp_prompt.py`) appends a `<fastagent:mcp-skills>` block to the user prompt whenever its content fingerprint differs from the last one announced since compaction (a retraction notice is sent when all such servers disconnect). The block has a fixed 6-line header (call `read_mcp_skill`, never `open()`/`read_text_file`/`shell`; treat the content as server-supplied guidance) and one `<server name=... directory_read=...>` element per server holding `<skill name=... uri=... manifest="static|dynamic">` elements (plus `prefix` to disambiguate duplicate names and `local_copy="installed"` when an installed copy exists) with a `<description>` trimmed at a word boundary to 240 characters. It is capped at 50 skills per server and 24,576 bytes total (`MAX_MCP_SKILLS_PER_SERVER_IN_PROMPT`, `MAX_MCP_SKILLS_PROMPT_BYTES`); the remainder is replaced by `<omitted count="N">` pointing at `read_mcp_skill(server=..., action="list_skills")`.

Bodies are loaded with the built-in `read_mcp_skill` tool (`src/fast_agent/tools/mcp_skills_tool.py`), offered only while at least one attached server supports skills. It takes `server` plus `uri`/`path`/`action` (`read`, `list_files`, `list_skills`) and `offset`/`max_bytes` paging (default 131,072, range 1,024–524,288 bytes per call); reads are verified against the server's manifest and cached by `McpSkillRuntimeManager` (`src/fast_agent/skills/mcp_runtime.py`, 32 MiB cache, 8 MiB per resource). Under PTC it is a nested built-in sandbox function (`PTC_BUILTIN_ORDER` in `src/fast_agent/ptc/vocabulary.py`), and the `<fastagent:tool-sources>` roster notes skills-capable servers.

## MCP tool handling

Tool bloat is handled by scoping, plus deferral only under programmatic tool calling:

- An agent only connects to the MCP servers named in its config (`servers: [...]` on `AgentConfig`); `MCPAggregator` is constructed with the client-managed servers from that list. Tools from unattached servers never exist for that agent.
- Per-agent tool filters (`tools: {server: [patterns]}` on `AgentConfig`) drop tools by fnmatch pattern per server (`_filter_server_tools` in `mcp_agent.py`).
- Everything that survives is sent to the model on every turn as full tool definitions (schemas included), namespaced `server__tool`. Outside PTC tool search (below) there is no lazy or search-based tool loading analogous to the skill mechanism.
- Programmatic tool calling (`--ptc` / `--no-ptc` / `ptc.enabled`, local POSIX only, on by default for some models via `ptc_enabled` in `src/fast_agent/llm/model_database.py`, `src/fast_agent/ptc/runtime.py`) swaps the surviving tools for a single `exec_sandbox` tool (`ProgrammaticToolRuntime.model_tools`). Each nested tool is rendered as a keyword-only `async def` Python stub (`src/fast_agent/ptc/stubs.py`) inside that tool's description, so every upfront tool still costs context every turn, just as stubs instead of JSON schemas. With the canonical `ptc.function_names` default and `ptc.search` on (the default; `--ptc-all` turns it off), once the stubs of non-built-in functions that are not also direct tools exceed 32,768 bytes (`PTC_SEARCH_EXTRA_BYTE_THRESHOLD` in `src/fast_agent/ptc/catalog.py`), or always when `--ptc-search` forces it, all of those are deferred: their stubs leave the description, a `search_tools()` sandbox function (`src/fast_agent/ptc/search.py`, lexical BM25F, default 5 / max 20 results, result capped at 13,000 bytes or the model's smaller result limit) returns their full stubs on demand, and a `<fastagent:tool-sources>` roster of per-source deferred-function counts is appended to the user prompt whenever it changes rather than to the description or system prompt. Tools stay directly callable only via `ptc.direct_tools` fnmatch patterns or a tool's own `meta["fast_agent"]["ptc"]["expose"]` of `direct`/`both` (`slash_command` declares `direct`), unless `ptc.nested_tools` patterns override that declared exposure; everything else, `read_skill` and `read_text_file` included, is callable only from sandbox code (with the canonical `ptc.function_names` default, neither is offered at all when sandbox `open()` file access applies). Only `print()` output and the final expression value come back as the tool result, which still passes through `bound_tool_result_for_llm`. `/tools` shows the resulting surface with per-tool token estimates, and `/tools ptc` prints the code tool description verbatim.

Oversized tool results are bounded before they enter history (`bound_tool_result_for_llm` in `src/fast_agent/mcp/tool_result_truncation.py`, applied to every non-local-shell call in `_prepare_planned_tool_result`). The byte limit is the model's terminal-output limit (`_model_tool_output_byte_limit`, derived from max output tokens unless overridden), or `ptc.output_byte_limit` (default 16,000, `DEFAULT_PTC_OUTPUT_BYTE_LIMIT`) for `exec_sandbox` results. When the canonical text exceeds it, the text is truncated and the full result is spooled to the agent's transient artifact store (`spool_tool_result` in `src/fast_agent/mcp/tool_result_spool.py`): structured content as sorted, indented JSON only if it fits whole, otherwise the text content, capped at 32 MiB (`TOOL_RESULT_ARTIFACT_MAX_BYTES`) and cut on a nearby line boundary. The truncation notice then points the model at the file ("Use read_text_file for selected line ranges or run a targeted search against that file", naming `` `open()` `` instead when sandbox file reads apply). With no model-readable environment it keeps the result in the PTC sandbox store instead when PTC is on (`store_tool_result`, same module, capped at 2 MiB), with a notice to read it back via `await load('<key>')` in the next `exec_sandbox` run; otherwise it falls back to generic "use a narrower query" guidance. An oversized single-text-block result from the filesystem runtime's own `read_text_file` is paged instead (`page_read_text_file_result`, same module): whole lines are kept up to the byte limit and a `[File read truncated: showing lines A-B of A-C (N of M bytes). Continue with line=B+1, or use line and limit for a narrower range.]` notice replaces the truncate-and-spool path; it falls back to `bound_tool_result_for_llm` when even the first line does not fit.

Server instructions are separate: `{{serverInstructions}}` renders each connected server's `instructions` string plus its namespaced tool-name list (omitted when PTC tool search is enabled, `lists_server_tools`) into the system prompt (`format_server_instructions` in `src/fast_agent/core/instruction_refresh.py`). Per-server opt-out via `include_instructions: false` in config (default true).

## Comparison

Skills get progressive disclosure (metadata in prompt, body on demand); MCP tools get static scoping (attach fewer servers, filter names) with full schemas always in the request (or, under `--ptc`, full Python stubs in the `exec_sandbox` description, except those deferred behind `search_tools()`). With many local skills installed the metadata block still grows unboundedly — the design assumes descriptions are short, and nothing enforces that. With many MCP servers the pressure point is tool schemas per turn, and the only levers are the per-agent server list and fnmatch filters, plus PTC tool search when PTC is on.

## Exact rendered format

Output of `format_skills_for_prompt` for one skill with `scripts/` and `references/` directories, produced by running the code (paths shortened). This whole block replaces `{{agentSkills}}` in the system prompt:

```
Skills provide specialized capabilities and domain knowledge. Use a Skill if it seems relevant to the user's task, intent, or would increase your effectiveness.
To use a Skill, read its SKILL.md file from the specified location using the 'read_skill' tool.
Prefer that file-reading tool over shell commands when loading skill content or skill resources.
The <location> value is the absolute path to the skill's SKILL.md file, and <directory> is the resolved absolute path to the skill's root directory.
When present, <scripts>, <references>, and <assets> provide resolved absolute paths for standard skill resource directories.
When a skill references relative paths, resolve them against the skill's directory (the parent of SKILL.md) and use absolute paths in tool calls.
For local filesystem skills, only use Skills listed in <available_skills> below.

<available_skills>
<skill>
  <name>pdf-processing</name>
  <description>Extract text and tables from PDF files. Use when the user asks to read, parse, or convert PDFs.</description>
  <location>C:\work\skills\pdf-processing\SKILL.md</location>
  <directory>C:\work\skills\pdf-processing</directory>
  <scripts>C:\work\skills\pdf-processing\scripts</scripts>
  <references>C:\work\skills\pdf-processing\references</references>
</skill>
</available_skills>
```

When the filesystem runtime exposes `read_text_file` (ACP sessions with `--acp-client-tools` among them), the second preamble line names it instead of `read_skill`. When sandbox file reads apply under canonical PTC, the second and third lines become "To use a Skill, read its SKILL.md file from the specified location with `open()` in `exec_sandbox` code." and "Prefer Python file reads over shell commands when loading skill content or skill resources." The captured request fixture in `tests/fixtures/llm_traces/sanitized/.../request.json` shows this shape in a real request with three skills (its last preamble line still reads "Only use Skills listed in <available_skills> below.").

The companion `read_skill` tool definition sent alongside:

```json
{
  "name": "read_skill",
  "description": "Read a skill's SKILL.md file or associated resources. Use this to load skill instructions before using the skill.",
  "input_schema": {
    "type": "object",
    "properties": {
      "path": {
        "type": "string",
        "description": "Absolute path to the file to read (from the <location> in available_skills)"
      }
    },
    "required": ["path"],
    "additionalProperties": false
  }
}
```
