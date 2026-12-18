---
name: probe-client
description: Run the live probe and the conformance suite for one MCP client at a new release on sandyland, then compare the records with the earlier version, update data/verified, the registry rows the new records contradict and the cards, have a skeptic check the changes, open a PR, merge it and deploy canimcp.io. Use when asked to probe, re-probe or verify a client live, bump a client's probe pin, or run a sandyland probe or Docker run for a named client.
---

# Probe one client on sandyland

The probe runs a real client against the fixture server and the mock model and writes one `verified` record per run (`probe/README.md`). This skill repeats every run the client's earlier versions have, at a new version, on sandyland. One client per request.

All paths are relative to the repo root.

## What a request covers

Naming a client is Ola's go for that client: installing or building it at the chosen version on sandyland, the probe and conformance runs, one PR, its merge and a deploy. It does not cover another client, anything posted upstream, or a rollback.

## Where things run

sandyland, user `sandy`, repo at `~/Documents/GitHub/__canimcp/canimcp`. Machine facts are in goldmind `research/machines/sandyland.md`.

- From LEGION7, run short commands with `ssh sandyland '<command>'`. Run anything long, such as a Docker build, the run plan or a conformance run, in an hc terminal on sandyland: `hc run --bg --on sandyland --name probe-<client> -- bash -lc 'cd ~/Documents/GitHub/__canimcp/canimcp && <script>'`, then `hc wait probe-<client>` until it exits (a timeout is a check-in), `hc read --lines 200 probe-<client>` and `hc rm probe-<client>`. On sandyland itself, leave out `--on`.
- Start every shell with `export PATH=$HOME/.local/opt/node24/bin:$HOME/.local/bin:$PATH`. That gives Node 24, as in the probe image, and `uv`.
- One Docker build at a time, and no build while a run is going. Leave the other projects' containers and hc terminals alone.

## How each client runs

| Client | How | Version pin |
|---|---|---|
| codex, goose, opencode | Docker, `probe/docker/` | `ARG` defaults in `probe/docker/Dockerfile`, and `CODEX_VERSION` in `compose.yaml` |
| openclaw, kilocode | Docker. The adapters are on branch `probe-kilocode-openclaw`, not on `main`. Branch from it and say so in the PR | as above |
| pi, cline, eve, mastra, ts-sdk-client | Directly on sandyland | `probe/hosts/<client>/package.json` |
| adk-python, agent-framework, crewai, deepagents, fast-agent, hermes-agent, strands | Directly, in a venv at `probe/hosts/<client>/.venv` | `probe/hosts/<client>/requirements.txt` |
| fx, libfx | Needs Zig and an fx build, which sandyland does not have. Stop and add a TODO item | |
| zed, vscode, librechat | No adapter. Stop | |

For a Python client, build the venv with `uv venv --python <version> probe/hosts/<client>/.venv` and `uv pip install --python probe/hosts/<client>/.venv/bin/python -r probe/hosts/<client>/requirements.txt`, using the Python version the adapter's missing-install message or the requirements file names. hermes-agent installs from a source checkout. Follow its `requirements.txt`, put the checkout under `~/.cache/canimcp-build/`, and clone it there. Do not add a worktree to a `_clients` clone.

Probe what users install, under the rules in `probe/README.md` "Builds and experimental flags". Build a source client the way its releases are built: the release channel and release defaults, with the commit and channel in the build. Where a release build exposes an experimental switch, run it as its own `setting` config with `flags` set, and say in the PR which results need the flag.

## Step 1: Pick the version

Use the version or commit given with the request. Otherwise take the newest stable release: `npm view <package> version`, the PyPI JSON for the package, or the newest release tag in `../../_clients/<source>` (the `source` in `probe/registry/clients.json`). Take a pre-release only when the earlier records were made on one. Tell Ola in one line which version replaces which.

Before installing, inspect the committed capture indexes and any open results PR for the requested build and configuration. Reuse matching captures and exercise missing scenarios. Repeat a covered case when the request calls for reproduction, when the classifier needs a new observation, or when the build or configuration changed. A newer source note alone does not invalidate captures of a released binary.

## Step 2: Prepare the checkout on sandyland

```
git status -sb
git fetch origin && git switch main && git pull --ff-only
git switch -c probe-<client>-<version>
```

Stop if `git status` shows changes you did not make.

## Step 3: Pin, install, smoke run

Change the pin, then:

```
npm ci
cd probe && npm ci && npm run build
cd conformance && npm ci && node build.mjs && mkdir -p results
```

The root install is what `summarize.mjs` and the card build need. Create `results/` as yourself before a Docker conformance run, or Docker creates it as root and the suite cannot write there.

For an npm client, run `npm install` in its host folder to update the lock file. For a Docker client, run `docker compose -f probe/docker/compose.yaml build`. Only the stage whose pin moved rebuilds, though a goose build takes over half an hour.

Then make one run: `--client <client> --config default --transport stdio --scenarios tools.result.summary_and_data` (or `--transport http` where the client has no stdio). A failure here is an install or adapter problem. Fix it before going on. A change to the adapter goes in the PR.

## Step 4: Run

```
node .claude/skills/probe-client/runs.mjs plan <client>
```

This prints one line of runner arguments per config, era and transport in the client's earlier runs, with every scenario those runs covered. Remove any config the adapter no longer declares. For a config the adapter declares with no earlier runs, add `--config <name> --set core` and `--config <name> --set negotiation` for each transport the client has. Python clients need `--timeout 300000`.

Put the lines in one script, each as `node dist/runner.js <line>` from `probe/`, or `docker compose -f probe/docker/compose.yaml run --rm probe <line>` for a Docker client. Run the script in one hc terminal. If a line exits non-zero, read `client-stderr.txt` in its run directory. A failure from the operator guard means the client read the operator's own files. Stop, and do not commit those captures.

Conformance: read the matching files in `probe/conformance/summary/`. Rerun each distinct summary `client` and `config` pair once, using the command in `probe/conformance/README.md` and the `conformance` compose service for a Docker client. The filename can include a historical version. Pass the run's client ID to `node summarize.mjs` with its new version, config, harness and the tested binary’s build commit and channel. Add a dated line and link its version's summary in the README.

## Step 5: Collect and push the records

```
cd probe && node dist/scripts/collect.js
cd .. && node scripts/check-private.js --fix
npm run build:cards
npm run build
```

`check-private --fix` replaces the home directory in the captures with `~`. A blocking finding means a capture holds an agent config path or an email address. Stop. Do not skip the pre-commit hook.

Commit on sandyland, staging by name: the exact capture directory printed by the runner, the pin and any adapter change, `data/verified/<client>.json`, the conformance summary, ingest preview and README, and the cards. Push with `git push -u origin probe-<client>-<version>`. sandyland's `gh` is signed in as olaservo.

## Step 6: Read what changed

Work from the machine you are on. On LEGION7, run `git fetch origin && git switch probe-<client>-<version>` first.

```
node .claude/skills/probe-client/runs.mjs compare <client> <old-capture-key> <new-capture-key>
```

Use the part after `<client>@` in each actual capture directory as the key. For example, compare an official release with a source run using `1.62.0` and `1.62.0+source.<commit>`. Read each index to confirm its build.

It lists each run whose note changed, each new run and each earlier run that was not repeated, with the platform each version ran on. A verdict that changed along with the platform may come from either. Where the earlier records are from Windows, check whether the change is in the client's code between the two versions before calling it a release change. For every CHANGED and NEW line, read the record and its `wire.jsonl` and `model.jsonl`. Then check the capability's row in `data/clients.json` and the research notes that cover it. A probe record outranks a source read. Where the new record contradicts a row or a note, fix it by hand under the rules in the `refresh-registry` skill: change only what the record shows, and mark a false note `status: stale`. Compare the conformance pass counts with the old summary the same way.

## Step 7: Skeptic

Start a fresh agent with the `skeptic` skill. The claims are the CHANGED and NEW verdicts, the conformance count changes, and every registry and note edit from Step 6. The evidence is the committed captures (`record.json`, `wire.jsonl`, `model.jsonl`, `client-config.json`) and, on sandyland, the raw conformance `checks.json` under `probe/conformance/results/`. Check each WRONG and OVERSTATED item yourself before acting on it.

## Step 8: Deliver and publish

Run `npm run build:cards` and `npm run build`. Commit the registry edits and push. The commit messages name the version and what changed, by verdict. Open the PR with `gh pr create`. Its body says which version replaced which and on which platform each ran (the records' `platform` field: earlier records made on LEGION7 say `windows`, the sandyland ones `linux`), the runs whose verdicts changed, the registry edits, what the skeptic refuted, the earlier runs that were not repeated and why, and what was not run.

Then follow the `publish` skill from its Step 4, with the same stops as `refresh-registry` Step 7.

## Step 9: Record and clean up

- `hc rm` every terminal you started. Keep the Docker image for the next run.
- In the vault's `canimcp/TODO.md`, take the client out of the probe-pins item.
- Put new machine facts in goldmind's sandyland note: the probe image and its size, venvs, build folders, disk used.
- Report the PR link, the merge commit, the Worker version id, the live check result, the verdicts that changed, the registry edits, what the skeptic caught, and what was not run.
