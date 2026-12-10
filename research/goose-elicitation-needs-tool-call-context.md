---
id: goose-elicitation-needs-tool-call-context
title: Goose CLI advertises form elicitation and ties its default prompt to a tool call
kind: nuance
summary: Goose CLI 1.62.0 advertises form mode. The default path requires an active tool call, while a supplied handler runs first. The CLI form collector does not present a URL and the ACP bridge cancels URL requests.
capabilities:
  - elicitation
  - elicitation.form
  - elicitation.url
clients:
  - goose
specVersions:
  - 2025-11-25
  - 2026-07-28
sources:
  - url: https://github.com/aaif-goose/goose
    title: Shared MCP client
    commit: 12226d47d49606fae384e3e212c68f08ef862454
    path: crates/oi-kit-agent/src/mcp/client.rs
    date: 2026-12-10
  - url: https://github.com/aaif-goose/goose
    title: CLI form collector
    commit: 12226d47d49606fae384e3e212c68f08ef862454
    path: crates/goose-cli/src/session/elicitation.rs
    date: 2026-12-10
  - url: https://github.com/aaif-goose/goose
    title: ACP form handler
    commit: 12226d47d49606fae384e3e212c68f08ef862454
    path: crates/goose/src/acp/server/elicitation.rs
    date: 2026-12-10
status: current
lastVerified: 2026-12-10
---

# Goose CLI advertises form elicitation and ties its default prompt to a tool call

Goose CLI 1.62.0 advertises `{"elicitation":{"form":{}}}` in both the 2026-07-28 discovery request and the 2025-11-25 initialize request. A server negotiating with this CLI can request a form. [Discovery and initialization captures](https://github.com/olaservo/canimcp/tree/30c1d1127fbd57b8ed5114dc95bd714fefb0be78/probe/observations/goose-1.62.0)

In `GooseClient::create_elicitation`, a configured handler gets the request first. The default path resolves a session ID and an active tool-call request ID, then waits up to 300 seconds for user action. The interactive CLI collects form values. Headless runs cannot supply them.

The shared parser represents a URL request internally as `{"url": url}`. The CLI form collector with no form properties takes the generic approval path and does not present the URL field. The ACP bridge explicitly cancels URL requests. The captures establish what Goose declared. They did not exercise an unadvertised URL request or the desktop UI.
