---
id: fast-agent-probes-sites-for-mcp-server-cards
title: fast-agent probes a site for an MCP Server Card and can connect from it
kind: idiosyncrasy
summary: Since v0.10.84, /discover and fast-agent discover request /.well-known/mcp/server-card.json on a site, with five other well-known files. A card's streamable-http or sse remote becomes a server entry for the session. Secret headers are never filled in.
capabilities: []
clients:
  - fast-agent
specVersions:
  - 2025-11-25
  - 2026-07-28
sources:
  - url: https://github.com/evalstate/fast-agent
    title: src/fast_agent/discovery/site.py, the well-known probes and the 405 fallback to /server-card
    commit: 9bcfd219
    path: src/fast_agent/discovery/site.py:inspect_site_stream
    date: 2026-12-18
  - url: https://github.com/evalstate/fast-agent
    title: src/fast_agent/mcp/server_card.py, reading a card into server settings
    commit: 9bcfd219
    path: src/fast_agent/mcp/server_card.py:resolve_mcp_server_card,fetch_and_resolve_mcp_server_card,_headers,_resolve_endpoint,MCP_SERVER_CARD_V1_SCHEMA_URI
    date: 2026-12-18
  - url: https://github.com/evalstate/fast-agent
    title: src/fast_agent/discovery/tools.py, the discover_ model tools
    commit: 9bcfd219
    path: src/fast_agent/discovery/tools.py:build_discovery_tools
    date: 2026-12-18
  - url: https://github.com/evalstate/fast-agent
    title: src/fast_agent/config/discovery.py, tools_enabled and the network settings
    commit: 9bcfd219
    path: src/fast_agent/config/discovery.py:DiscoverySettings
    date: 2026-12-18
status: current
lastVerified: 2026-12-18
---

# fast-agent probes a site for an MCP Server Card and can connect from it

Read at `9bcfd219`. `src/fast_agent/discovery/site.py` and `src/fast_agent/mcp/server_card.py` are in v0.10.84 and absent at v0.10.83.

`/discover <url>` in a session and `fast-agent discover` on the command line inspect a site. `inspect_site_stream` requests six paths on the site's origin: `/.well-known/ard.json`, `/.well-known/ai-catalog.json`, `/.well-known/agent-skills/index.json`, `/.well-known/mcp/server-card.json`, `/.well-known/agent-card.json` and `/llms.txt`. A 401, 403, 404 or 410 on one of them counts as not found. When the URL has a path and answers 405, fast-agent tries the same path with `/server-card` appended.

## From a card to a connection

- The card is fetched with `Accept: application/mcp-server-card+json, application/json`. When the catalog that listed the card gave a digest, the body is checked against it.
- A `$schema`, when present, must be `https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json`.
- `remotes` is searched for a usable `streamable-http` remote first, then an `sse` one. No other remote type is read, so a card cannot start a stdio server.
- A URL template variable is filled from its `value` or `default`. A variable with neither makes that remote unusable.
- A header with a `value` or `default` is sent. A header marked secret is left out, and a required secret header makes the remote unusable. `Host`, `Content-Length`, `Transfer-Encoding`, `Connection` and `Proxy-Authorization` are refused as header names.
- A card with no `remotes` and no `$schema` may give a bare `url` and `transport`.
- The resulting server entry has `definition_cache` on, `preserve_url_path` on and `disallow_private_networks` on. A loopback origin, or a private origin on the discovery allowlist, is allowed for that one origin.

The server is attached to the running agent with `attach_mcp_server`. The module describes the settings as session-only.

## The model can do it too

`discovery.tools_enabled` is off by default. When it is on, the model gets `discover_search`, `discover_connect_mcp` and `discover_fetch_skill`. `discover_connect_mcp` takes a card URL, an inline card or an HTTP or SSE endpoint URL, and attaches the server to the agent.
