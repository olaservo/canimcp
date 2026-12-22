# Tool result handling, read from source

An MCP tool result has two payload fields. This page shows what twenty-one client implementations do with them, read from their source.

## Two fields, no stated audience

A [tool result](https://modelcontextprotocol.io/specification/2026-07-28/server/tools#tool-result) carries `content`, a required array of typed blocks (text, image, audio, resource), and optionally `structuredContent`, any JSON value, which must match the tool's `outputSchema` when one is declared. The specification recommends that a server returning `structuredContent` also put the same JSON in a text block in `content`.

One result can have several consumers: the model's context, a script the model wrote, an [MCP App](https://modelcontextprotocol.io/extensions/apps) view, and hooks or plugins. The protocol's only audience signal is the `audience` annotation on individual `content` blocks. It is advisory, and `structuredContent` has no equivalent annotation. This means that a server author can't tell from the result alone which consumer will read which field. The essay [Humans are still the users](https://www.carbonbasedcontent.com/p/humans-are-still-the-users) covers why that matters for what gets shown to people.

The twenty-one implementations come from twenty open source repositories, and the tables use three example results. Each client links to its note, which has the file paths, the quoted source and the commit it was read at.

Every row describes a default installation at the commit its note names, read from source against [a fixed checklist](CHECKLIST.md) and not run. Opt-in routes are marked. The cells were last reconciled with the notes at their 2026-12-19 commits. What built clients sent to a model for the same kinds of result is on [Tool result handling, verified](../../cards/tool-results.md).

### Notation

| Glyph | Meaning |
|---|---|
| `[…]` | the `content` blocks, or their text |
| `{…}` | `structuredContent`, as a JSON value or JSON text |
| `⟨…⟩` | the whole result envelope (`content`, `structuredContent`, `isError`, sometimes `_meta`) serialized as one blob |
| `"…"` | a fixed placeholder string |
| `—` | no such route in this client |
| `°` | the route is opt-in or off by default |
| `?` | the note does not say whether the route is on by default |

## If you send a summary and the data

This is the MCP Apps pattern: a short text for the model and the full data for the view.

```json
{
  "content": [{ "type": "text", "text": "Found 3 open issues" }],
  "structuredContent": { "issues": [ ... ] }
}
```

| The model reads | Clients |
|---|---|
| `[…]` the summary only | zed, goose, strands, crewAI, deepagents, LibreChat, kilocode, pi |
| `{…}` the data only | codex, VS Code, agent-framework (Python), eve |
| `[…]` and `{…}` | hermes-agent, as `{"result": <summary>, "structuredContent": <data>}`. warp, as the content items followed by the data as one more text item. Warp's client sends these to Warp's server, which builds the model request and was not read. |
| `⟨…⟩` the whole envelope | cline, agent-framework (.NET), fx |
| it depends | mastra on whether the tool declares an `outputSchema` (summary with one, data without). adk-python on the model backend (envelope on Gemini, summary on Anthropic). opencode routes MCP tools through a script by default, so the model reads whatever the script returns. fast-agent does the same on a local POSIX host for the models its catalog marks, and reads the data for the rest. |

## If you mirror the data as text

This follows the specification's recommendation: the text block is an exact JSON copy of `structuredContent`.

```json
{
  "content": [{ "type": "text", "text": "{\"issues\":[ ... ]}" }],
  "structuredContent": { "issues": [ ... ] }
}
```

| The model reads the payload | Clients |
|---|---|
| once, from the text | zed, goose, strands, crewAI, deepagents, LibreChat, kilocode, pi, mastra with an `outputSchema`, adk-python on Anthropic |
| once, from `structuredContent` | codex, VS Code, fast-agent, agent-framework (Python), eve, mastra without an `outputSchema` |
| once, after a duplicate check | hermes-agent drops the structured copy when a text block parses to an equal value. fx drops a text item whose JSON equals `structuredContent` when the result is not an error and fits the result cap, and its libfx adapter drops the text when it is byte-identical to the compact JSON. |
| twice | cline, agent-framework (.NET), adk-python on Gemini, warp (as sent to Warp's server) |

Only hermes-agent and fx compare the fields. The others pick a field, or send both, without checking whether the two hold the same data.

## If content is empty

Some servers send only `structuredContent`.

```json
{
  "content": [],
  "structuredContent": { "issues": [ ... ] }
}
```

| The model reads | Clients |
|---|---|
| a placeholder | zed `<Tool returned an empty string>`, goose `(empty result)` |
| an empty result | strands, deepagents |
| `{…}` as JSON | kilocode, opencode (direct path), pi (pretty-printed), LibreChat (pretty-printed), mastra, codex, VS Code, fast-agent, agent-framework (Python), eve, hermes-agent, warp |
| `⟨…⟩` with `"content": []` | cline, agent-framework (.NET), adk-python, fx |
| a Python repr | crewAI, which prints the whole result object, `structuredContent` included |

In four clients the data never reaches the model for this result: zed, goose, strands and deepagents. LibreChat gives the model `(No response)` when `structuredContent` is an empty object, an array or a scalar.

## What scripts get

In programmatic tool calling, or code mode, the model writes a script that calls tools, and the script's output is what enters the model's context. The script needs a value it can use, and ideally its type before the script is written.

| The script receives | Typed from `outputSchema` | Clients |
|---|---|---|
| `{…}` | yes | opencode (default), kilocode°, mastra°, fast-agent (default for the models its catalog marks, otherwise `--ptc`°), eve° (`workflow` programs with `tools: true`, which also check the value against the schema) |
| `{…}` | no | strands° (`programmatic_tool_caller`) |
| `⟨…⟩` minus `_meta` | yes | codex?, pi? |
| `⟨…⟩` | no | agent-framework (.NET)° |
| text to parse | no | goose?, LibreChat?, agent-framework (Python)° |
| `[…]` blocks | no | deepagents° |
| `{…}` printed as JSON, else the `[…]` text | no | fx (`fx mcp call` from a shell command, Linux and macOS) |
| — | | zed, crewAI, VS Code, hermes-agent, cline, adk-python, warp |

Seven clients render `outputSchema` as a return type the model sees before it writes code: opencode, kilocode, mastra, codex and pi as TypeScript, fast-agent as a `Returns` line in the stub, and eve as `Promise<T>` in tool search results.

## MCP Apps

| | Clients |
|---|---|
| the view receives `structuredContent` | goose, LibreChat°, VS Code, mastra (Studio), opencode° (desktop app; the `mcp_apps` flag is off in release builds) |
| the view receives the call, not the result | adk-python |
| both fields passed on to app-server clients, no view of its own | codex |
| a route exists but nothing turns it on | kilocode, cline |
| no MCP Apps route | zed, strands, crewAI, deepagents, pi, fast-agent, agent-framework, eve, hermes-agent, fx, warp |

Seven clients hide a tool from the model when its `_meta.ui.visibility` leaves out `model`: goose, LibreChat, VS Code, codex, fast-agent, cline and mastra. opencode does the same when its `mcp_apps` flag is on. Two read the `audience` annotation on the model path: goose and VS Code.

## Who can change the answer

The field the model reads is set in different places in different clients.

| Set by | What | Clients |
|---|---|---|
| server | whether the tool declares an `outputSchema` | mastra |
| server | a non-text block in `content` | eve, where the blocks then win over `structuredContent` |
| server | a private `_meta` key | codex (`codex/encryptedContent`), agent-framework .NET (any result `_meta` key forces the envelope) |
| server | `audience: ["user"]` on a block | goose, VS Code |
| server | a `url_citation` annotation on the result | agent-framework Python (with any non-empty text block, the model gets the `content` items followed by the data) |
| server | the size of the result | fx (an envelope over 16 KiB, or a lower `max_tool_result_bytes`, reaches the model as a head-and-tail preview, with a handle when the session saves, so a long text mirror fills the head and the tail of `structuredContent` shows at the end), VS Code (a text part over 8 KiB goes to disk and the model gets a pointer string), codex (a token budget truncates whichever payload was chosen), hermes-agent (over 50,000 characters the result goes to disk and the model gets a 1,500-character preview, in which `structuredContent` comes after the text), opencode (past 2,000 lines or 50 KiB the output goes to a file and the model gets the head and the tail with a note on the cut lines between them) |
| host | a constructor option | agent-framework Python (`tool_result_content`: five modes) |
| host | an off-by-default feature flag | codex (`mcp_direct_call_mixed_output`, under development: the data first, then the `content` blocks, minus a bare text copy of the same JSON) |
| host | a per-connection output function | eve (`toolCall.toModelOutput`) |
| host | the model backend | adk-python |
| host | code mode on or off | opencode, kilocode, mastra, fast-agent |
| host | MCP Apps on or off | LibreChat |
| model | the script it writes | every client with a script route |

Most clients also run hooks or plugins that can rewrite the result before the model sees it. The notes list them.

## Closed source clients

Claude Code, Claude Desktop, claude.ai, Cowork and Claude for Excel cannot be read, so [a separate note](claude-tool-result-issues.md) records what public issue reports say, each as a reported observation with the client and version named, its issue state and its date. The repeated report is that `structuredContent` replaces `content` on the model path. Nothing in that note was read from source.

## All clients

The model columns show the default.

| Client | Summary + data | Content empty | Script | App view |
|---|---|---|---|---|
| [zed](zed-tool-result-handling.md) | `[…]` | `"…"` | — | — |
| [goose](goose-tool-result-handling.md) | `[…]` audience-filtered | `"…"` | text to parse? | `{…}` |
| [strands](strands-tool-result-handling.md) | `[…]` | empty | `{…}`° | — |
| [crewAI](crewai-tool-result-handling.md) | `[…]` | Python repr | — | — |
| [deepagents](deepagents-tool-result-handling.md) | `[…]` | empty | `[…]`° | — |
| [LibreChat](librechat-tool-result-handling.md) | `[…]` | `{…}` | text to parse? | `⟨…⟩`° |
| [kilocode](kilocode-tool-result-handling.md) | `[…]` | `{…}` | `{…}`° typed | dormant |
| [opencode](opencode-tool-result-handling.md) | script output; `[…]` on the direct path | `{…}` on the direct path | `{…}` typed | `{…}`° |
| [pi](pi-mono-tool-result-handling.md) | `[…]` | `{…}` | `⟨…⟩`? typed | — |
| [mastra](mastra-tool-result-handling.md) | `[…]` with `outputSchema`, `{…}` without | `{…}` | `{…}`° typed | `{…}` |
| [codex](codex-tool-result-handling.md) | `{…}` | `{…}` | `⟨…⟩`? typed | passes `[…]{…}` on |
| [VS Code](vscode-tool-result-handling.md) | `{…}` | `{…}` | — | `⟨…⟩` |
| [fast-agent](fast-agent-tool-result-handling.md) | `{…}` | `{…}` | `{…}` typed (default for marked models, else °) | — |
| [agent-framework (Python)](agent-framework-tool-result-handling.md) | `{…}` | `{…}` | text to parse° | — |
| [agent-framework (.NET)](agent-framework-tool-result-handling.md) | `⟨…⟩` | `⟨…⟩` | `⟨…⟩`° | — |
| [eve](eve-tool-result-handling.md) | `{…}` | `{…}` | `{…}`° typed | — |
| [hermes-agent](hermes-agent-tool-result-handling.md) | `[…]` and `{…}` | `{…}` | — | — |
| [cline](cline-tool-result-handling.md) | `⟨…⟩` | `⟨…⟩` | — | dormant |
| [adk-python](adk-python-tool-result-handling.md) | `⟨…⟩` on Gemini, `[…]` on Anthropic | `⟨…⟩` | — | call only |
| [fx](fx-tool-result-handling.md) | `⟨…⟩` | `⟨…⟩` | `{…}`, else `[…]` text (`fx mcp call`) | — |
| [warp](warp-tool-result-handling.md) | `[…]` and `{…}`, as sent to Warp's server | `{…}` | — | — |
