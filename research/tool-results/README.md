# Client tool-result handling

These notes trace how clients handle one MCP tool response containing `content` blocks and an optional `structuredContent` object. Each source read covers the upstream commit shown in the table. CanIMCP keeps separate evidence for what a specific client build sent to a model. [Probe procedure](../../probe/README.md) · [Cross-client probe results](../../cards/tool-results.md)

| Client source note | Upstream commit |
|---|---|
| [adk-python](adk-python-tool-result-handling.md) | [`f1017e1`](https://github.com/google/adk-python/commit/f1017e1) |
| [agent-framework](agent-framework-tool-result-handling.md) | [`58d6ce5`](https://github.com/microsoft/agent-framework/commit/58d6ce5) |
| [cline](cline-tool-result-handling.md) | [`6e5075d`](https://github.com/cline/cline/commit/6e5075d) |
| [codex](codex-tool-result-handling.md) | [`d2d9d1a`](https://github.com/openai/codex/commit/d2d9d1a) |
| [crewai](crewai-tool-result-handling.md) | [`111ef3d`](https://github.com/crewAIInc/crewAI/commit/111ef3d) |
| [deepagents](deepagents-tool-result-handling.md) | [`9aae77e`](https://github.com/langchain-ai/deepagents/commit/9aae77e) |
| [eve](eve-tool-result-handling.md) | [`d97949a`](https://github.com/vercel/eve/commit/d97949a) |
| [fast-agent](fast-agent-tool-result-handling.md) | [`abd026c`](https://github.com/evalstate/fast-agent/commit/abd026c) |
| [fx](fx-tool-result-handling.md) | [`f539b45`](https://github.com/vercel-labs/fx/commit/f539b45) |
| [goose](goose-tool-result-handling.md) | [`c8a5a0b`](https://github.com/aaif-goose/goose/commit/c8a5a0b) |
| [hermes-agent](hermes-agent-tool-result-handling.md) | [`b862815b`](https://github.com/NousResearch/hermes-agent/commit/b862815b) |
| [kilocode](kilocode-tool-result-handling.md) | [`30f2f63`](https://github.com/Kilo-Org/kilocode/commit/30f2f63) |
| [librechat](librechat-tool-result-handling.md) | [`7b580c4`](https://github.com/danny-avila/LibreChat/commit/7b580c4) |
| [mastra](mastra-tool-result-handling.md) | [`b9d5de7c`](https://github.com/mastra-ai/mastra/commit/b9d5de7c) |
| [opencode](opencode-tool-result-handling.md) | [`97d74beb`](https://github.com/anomalyco/opencode/commit/97d74beb) |
| [pi-mono](pi-mono-tool-result-handling.md) | [`76cd73f`](https://github.com/earendil-works/pi/commit/76cd73f) |
| [strands](strands-tool-result-handling.md) | [`009fed0`](https://github.com/strands-agents/harness-sdk/commit/009fed0) |
| [vscode](vscode-tool-result-handling.md) | [`0385eb77`](https://github.com/microsoft/vscode/commit/0385eb77) |
| [zed](zed-tool-result-handling.md) | [`2b464f8`](https://github.com/zed-industries/zed/commit/2b464f8) |

[Claude client issue reports](claude-tool-result-issues.md) cover reported behavior. [Source-read checklist](CHECKLIST.md) · [Imported refresh history](refresh-history.md)

The daily client-source workflow reads the pins in [sources.json](sources.json). It continues an existing refresh PR and checks that PR’s pins before reading a client again. The registry refresh uses the same client note. A changed upstream pin can queue a probe when an applicable build or scenario lacks evidence.
