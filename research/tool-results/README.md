# Client tool-result handling

These notes trace how clients handle one MCP tool response containing `content` blocks and an optional `structuredContent` object. Each source read covers the upstream commit shown in the table. CanIMCP keeps separate evidence for what a specific client build sent to a model. [Summary across clients](summary.md) · [Probe procedure](../../probe/README.md) · [Cross-client probe results](../../cards/tool-results.md)

| Client source note | Upstream commit |
|---|---|
| [adk-python](adk-python-tool-result-handling.md) | [`ca937f7`](https://github.com/google/adk-python/commit/ca937f7) |
| [agent-framework](agent-framework-tool-result-handling.md) | [`b9385bb`](https://github.com/microsoft/agent-framework/commit/b9385bb) |
| [cline](cline-tool-result-handling.md) | [`df56020`](https://github.com/cline/cline/commit/df56020) |
| [codex](codex-tool-result-handling.md) | [`ef5c017`](https://github.com/openai/codex/commit/ef5c017) |
| [crewai](crewai-tool-result-handling.md) | [`a3bed5b`](https://github.com/crewAIInc/crewAI/commit/a3bed5b) |
| [deepagents](deepagents-tool-result-handling.md) | [`b07213c`](https://github.com/langchain-ai/deepagents/commit/b07213c) |
| [eve](eve-tool-result-handling.md) | [`af298d9`](https://github.com/vercel/eve/commit/af298d9) |
| [fast-agent](fast-agent-tool-result-handling.md) | [`cb757cc`](https://github.com/evalstate/fast-agent/commit/cb757cc) |
| [fx](fx-tool-result-handling.md) | [`913fe4a`](https://github.com/vercel-labs/fx/commit/913fe4a) |
| [goose](goose-tool-result-handling.md) | [`b87aff2`](https://github.com/aaif-goose/goose/commit/b87aff2) |
| [hermes-agent](hermes-agent-tool-result-handling.md) | [`6bc44d53`](https://github.com/NousResearch/hermes-agent/commit/6bc44d53) |
| [kilocode](kilocode-tool-result-handling.md) | [`a360e0e`](https://github.com/Kilo-Org/kilocode/commit/a360e0e) |
| [librechat](librechat-tool-result-handling.md) | [`bb78404`](https://github.com/danny-avila/LibreChat/commit/bb78404) |
| [mastra](mastra-tool-result-handling.md) | [`ab33e46c`](https://github.com/mastra-ai/mastra/commit/ab33e46c) |
| [opencode](opencode-tool-result-handling.md) | [`7b14f749`](https://github.com/anomalyco/opencode/commit/7b14f749) |
| [pi-mono](pi-mono-tool-result-handling.md) | [`fd7752f`](https://github.com/earendil-works/pi/commit/fd7752f) |
| [strands](strands-tool-result-handling.md) | [`2f68915`](https://github.com/strands-agents/harness-sdk/commit/2f68915) |
| [vscode](vscode-tool-result-handling.md) | [`b282b1ac`](https://github.com/microsoft/vscode/commit/b282b1ac) |
| [zed](zed-tool-result-handling.md) | [`42fb309`](https://github.com/zed-industries/zed/commit/42fb309) |

[Claude client issue reports](claude-tool-result-issues.md) cover reported behavior. [Source-read checklist](CHECKLIST.md) · [Imported refresh history](refresh-history.md)

The daily client-source workflow reads the pins in [sources.json](sources.json). It continues an existing refresh PR and checks that PR’s pins before reading a client again. The registry refresh uses the same client note. A changed upstream pin can queue a probe when an applicable build or scenario lacks evidence.
