# Client tool-result handling

These notes trace how clients handle one MCP tool response containing `content` blocks and an optional `structuredContent` object. Each source read covers the upstream commit shown in the table. CanIMCP keeps separate evidence for what a specific client build sent to a model. [Summary across clients](summary.md) · [Probe procedure](../../probe/README.md) · [Cross-client probe results](../../cards/tool-results.md)

| Client source note | Upstream commit |
|---|---|
| [adk-python](adk-python-tool-result-handling.md) | [`a293753`](https://github.com/google/adk-python/commit/a293753) |
| [agent-framework](agent-framework-tool-result-handling.md) | [`1d7f293`](https://github.com/microsoft/agent-framework/commit/1d7f293) |
| [cline](cline-tool-result-handling.md) | [`df56020`](https://github.com/cline/cline/commit/df56020) |
| [codex](codex-tool-result-handling.md) | [`b0d9131`](https://github.com/openai/codex/commit/b0d9131) |
| [crewai](crewai-tool-result-handling.md) | [`f80a0fc`](https://github.com/crewAIInc/crewAI/commit/f80a0fc) |
| [deepagents](deepagents-tool-result-handling.md) | [`2129705`](https://github.com/langchain-ai/deepagents/commit/2129705) |
| [eve](eve-tool-result-handling.md) | [`d30f89f`](https://github.com/vercel/eve/commit/d30f89f) |
| [fast-agent](fast-agent-tool-result-handling.md) | [`0dd10d9`](https://github.com/evalstate/fast-agent/commit/0dd10d9) |
| [fx](fx-tool-result-handling.md) | [`b7be9ff`](https://github.com/vercel-labs/fx/commit/b7be9ff) |
| [goose](goose-tool-result-handling.md) | [`6c4ab23`](https://github.com/aaif-goose/goose/commit/6c4ab23) |
| [hermes-agent](hermes-agent-tool-result-handling.md) | [`afad72d1`](https://github.com/NousResearch/hermes-agent/commit/afad72d1) |
| [kilocode](kilocode-tool-result-handling.md) | [`e967b0f`](https://github.com/Kilo-Org/kilocode/commit/e967b0f) |
| [librechat](librechat-tool-result-handling.md) | [`e431522`](https://github.com/danny-avila/LibreChat/commit/e431522) |
| [mastra](mastra-tool-result-handling.md) | [`4e42437c`](https://github.com/mastra-ai/mastra/commit/4e42437c) |
| [opencode](opencode-tool-result-handling.md) | [`62dcf582`](https://github.com/anomalyco/opencode/commit/62dcf582) |
| [pi-mono](pi-mono-tool-result-handling.md) | [`f8c7121`](https://github.com/earendil-works/pi/commit/f8c7121) |
| [strands](strands-tool-result-handling.md) | [`a92515c`](https://github.com/strands-agents/harness-sdk/commit/a92515c) |
| [vscode](vscode-tool-result-handling.md) | [`20408a21`](https://github.com/microsoft/vscode/commit/20408a21) |
| [zed](zed-tool-result-handling.md) | [`635c316`](https://github.com/zed-industries/zed/commit/635c316) |

[Claude client issue reports](claude-tool-result-issues.md) cover reported behavior. [Source-read checklist](CHECKLIST.md) · [Imported refresh history](refresh-history.md)

The daily client-source workflow reads the pins in [sources.json](sources.json). It continues an existing refresh PR and checks that PR’s pins before reading a client again. The registry refresh uses the same client note. A changed upstream pin can queue a probe when an applicable build or scenario lacks evidence.
