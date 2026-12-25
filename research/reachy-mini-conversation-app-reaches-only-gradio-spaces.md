---
id: reachy-mini-conversation-app-reaches-only-gradio-spaces
title: The Reachy Mini conversation app takes MCP servers as Hugging Face Spaces or by URL
kind: idiosyncrasy
summary: A person adds an MCP server by Hugging Face Space slug or, since v1.3.1, by URL (https, or http to a local-network host). Three Pollen Spaces ship enabled with cached tool specs, and the client goes on the wire as the Python SDK's placeholder mcp 0.1.0.
capabilities:
  - transports.streamableHttp
  - authentication.header
  - authentication.oauth
  - tools
  - clientInfoNames
clients:
  - reachy-mini-conversation-app
specVersions:
  - 2025-11-25
  - 2026-07-28
sources:
  - url: https://github.com/pollen-robotics/reachy_mini_conversation_app
    title: src/reachy_mini_conversation_app/tool_spaces.py, bundled specs, URL validation, client construction and install
    commit: 2679150e
    path: src/reachy_mini_conversation_app/tool_spaces.py:PREINSTALLED_TOOL_SPACE_SPECS,validate_space_mcp_url,build_remote_client,resolve_custom_server,install_tool_space
    date: 2026-12-25
  - url: https://github.com/pollen-robotics/reachy_mini_conversation_app
    title: src/reachy_mini_conversation_app/mcp_client.py, validate_http_mcp_url and the Client construction
    commit: 2679150e
    path: src/reachy_mini_conversation_app/mcp_client.py:validate_http_mcp_url,RemoteMcpToolClient._connected_client
    date: 2026-12-25
  - url: https://github.com/pollen-robotics/reachy_mini_conversation_app
    title: src/reachy_mini_conversation_app/tool_space_routes.py, the tool_spaces.* JSON-RPC methods
    commit: 2679150e
    path: src/reachy_mini_conversation_app/tool_space_routes.py:register_tool_space_methods
    date: 2026-12-25
  - url: https://github.com/pollen-robotics/reachy_mini_conversation_app
    title: profiles/default/profile.md, default_tools
    commit: 2679150e
    path: profiles/default/profile.md
    date: 2026-12-18
  - url: https://pypi.org/project/mcp/2.2.0/
    title: mcp 2.2.0, DEFAULT_CLIENT_INFO and the client_info fallback
    path: mcp/client/session.py:67,424
    date: 2026-11-26
status: current
lastVerified: 2026-12-25
related:
  - reachy-mini-conversation-app-connects-once-per-tool-call
---

# The Reachy Mini conversation app takes MCP servers as Hugging Face Spaces or by URL

At `2679150e` the app calls a remote MCP server on Hugging Face a "Tool Space". A person adds one by slug, with `reachy-mini-conversation-app tool-spaces add owner/name` or the Tools view of the web UI, which calls the `tool_spaces.add` JSON-RPC method. Install looks the Space up with `HfApi.space_info`, refuses one that is disabled or whose SDK is not Gradio, builds `https://<host>/gradio_api/mcp/`, lists the tools and writes them to `installed_tool_spaces.json`. The CLI enables the tools in the active profile unless `--install-only` is given. The UI always installs only, and a person then picks tools per personality.

## What URL can be reached

`validate_space_mcp_url` requires https, a host ending in `.hf.space`, no userinfo, port 443, the path `/gradio_api/mcp/` exactly, and no query or fragment. It applies to Spaces only.

Since v1.3.1 (#622) a custom server can be added by URL from the Tools page or the CLI. A custom server, including one written into `installed_tool_spaces.json` with a `url` field, is checked by `mcp_client.validate_http_mcp_url`: any https URL, or http to a loopback, private or link-local address or a `.local` name.

## What a default install does

When no manifest exists, three Pollen Robotics Spaces are seeded with static tool specs: search, weather and knowledge. Their four tools are in the default profile's `default_tools`. The time Space was replaced by a built-in `get_time` tool in v1.3.0. Startup builds the model's tool list from these specs with no MCP traffic. The first request a bundled Space sees is the discover probe in front of a `tools/call`, the first time the model picks one of its tools.

## Credentials

The only header the app sets is `Authorization: Bearer <token>`. A Space the Hub reports as private gets `HF_TOKEN` or the `hf auth login` cache. A custom server gets its own token, read from the environment variable named in the manifest (`--token-env`, or `MCP_TOKEN_<ALIAS>` for one entered on the Tools page), and never the Hugging Face token. Over http to a host that is not loopback the token needs `allow_insecure_http`. There is no OAuth flow and no way to add other headers.

## Wire name

`Client(transport)` passes no `client_info`, so mcp 2.2.0 sends its placeholder `mcp` 0.1.0, in the `initialize` request and in the per-request `_meta` on `2026-07-28`. The capability object is empty. A server cannot tell this app from any other caller that leaves the SDK default. Hermes sent the same name until it set `client_info`.
