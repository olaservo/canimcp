# Client tool-result handling

These notes trace how clients handle one MCP tool response containing `content` blocks and an optional `structuredContent` object. Each source read covers the upstream commit shown in the table. CanIMCP keeps separate evidence for what a specific client build sent to a model. [Summary across clients](summary.md) · [Probe procedure](../../probe/README.md) · [Cross-client probe results](../../cards/tool-results.md)

| Client source note | Upstream commit |
|---|---|
| [adk-python](adk-python-tool-result-handling.md) | [`2459a46`](https://github.com/google/adk-python/commit/2459a46) |
| [agent-framework](agent-framework-tool-result-handling.md) | [`5f42285`](https://github.com/microsoft/agent-framework/commit/5f42285) |
| [cline](cline-tool-result-handling.md) | [`df56020`](https://github.com/cline/cline/commit/df56020) |
| [codex](codex-tool-result-handling.md) | [`5158940`](https://github.com/openai/codex/commit/5158940) |
| [crewai](crewai-tool-result-handling.md) | [`94f1c7c`](https://github.com/crewAIInc/crewAI/commit/94f1c7c) |
| [deepagents](deepagents-tool-result-handling.md) | [`8f0497d`](https://github.com/langchain-ai/deepagents/commit/8f0497d) |
| [eve](eve-tool-result-handling.md) | [`6a2434e`](https://github.com/vercel/eve/commit/6a2434e) |
| [fast-agent](fast-agent-tool-result-handling.md) | [`9221a95`](https://github.com/evalstate/fast-agent/commit/9221a95) |
| [fx](fx-tool-result-handling.md) | [`8963481`](https://github.com/vercel-labs/fx/commit/8963481) |
| [goose](goose-tool-result-handling.md) | [`aef2817`](https://github.com/aaif-goose/goose/commit/aef2817) |
| [hermes-agent](hermes-agent-tool-result-handling.md) | [`4ff69a6e`](https://github.com/NousResearch/hermes-agent/commit/4ff69a6e) |
| [kilocode](kilocode-tool-result-handling.md) | [`db3eb8a`](https://github.com/Kilo-Org/kilocode/commit/db3eb8a) |
| [librechat](librechat-tool-result-handling.md) | [`b370119`](https://github.com/LibreChat-AI/LibreChat/commit/b370119) |
| [mastra](mastra-tool-result-handling.md) | [`b0c3d466`](https://github.com/mastra-ai/mastra/commit/b0c3d466) |
| [opencode](opencode-tool-result-handling.md) | [`839093d5`](https://github.com/anomalyco/opencode/commit/839093d5) |
| [pi-mono](pi-mono-tool-result-handling.md) | [`b450987`](https://github.com/earendil-works/pi/commit/b450987) |
| [strands](strands-tool-result-handling.md) | [`fadc816`](https://github.com/strands-agents/harness-sdk/commit/fadc816) |
| [vscode](vscode-tool-result-handling.md) | [`26ed3bf3`](https://github.com/microsoft/vscode/commit/26ed3bf3) |
| [warp](warp-tool-result-handling.md) | [`6d363ca2`](https://github.com/warpdotdev/warp/commit/6d363ca2) |
| [zed](zed-tool-result-handling.md) | [`94963a0`](https://github.com/zed-industries/zed/commit/94963a0) |

[Claude client issue reports](claude-tool-result-issues.md) cover reported behavior. [Source-read checklist](CHECKLIST.md) · [Imported refresh history](refresh-history.md)

The daily client-source workflow reads the pins in [sources.json](sources.json). It continues an existing refresh PR and checks that PR’s pins before reading a client again. The registry refresh uses the same client note. A changed upstream pin can queue a probe when an applicable build or scenario lacks evidence.
