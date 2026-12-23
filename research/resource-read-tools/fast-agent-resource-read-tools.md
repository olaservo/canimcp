# How fast-agent gives the model MCP resources

Notes from reading the fast-agent source (`_clients/fast-agent`, commit d21c20b2a4fce02a1b9b923ba1047408bac4e498). File references are relative to `src/fast_agent/`.

fast-agent has one resource tool for the model, `get_resource`, and it is off by default. It is one of two harness tools, with `slash_command` (`core/harness_tools.py:HARNESS_TOOL_NAMES`). An agent gets them when its config sets `harness_tools`, which defaults to `False` (`agents/agent_types.py`).

`get_resource` takes `uri` and an optional `server_name`. There is no list tool. Model reads go through the agent's `resources:` filter (`core/harness_tools.py:_read_resource`).

Text and non-image content is rendered as text and cut at 4,000 characters, with `[truncated]` appended (`_resource_text`). Image blobs are returned to the model as images (`_resource_content`).

[fast-agent reads resources and prompts, but only a person can trigger either](../fast-agent-resources-need-a-user-to-ask.md) covers the default path, where the user attaches a resource.
