---
id: fast-agent-resources-need-a-user-to-ask
title: fast-agent reads resources and prompts, but only a person can trigger either
kind: nuance
summary: fast-agent calls `resources/read` and `prompts/get` properly. By default the model can call neither, bar skills. Resources arrive as `@server:uri` mentions a user typed; prompts arrive through `/prompt` or the agent API. Three clients, three different answers to the same SHOULD.
capabilities:
  - resources
  - prompts
clients:
  - fast-agent
specVersions:
  - 2025-11-25
  - 2026-07-28
sources:
  - url: https://github.com/evalstate/fast-agent
    title: src/fast_agent/ui/prompt/resource_mentions.py, resolve_mentions
    commit: 9bcfd219
    path: src/fast_agent/ui/prompt/resource_mentions.py:resolve_mentions
    date: 2026-12-18
  - url: https://github.com/evalstate/fast-agent
    title: src/fast_agent/agents/mcp_agent.py, get_resource and apply_prompt
    commit: 9bcfd219
    path: src/fast_agent/agents/mcp_agent.py:McpAgent.apply_prompt,McpAgent
    date: 2026-12-18
  - url: https://github.com/evalstate/fast-agent
    title: src/fast_agent/core/harness_tools.py, the opt-in get_resource tool
    commit: 9bcfd219
    path: src/fast_agent/core/harness_tools.py:_read_resource,set_harness_tools
    date: 2026-12-18
  - url: https://github.com/evalstate/fast-agent
    title: src/fast_agent/agents/agent_types.py, AgentConfig.harness_tools and mcp_skills
    commit: 9bcfd219
    path: src/fast_agent/agents/agent_types.py:AgentConfig
    date: 2026-12-18
  - url: https://github.com/evalstate/fast-agent
    title: src/fast_agent/tools/mcp_skills_tool.py, the read_mcp_skill tool
    commit: 9bcfd219
    path: src/fast_agent/tools/mcp_skills_tool.py:McpSkillsToolRuntime
    date: 2026-12-18
status: current
lastVerified: 2026-12-18
related:
  - model-initiated-resource-read
  - cline-lists-resources-and-prompts-but-never-reads-them
  - codex-reads-one-page-of-tools
---

# fast-agent reads resources and prompts, but only a person can trigger either

Both verbs are fully implemented. `resources/read` runs through `MCPClientConnection.read_resource`, which also sanitizes `file://` URIs out of anything a remote server returns. `prompts/get` runs through `get_prompt` and lands as persistent conversation messages via `apply_prompt_template`.

Neither is reachable by the model in a default install. The entry points are:

| Path | Trigger |
|---|---|
| `@server:uri` in the user's input | a person typing |
| `/prompt` in the interactive shell | a person typing |
| `agent.get_resource(...)` / `agent.apply_prompt(...)` | application code |
| `get_resource` harness tool | the model, when the agent sets `harness_tools: true` |

There is no `read_mcp_resource` tool. The one built-in tool that takes a resource URI is `get_resource`, registered only when the agent sets `harness_tools: true`, which defaults to `false`. It was already present at `1b58e686`, and the August read missed it. A read through it is checked against the agent's `resources` filter. In a default install nothing surfaces the resource list into the model's context as something it could ask for. Since v0.10.82 there is a second tool, `read_mcp_skill`, which a default agent gets when an attached server declares the skills extension, and it calls `resources/read` for that server's skill files only.

## Three clients, three answers

The SHOULD in PR #2527 asks that a client give the model *some* mechanism to read a resource by URI. The reads so far disagree about what to do with it:

| Client | Lists resources | Reads them | Model can trigger a read |
|---|---|---|---|
| Codex CLI | yes | yes | yes, via `read_mcp_resource` |
| opencode | yes | yes | yes, via `read_mcp_resource` |
| fast-agent | yes | yes | not by default; `get_resource` when `harness_tools` is on |
| Cline | yes (extension only) | `ui://` only, for MCP Apps, off by default | no |

fast-agent is the interesting case for the PR, because it is not an oversight. Cline's gap looks like a dropped feature — a dead tool id, a UI tab with nothing behind it. fast-agent's is a design: the mention syntax, the completer that offers resource URIs, and the `@`-expansion into `EmbeddedResource` blocks are all built out. It decided the user picks the context.

So the SHOULD is not free. Ratifying it asks fast-agent to turn on a surface it deliberately ships off, which is a stronger objection than "nobody has got round to it" and worth putting on the PR alongside the naming point.
