# Goose CLI 1.62.0 live tool lists

The same local stdio server enables `catalog_after` during the first call to `catalog_flip`. Goose runs with its default OpenAI provider configuration and the probe's local mock model. Each Goose session makes three tool calls and stays active for 62 seconds after the first. The SDK handles tool registration and change delivery. The legacy arm returns “Method not found” to the initial discovery request so Goose negotiates 2025-11-25.

| Client and revision | Server traffic after the catalog changed | Next model request |
|---|---|---|
| [Goose, 2026-07-28](modern/) | No subscription and no second tool listing | Offered only the original server tool, including on the final turn |
| [Goose, 2025-11-25](legacy/) | Server sent a change notification and Goose immediately listed tools again | Offered the new tool and the original one |
| [TypeScript SDK 2.4.0, 2026-07-28](control/) | The control subscribed, received the change notification and listed both tools | SDK client only |

Each Goose folder contains the server's wire log, the model requests and the run metadata. Both handshakes advertise only form elicitation. No URL elicitation request was sent. The focused check covered tool addition on stdio in the default CLI. Other Goose surfaces, HTTP and tool removal were outside this check.

## Reproduction

Use the probe image with its compiled adapter and pinned dependencies. The tested binary is from the [Goose v1.62.0 release](https://github.com/aaif-goose/goose/releases/tag/v1.62.0). The Linux x86-64 GNU archive has SHA-256 `816785d30921e8aa116e4492461f53af9d4e5719e769ffeb6e031c8bb78148e2`. Mount the extracted binary and its build metadata in `/canimcp/probe/hosts/goose/bin/`. Copy the two scripts to a fresh writable directory at `/canimcp/probe/observations/goose-1.62.0/` with no capture folders. From `/canimcp/probe/` inside the network-isolated container, run these commands.

```sh
node observations/goose-1.62.0/catalog-check.mjs control
node observations/goose-1.62.0/catalog-check.mjs modern
node observations/goose-1.62.0/catalog-check.mjs legacy
```

For each Goose arm, the script writes `run.json` only after the logs show the expected protocol, three successful flips, and three distinct model requests following their results over at least 62 seconds. Its `observation.offeredAfterFlip` array reports whether each of those requests offered the new tool. To check the validator against the committed logs, run `node --test observations/goose-1.62.0/catalog-check.test.mjs` from the built probe checkout.
