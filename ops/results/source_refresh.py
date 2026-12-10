"""Coordinate the daily source read with the merge of the legacy handoff."""
import base64
import json
from datetime import datetime, timezone
from subprocess import CalledProcessError

from common import SLUG, command, gh

MANIFEST = "research/tool-results/sources.json"
WORKFLOW = "refresh-client-evidence.lock.yml"
LEGACY = "olaservo/structured-content-research"


def pending_sources(manifest, latest):
    return sorted(name for name, row in manifest.items()
                  if latest.get(name) and not latest[name].startswith(row["commit"]))


def run_source_refresh(manifest, latest, prior):
    pending = pending_sources(manifest, latest)
    state = {"pending": pending, "handedOff": prior.get("handedOff", False)}
    if prior.get("dispatched"):
        state["dispatched"] = prior["dispatched"]
    if not pending:
        return {**state, "action": "current"}
    if not state["handedOff"]:
        # The private job must filter these clients, including when it continues an older PR.
        try:
            gh(f"repos/{LEGACY}/contents/scripts/client-refresh-ownership.py?ref=main")
        except CalledProcessError as error:
            if "404" in (error.stderr or ""):
                return {**state, "action": "waiting for the legacy handoff"}
            raise
        active = gh(f"repos/{LEGACY}/actions/workflows/daily-refresh.lock.yml/runs?per_page=10")
        if any(r["status"] != "completed" for r in active["workflow_runs"]):
            return {**state, "action": "waiting for the legacy run to finish"}
        state["handedOff"] = True
    # A pending PR may already hold today's pins. It is the baseline for the next read.
    pulls = gh(f"repos/{SLUG}/pulls?state=open&per_page=100")
    reads = [p for p in pulls if p["title"].startswith("[client sources] ")
             and (p["head"].get("repo") or {}).get("full_name") == SLUG]
    if len(reads) > 1:
        return {**state, "action": "multiple client-source PRs need review"}
    if reads:
        head = reads[0]["head"]["sha"]
        pr_file = gh(f"repos/{SLUG}/contents/{MANIFEST}?ref={head}")
        pr_rows = json.loads(base64.b64decode(pr_file["content"]))
        if all(latest[n].startswith(pr_rows.get(n, {}).get("commit") or "!") for n in pending):
            return {**state, "action": "covered by " + reads[0]["html_url"]}
    runs = gh(f"repos/{SLUG}/actions/workflows/{WORKFLOW}/runs?per_page=10")
    if any(r["status"] != "completed" for r in runs["workflow_runs"]):
        return {**state, "action": "source refresh in progress"}
    today = datetime.now(timezone.utc).date().isoformat()
    if state.get("dispatched") == today:
        return {**state, "action": "already dispatched today"}
    command("gh", "workflow", "run", WORKFLOW, "--ref", "main", "--repo", SLUG)
    return {**state, "action": "dispatched", "dispatched": today}
