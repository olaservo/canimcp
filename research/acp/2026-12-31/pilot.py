"""Observe one ACP initialize exchange per process. Run in the pinned acp-tck environment."""
import asyncio
import json
import os
from pathlib import Path
import shutil
import sys
import tempfile

from tck import v1, v2
from tck.v1 import validation as schema1
from tck.v2 import validation as schema2

SPECS = {1: v1.SPEC, 2: v2.SPEC}
SCHEMAS = {1: schema1, 2: schema2}
HERE = Path(__file__).resolve().parent
IDENTITIES = {
    "fast-agent": ("fast-agent-acp", "0.11.5"),
    "fast-agent-0.11.10": ("fast-agent-acp", "0.11.10"),
    "goose": ("goose", "1.64.0"),
    "claude-agent-acp": ("@agentclientprotocol/claude-agent-acp", "0.120.1"),
    "codex-acp": ("@agentclientprotocol/codex-acp", "2.18.0"),
}


def commands():
    npm = Path(os.environ.get("ACP_NPM_ROOT", ".")) / "@agentclientprotocol"
    return {
        "fast-agent": ["fast-agent", "acp", "--model", "passthrough"],
        "goose": ["goose", "acp"],
        "claude-agent-acp": ["node", str(npm / "claude-agent-acp/dist/index.js")],
        "codex-acp": ["node", str(npm / "codex-acp/dist/index.js")],
    }


def check(request, response):
    assert request == {"jsonrpc": "2.0", "id": 1, "method": "initialize", "params": request["params"]}
    assert response["id"] == request["id"] and response["jsonrpc"] == "2.0"
    if "error" in response:
        return {"errorCode": response["error"]["code"]}
    result = response["result"]
    selected = result["protocolVersion"]
    assert type(selected) is int and selected in SCHEMAS
    assert selected <= request["params"]["protocolVersion"]
    issues = SCHEMAS[selected].validate_agent_response("initialize", response)
    return {"selected": selected, "schemaIssues": [str(i) for i in issues]}


async def observe(command, offer):
    request = {"jsonrpc": "2.0", "id": 1, "method": "initialize",
               "params": SPECS[offer].initialize_params()}
    with tempfile.TemporaryDirectory() as cwd:
        exe, *args = command
        proc = await asyncio.create_subprocess_exec(
            shutil.which(exe) or exe, *args, cwd=cwd, stdin=asyncio.subprocess.PIPE,
            stdout=asyncio.subprocess.PIPE, stderr=asyncio.subprocess.DEVNULL)
        try:
            proc.stdin.write(json.dumps(request).encode() + b"\n")
            await proc.stdin.drain()
            async with asyncio.timeout(45):
                while line := await proc.stdout.readline():
                    response = json.loads(line)
                    if response.get("id") == 1 and "method" not in response:
                        return dict(request=request, response=response, check=check(request, response))
                raise RuntimeError("No initialize response")
        finally:
            proc.stdin.close()
            try:
                await asyncio.wait_for(proc.wait(), 8)
            except TimeoutError:
                proc.kill()
                await proc.wait()


async def main():
    if not __debug__:
        raise SystemExit("Validation requires Python without -O or PYTHONOPTIMIZE")
    if not sys.argv[1:] and "ACP_NPM_ROOT" not in os.environ:
        raise SystemExit("Set ACP_NPM_ROOT to npm root -g")
    endpoints = commands()
    if sys.argv[1:] == ["--check"]:
        endpoints["fast-agent-0.11.10"] = endpoints["fast-agent"]
    elif sys.argv[1:] == ["--fast-retest"]:
        endpoints = {"fast-agent-0.11.10": endpoints["fast-agent"]}
    elif sys.argv[1:]:
        raise SystemExit("Use --check, --fast-retest or no arguments")
    for name, cmd in endpoints.items():
        path = HERE / (name + ".json")
        if sys.argv[1:] == ["--check"]:
            rows = json.loads(path.read_text(encoding="utf-8"))
            assert [r["request"]["params"] for r in rows] == [
                SPECS[n].initialize_params() for n in (1, 2)]
            for row in rows:
                assert row["check"] == check(row["request"], row["response"])
        else:
            if path.exists():
                raise SystemExit("Capture in an empty output directory or use --check")
            rows = [await observe(cmd, n) for n in (1, 2)]
        for row in rows:
            result = row["response"].get("result", {})
            # The fast-agent v2 reply still uses the v1 identity field.
            info = result.get("info", result.get("agentInfo", {}))
            actual = (info.get("name"), info.get("version"))
            if actual != IDENTITIES[name]:
                raise SystemExit(f"{name}: expected {IDENTITIES[name]}, got {actual}")
        if sys.argv[1:] != ["--check"]:
            path.write_text(json.dumps(rows, indent=2) + "\n", encoding="utf-8")
        print(name, [r["check"] for r in rows], flush=True)


if __name__ == "__main__":
    asyncio.run(main())
