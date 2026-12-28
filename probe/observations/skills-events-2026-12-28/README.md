# Client Skills and event delivery on Linux, 2026-12-28 UTC

A release engineer needs a staging procedure and the checklist it links to. During the release they also want to hear when an issue opens. The [fixture](fixture.mjs) serves one skill with two small text files. Its optional issue feed uses the [probe's Events server](../../server/extensions.ts). Each delivery run has just one issue, no filters and no competing event types.

## Findings

1. **Claude Code 2.1.353, interactive stdio.** With MCP Events enabled and each subscription confirmed, the client listed event types and opened `events/stream` on the push server. On a separate poll-only server it called `events/poll` and received the issue on the second poll with cursor `c0`. Both final answers contained the fixture's exact title. [Push and poll results](results.json#L62-L89)
2. **Claude Code Skills.** Both sessions sent `skills/list`. Only the push session was asked to load the skill. It invoked Skill for the entry point and ReadMcpResourceTool for the linked file. Two `resources/read` calls, no `skills/get`, and both file codes in the answer. [Push session](results.json#L62-L75)
3. **eve 1.28.0 and 1.29.0, HTTP.** With the connection's `skills` setting omitted, the client sent only `server/discover` and the search returned no matching skill. With `skills: true` it listed the skill, retrieved its manifest before each read and returned both file codes to the local model. This also worked with `protocolVersionDiscovery: false` at 2025-11-25. The [scripted model](model.mjs) only used the skill name after seeing it in search and the path after seeing it in the entry point. The model made scripted choices. [Results for both releases](results.json#L2-L61)

These are targeted observations. They establish first delivery only. Poll counts depend on when the session ends. The fixture continues emitting heartbeats after cancellation. No reconnect, cancellation handling, webhook, invalid digest or access-control claims follow. A false file flag in the poll run means the task did not request those files.

## Reproduce

Build the probe with `npm --prefix probe run build`. From the repo root set `P=probe/observations/skills-events-2026-12-28` and `OUT` to a new private directory. Use Node 24 on Linux. Keep captures private. [check.mjs](check.mjs) checks the recorded requests, replies and returned markers and emits only fixed labels, counts and booleans.

For eve use the [host](../../hosts/eve/agent.mjs) with its locked install (`npm ci --prefix probe/hosts/eve` for 1.28.0). For the second run install `eve@1.29.0` there with `npm install --prefix probe/hosts/eve --no-save --no-package-lock eve@1.29.0`. For each release set `v` to its version and run the following with network access limited to loopback. The original runs used separate installs and Docker with networking disabled.

```sh
for config in default skills skills-no-discovery
do
  dir="$OUT/eve-$v-$config"
  mkdir -p "$dir"
  node "$P/run-eve.mjs" "$config" "$dir/run"
done
```

For Claude Code use two fresh interactive sessions with Opus 5.5, auto mode, Code Mode off and an eligible sign-in. Configure only the stdio server `handbook` with command `node` and arguments consisting of the absolute path to `fixture.mjs`, a new wire log and the mode below. Start with `CLAUDE_CODE_EXPERIMENTAL_MCP_EVENTS=1 CLAUDE_CODE_EXPERIMENTAL_CODE_MODE=0 claude --strict-mcp-config --mcp-config <config-file> --no-chrome --setting-sources user`.

- Use `$OUT/cc1/wire.jsonl` and `events-push`. Ask for the reference codes in the release-check skill and checklist.md, then ask to list and subscribe to `probe.issue_opened` with empty arguments and report the title verbatim.
- Use `$OUT/cc2/wire.jsonl` and `events-poll` for the subscription request alone. Confirm each subscription interactively and stop after the first delivery.
- In each directory save the final answer as a JSONL record in `trace.jsonl` with `role` set to `assistant`, `part` to `text` and `text` to the answer. Run `node "$P/check.mjs" "$OUT"`. Only the [summary](results.json) is published. Raw traffic and session transcripts remain private.
