# Client tool-result handling

These notes trace how clients handle one MCP tool response containing `content` blocks and an optional `structuredContent` object. Each source read covers the upstream commit shown in the table. CanIMCP keeps separate evidence for what a specific client build sent to a model. [Summary across clients](summary.md) · [Probe procedure](../../probe/README.md) · [Cross-client probe results](../../cards/tool-results.md)

| Client source note | Upstream commit |
|---|---|
| [adk-python](adk-python-tool-result-handling.md) | [`1ae8dd3`](https://github.com/google/adk-python/commit/1ae8dd3) |
| [agent-framework](agent-framework-tool-result-handling.md) | [`b9385bb`](https://github.com/microsoft/agent-framework/commit/b9385bb) |
| [cline](cline-tool-result-handling.md) | [`e75f316`](https://github.com/cline/cline/commit/e75f316) |
| [codex](codex-tool-result-handling.md) | [`640a5d9`](https://github.com/openai/codex/commit/640a5d9) |
| [crewai](crewai-tool-result-handling.md) | [`a3bed5b`](https://github.com/crewAIInc/crewAI/commit/a3bed5b) |
| [deepagents](deepagents-tool-result-handling.md) | [`dbea8af`](https://github.com/langchain-ai/deepagents/commit/dbea8af) |
| [eve](eve-tool-result-handling.md) | [`e09283b`](https://github.com/vercel/eve/commit/e09283b) |
| [fast-agent](fast-agent-tool-result-handling.md) | [`601b284`](https://github.com/evalstate/fast-agent/commit/601b284) |
| [fx](fx-tool-result-handling.md) | [`c2df822`](https://github.com/vercel-labs/fx/commit/c2df822) |
| [goose](goose-tool-result-handling.md) | [`b87aff2`](https://github.com/aaif-goose/goose/commit/b87aff2) |
| [hermes-agent](hermes-agent-tool-result-handling.md) | [`1eeaf656`](https://github.com/NousResearch/hermes-agent/commit/1eeaf656) |
| [kilocode](kilocode-tool-result-handling.md) | [`f85ed2c`](https://github.com/Kilo-Org/kilocode/commit/f85ed2c) |
| [librechat](librechat-tool-result-handling.md) | [`0587a81`](https://github.com/danny-avila/LibreChat/commit/0587a81) |
| [mastra](mastra-tool-result-handling.md) | [`ad04404f`](https://github.com/mastra-ai/mastra/commit/ad04404f) |
| [opencode](opencode-tool-result-handling.md) | [`c542d43e`](https://github.com/anomalyco/opencode/commit/c542d43e) |
| [pi-mono](pi-mono-tool-result-handling.md) | [`771646c`](https://github.com/earendil-works/pi/commit/771646c) |
| [strands](strands-tool-result-handling.md) | [`2f68915`](https://github.com/strands-agents/harness-sdk/commit/2f68915) |
| [vscode](vscode-tool-result-handling.md) | [`07f8a514`](https://github.com/microsoft/vscode/commit/07f8a514) |
| [zed](zed-tool-result-handling.md) | [`7d0c075`](https://github.com/zed-industries/zed/commit/7d0c075) |

[Claude client issue reports](claude-tool-result-issues.md) cover reported behavior. [Source-read checklist](CHECKLIST.md) · [Imported refresh history](refresh-history.md)

The daily client-source workflow reads the pins in [sources.json](sources.json). It continues an existing refresh PR and checks that PR’s pins before reading a client again. The registry refresh uses the same client note. A changed upstream pin can queue a probe when an applicable build or scenario lacks evidence.
