# About canimcp

canimcp is a registry of Model Context Protocol clients. It records what each client supports, the evidence for each claim, and the protocol revision the claim applies to.

## Where the data comes from

- Client maintainers publish the implementations behind the source-read evidence. Each entry cites the upstream repository, commit and file.
- The probe. A real client runs against an instrumented fixture MCP server and a mock model, and the record says what the client sent to the model. The captures for each probe run are in `probe/runs/`. Protocol checks also use the [Model Context Protocol conformance suite](https://github.com/modelcontextprotocol/conformance).
- **Observed client traffic.** [evalstate](https://huggingface.co/evalstate) publishes the [MCP client dataset](https://huggingface.co/datasets/evalstate/mcp-clients) on Hugging Face. CanIMCP uses its report of what clients declared when connecting to Hugging Face’s MCP server. The [observations page](/observed) links the exact report revision, observation window and counting rules.
- **Curated client data.** [Apify and its contributors](https://github.com/apify/mcp-client-capabilities) compiled the MCP client capability index that seeded CanIMCP. The registry still cites individual entries as `declared` evidence, with the commit and protocol revision for each claim. Apify credits Alpic for contributing client names from its logs. The index is archived.

No client source is copied here. Entries quote short excerpts with the repository and commit they came from.

## Other ways to compare clients

- [MCPJam’s Can I Use MCP?](https://caniuse.dev/) compares feature support across hosts for capabilities such as sampling, elicitation, and roots.
- [evalstate’s MCP adoption dashboard](https://huggingface.co/spaces/evalstate/mcp-adoption) charts protocol and capability adoption in traffic to Hugging Face’s MCP server.
- [StackOne’s MCP clients scorecard](https://mcpclients.dev/) compares features across clients and links its [scoring rubric and evidence](https://github.com/StackOneHQ/mcp-clients-scorecard).
- The [MCP community’s extension support matrix](https://modelcontextprotocol.io/extensions/client-matrix) focuses on official extensions.
- [Alpic’s MCP Apps conformance tests](https://github.com/alpic-ai/mcp-app-conformance) compare how hosts handle specific parts of MCP Apps.

## Corrections

The registry, the notes and this site are built from one public repository, <https://github.com/olaservo/canimcp>. To report an error or a client that has changed, open an issue there with the client version and what you saw. A correction that cites a commit or a capture is the quickest to apply.

## Licence

The registry and evidence under `/data`, the research notes and the client pages are licensed under [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/). The code that builds them is MIT licensed. Telemetry under `/data/observed` follows the terms of the dataset it is derived from.

## For agents

[`/llms.txt`](/llms.txt) lists every page and data file. Each page is available as Markdown by appending `.md` to its URL or by sending `Accept: text/markdown`. The JSON Schemas for the data are served at the URLs in their `$id` fields, under `/schemas`. [Data API](/api) lists the JSON endpoints, and [`/openapi.json`](/openapi.json) describes them.
