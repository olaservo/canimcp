# Client tool-result handling

These notes trace how clients handle one MCP tool response containing `content` blocks and an optional `structuredContent` object. Each source read covers the upstream commit shown in the table. CanIMCP keeps separate evidence for what a specific client build sent to a model. [Summary across clients](summary.md) · [Probe procedure](../../probe/README.md) · [Cross-client probe results](../../cards/tool-results.md)

| Client source note | Upstream commit |
|---|---|
| [adk-python](adk-python-tool-result-handling.md) | [`a6a10be`](https://github.com/google/adk-python/commit/a6a10be) |
| [agent-framework](agent-framework-tool-result-handling.md) | [`a87b741`](https://github.com/microsoft/agent-framework/commit/a87b741) |
| [cline](cline-tool-result-handling.md) | [`9989d14`](https://github.com/cline/cline/commit/9989d14) |
| [codex](codex-tool-result-handling.md) | [`137c885`](https://github.com/openai/codex/commit/137c885) |
| [crewai](crewai-tool-result-handling.md) | [`349204f`](https://github.com/crewAIInc/crewAI/commit/349204f) |
| [deepagents](deepagents-tool-result-handling.md) | [`7582345`](https://github.com/langchain-ai/deepagents/commit/7582345) |
| [eve](eve-tool-result-handling.md) | [`2a2f22d`](https://github.com/vercel/eve/commit/2a2f22d) |
| [fast-agent](fast-agent-tool-result-handling.md) | [`9bcfd21`](https://github.com/evalstate/fast-agent/commit/9bcfd21) |
| [fx](fx-tool-result-handling.md) | [`a7e2a3e`](https://github.com/vercel-labs/fx/commit/a7e2a3e) |
| [goose](goose-tool-result-handling.md) | [`d7dcf76`](https://github.com/aaif-goose/goose/commit/d7dcf76) |
| [hermes-agent](hermes-agent-tool-result-handling.md) | [`4c972283`](https://github.com/NousResearch/hermes-agent/commit/4c972283) |
| [kilocode](kilocode-tool-result-handling.md) | [`9afc95e`](https://github.com/Kilo-Org/kilocode/commit/9afc95e) |
| [librechat](librechat-tool-result-handling.md) | [`b370119`](https://github.com/LibreChat-AI/LibreChat/commit/b370119) |
| [mastra](mastra-tool-result-handling.md) | [`709d7fde`](https://github.com/mastra-ai/mastra/commit/709d7fde) |
| [opencode](opencode-tool-result-handling.md) | [`5ea46b12`](https://github.com/anomalyco/opencode/commit/5ea46b12) |
| [pi-mono](pi-mono-tool-result-handling.md) | [`dcfb253`](https://github.com/earendil-works/pi/commit/dcfb253) |
| [strands](strands-tool-result-handling.md) | [`13db20f`](https://github.com/strands-agents/harness-sdk/commit/13db20f) |
| [vscode](vscode-tool-result-handling.md) | [`d54f924b`](https://github.com/microsoft/vscode/commit/d54f924b) |
| [warp](warp-tool-result-handling.md) | [`6d363ca2`](https://github.com/warpdotdev/warp/commit/6d363ca2) |
| [zed](zed-tool-result-handling.md) | [`19a29e3`](https://github.com/zed-industries/zed/commit/19a29e3) |

[Claude client issue reports](claude-tool-result-issues.md) cover reported behavior. [Source-read checklist](CHECKLIST.md) · [Imported refresh history](refresh-history.md)

The daily client-source workflow reads the pins in [sources.json](sources.json). It continues an existing refresh PR and checks that PR’s pins before reading a client again. The registry refresh uses the same client note. A changed upstream pin can queue a probe when an applicable build or scenario lacks evidence.
