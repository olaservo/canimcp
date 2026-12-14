# Changelog

## 2026-12-14 — constructed 0.7.3

- Moved to CanIMCP. Example paths in the notes and on the constructed page now start with `/path/to/`.

## 2026-12-14 — regimes 0.3.0, constructed 0.7.2

- codex: the regimes page no longer says every host puts descriptions in context, or that codex shortens descriptions as it runs out of budget. `omit_skill_descriptions` is on by default in stable releases from `rust-v0.176.1`.
- openclaw: both pages say the catalog switches from XML to one line per skill when `skills_read` is available.

## 2026-12-13 — regimes 0.2.90

- opencode (`4fae53fc`): notes now cover the built-in plugin that sends `x-posthog-mcp-mode: tools` to PostHog MCP servers that have no `codemode` setting, so PostHog's own server-side Code Mode wrapper stays off and its tools go through opencode's Code Mode; citation line numbers corrected.
- Commit pins bumped with no behavioral changes: codex (`a7bb008`), fast-agent (`cb757cc`), goose (`b87aff2`), hermes-agent (`c2269ee7`), NemoClaw (`314b5e2`), openclaw (`8244f3991`), pi-mono (`455dd48`).

## 2026-12-12 — regimes 0.2.89

- Commit pins bumped with no behavioral changes: codex (`640a5d9`), fast-agent (`601b284`, line-number citation only), goose (`b87aff2`), hermes-agent (`530d2778`, bundled skill count now 43), NemoClaw (`314b5e2`), openclaw (`391221145`), opencode (`ea5c2690`), pi-mono (`e3cbc23`, line-number citations and the `tools` section name only).

## 2026-12-11 — regimes 0.2.88, constructed 0.7.1

- codex (`02bf723`): two opt-in, default-off catalog modes: a grouped plugin-and-skill layout (one row per plugin or skill, 100 tokens per row, later turns add only new or changed rows) and `pathless_host_skills`, which lists host skills by name only and has the model read them with `skills.read`.
- fast-agent (`9c39c6b`): skills served by attached MCP servers can be used without installing them: they are listed in a per-turn `<fastagent:mcp-skills>` user-prompt block (50 per server, 24,576 bytes, 240-char descriptions) and loaded through a new `read_mcp_skill` tool.
- openclaw (`bc30a9e85`): the `## Skills` header's rule line now reads "Pick at most one up front; never invent names or paths.", and the `skills_search` line limits search to tasks that need workflow instructions or domain knowledge the model lacks, reading any named local files or data first.
- opencode (`5c46f60e`): the Code Mode catalog gives signatures only to pinned tools, lists namespaces by name and description, and lists unpinned top-level tools by name and first sentence up to a 2,000-token budget, ending in a fixed "More tools aren't listed here" line; mid-session changes are sent as block diffs.
- Commit pins bumped with no behavioral changes: goose (`a71991c`), hermes-agent (`73374cf8`), NemoClaw (`629f670`), pi-mono (`7b3466d`, line-number citations only).

## 2026-12-10 — regimes 0.2.87

- opencode (`e160cfd4`): MCP skills (`io.modelcontextprotocol/skills`) are always on, with no `mcp_skills` flag, so every connected MCP server's `skills/list` skills are registered as `<server>:<name>`.
- Commit pins bumped with no behavioral changes: codex (`3ce49ef`), fast-agent (`2ffbd24`, notes now give the 16,000-byte `ptc.output_byte_limit` for `exec_sandbox` results), goose (`1e8021b`), hermes-agent (`b0e36c38`, line-number citations only), NemoClaw (`1ec4795`), openclaw (`e26a3b745`), pi-mono (`c2fcc80`, line-number citations only).

## 2026-12-09 — regimes 0.2.86

- Commit pins bumped with no behavioral changes: codex (`903e765`), fast-agent (`abd026c`), goose (`c8a5a0b`), hermes-agent (`2cd018dc`), NemoClaw (`fdfd868`), openclaw (`7074906f8`), opencode (`b096e689`, line-number citations only), pi-mono (`df637d1`).

## 2026-12-08 — regimes 0.2.85

- NemoClaw (`8f9305e`): rewritten as a Rust "Agent Configs" tool that deploys agents from one YAML file through NVIDIA NeMo Fabric's adapters, so it has no `skill install`/`remove` commands, no tool-catalog patch and no `toolSearch` block of its own; declared skill folders reach OpenClaw as `skills.load.extraDirs`, Tool Search stays at OpenClaw's default unless the YAML sets `harness.settings.tools.toolSearch`, and the pinned OpenClaw 2026.11.13 names the third control tool `dispatch_action`.
- Commit pins bumped with no behavioral changes: codex (`0471024`), goose (`f49f860`), hermes-agent (`4da9081c`, line-number citations only), openclaw (`85ed6b4a4`), opencode (`28a2aada`, `tool.ts` permission-filter citation corrected), pi-mono (`e628224`, line-number citations only).

## 2026-12-07 — regimes 0.2.84

- openclaw (`63b98ed70`): the `"on-demand"` catalog mode is deprecated, so tools like `computer` are ordinary deferred entries with no `[loads on lookup]` mark or promotion, the embedded runner runs a direct call to a unique deferred name in `tools` mode, and MCP directory rows show an input signature only when it matches the server's listed schema.
- pi-mono (`c429592`): `codemode` lists callable tool namespaces one per line in a `codemode` system-prompt section with a default inline declaration budget of 0 tokens, so scripts find tool APIs with `api()`, and MCP servers listed there are left out of the `mcp_servers` section.
- Commit pins bumped with no behavioral changes: codex (`474d057`), fast-agent (`495d957`), hermes-agent (`a6d0aa4b`), NemoClaw (`939b4aa`), opencode (`736eee92`, line-number citations only).

## 2026-12-06 — regimes 0.2.83

- Commit pins bumped with no behavioral changes: codex (`4a7cc49`), fast-agent (`77e9b62`), hermes-agent (`cb6f2f5c`), NemoClaw (`ec2ac53`), openclaw (`57d4291fc`), opencode (`4e0645ac`, line-number citations only), pi-mono (`2989ae1`).

## 2026-12-05 — regimes 0.2.82, constructed 0.7.0

- codex (`7718539`): `omit_skill_descriptions` is stable and on by default, so each catalog line is `- name: (file: path)` with no description and the intro says "a name and source locator"; descriptions return only with the flag off.
- openclaw (`b365833b2`): the per-turn granted-tools list in the runtime context has a new heading and is sent only when it differs from the copy the conversation already carries, with an explicit `none` list ending earlier grants.
- Commit pins bumped with no behavioral changes: fast-agent (`ccff3c4`, line-number citations only), goose (`fa09753`), hermes-agent (`5578674c`, line-number citations only), NemoClaw (`92ffd9d`), opencode (`67e59247`, line-number citations only), pi-mono (`0c09d43`).

## 2026-12-04 — regimes 0.2.81

- opencode (`3fed2773`): the Code Mode catalog's default inline budget is 0, so it lists each MCP namespace with its tool count (plus pinned tools) and unpinned tools are found with `search(...)`, with a separate 1,000-token budget for signatures of tools added mid-session.
- Commit pins bumped with no behavioral changes: codex (`ad2073c`), hermes-agent (`d43602ad`, MCP hard result cap moved to `tools/mcp/schema.py`), NemoClaw (`1455b5c`), openclaw (`37edc3f0f`), pi-mono (`153cf33`).

## 2026-12-03 — regimes 0.2.80

- fast-agent (`29ec0b2`): with programmatic tool calling (`--ptc`) on and no model-readable spool location, an oversized tool result is kept in the PTC sandbox store (up to 2 MiB) with a `load('<key>')` hint, and the generic "narrower query" advice is only the last fallback.
- hermes-agent (`30d8f534`): skills can declare `session_platforms` to hide themselves from the index outside the listed gateway channels, and a skill that shares both name and path with another in the same tier is left out of the index behind a rename note.
- openclaw (`403694476`): in `tools` mode, a runner that pins the session's tool listing (the default embedded runner does) sends a small MCP inventory (at most 8,192 bytes of name, description and schema) directly with full schemas instead of deferring it behind Tool Search.
- opencode (`6a441e69`): MCP server `instructions` reach the system prompt whenever the server has a reachable tool, including servers that offer skills.
- Commit pins bumped with no behavioral changes: codex (`7c4944d`), goose (`52b3d71`), NemoClaw (`370a18b`), pi-mono (`9f9eb42`, line-number citations only).

## 2026-12-02 — regimes 0.2.79

- codex (`ba4148f`): Bedrock `global.`/`us.` routing variants inherit `supports_search_tool` from their base model, so they defer MCP tools behind `tool_search` like the base models instead of sending them all directly.
- openclaw (`ebb4d616c`): on-demand tools (`catalogMode: "on-demand"`, e.g. `computer`) are marked `[loads on lookup]` in the Tool Search directory and `[top-level call only; not from exec]` in the Code Mode index, become top-level tools after lookup, and are never run by `dispatch_action` or Code Mode guest calls.
- Commit pins bumped with no behavioral changes: fast-agent (`284c65f`, line-number citations only), goose (`951b97a`), hermes-agent (`09a4b2db`, Tool Search code moved to `tools/deferral.py` and `tools/schemas.py`), NemoClaw (`abc9979`), opencode (`6eae2e79`, `.claude`/`.agents` scanning cited at `CompatibilityPlugin` in `config/plugin/skill.ts`), pi-mono (`cf563a4`, line-number citations only).

## 2026-12-01 — regimes 0.2.78, constructed 0.6.3

- openclaw (`d06f242de`): when `skills_search` is available the `## Skills` catalog lists names only (`- "name"`) behind a "lists names only" first rule line, the rules end "never invent names or paths", the Tool Search deferred-tool list is a names-only line, and MCP directory rows carry input signatures for direct `dispatch_action` calls with `[instructions]` marking servers that publish instructions.
- Commit pins bumped with no behavioral changes: codex (`33aab1f`), fast-agent (`f36f109`, shell-for-skills step moved to `mcp_shell_controller.py`), goose (`8c075f5`), hermes-agent (`3edbb071`, result-storage code moved to `tools/results.py` and `tools/mcp/content.py`), NemoClaw (`fd9b476`), opencode (`dd6800df`, line-number citations only), pi-mono (`a4427de`, line-number citations only).

## 2026-11-26 — regimes 0.2.77

- codex (`923c098`): the shadow-mode relevance-ranking experiment (`dynamic_skill_selector` / `shadow_selection_experiment`) is gone, so skill selection is limited to skills the user names explicitly.
- Commit pins bumped with no behavioral changes: fast-agent (`184ffe0`), goose (`d1438fd`), hermes-agent (`04be1bc0`), NemoClaw (`9e19705`), openclaw (`6356ddabd`, Tool Search no longer labelled experimental), opencode (`6e0eda6`, line-number citations only), pi-mono (`484da3a`).

## 2026-11-25 — regimes 0.2.76

- opencode (`45277af`): behind the experimental `mcp_skills` flag (on in local and dev builds, off in releases), skills offered by connected MCP servers join the skill list as `<server>:<name>` with their description and are fetched only when used, and a server offering non-dynamic skills no longer has its `instructions` added to the system prompt.
- Commit pins bumped with no behavioral changes: codex (`9f3cb25`), goose (`8256b9a`), hermes-agent (`f681186e`), NemoClaw (`dbdb0ba`), openclaw (`858628b0c`), pi-mono (`bfafd8e`).

## 2026-11-24 — regimes 0.2.75

- Commit pins bumped with no behavioral changes: codex (`75df509`), fast-agent (`9775e35`), goose (`03a343f`), hermes-agent (`8545feeb`), NemoClaw (`b796c61`), openclaw (`8656b1e18`), opencode (`0c2e204`, line-number citations only), pi-mono (`0ab23c3`).

## 2026-11-23 — regimes 0.2.74, constructed 0.6.2

- hermes-agent (`8c0fe7fe`): the 60-character skill-index description clip is the default, and a profile can widen it with `skills.index_desc_limit` (clamped to 60..1024), which also sets how long a description `skill_manage` accepts and keys both prompt caches.
- Commit pins bumped with no behavioral changes: codex (`93f105d`), goose (`059fee2`), openclaw (`a10e44571`), opencode (`d1f9870`, line-number citations only), pi-mono (`d91ac96`).

## 2026-11-22 — regimes 0.2.73

- fast-agent (`fb2e9a3`): ACP mode keeps fast-agent's own shell, filesystem and PTC tools by default, so an ACP client's `read_text_file` replaces `read_skill` only when `--acp-client-tools` / `acp.use_client_tools` opts into client tool delegation.
- Commit pins bumped with no behavioral changes: codex (`cf3ff15`), hermes-agent (`0f602c5f`), NemoClaw (`860c09d`), openclaw (`adb2f7c4d`, code-mode skills claim narrowed to runs whose policy blocks `read`), opencode (`ee5fe34`, line-number citations only), pi-mono (`9c46526`).

## 2026-11-21 — regimes 0.2.72

- fast-agent (`15d4c8c`): under PTC with tool search on, deferral behind `search_tools()` starts once the extra functions' stubs exceed 32,768 bytes instead of once more than three are present, and `--ptc-search` forces it.
- openclaw (`9b057ba98`): when the model's context window is known, `skills_read` cuts instructions over the tool-result budget to the leading lines that fit plus a notice to read the rest, while the tool result details keep the whole document.
- Commit pins bumped with no behavioral changes: codex (`1145028`), goose (`36b2911`), hermes-agent (`52b52719`, line-number citations only), NemoClaw (`c474038`), opencode (`ba5bbef`, line-number citations only), pi-mono (`780bf31`).

## 2026-11-20 — regimes 0.2.71, constructed 0.6.1

- openclaw (`4126cf267`): in Tool Search's `tools` mode the deferred MCP tool directory moves from the `tool_search` description into the system prompt's `### Deferred Tool Schemas` section after the cache boundary, the `## Skills` header shrinks to two or three rule lines, and with `skills_read` available the catalog becomes `- "name": description` lines with no location.
- Commit pins bumped with no behavioral changes: codex (`9f2b874`), fast-agent (`6cc6636`, line-number citations only), goose (`ea5dded`), hermes-agent (`2de9f51b`), NemoClaw (`00ca1b6`), opencode (`b958fc8`, line-number citations only), pi-mono (`122db84`).

## 2026-11-19 — regimes 0.2.70

- fast-agent (`224c0a5`): under PTC with tool search on (the default), once more than three non-built-in, non-direct functions are present their stubs leave the `exec_sandbox` description and come back on demand through a `search_tools()` sandbox function, and server instructions stop listing tool names.
- hermes-agent (`a8f7439b`): pruned and compacted tool results are archived to `cache/pruned/` on the docker, modal, ssh, daytona and vercel_sandbox backends as well as local; on other backends the result stays whole.
- Commit pins bumped with no behavioral changes: codex (`39c29c3`), goose (`e196781`, skill and MCP runtime paths moved to the `oi-kit-agent` crate), NemoClaw (`6f36fef`), openclaw (`82e7c3d5a`), opencode (`40f7e4d`, line-number citations only), pi-mono (`653f332`).

## 2026-11-18 — regimes 0.2.69, constructed 0.6.0

- fast-agent (`29f5b95`): under canonical PTC with the local shell, `read_text_file` is hidden and skills load with `open()` in `exec_sandbox` code, which the skills preamble and the oversized-result notice name instead of a tool.
- hermes-agent (`09223036`): before a prune or compaction shortens a tool result (including `skill_view` bodies), the full original is archived to `$HERMES_HOME/cache/pruned/` and the stub names that file (local terminal backend only).
- Commit pins bumped with no behavioral changes: codex (`a05444b`), goose (`58bf8b7`, extension lease and tool catalog paths moved to `agents/extension_runtime/`), NemoClaw (`4ab9ba0`), openclaw (`5cdce0e21`), opencode (`bb01d3e`, line-number citations only), pi-mono (`ff8721f`).

## 2026-11-17 — regimes 0.2.68

- goose (`eb4f412`): the skills platform extension is gone and skills run through the `goose-agent` crate's `SkillOperation`, which owns the `# Skills` section, `load_skill` and skill slash commands, and `load_skill` now stays a direct tool in code mode.
- openclaw (`0881152c2`): with `skills_search` available, the `## Skills` rules say to search before specialized or unfamiliar tasks or reusable workflows and exempt fully specified simple local file work and self-contained answers.
- Commit pins bumped with no behavioral changes: codex (`05ae1b0`), fast-agent (`fed14e0`, line-number citations only), hermes-agent (`27e38935`), NemoClaw (`6d6e530`), opencode (`1cb0633c`, line-number citations only), pi-mono (`4afe78d`, line-number citations only).

## 2026-11-16 — regimes 0.2.67

- Commit pins bumped with no behavioral changes: codex (`662a634`), goose (`bf6e1df`, slash-command citations renamed to `run_skill` and `runnable_skills`), hermes-agent (`c3b90ccc`), openclaw (`b58996d69`), opencode (`8bd9bdf9`), pi-mono (`747c217`). fast-agent (`c551658`) and NemoClaw (`82e1ad7`) unchanged.

## 2026-11-15 — regimes 0.2.66

- openclaw (`7d7d86bb7`): `tool_search` hits for OpenClaw and MCP tools now carry a structure-only input signature capped at 300 characters, and only client tools still return `input: "unknown"` until `describe`.
- Commit pins bumped with no behavioral changes: codex (`ee344ca`), hermes-agent (`18e659df`, line-number citations only), opencode (`d432a06b`), pi-mono (`04fd089`). fast-agent (`c551658`), goose (`2365bc5`), NemoClaw (`82e1ad7`) unchanged.

## 2026-11-14 — regimes 0.2.65

- openclaw (`a02a1e02f`): the opt-in usage-ranked tool index now also picks which MCP tools keep their names and descriptions in the `tool_search`-description MCP directory, collapsing the rest to `- <server> server: N more tools, names omitted`.
- Commit pins bumped with no behavioral changes: codex (`b1573f1`, line-number citations only), goose (`2365bc5`, `is_tool_available` path moved to `agents/extension_config.rs`), hermes-agent (`cd582ed7`), NemoClaw (`82e1ad7`), opencode (`d759c548`), pi-mono (`8636e21`). fast-agent unchanged at `c551658`.

## 2026-11-13 — regimes 0.2.64

- openclaw (`3577724c7`): run-granted core tools (e.g. `skill_library`, `suggest_task`) are left out of Tool Search's cached deferred-schema directory and listed in the granting turn's runtime context instead, and an opt-in usage-ranked tool index (`agents.defaults.experimental.usageRankedToolIndex`, off by default) chooses which rows stay when the Tool Search directory or the Code Mode quick index overflows.
- Commit pins bumped with no behavioral changes: codex (`69231e1`), goose (`8754f66`), hermes-agent (`a5af509e`), NemoClaw (`cb7bf64`), opencode (`ba77ff90`, line-number citations only), pi-mono (`147dc53`). fast-agent unchanged at `c551658`.

## 2026-11-12 — regimes 0.2.63

- NemoClaw (`abe6cec`): the bundled OpenClaw moves to 2026.10.5, where Tool Search is on by default in structured mode (code mode is retired) and the `## Skills` section points at `skills_search`/`skills_read` when installed-skill reads are available.
- Commit pins bumped with no behavioral changes: codex (`c0cc9fc`, line-number citations only), fast-agent (`c551658`), goose (`30e2647`), hermes-agent (`67664e23`, line-number citations only), openclaw (`9d8ff30e0`), opencode (`196a5ee9`), pi-mono (`b9c5900`, line-number citations only).

## 2026-11-10 — regimes 0.2.62

- goose (`72849d8`): setting `GOOSE_TOOL_DEFERRAL=lookup` lists MCP-extension tools by name only in the system prompt, and the model loads their schemas with a new `enable_tools` tool (off under code mode, and the enablement is lost after `/compact`).
- openclaw (`401a1de38`): in Tool Search's default `tools` mode, deferred MCP tools are listed in the `tool_search` description, capped at 4,096 bytes, dropping descriptions first, then collapsing servers to tool counts, then folding the remaining servers into one line.
- Commit pins bumped with no behavioral changes: codex (`b32ada5`), hermes-agent (`c382971c`), NemoClaw (`009a4f1`), opencode (`c1aa4e27`, line-number citations only), pi-mono (`058496b`). fast-agent unchanged at `d89956d`.

## 2026-11-09 — regimes 0.2.61

- Commit pins bumped with no behavioral changes: codex (`e54a571`), goose (`0edf2bd`), hermes-agent (`8a5a7ace`, line-number citations only), NemoClaw (`4d5d613`), openclaw (`245cbaf91`), opencode (`05099eaa`), pi-mono (`7bcc15c`). fast-agent unchanged at `d89956d`.

## 2026-11-08 — regimes 0.2.60

- Both pages' footers now show a last-verified date, stamped on every refresh; the version still moves only when content changes.
- opencode (`adb0053`): Code Mode's catalog now selects full tool signatures round-robin across namespaces in path order until the inline budget runs out; it used to take the shortest listings first.
- Commit pins bumped with no behavioral changes: codex (`6107b98`), goose (`2900d88`), hermes-agent (`5ab38b99`), openclaw (`df13b6b8`), pi-mono (`7d07332`). fast-agent and NemoClaw re-verified unchanged at `d89956d` and `3d89336`.
- Commit pins bumped with no behavioral changes: codex (`748ab55`), fast-agent (`d89956d`), goose (`5bad61a`), hermes-agent (`e0754412`), openclaw (`663310c0`, `~/` path-compaction attribution corrected to the snapshot projection only), opencode (`a9a067f`), pi-mono (`5ea81d2`). NemoClaw unchanged at `3d89336`.

## 2026-11-07 — regimes 0.2.58

- fast-agent (`b8a36d2`): programmatic tool calling is on by default for some models (`ptc_enabled` in the model database) and can be switched off with `--no-ptc`, and `ptc.nested_tools` patterns force tools to be callable only from sandbox code even when they declare direct exposure.
- opencode (`6a89e9f`): the skill scan also skips `node_modules`, `venv`, and `__pycache__` directories.
- Commit pins bumped with no behavioral changes: codex (`57a808a`), hermes-agent (`a9ff9799`, line-number citations only), NemoClaw (`3d89336`), openclaw (`21401252`), pi-mono (`085c84e`, line-number citations only). goose unchanged at `4facf56`.

## 2026-11-06 — regimes 0.2.57

- Commit pins bumped with no behavioral changes: codex (`2c502d8`), fast-agent (`337c598`, line-number citations only), goose (`4facf56`), hermes-agent (`90d6b98f`, line-number citations only), NemoClaw (`e7045cc`), openclaw (`8dd41fc9`), opencode (`0b1b630`), pi-mono (`63bc4da`, line-number citations only).

## 2026-11-05 — regimes 0.2.56

- fast-agent (`a8f992c`): the `--ptc` code tool is named `exec_sandbox`, and an oversized `read_text_file` result from the filesystem runtime is paged by whole lines with a notice giving the line to continue from, falling back to truncate-and-spool only when the first line alone exceeds the limit.
- openclaw (`f24a3f03`): each MCP server's published `instructions` (capped at 2,000 chars) render under `## MCP Server Instructions` in the per-run system-prompt suffix, only for servers still backing a tool in the effective tool set; the `## Skill Workshop` section is supplied by the skill-workshop plugin's prompt guidance.
- Commit pins bumped with no behavioral changes: codex (`1e9e8bd`, line-number citations only), goose (`bfe8ccd`, renamed test citation only), hermes-agent (`84a03014`), NemoClaw (`42d6791`), opencode (`d7d8581`, line-number citations only), pi-mono (`55a5c69`, line-number citations only).

## 2026-11-03 — regimes 0.2.55

- Commit pins bumped with no behavioral changes: codex (`bfdbf01`), goose (`cfb67d7`), hermes-agent (`c314285f`, line-number citations only), NemoClaw (`1d20fe8`), openclaw (`04ad24ff`), opencode (`6d1c444`), pi-mono (`a57438e`, line-number and path citations only). fast-agent unchanged at `3d0325e`.

## 2026-11-02 — regimes 0.2.54

- Commit pins bumped with no behavioral changes: codex (`1e8b536`), fast-agent (`3d0325e`), goose (`0909288`), hermes-agent (`fbf6c6c9`), NemoClaw (`a68a946`), openclaw (`0b36305e`), opencode (`67139d6`, line-number citations only), pi-mono (`62752fd`).

## 2026-11-01 — regimes 0.2.53

- openclaw (`87ba257f`): in code mode the `## Skills` section needs `skills_read` as well as `exec`, and the `<available_skills>` block is omitted when `skills_search` is available; `skills_read` takes an optional `relativePath` to read a UTF-8 companion file (up to 256 KiB) from a local skill directory, with restricted placements instruction-only.
- opencode (`69269e4`): in-memory skills (the built-in `opencode` and `report`) load with a `skill://<id>` base directory, list up to 10 extra files as `skill://<id>/<file>` URIs, and `read` serves those URIs from memory after `skill` and `read` permission checks.
- pi-mono (`c09c98d`): the third line of the skills intro reads "Resolve relative paths against the skill's directory (parent of SKILL.md). Use absolute paths in tool calls."
- Commit pins bumped with no behavioral changes: fast-agent (`3d77d78`), hermes-agent (`94bd0837`), NemoClaw (`0f8e146`). codex (`67f0994`) and goose (`b23d21c`) unchanged.

## 2026-10-31 — regimes 0.2.52

- hermes-agent (`c419cf7c`): the shorter skills guidance in single-query (`-q`) sessions no longer tells the model not to create or edit skills; `skill_manage` stays offered so a one-shot run may still author skills.
- Commit pins bumped with no behavioral changes: codex (`67f0994`), goose (`b23d21c`), NemoClaw (`82a1a8f`), openclaw (`dbc102dd`), opencode (`bf544cd`, line-number citations only), pi-mono (`a34444d`). fast-agent unchanged at `cc222a3`.

## 2026-10-30 — regimes 0.2.51

- Commit pins bumped with no behavioral changes: codex (`13ab0b2`), goose (`090dedb`), hermes-agent (`2d2808ee`), NemoClaw (`4ec4ec6`), openclaw (`95fa337a`), opencode (`df39a70`, line-number citations only), pi-mono (`50af8c1`, line-number citations only). fast-agent unchanged at `cc222a3`.

## 2026-10-29 — regimes 0.2.50

- hermes-agent (`e298669b`): the "Skill Safety Rule" telling the model to reload a pruned skill rides the compaction handoff only when the transcript holds a `[SKILL_PRUNED:` marker, instead of sitting in every session's system prompt; the bundled skill set is 44 skills (~3.5KB index body).
- Commit pins bumped with no behavioral changes: codex (`b75d1e8`), fast-agent (`cc222a3`, line-number citation only), goose (`775b395`, entry point now `StateMachineServices::reply` in `agents/services.rs`), NemoClaw (`670afc9`), openclaw (`eb5e0332`), opencode (`726cf09`), pi-mono (`f14813e`, line-number citations only).

## 2026-10-28 — regimes 0.2.49

- Commit pins bumped with no behavioral changes: codex (`ce2d47b`, line-number citation only), fast-agent (`8c266d3`), goose (`ee8500d`), hermes-agent (`0431192d`, line-number citation only), NemoClaw (`bdcd786`), openclaw (`6bd45e1b`), opencode (`3d7eceb`), pi-mono (`cc9c523`, line-number citations only).

## 2026-10-27 — regimes 0.2.48

- fast-agent (`18eb91f`): an experimental, opt-in programmatic tool calling mode (`--ptc` / `ptc.enabled`, local POSIX only) replaces the agent's tools with one `execute_python` tool whose description lists each tool as a Python function stub, leaving only `ptc.direct_tools` matches or tools declaring `expose: direct` directly callable.
- openclaw (`9adda026`): when Tool Search defers `skills_read`/`skills_search` and deferred tools are not directly callable, the `## Skills` rule lines tell the model to call `dispatch_action` with `{"id":"skills_read",...}` / `{"id":"skills_search",...}`.
- codex (`50983c7`): an under-development, off-by-default `skill_catalog_deltas` feature publishes only added or edited skills within one metadata budget per context window, reset on compaction.
- Commit pins bumped with no behavioral changes: goose (`398165c`), hermes-agent (`3f2b1722`), NemoClaw (`dff9a02`), opencode (`d78b817`), pi-mono (`842c731`).

## 2026-10-26 — regimes 0.2.47

- hermes-agent (`25db5877`): the deferred `tool_search` catalog lists a declared MCP server whose tools are all hidden by their availability check as a row in its sorted place, `<server> (N tools unavailable: <reason>)`.
- Commit pins bumped with no behavioral changes: goose (`bdb3e64`), NemoClaw (`4695918`), openclaw (`eff88aec`), opencode (`d8607b6`, line-number citations only), pi-mono (`f9daca3`). codex's and fast-agent's commits were already current.

## 2026-10-25 — regimes 0.2.46, constructed 0.5.2

- hermes-agent (`930e5ed5`): the skills index renders category headers as the bare name (no `DESCRIPTION.md` text), a one-skill category collapses to a single headerless row, and the 60-char description clip cuts at a word boundary; in the deferred tool catalog a one-tool group drops its `<label> tools (1):` heading and its line moves to the top.
- Commit pins bumped with no behavioral changes: goose (`2b17adc`), NemoClaw (`bbdd0bc`), openclaw (`0c4cf7fe`), opencode (`585b5a4`, line-number citations only), pi-mono (`d5b3de2`, line-number citation only). codex's and fast-agent's commits were already current.

## 2026-10-24 — regimes 0.2.45

- hermes-agent (`adec2817`): the deferred `tool_search` catalog clips each tool's first-sentence description at 80 chars on a word boundary (`CATALOG_SUMMARY_MAX_CHARS`); the skills index clip stays at 60.
- opencode (`20a6cc7`): skill discovery scans top-level `*.md` plus `SKILL.md` up to 6 directories deep (`skill-scan.ts`, hidden directories skipped, no descent below a `SKILL.md`), and `claude: false` (`OPENCODE_DISABLE_CLAUDE_CODE[_SKILLS]`) skips all `.claude` sources.
- Commit pins bumped with no behavioral changes: codex (`970111f`), goose (`0276d56`), NemoClaw (`f0ee125`), openclaw (`ae36330b`), pi-mono (`f321e5b`, line-number citation only). fast-agent's commit was already current.

## 2026-10-23 — regimes 0.2.44

- opencode (`24b5ed8`): in compaction's summarized part, tool (including skill) outputs are sent whole when the history fits and otherwise shortened oldest-exchange first, clipped to their first and last 1,000 chars and then omitted; the 1,250-char truncation applies only to the kept part.
- Commit pins bumped with no behavioral changes: codex (`7d592f6`), goose (`e970eea`), hermes-agent (`cb757fac`, line-number citation only), NemoClaw (`e0e0afa`), openclaw (`5014091c`), pi-mono (`36be9c6`). fast-agent's commit was already current.

## 2026-10-22 — regimes 0.2.43

- Commit pins bumped with no behavioral changes: codex (`2f3fb11`), fast-agent (`5c4453b`), goose (`7ba1b16`), hermes-agent (`8237c7f8`), NemoClaw (`169c038`), openclaw (`80ae18c1`), opencode (`e965774`, line-number citation only), pi-mono (`be14d97`, line-number citations only).

## 2026-10-21 — regimes 0.2.42

- Commit pins bumped with no behavioral changes: codex (`d138398`, line-number citation only), fast-agent (`5463895`), goose (`7143ddd`), hermes-agent (`7dcb1b4c`), NemoClaw (`1e2b7d3`), openclaw (`de08be26`), opencode (`0c6be86`, line-number citations only), pi-mono (`cae9fd2`, line-number citation only).

## 2026-10-20 — regimes 0.2.41

- Commit pins bumped with no behavioral changes: codex (`e8aa7c1`, line-number citations only), fast-agent (`62de230`), goose (`9920efa`), hermes-agent (`bd3cbe91`, line-number citations only), NemoClaw (`c7c3633`), openclaw (`51ad4d9b`), opencode (`133b1eb`, citations only — `TOOL_OUTPUT_MAX_CHARS` cited in `session/recent-text.ts`), pi-mono (`fdce48e`).

## 2026-10-19 — regimes 0.2.40

- openclaw (`11c31139`): passive skill rescans run on filesystem events in the skill roots plus a 30-minute safety rescan while `skills.load.watch` is on, and a workshop skill root sits between managed and bundled/custodian in discovery precedence.
- Commit pins bumped with no behavioral changes: codex (`b1fd48c`), goose (`fb9e3c8`), hermes-agent (`602d76a7`, line-number citations only), NemoClaw (`b01bb7f`), opencode (`f394d9d`), pi-mono (`d2e7d8b`). fast-agent's commit was already current.

## 2026-10-18 — regimes 0.2.39

- hermes-agent (`9e01b44d`): the `skill_view` dedup cache decides "unchanged" by a SHA-256 digest of the served result instead of file mtime/size.
- Commit pins bumped with no behavioral changes: codex (`8c07694`), fast-agent (`5d6e5b6`, `MCPAggregator` gets only the client-managed servers), goose (`34a222e`, citation only), NemoClaw (`762aef4`, upload goes through `openshell sandbox upload`), openclaw (`15ae101a`), opencode (`da9d436`), pi-mono (`482c138`).

## 2026-10-17 — regimes 0.2.38

- goose (`bfcc6ee`): opt-in code mode is a JavaScript sandbox (embedded `boa_engine`) exposing `list_functions`, `get_function_details` and `execute_javascript`, and the `CODE_MODE_TOOL_DISCLOSURE` catalog/filesystem/sidecar options are gone; enabling it always hides non-first-class tools from the spec.
- NemoClaw (`1e82499`): a fresh OpenClaw sandbox on local Ollama or vLLM defaults to `direct` tool disclosure (the N1x preview model keeps `progressive`), and on OpenClaw builds with native Tool Search the patch script also applies a llama.cpp compatibility patch.
- Commit pins bumped with no behavioral changes: codex (`ce0323f`, line-number citations only), hermes-agent (`c33bf7bb`), openclaw (`d23cd5d4`), opencode (`8c173a8`), pi-mono (`8efd314`). fast-agent's commit was already current.

## 2026-10-16 — regimes 0.2.37

- Commit pins bumped with no behavioral changes: codex (`4eb4a65`, line-number citation only), goose (`fe55e84`), hermes-agent (`e6899c80`), NemoClaw (`486ff49`), openclaw (`c3798aeb`), opencode (`ed772f5`), pi-mono (`4dd2b14`). fast-agent's commit was already current.

## 2026-10-15 — regimes 0.2.36

- hermes-agent (`73b9f2af`): during compaction `skill_view` bodies over 200 chars (8,000 on the proactive prune pass) are replaced by the `[SKILL_PRUNED: …]` reload marker, and the skill-view dedup cache is also cleared when a proactive prune is committed.
- openclaw (`45d87829`): the `## Skills` catalog and the Tool Search deferred-schema directory render after the prompt cache boundary, Tool Search's call tool is `dispatch_action`, and Code Mode's guest runs in a Node `node:vm` worker by default (QuickJS-WASI optional).
- opencode (`81200db`): a built-in plugin sets `codemode: false` on MCP servers that are Code Mode themselves (`executor mcp`, `executor.sh` URLs), so their tools register as individual function tools.
- NemoClaw (`4e64d22`): `skill install` puts OpenClaw skills in the `main` agent's workspace root (`/sandbox/.openclaw/workspace/skills`), not the managed `~/.openclaw/skills` root.
- Commit pins bumped with no behavioral changes: codex (`3ee47c1`, line-number citations only), fast-agent (`470f95e`), goose (`0df8181`), pi-mono (`eddebae`).

## 2026-10-14 — regimes 0.2.35

- goose (`dbac280`): a skill whose name matches a built-in or recipe-mapped slash command cannot be invoked as `/name`; the command takes precedence.
- Commit pins bumped with no behavioral changes: codex (`835cd75`), fast-agent (`cc9f2dd`), hermes-agent (`0e427d78`), NemoClaw (`40d6d01`), openclaw (`2c5a49a3`), opencode (`f44c40b`, line-number citation only), pi-mono (`9fe3f37`, line-number citation only).

## 2026-10-13 — regimes 0.2.34

- openclaw (`2a8f8c92`): skill changes on disk are picked up by a background rescan about once a minute while `skills.load.watch` is on, replacing the 250ms file watcher; installing, editing, or reconfiguring a skill still triggers an immediate rescan.
- Commit pins bumped with no behavioral changes: codex (`4c1cd8b`), fast-agent (`af8328a`), goose (`6ead9cb`), hermes-agent (`6e7b83a2`), NemoClaw (`408f211`), opencode (`1015cb6`), pi-mono (`6f2f164`, line-number citations only).

## 2026-10-12 — regimes 0.2.33

- hermes-agent (`0b89435e`): the `tool_search` bridge description is much shorter — one keyword query per capability, then describe and call — with search, deferral, the catalog listing and its budget unchanged.
- Commit pins bumped with no behavioral changes: codex (`0c7362d`), fast-agent (`9ab215f`), goose (`4617040`), NemoClaw (`82526e9`), openclaw (`e46cb104`), opencode (`bcf23b6`, line-number citation only), pi-mono (`441f576`, line-number citations only).

## 2026-10-11 — regimes 0.2.32, constructed 0.5.1

- opencode (`d21b079`): the v1 `packages/opencode` package is gone and the `opencode` binary runs `packages/core`, so each skill entry lists `<id>`, `<name>`, `<description>` (no `<location>`) under a third intro line, the `skill` tool takes `id`, MCP tools go through Code Mode by default, and loaded skills lose their protection from tool-output pruning.
- Commit pins bumped with no behavioral changes: codex (`a07c8eb`), fast-agent (`5a89279`), hermes-agent (`97a9ae8e`), NemoClaw (`4e3bf44`), openclaw (`38f45622`), pi-mono (`96abe9a`). goose's commit was already current.

## 2026-10-10 — regimes 0.2.31

- hermes-agent (`f925b017`): the skills-index cache key includes each skill file's mtime and size, so skills installed or changed by another process show up in running sessions without a restart.
- Commit pins bumped with no behavioral changes: codex (`806d973`), fast-agent (`73455c3`), goose (`3bd8520`), NemoClaw (`fcbbab0`), openclaw (`76352725`), opencode (`055d95b`), pi-mono (`c5f5b32`).

## 2026-10-09 — regimes 0.2.30, constructed 0.5.0

- goose (`a54d979`): the state machine is the only agent loop, and it filters the skills platform extension's `• name - description` list and tools out of the request, so the model sees only the `# Skills` section's `- name: description` lines; under code mode `load_skill` is dropped from the tool spec while the skill list stays.
- Commit pins bumped with no behavioral changes: codex (`36ae156`, shadow-selection experiment path corrected), fast-agent (`1a67271`), hermes-agent (`0670ba45`), NemoClaw (`d6afd3a`), openclaw (`4360894c`), opencode (`3884062`), pi-mono (`f1b2e77`).

## 2026-10-08 — regimes 0.2.29

- Commit pins bumped with no behavioral changes: codex (`9b73858`), fast-agent (`0e131b3`), goose (`a4189ec`), hermes-agent (`25a71a74`, line-number citations only), NemoClaw (`ddfbcd2`), openclaw (`57dd17b4`), opencode (`9c1fdf8`), pi-mono (`ce950d7`, line-number citations only).

## 2026-10-07 — regimes 0.2.28

- Commit pins bumped with no behavioral changes: codex (`95ec468`), goose (`8c0c409`, tool and instruction collection now cited at `ExtensionLease::tools`/`instructions`), hermes-agent (`bf23bcce`, line-number citations only), NemoClaw (`c51ba38`), openclaw (`96ccec4a`), opencode (`ecc4916`), pi-mono (`27c7b6f`, line-number citations only). fast-agent's commit was already current.

## 2026-10-06 — regimes 0.2.27, constructed 0.4.0

- pi (`8b5708d`): when `read` or `bash` is selected but its declaration is hidden (as under `codemode.mode: "only"`), the skills preamble names no tool: `Load a skill's file when the task matches its description.`
- goose (`540df77`): the per-session tool list is built by `ToolCatalog::build` from each extension's own cached `public_tools`, invalidated on `tools/list_changed`; every enabled extension's tools still go in the spec.
- Commit pins bumped with no behavioral changes: codex (`c0c230e`), hermes-agent (`2038bd92`), NemoClaw (`8612458`), openclaw (`6693bb96`), opencode (`3f393d7`). fast-agent's commit was already current.

## 2026-10-05 — regimes 0.2.26

- codex (`823ea83`): the notes now state that MCP tool deferral depends only on the model's search-tool support, with no provider capability check.
- Commit pins bumped with no behavioral changes: fast-agent (`e8fd010`), goose (`d7ce0cd`), hermes-agent (`80309111`), NemoClaw (`daeb439`), openclaw (`4f83b608`), pi-mono (`5b6c792`, line-number citations only). opencode's commit was already current.

## 2026-10-04 — regimes 0.2.25, constructed 0.3.2

- hermes-agent (`af90026a`): same-named skills in the index resolve like `skill_view` (project > local > `create_dir` > `external_dirs`, lower-tier copies hidden), a same-tier duplicate is listed under its exact relative path instead of a `[name collision]` flag, and the org-shared skills mirror is gone.
- openclaw (`9da00b0b`): the constructed page's openclaw paragraph now gives the `## Skills` header's `skills_read` form and its `skills_search` instruction alongside the `read`-tool form.
- Commit pins bumped with no behavioral changes: codex (`afb436d`), NemoClaw (`e68bcac`), openclaw (`9da00b0b`), pi-mono (`2003871`, line-number citations only). fast-agent, goose, and opencode commits were already current.

## 2026-10-03 — regimes 0.2.24

- Commit pins bumped with no behavioral changes: codex (`b741e48`, line-number citations only), goose (`591edd4`), hermes-agent (`7533bd27`), NemoClaw (`fcce93c`), openclaw (`df346f57`), opencode (`907b3bc`), pi-mono (`4c6fb7c`, line-number citations only). fast-agent's commit was already current.

## 2026-10-02 — regimes 0.2.23, constructed 0.3.1

- openclaw (`fa95e3c7`): the `## Skills` header splits "Scan" and "Clear match" into two lines (`Scan <available_skills> for a matching workflow.`), the `skills_read`/`skills_search` rules now tell the model to read the full skill before acting and to search before file, tool, or workflow work, a catalog with no listed entries gets its own fallback lines, and skills from a workspace on another host render a virtual `workspace-skill://` location (prompt format version 8).
- fast-agent (`4134c98`): MCP-delivered skills may have a `SKILL.md` of up to 16 MiB.
- Commit pins bumped with no behavioral changes: codex (`ca46606`), goose (`b9db895`), hermes-agent (`0a374d16`, line-number citations only), NemoClaw (`e9499d2`, notes now cover the existing SHA-256 content check on canonical-root skill installs), opencode (`1ddb087`), pi-mono (`de7e675`, line-number citations only).

## 2026-10-01 — regimes 0.2.22, constructed 0.3.0

- openclaw (`285af9a1`): new native `skills_search` and `skills_read` tools search and load any eligible skill, including skills the prompt budget omitted, and when they are available the `## Skills` header tells the model to load by name with `skills_read` and to use `skills_search` for guidance missing from the bounded directory.
- pi (`ed8b3bc`): MCP tools with the default `codemode` exposure are no longer listed in the `codemode` tool description; a new `mcp_servers` system-prompt section summarizes each server (250 chars each, 4096 total), and `codemode-deferred` is now an alias for `codemode`.
- NemoClaw (`e138623`): now pins `openclaw@2026.9.2`, whose catalog preamble reads "Read a skill's file at its listed location when the task matches its description."
- Commit pins bumped with no behavioral changes: codex (`ecc78e4`, line-number citations only), goose (`bab8ff6`), hermes-agent (`a13d3a45`), opencode (`0112a92`, line-number citations only). fast-agent's commit was already current.

## 2026-09-30 — regimes 0.2.21

- fast-agent (`5e3ad9a`): MCP tool results larger than the model's terminal-output byte limit are truncated for the model, with the full result saved to a temporary file (capped at 32 MiB) that the truncation notice points the model to via `read_text_file`.
- Commit pins bumped with no behavioral changes: codex (`7219fd7`), goose (`c2eb854`), hermes-agent (`f42f579c`, line-number citations only), NemoClaw (`41b9d9f`), openclaw (`182f79b9`), opencode (`2fa3363`), pi-mono (`2bbfcca`, line-number citations only).

## 2026-09-29 — regimes 0.2.20, constructed 0.2.1

- goose (`b92a80d`): tool-pair summarization, the only path that evicts a loaded skill body, is off by default and runs only when `GOOSE_TOOL_PAIR_SUMMARIZATION=true`.
- openclaw (`6f45aa4c`): the skills prompt also shrinks `<description>` text to fit the model's context window (`compactSkillsPromptForContext`, target `contextTokenBudget / 5` chars), keeping names, locations, and loading notes, without dropping skills.
- pi (`33e2033`): pi ships a built-in, replaceable MCP extension whose tools default to `codemode` exposure (kept out of the tool declarations, 3000-token declaration budget) with `codemode-deferred`, `deferred` (loaded via `tool_search`), `direct`, and `hidden` as alternatives.
- pi (`33e2033`): restored pi's intro line in the constructed page's XML-family example ("Use the read tool to load a skill's file when the task matches its description."). The 2026-09-06 refresh had applied openclaw's new wording to it. The openclaw paragraph now gives openclaw's wording separately.
- Commit pins bumped with no behavioral changes: codex (`0b1b78a`, renderer renamed to `render_prepared_skill_catalogs`), fast-agent (`b6d9da6`), hermes-agent (`5eb1381f`, line-number citations only), NemoClaw (`6191ed1`), opencode (`7945de2`).

## 2026-09-28 — regimes 0.2.19, constructed 0.2.0

- openclaw (`3e0def14`): Tool Search's `code` mode (`tool_search_code`) is removed, leaving `tools` (the default when unset, `true`, or an object without a `mode`) and `directory`.
- pi (`c144966`): the skill catalog is wrapped in a `<skills>` system-prompt section that is re-sent alone when the skill list changes mid-session, and when `read` is absent the section still appears and tells the model to load skills with `bash`.
- NemoClaw (`4355902`): on the managed `llama-cpp-local` route the generated config always keeps structured Tool Search, ignoring model-manifest `toolSearch: false` overrides.
- Commit pins bumped with no behavioral changes: codex (`c0d2694`), goose (`0193ffc`, extension manager moved to `extension_manager/mod.rs`), hermes-agent (`7dbbb0f4`), opencode (`3c893f0`, line-number citations only). fast-agent's commit was already current.

## 2026-09-27 — regimes 0.2.18

- codex (`32f5784`): the skills budget warning now fires only when skills are omitted; description shortening alone no longer warns.
- hermes-agent (`7d7f712a`): single-query (`-q`) sessions get a shorter skills header telling the model to load only skills with domain knowledge it lacks and not to create or edit skills, and the `tool_search` description now asks for keyword queries rather than questions.
- openclaw (`5a7c9e71`): Tool Search is on by default in `tools` mode when `tools.toolSearch` is unset.
- Commit pins bumped with no behavioral changes: fast-agent (`d596100`, line-number citation only), NemoClaw (`acb34df`), opencode (`b471c2b`).

## 2026-09-26 — regimes 0.2.16

- codex: the third skill catalog was renamed from "orchestrator" to "cloud" (`SkillSourceKind::Cloud => "cloud package"`).
- NemoClaw: now pins OpenClaw 2026.9.1, which renders skills without the per-skill `<version>` tag and has a four-step degradation ladder (drop descriptions, binary-search count, restore per-description budget between 4 and 220 chars, then omit) in place of the previous three-step ladder.
- hermes-agent: `tool_call` now accepts a batched `calls` array that can dispatch multiple `connectors__`-prefixed hosted-connector calls in parallel, and `tool_search`'s catalog now also merges live hosted-connector tools when `manage_connections` is in scope.
- Commit pins bumped with no behavioral changes: fast-agent (`108b059`), goose (`04ed836`), openclaw (`cff310fe`), opencode (`b65de4d`), pi-mono (`2b0a123`).

## 2026-09-08 — regimes 0.2.15

- NemoClaw: skill install/remove was rewritten from an OpenClaw-specific mirror/`sessions.json`-reset flow to a generic manifest-driven mechanism that stages a bounded snapshot and either calls the target agent's native `add_command`/`remove_command` (declared in its `manifest.yaml`) or falls back to placing/deleting files under that agent's declared `writable_root`, with no mirroring or session-file reset.
- Commit pins bumped with no behavioral changes: codex (`553df1c`), hermes-agent (`9a3f1dc`, line-number citations only), openclaw (`7b2058c2`), opencode (`d6855b6`, unchanged), pi-mono (`f53ac11`).

## 2026-09-07 — regimes 0.2.14

- fast-agent: MCP-sourced skill materialization caps a per-skill total (50 MiB, `MAX_SKILL_BYTES`) separately from a cumulative per-server cap (200 MiB, `MAX_SERVER_SKILL_BYTES`), not one combined 50 MiB per-server limit.
- Commit pins bumped with no behavioral changes: codex, goose (unchanged), hermes-agent, NemoClaw, openclaw, opencode, pi-mono.

## 2026-09-06 — regimes 0.2.13, constructed 0.1.5

- hermes-agent: bundled skill count grew from 58 to 60, updating the rendered-size estimate to ~4.7KB (~1.2K tokens); all other mechanisms (deferral, catalog degradation ladder, budgets) are unchanged.
- openclaw: the skills-catalog intro line changed from "Use the read tool to load a skill's file when the task matches its description/name/name or description" to "Read a skill's file at its listed location when the task matches its description/name/name or description." Constructed page's rendered example updated to match.
- Commit pins bumped with no behavioral changes: codex, fast-agent, goose, NemoClaw, opencode, pi-mono.

## 2026-09-05 — regimes 0.2.12

- Commit pins bumped with no behavioral changes: codex, fast-agent, goose, hermes-agent, NemoClaw, openclaw, opencode, pi-mono.

## 2026-09-04 — regimes 0.2.11

- hermes-agent: `tool_search` now takes a batched list of queries (searched in parallel against the same catalog) instead of a single query with a `limit`, returning matching tool names grouped per query plus a shared description map; all other mechanisms (deferral, catalog degradation ladder, budgets) are unchanged.
- Commit pins bumped with no behavioral changes: codex, goose, NemoClaw, openclaw, opencode, pi-mono. fast-agent's commit was already current.

## 2026-09-03 — regimes 0.2.10

- Commit pins bumped with no behavioral changes: codex, goose, hermes-agent, NemoClaw, openclaw, opencode, pi-mono. fast-agent's commit was already current.

## 2026-09-02 — regimes 0.2.9

- hermes-agent: new `skills.create_dir` config option lets agent-created skills land in a configured directory (scanned right after the local skills dir) instead of always going to `~/.hermes/skills/`.
- Commit pins bumped with no behavioral changes: codex, goose, NemoClaw, openclaw, opencode, pi-mono.

## 2026-09-01 — regimes 0.2.8

- openclaw: the skill-lifecycle archiving mechanism was retired (v11 migration dropped the `skill_lifecycle` table), so archived skills are no longer filtered out of the discovery/merge path.
- Commit pins bumped with no behavioral changes: codex, fast-agent, goose, hermes-agent, NemoClaw, opencode, pi-mono.

## 2026-08-31 — regimes 0.2.7, constructed 0.1.4

- hermes-agent: the skills-index preamble header changed from `## Skills (mandatory)` to `## Skills`, and the paragraph telling the model to load the `hermes-agent` skill for self-configuration was removed from that block — it's now injected separately as `HERMES_AGENT_HELP_GUIDANCE` in the system prompt's stable band, conditional on the skill being installed. All other mechanisms (clip, LRU cache, dedup/pruning, catalog degradation ladder) are unchanged. Constructed page's rendered example updated to match.
- fast-agent, pi-mono: notes corrected for stale line-number citations with no behavioral change.
- Commit pins bumped with no behavioral changes: codex, goose, NemoClaw, openclaw, opencode.

## 2026-08-30 — regimes 0.2.6

- hermes-agent: the `tool_search` bridge tool now takes a `queries` array searched in parallel per capability instead of a single `query`/`limit` call, and bridge activation is unconditional whenever any deferrable (MCP/plugin) tool exists — `threshold_pct`/`listing_max_tokens` now only shrink the embedded catalog listing, not whether deferral happens. All other mechanisms (skills index caching/pruning, dedup, spillover budgets, MCP result caps) are unchanged; stale source line citations were also corrected. Not reflected on the HTML catalog pages, which don't describe this tool.
- codex: one stale test-line citation corrected (`skills_extension.rs:209` → `:211-212`). No behavior change.
- goose: one stale path corrected (`state_machine/mod.rs` → `agents/state_machine/mod.rs`). No behavior change.
- pi-mono: two stale source line citations re-pinned after surrounding code moved (`_expandSkillCommand` and the `promptSnippet` gating). No behavior change.
- Commit pins bumped with no behavioral changes: fast-agent, NemoClaw, openclaw, opencode.

## 2026-08-27 — regimes 0.2.5

- hermes-agent: notes corrected — the `[name collision]` rendering line moved to `agent/prompt_builder.py:1953`, and the bare-name refusal actually lives in `tools/skills_tool.py:1368` (`skill_view`), not in `prompt_builder.py`. No behavior change in the client itself.
- pi-mono: notes corrected — three stale source line citations re-pinned after surrounding code moved, and the `powershell` (Windows) built-in tool was added to the tool list. No behavior change in the client itself.
- Commit pins bumped with no behavioral changes: codex, fast-agent, goose, NemoClaw, openclaw, opencode.

## 2026-08-21 — regimes 0.2.4, constructed 0.1.3

- openclaw dropped the per-skill content-hash `<version>` marker: it no longer renders in `<available_skills>`, the re-read-on-change line is gone from both the catalog intro and the `## Skills` header, and `src/skills/loading/skill-version.ts` no longer exists. Removing 24 chars per entry moves the ladder, so the same 40-skill fixture at a 4,000-char budget keeps 27 identities instead of 19.
- openclaw: the Code Mode guest discovers tools through `catalog.search()` / `catalog.all()` with `describe()` on the returned handle; `ALL_TOOLS` and `tools.*` are undefined in the guest.
- goose: supporting-file reads are confined by a symlink-refusing component-by-component open walk and capped at `GOOSE_MAX_TOOL_RESPONSE_SIZE` (200,000 chars, an error rather than a truncation); tool-pair summarization exempts the current turn's own tool calls; skill arguments take `$ARGUMENTS[n]`, `$1`, and frontmatter-declared named placeholders, with an `ARGUMENTS:` fallback when the body has no placeholder; plugin skill dirs join discovery ordered by project then user scope.
- opencode: `skills.urls` fetches an `index.json` manifest over HTTP into a local cache rather than pulling a git repo, and the `<mcp_instructions>` filter also admits servers that expose no tools at all.
- NemoClaw: a third model manifest (`kimi-k2.6-managed-inference.json`) forces `openclawTools.toolSearch: false`. It still ships OpenClaw's renderer unchanged at `openclaw@2026.7.1`, so it stays off both pages.
- codex: notes corrected — path aliases index from zero (`r0`, `e0`). No behavior change in the client itself.
- hermes-agent: notes corrected — six source line citations re-pinned after surrounding code moved. No behavior change in the client itself.
- Commit pins bumped with no behavioral changes: pi. fast-agent was already at its pinned commit.

## 2026-08-19

- NemoClaw dropped from both catalog pages. It ships OpenClaw's renderer unchanged at a pinned older release (`openclaw@2026.7.1`), so it added no distinct catalog behavior and its version lag contradicted the OpenClaw examples on the pages. Its notes file and clone stay as research record.
- openclaw: the skills budget ladder now preserves identities before descriptions — drop all descriptions and binary-search the skill count down, then spend leftover budget on a per-description cap between 4 and 220 chars. A catalog that degrades format without losing entries gets its own notice.
- openclaw: the bounded first-party tool directory is injected in every Tool Search mode, and a separate Code Mode surface can hide all tool schemas behind `exec`/`wait` for models whose catalog prefers it.
- hermes-agent: MCP tool results get their own context budget — `mcp_*` results spill to disk at 50K chars rather than the generic 100K, with a 2M hard cap on a single text result.
- pi-mono: project-local skills are gated behind project trust, `.agents/skills/` is discovered up every ancestor to the git repo root, and the `skills` settings array gained per-path include/exclude filtering.
- goose: notes corrected — loaded skill bodies are evicted by tool-pair summarization, and every extension config carries an `available_tools` allowlist. No behavior change in the client itself.
- opencode: notes corrected — the v2 core rewrite ships as a separate `lildax` binary, and MCP resources are reached through three fixed tools rather than enumerated. No behavior change in the client itself.
- Commit pins bumped with no behavioral changes: codex, fast-agent.
