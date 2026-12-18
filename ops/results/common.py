"""Shared file and process operations for the unattended CanIMCP jobs."""
import json
import os
from pathlib import Path
import subprocess
import tempfile
import urllib.request

REPO = Path(os.environ["CANIMCP_REPO"])
CLIENTS = REPO.parents[1] / "_clients"
STATE = Path.home() / ".local/state/canimcp"
SLUG = "olaservo/canimcp"


def command(*args, cwd=None, timeout=120):
    return subprocess.run(args, cwd=cwd, text=True, check=True, capture_output=True,
                          timeout=timeout).stdout.strip()


def git(*args, cwd=REPO):
    return command("git", *args, cwd=cwd)


def gh(path, *args):
    return json.loads(command("gh", "api", path, *args))


def url_json(url):
    req = urllib.request.Request(url, headers={"User-Agent": "canimcp-results-check/1"})
    with urllib.request.urlopen(req, timeout=30) as response:
        return json.load(response)


def atomic(path, content):
    path.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.NamedTemporaryFile("w", dir=path.parent, delete=False, encoding="utf8") as f:
        f.write(content)
        temporary = Path(f.name)
    temporary.replace(path)


def save(path, value):
    atomic(path, json.dumps(value, indent=2, sort_keys=True) + "\n")


def from_ref(ref, path):
    return json.loads(git("show", ref + ":" + path))


def published_main():
    git("fetch", "--quiet", "--no-write-fetch-head", "origin", "+refs/heads/main:refs/canimcp/daily-main")
    return git("rev-parse", "refs/canimcp/daily-main")
