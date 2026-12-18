"""Compare published probe evidence with package releases and merged research pins."""
import base64
from concurrent.futures import ThreadPoolExecutor
from datetime import datetime, timezone
from functools import lru_cache
import json
import os
from pathlib import Path
import re
import sys
from urllib.parse import quote

from source_refresh import MANIFEST, run_source_refresh
from common import STATE, atomic, from_ref, gh, git, published_main, save, url_json

RESEARCH = "olaservo/structured-content-research"
# Package names follow the host manifests. For compound versions, select the
# component recorded in data/verified rather than a dependency's version.
NPM = {"cline": "cline", "codex": "@openai/codex", "eve": "eve",
       "mastra": "@mastra/mcp", "opencode": "@opencode/cli",
       "pi": "@earendil-works/pi-coding-agent", "ts-sdk-client": "@modelcontextprotocol/client"}
PYPI = {"adk-python": "google-adk", "agent-framework": "agent-framework-core",
        "crewai": "crewai", "deepagents": "deepagents-code",
        "fast-agent": "fast-agent-mcp", "strands": "strands-agents"}
RELEASES = {"goose": "aaif-goose/goose", "hermes-agent": "NousResearch/hermes-agent"}
SOURCES = {"fx", "libfx"}


def norm(client, version):
    if client == "deepagents":
        return version.partition("+code-")[2] or version
    if client == "mastra":
        return version.removeprefix("mcp-").split("+core-")[0]
    return version.split("+")[0]


def release(client):
    if client in NPM:
        name = NPM[client]
        item = url_json("https://registry.npmjs.org/" + quote(name, safe="") + "/latest")
        return name, item["version"]
    if client in PYPI:
        name = PYPI[client]
        return name, url_json("https://pypi.org/pypi/" + name + "/json")["info"]["version"]
    name = RELEASES[client]
    return name, gh("repos/" + name + "/releases/latest")["tag_name"].removeprefix("v")


@lru_cache(maxsize=None)
def research_pins(revision):
    data = gh(f"repos/{RESEARCH}/contents/README.md?ref={revision}")
    body = base64.b64decode(data["content"]).decode()
    rows = re.findall(r"^\| clones/([^| ]+) \| (?:client|sdk) \| yes \| [^|]+ \| ([a-f0-9]{7,40}) \|", body, re.M)
    if not rows:
        raise ValueError("merged research README has no recognizable pin table")
    return dict(rows)


def evidence(node):
    if isinstance(node, dict):
        yield from node.get("evidence", [])
        for key, value in node.items():
            if key != "evidence":
                yield from evidence(value)


def run():
    main = published_main()
    catalog = from_ref(main, "probe/registry/clients.json")["clients"]
    registry = from_ref(main, "data/clients.json")
    path = STATE / "daily.json"
    old = json.loads(path.read_text()) if path.exists() else {}
    previous = old.get("clients", {})
    errors = {}
    native = MANIFEST in git("ls-tree", "-r", "--name-only", main, "--", MANIFEST).splitlines()
    manifest = from_ref(main, MANIFEST) if native else {}
    research = None
    current_pins = {}
    try:
        if native:
            research = main
            current_pins = {name: r["commit"] for name, r in manifest.items()}
        else:
            research = gh(f"repos/{RESEARCH}/commits/main")["sha"]
            current_pins = research_pins(research)
    except Exception as exc:
        errors["research"] = str(exc)
    clients = {}
    overlays = git("ls-tree", "--name-only", main + ":data/verified").splitlines()

    def check(filename):
        client = filename.removesuffix(".json")
        overlay = from_ref(main, "data/verified/" + filename)
        versions = overlay["versions"]
        prior = previous.get(client, {})
        row = {"verified": versions, "pending": [], "errors": []}
        if client not in SOURCES:
            try:
                package, target = release(client)
                row.update(package=package, release=target)
                if target not in [norm(client, v) for v in versions]:
                    row["pending"].append("release " + target)
            except Exception as exc:
                row["errors"].append("release lookup: " + str(exc))
                row["pending"].extend(p for p in prior.get("pending", []) if p.startswith("release "))
        else:
            row["channel"] = "source build at research pin"
        source = catalog[client]["source"].split("/")[-1]
        pin = current_pins.get(source)
        pins = set()
        try:
            citations = evidence(registry.get(overlay["registryId"], {}))
            revisions = set() if native else {e["commit"] for e in citations if e.get("source") == RESEARCH and e.get("commit")}
            for revision in revisions:
                cited = research_pins(revision).get(source)
                if cited:
                    pins.add(cited)
            if pin:
                row["researchPin"] = pin
                if pins:
                    row["citedResearchPins"] = sorted(pins)
                changed = bool(pins and not any(pin.startswith(p) or p.startswith(pin) for p in pins))
                if client in SOURCES:
                    adapter = git("show", f"{main}:probe/hosts/{client}/adapter.ts")
                    built = re.search(r"built from source at ([a-f0-9]{7,40})", adapter)
                    if built:
                        row["sourceBuildPin"] = built[1]
                        changed |= not (pin.startswith(built[1]) or built[1].startswith(pin))
                oldpin = prior.get("researchPin")
                same_pending = "research pin " + pin in prior.get("pending", [])
                if (not native or client in SOURCES) and (changed or (oldpin and pin != oldpin) or same_pending):
                    observed = {e.get("build", {}).get("commit", "") for cap in overlay.get("capabilities", {}).values() for e in cap.get("evidence", [])}
                    if not any(c and (c.startswith(pin) or pin.startswith(c)) for c in observed):
                        row["pending"].append("research pin " + pin)
            elif current_pins:
                row["researchCoverage"] = "no merged per-client pin"
        except Exception as exc:
            row["errors"].append("research lookup: " + str(exc))
        if not pin or any(e.startswith("research lookup") for e in row["errors"]):
            if not pin and prior.get("researchPin"):
                row["researchPin"] = prior["researchPin"]
            row["pending"].extend(p for p in prior.get("pending", []) if p.startswith("research pin ") and p not in row["pending"])
        return client, row

    with ThreadPoolExecutor(max_workers=4) as pool:
        clients.update(pool.map(check, overlays))
    @lru_cache(maxsize=None)
    def upstream_head(slug):
        return gh(f"repos/{slug}/commits/HEAD")["sha"]

    def check_source(item):
        client, entry = item
        source = entry.get("metadata", {}).get("source", {})
        if not source.get("checkedCommit"):
            return client, {}
        slug = source["repo"].removeprefix("https://github.com/").removesuffix(".git")
        try:
            head = upstream_head(slug)
            pin = source["checkedCommit"]
            return client, {"published": pin, "latest": head, "pending": not head.startswith(pin)}
        except Exception as exc:
            return client, {"error": str(exc), "published": source["checkedCommit"]}
    with ThreadPoolExecutor(max_workers=4) as pool:
        sources = {key: row for key, row in pool.map(check_source, ((k, v) for k, v in registry.items() if isinstance(v, dict))) if row}
    source_refresh = old.get("sourceRefresh", {})
    if native:
        try:
            latest = {name: upstream_head(row["repo"].removeprefix("https://github.com/").removesuffix(".git")) for name, row in manifest.items()}
            source_refresh = run_source_refresh(manifest, latest, source_refresh)
        except Exception as exc:
            errors["source refresh"] = str(exc)
    feeds = {}
    try:
        overlay = from_ref(main, "data/observed/hf-mcp-clients.json")
        latest = url_json("https://huggingface.co/api/datasets/" + overlay["source"])["sha"]
        feeds["telemetry"] = {"published": overlay["revision"], "latest": latest, "pending": latest != overlay["revision"]}
    except Exception as exc:
        errors["telemetry"] = str(exc)
    try:
        apify = "apify/mcp-client-capabilities"
        pins = sorted({e["commit"] for e in evidence(registry) if e.get("source") == apify and e.get("commit")})
        latest = gh(f"repos/{apify}/commits/HEAD")["sha"]
        feeds["declared"] = {"published": pins, "latest": latest, "pending": any(not latest.startswith(p) for p in pins)}
    except Exception as exc:
        errors["declared"] = str(exc)
    for key in ("telemetry", "declared"):
        if key not in feeds and key in old.get("feeds", {}):
            feeds[key] = {**old["feeds"][key], "stale": True}
    checked = datetime.now(timezone.utc).isoformat(timespec="seconds")
    pending = {k: v["pending"] for k, v in clients.items() if v["pending"]}
    failed = {k: v["errors"] for k, v in clients.items() if v["errors"]}
    complete = not (errors or failed or any("error" in s for s in sources.values()))
    result = dict(checked=checked, complete=complete, main=main, research=research,
                  clients=clients, feeds=feeds, sources=sources, errors=errors, sourceRefresh=source_refresh)
    save(path, result)
    lines = [f"CanIMCP daily check {checked}", f"Published {main[:8]} | merged research {(research or 'unavailable')[:8]}",
             f"{len(clients)} probed clients checked; {len(pending)} queued for review."]
    if native:
        lines.append("Client tool-result reads in CanIMCP: " + source_refresh.get("action", "unavailable"))
    for client, reasons in sorted(pending.items()):
        lines.append(f"{client} ({', '.join(clients[client]['verified'])} tested): {', '.join(reasons)}")
    for key, feed in feeds.items():
        lines.append(f"{key}: " + ("refresh due" if feed["pending"] else "current") + (" (last known)" if feed.get("stale") else ""))
    lines.append("Source heads to compare: " + (", ".join(sorted(k for k, v in sources.items() if v.get("pending"))) or "none"))
    for key, source in sources.items():
        if "error" in source:
            lines.append(f"Source unavailable: {key} (last published pin retained)")
    for key, error in {**errors, **failed}.items():
        lines.append(f"INCOMPLETE {key}: {error}")
    summary = "\n".join(lines) + "\n"
    atomic(STATE / "daily.txt", summary)
    note = os.environ.get("CANIMCP_DAILY_NOTE")
    if note:
        atomic(Path(note), "# Daily CanIMCP results check\n\nUpdated by sandyland. "
               "Pending items are candidate runs for the project lead.\n\n```text\n" + summary + "```\n")
    print(summary, end="")
    return 0 if complete else 1


if __name__ == "__main__":
    sys.exit(run())
