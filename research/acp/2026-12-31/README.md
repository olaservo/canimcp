# What four ACP agents returned at initialization

31 December 2026 · Windows x64 · stdio · [CBC survey source](https://github.com/olaservo/mcp-experiments/blob/main/client-surveys/docs/surveys/2026-12-31-acp-version-negotiation.md)

A voice bridge can ask for ACP v2 Preview while retaining a v1 path. Which response parser can it use? This snapshot records the server side of ACP. It makes no change to the MCP client registry.

| Agent server | Offered 1 | Offered 2 | Evidence |
| --- | --- | --- | --- |
| @agentclientprotocol/claude-agent-acp 0.120.1 (Claude Agent SDK 0.3.355) | 1, valid | 2, valid | [Both exchanges](claude-agent-acp.json) |
| @agentclientprotocol/codex-acp 2.18.0 (@openai/codex 0.180.0) | 1, valid | 2, valid | [Both exchanges](codex-acp.json) |
| goose 1.64.0 | 1, valid | 1, valid | [Both exchanges](goose.json) |
| fast-agent-mcp 0.11.5 | 1, valid | 2, invalid | [Both exchanges](fast-agent.json) · [Focused retest](fast-info.json) |

1. All four returned 1 for a v1 request. Each result passed the v1 schema check.
2. Claude and Codex returned 2 for a v2 request. Both results passed the v2 check and advertised stdio, HTTP and ACP under `capabilities.session.mcp`. No MCP traffic was sent.
3. Goose selected 1 for the v2 request. Its response passed the v1 check. This is a lower selection under [version negotiation](https://agentclientprotocol.com/protocol/v2/initialization).
4. Fast-agent returned 2 with `agentInfo` and `agentCapabilities`. The required `info` was absent. The first authentication method also failed the v2 schema. [Fast-agent 0.11.10](fast-agent-0.11.10.json) returned the same replies apart from its version strings. A fresh 0.11.5 run of the kit's ACP-INIT-004 check reproduced the missing field.

## Reproduce

[The probe](pilot.py) uses the [ACP test kit](https://github.com/agentclientprotocol/acp-tck/tree/9ac481c8f418471fe53cc3305990cba219f8345c) 0.6.0 request factories and response validators. Both schemas are from [6cfd016](https://github.com/agentclientprotocol/agent-client-protocol/tree/6cfd016aa671d049c7ae35a0354f09b68168050c/schema). Valid means the selected version's initialize response passed this check. A number alone does not establish compatibility.

Use Python 3.14.4 and uv. From this folder, in PowerShell, replay the captured checks without launching any agent.

```powershell
$kit = Join-Path ([IO.Path]::GetTempPath()) ("acp-tck-" + [guid]::NewGuid())
git clone https://github.com/agentclientprotocol/acp-tck $kit
git -C $kit checkout 9ac481c8f418471fe53cc3305990cba219f8345c
uv run --project $kit --frozen python pilot.py --check
```

For new captures install the named releases with goose, fast-agent and Node on PATH and the two scoped adapters installed globally with npm. Check the nested SDK and CLI versions above. Use a new folder so a rerun cannot overwrite the snapshot.

```powershell
$env:ACP_NPM_ROOT = npm root -g
Copy-Item pilot.py $kit
uv run --project $kit --frozen python "$kit/pilot.py"
$empty = New-Item -ItemType Directory -Path (Join-Path $kit "empty")
uv run --project $kit --frozen acp-tck --protocol-version 2 --agent-cwd $empty.FullName --timeout 45 --startup-timeout 45 --report-json "$kit/report.json" -k test_info_is_required_and_well_formed -- fast-agent acp --model passthrough
```

For the 0.11.10 retest, put an isolated fast-agent-mcp 0.11.10 installation first on PATH (Python 3.13.13, agent-client-protocol 1.1.0 here). Run `uv run --project $kit --frozen python "$kit/pilot.py" --fast-retest`. The probe checks both replies against each pinned agent name and version before writing a capture or accepting a replay. Run without Python optimization so assertions remain active.

Each endpoint file has the decoded request and reply in offer order, plus the selected version and schema findings. The separate retest extract keeps the test id, status and assertion and omits the local traceback and untested requirements. Inspect new captures for private data before sharing.

## Limits

One fresh process per offer, empty working directory, inherited environment, empty client capabilities, 45-second reply deadline. The v2 request also supplies the required client identity. Fast-agent used the passthrough model setting. These were the locally available builds. Other releases, flags and transports including goose over WebSocket were outside the sample. No login, sessions, prompts, tool calls or model turns were requested. There is no full conformance verdict.
