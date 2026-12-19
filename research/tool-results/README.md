# Client tool-result handling

These notes trace how clients handle one MCP tool response containing `content` blocks and an optional `structuredContent` object. Each source read covers the upstream commit shown in the table. CanIMCP keeps separate evidence for what a specific client build sent to a model. [Summary across clients](summary.md) · [Probe procedure](../../probe/README.md) · [Cross-client probe results](../../cards/tool-results.md)

| Client source note | Upstream commit |
|---|---|
| [adk-python](adk-python-tool-result-handling.md) | [`0a39bd4`](https://github.com/google/adk-python/commit/0a39bd4) |
| [agent-framework](agent-framework-tool-result-handling.md) | [`4374a94`](https://github.com/microsoft/agent-framework/commit/4374a94) |
| [cline](cline-tool-result-handling.md) | [`9989d14`](https://github.com/cline/cline/commit/9989d14) |
| [codex](codex-tool-result-handling.md) | [`8aedba0`](https://github.com/openai/codex/commit/8aedba0) |
| [crewai](crewai-tool-result-handling.md) | [`a991e3c`](https://github.com/crewAIInc/crewAI/commit/a991e3c) |
| [deepagents](deepagents-tool-result-handling.md) | [`144c2f3`](https://github.com/langchain-ai/deepagents/commit/144c2f3) |
| [eve](eve-tool-result-handling.md) | [`4075e91`](https://github.com/vercel/eve/commit/4075e91) |
| [fast-agent](fast-agent-tool-result-handling.md) | [`9bcfd21`](https://github.com/evalstate/fast-agent/commit/9bcfd21) |
| [fx](fx-tool-result-handling.md) | [`a34b7c7`](https://github.com/vercel-labs/fx/commit/a34b7c7) |
| [goose](goose-tool-result-handling.md) | [`d7dcf76`](https://github.com/aaif-goose/goose/commit/d7dcf76) |
| [hermes-agent](hermes-agent-tool-result-handling.md) | [`7644a7bb`](https://github.com/NousResearch/hermes-agent/commit/7644a7bb) |
| [kilocode](kilocode-tool-result-handling.md) | [`e7f6a3b`](https://github.com/Kilo-Org/kilocode/commit/e7f6a3b) |
| [librechat](librechat-tool-result-handling.md) | [`f445c04`](https://github.com/LibreChat-AI/LibreChat/commit/f445c04) |
| [mastra](mastra-tool-result-handling.md) | [`4fb41bc3`](https://github.com/mastra-ai/mastra/commit/4fb41bc3) |
| [opencode](opencode-tool-result-handling.md) | [`8fc3c8b9`](https://github.com/anomalyco/opencode/commit/8fc3c8b9) |
| [pi-mono](pi-mono-tool-result-handling.md) | [`c7b3788`](https://github.com/earendil-works/pi/commit/c7b3788) |
| [strands](strands-tool-result-handling.md) | [`e47744c`](https://github.com/strands-agents/harness-sdk/commit/e47744c) |
| [vscode](vscode-tool-result-handling.md) | [`efda38e7`](https://github.com/microsoft/vscode/commit/efda38e7) |
| [warp](warp-tool-result-handling.md) | [`ba966749`](https://github.com/warpdotdev/warp/commit/ba966749) |
| [zed](zed-tool-result-handling.md) | [`ea378e1`](https://github.com/zed-industries/zed/commit/ea378e1) |

[Claude client issue reports](claude-tool-result-issues.md) cover reported behavior. [Source-read checklist](CHECKLIST.md) · [Imported refresh history](refresh-history.md)

The daily client-source workflow reads the pins in [sources.json](sources.json). It continues an existing refresh PR and checks that PR’s pins before reading a client again. The registry refresh uses the same client note. A changed upstream pin can queue a probe when an applicable build or scenario lacks evidence.
