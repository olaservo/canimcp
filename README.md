# canimcp

> [!WARNING]
> ## Alpha: work in progress
>
> canimcp is an alpha, built by one person and changing often. Statuses, notes and probe results may be incomplete or inaccurate, and pages, data and the API can change without notice. Check the cited source before relying on a claim, and send corrections through the [contact page](https://canimcp.io/contact).

Data behind [canimcp.io](https://canimcp.io): which MCP clients support what, how each claim is known, and research notes on what a support matrix cannot express.

Addresses [modelcontextprotocol#1814](https://github.com/modelcontextprotocol/modelcontextprotocol/issues/1814) (client compatibility matrix) and [registry#718](https://github.com/modelcontextprotocol/registry/issues/718) (structured client schema).

## Evidence

A client can advertise a feature, implement it and pass a test for it at different times. CanIMCP keeps the evidence for each claim, and each piece of evidence has a tier:

| Tier | Means |
|---|---|
| `declared` | The client says so, in `initialize.capabilities` or a curated list |
| `verified` | A probe or conformance scenario exercised it |
| `observed` | Telemetry over real traffic |
| `read` | Someone read the client's source at a pinned commit |

Evidence also records the protocol revision it applies to, when the source gives one. When two tiers disagree, the registry keeps both records.

For example, [Apify’s curated record](https://github.com/apify/mcp-client-capabilities/blob/2b28e97/src/mcp_client_capabilities/mcp-clients.json) has no elicitation key for Claude Code at protocol revision `2025-06-18`. [evalstate’s MCP client dataset on Hugging Face](https://huggingface.co/datasets/evalstate/mcp-clients) records Claude Code declaring elicitation in traffic to Hugging Face’s MCP server. The [Claude Code card](cards/claude-code.md) links both records and explains why the registry lists elicitation as untested.

## Client cards

`cards/<id>.md` is a one-page profile of a client: the revisions it speaks, its capabilities with the evidence behind each, and where its evidence disagrees. The [clients page](https://canimcp.io/clients/) lists them all. Cards are generated from `data/`, so edit the data.

## The probe

`probe/` runs a real client against a fixture MCP server and a mock model, both on localhost, and records what the client sends to each. Most of its scenarios test tool results: which of `content` and `structuredContent` reaches the model, and in what form. The runs, along with MCP conformance suite results, become the `verified` evidence in `data/verified/`. [`probe/README.md`](probe/README.md) covers how to run it and how to add a client or scenario.

## Research notes

A note in `research/` records behaviour a status cannot hold. Each is one of two kinds:

- `nuance`: the feature works, with conditions
- `idiosyncrasy`: one client behaves unlike the others

[`research/tool-results/`](research/tool-results/README.md) has a separate set of notes on how each client's code handles tool results.

The [ACP version pilot](research/acp/2026-12-31/README.md) records how agent servers answer ACP initialization. Its evidence is separate from the MCP client registry.

## Usage

```bash
npm install
npm run build:cards     # regenerate the cards after editing data/ or research/
npm run build           # validate the data, check the cards and build the site
npm run preview         # build the site and serve it at http://localhost:8787
npm run refresh:check   # list entries whose client has changed since it was read
```

`refresh:check` compares against clones of the clients, kept in a `_clients` folder described in [`AGENTS.md`](AGENTS.md).

The site also has a [JSON API](https://canimcp.io/api) and a read-only MCP server at `https://canimcp.io/mcp`. To list that server in the MCP Registry, see [`ops/mcp-registry.md`](ops/mcp-registry.md).

## Contributing

Edit `data/clients.json` or add a note in `research/`, then run `npm run build:cards` and `npm run build`. A new capability claim needs at least one evidence record, and `read` evidence should cite the commit or package version it was read at. Quote only the lines of client source a claim needs.

`npm install` also sets up a pre-commit hook that rejects home directory paths, email addresses and probe captures that include your own agent config. `node scripts/check-private.js --fix` rewrites the paths. CI runs the same check.

## License

Code is MIT, see `LICENSE`. Data, research notes, cards and probe captures are CC BY 4.0, see `LICENSE-DATA.md`.
