# Client tool-result handling

These notes trace how clients handle one MCP tool response containing `content` blocks and an optional `structuredContent` object. Each source read covers the upstream commit shown in the table. CanIMCP keeps separate evidence for what a specific client build sent to a model. [Summary across clients](summary.md) · [Probe procedure](../../probe/README.md) · [Cross-client probe results](../../cards/tool-results.md)

| Client source note | Upstream commit |
|---|---|
| [adk-python](adk-python-tool-result-handling.md) | [`f56cef2`](https://github.com/google/adk-python/commit/f56cef2) |
| [agent-framework](agent-framework-tool-result-handling.md) | [`1807b4f`](https://github.com/microsoft/agent-framework/commit/1807b4f) |
| [cline](cline-tool-result-handling.md) | [`271201e`](https://github.com/cline/cline/commit/271201e) |
| [codex](codex-tool-result-handling.md) | [`3ce49ef`](https://github.com/openai/codex/commit/3ce49ef) |
| [crewai](crewai-tool-result-handling.md) | [`809e15d`](https://github.com/crewAIInc/crewAI/commit/809e15d) |
| [deepagents](deepagents-tool-result-handling.md) | [`019342e`](https://github.com/langchain-ai/deepagents/commit/019342e) |
| [eve](eve-tool-result-handling.md) | [`49e869b`](https://github.com/vercel/eve/commit/49e869b) |
| [fast-agent](fast-agent-tool-result-handling.md) | [`2ffbd24`](https://github.com/evalstate/fast-agent/commit/2ffbd24) |
| [fx](fx-tool-result-handling.md) | [`a6ddbe5`](https://github.com/vercel-labs/fx/commit/a6ddbe5) |
| [goose](goose-tool-result-handling.md) | [`1e8021b`](https://github.com/aaif-goose/goose/commit/1e8021b) |
| [hermes-agent](hermes-agent-tool-result-handling.md) | [`c78e1bda`](https://github.com/NousResearch/hermes-agent/commit/c78e1bda) |
| [kilocode](kilocode-tool-result-handling.md) | [`ab82cc1`](https://github.com/Kilo-Org/kilocode/commit/ab82cc1) |
| [librechat](librechat-tool-result-handling.md) | [`01941b5`](https://github.com/danny-avila/LibreChat/commit/01941b5) |
| [mastra](mastra-tool-result-handling.md) | [`0ba133a9`](https://github.com/mastra-ai/mastra/commit/0ba133a9) |
| [opencode](opencode-tool-result-handling.md) | [`e160cfd4`](https://github.com/anomalyco/opencode/commit/e160cfd4) |
| [pi-mono](pi-mono-tool-result-handling.md) | [`57f0438`](https://github.com/earendil-works/pi/commit/57f0438) |
| [strands](strands-tool-result-handling.md) | [`fb2cab3`](https://github.com/strands-agents/harness-sdk/commit/fb2cab3) |
| [vscode](vscode-tool-result-handling.md) | [`e4a7ad52`](https://github.com/microsoft/vscode/commit/e4a7ad52) |
| [zed](zed-tool-result-handling.md) | [`f556cef`](https://github.com/zed-industries/zed/commit/f556cef) |

[Claude client issue reports](claude-tool-result-issues.md) cover reported behavior. [Source-read checklist](CHECKLIST.md) · [Imported refresh history](refresh-history.md)

The daily client-source workflow reads the pins in [sources.json](sources.json). It continues an existing refresh PR and checks that PR’s pins before reading a client again. The registry refresh uses the same client note. A changed upstream pin can queue a probe when an applicable build or scenario lacks evidence.
