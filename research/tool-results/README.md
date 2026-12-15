# Client tool-result handling

These notes trace how clients handle one MCP tool response containing `content` blocks and an optional `structuredContent` object. Each source read covers the upstream commit shown in the table. CanIMCP keeps separate evidence for what a specific client build sent to a model. [Summary across clients](summary.md) · [Probe procedure](../../probe/README.md) · [Cross-client probe results](../../cards/tool-results.md)

| Client source note | Upstream commit |
|---|---|
| [adk-python](adk-python-tool-result-handling.md) | [`80e48f7`](https://github.com/google/adk-python/commit/80e48f7) |
| [agent-framework](agent-framework-tool-result-handling.md) | [`e383356`](https://github.com/microsoft/agent-framework/commit/e383356) |
| [cline](cline-tool-result-handling.md) | [`df56020`](https://github.com/cline/cline/commit/df56020) |
| [codex](codex-tool-result-handling.md) | [`4e3df45`](https://github.com/openai/codex/commit/4e3df45) |
| [crewai](crewai-tool-result-handling.md) | [`64b8e4e`](https://github.com/crewAIInc/crewAI/commit/64b8e4e) |
| [deepagents](deepagents-tool-result-handling.md) | [`968920a`](https://github.com/langchain-ai/deepagents/commit/968920a) |
| [eve](eve-tool-result-handling.md) | [`f58a87d`](https://github.com/vercel/eve/commit/f58a87d) |
| [fast-agent](fast-agent-tool-result-handling.md) | [`0dd10d9`](https://github.com/evalstate/fast-agent/commit/0dd10d9) |
| [fx](fx-tool-result-handling.md) | [`ef874cb`](https://github.com/vercel-labs/fx/commit/ef874cb) |
| [goose](goose-tool-result-handling.md) | [`15cda93`](https://github.com/aaif-goose/goose/commit/15cda93) |
| [hermes-agent](hermes-agent-tool-result-handling.md) | [`e0812406`](https://github.com/NousResearch/hermes-agent/commit/e0812406) |
| [kilocode](kilocode-tool-result-handling.md) | [`d472b22`](https://github.com/Kilo-Org/kilocode/commit/d472b22) |
| [librechat](librechat-tool-result-handling.md) | [`e431522`](https://github.com/danny-avila/LibreChat/commit/e431522) |
| [mastra](mastra-tool-result-handling.md) | [`0f39af2e`](https://github.com/mastra-ai/mastra/commit/0f39af2e) |
| [opencode](opencode-tool-result-handling.md) | [`4f76b6bd`](https://github.com/anomalyco/opencode/commit/4f76b6bd) |
| [pi-mono](pi-mono-tool-result-handling.md) | [`55431d8`](https://github.com/earendil-works/pi/commit/55431d8) |
| [strands](strands-tool-result-handling.md) | [`a92515c`](https://github.com/strands-agents/harness-sdk/commit/a92515c) |
| [vscode](vscode-tool-result-handling.md) | [`e2e846c7`](https://github.com/microsoft/vscode/commit/e2e846c7) |
| [zed](zed-tool-result-handling.md) | [`1d956f3`](https://github.com/zed-industries/zed/commit/1d956f3) |

[Claude client issue reports](claude-tool-result-issues.md) cover reported behavior. [Source-read checklist](CHECKLIST.md) · [Imported refresh history](refresh-history.md)

The daily client-source workflow reads the pins in [sources.json](sources.json). It continues an existing refresh PR and checks that PR’s pins before reading a client again. The registry refresh uses the same client note. A changed upstream pin can queue a probe when an applicable build or scenario lacks evidence.
