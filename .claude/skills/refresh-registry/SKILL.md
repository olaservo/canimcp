---
name: refresh-registry
description: Bring the canimcp registry back in line with its sources, cheaply, and open a pull request. Syncs the shared client clones, re-pins every citation whose cited code did not change, sends review agents only the citations whose code did (with the diff), has a skeptic agent try to refute each review batch, checks MCP-related commits for new features, then updates data/clients.json, the research notes, the telemetry and the cards, opens a PR, merges it and deploys canimcp.io. Use when asked to refresh the registry, re-read clients, check what is stale, or bump pins.
---

# Refresh the registry

Every `read` claim is pinned to a commit and cites a file or a symbol in it (`file`, `file:Symbol`, `file:A,B`; never line numbers). Most upstream commits do not touch the code a claim rests on, so a refresh re-pins those mechanically and spends agent time only where code changed or a new feature may have landed.

All paths are relative to the repo root. Client source is in `../../_clients`. Never commit to, branch in, or push from those clones.

## Rules that hold throughout

- Change a sentence only when it states something the code no longer does. New text is only for new behaviour.
- A status needs a source. A `read` evidence item needs the commit and the file or symbol it was read at.
- Include the client’s `research/tool-results/` note and its `sources.json` pin in the same client review. Check the open client source-refresh PR first and use any completed read at the target upstream commit. Update the note in place, preserving the author’s wording. Propagate changes into the affected registry rows with a citation to the note commit. Keep probe evidence tied to its actual release and configuration.
- One owner edits the shared files: `data/clients.json`, the schemas, `scripts/` and `probe/`. Agents return findings; the owner applies them.
- Where the probe covers a capability, its records outrank a source read. A probe re-run after a pin moves is the better check than an agent reading the diff (the `probe-client` skill).

## Step 1: Branch, sync, check

```
git switch -c refresh-YYYY-MM-DD main
bash ../../_clients/sync.sh
npm run refresh:check -- --remote > /tmp/check.txt
```

Note any `FAILED:` line from the sync; that client is checked against whatever commit its clone is at. The check lists, per entry: state, commits behind, the MCP-related commits since the pin, and changed tracked paths and cited files.

## Step 2: Re-pin what did not change

```
node scripts/repin-citations.js --residual <scratch>/residual.json        # dry run
node scripts/repin-citations.js --write --residual <scratch>/residual.json
```

A citation whose symbol text (or, for a bare file, whole file) is identical at HEAD moves to HEAD with today's date. A note whose sources all held gets today's `lastVerified`, and an entry whose citations at its pin all held gets its `metadata.source` pin moved. Only the client's own repository is re-pinned; SDK citations stay at the release the client resolves. `residual.json` holds the rest, each with the claim it backs and the diff of its symbol or file.

## Step 3: Review only what changed

Split `residual.json` by client and launch one review agent per client with changed citations, all in one message. Use a smaller model (`model: "sonnet"`) for these: the job is reading a short diff against a stated claim. Give each agent `review-brief.md` from this folder, its slice of the residual file, and the path to write its verdicts. It returns each item with `verdict: "holds"` (and `newPath` if the symbol moved or was renamed) or `verdict: "changed"` with a `finding` that says what the code now does, citing file and symbol. Ask it also to list new features for its client (Step 4) in `features-<batch>.json`, so one agent reads each client's commits once.

As each review finishes, start a skeptic agent on that batch with `skeptic-brief.md` from this folder. It is a fresh agent, not a fork, on the default model. Leave the review files alone while it runs. When it reports, check each WRONG and OVERSTATED item against the clone yourself, since a skeptic can be wrong too. Then correct the review file: turn a wrongly held item into `changed` with the true finding, and fix a wrong `newPath`. Keep the corrections in a scratch file of planned edits.

Then, for each batch whose skeptic has reported:

```
node scripts/accept-review.js <scratch>/review-*.json            # dry run
node scripts/accept-review.js <scratch>/review-*.json --write
```

Held citations are re-pinned. Apply each `changed` finding by hand: status, notes, evidence. Pin new evidence and each entry's `metadata.source` to the `head` the review read, not the clone's current HEAD: clones can move during a refresh. A note whose claim is now false gets `status: stale`. Check the build after each batch of edits, since the note schema limits a summary to 280 characters.

## Step 4: Look for new features

The refresh check's "MCP commits since" list is the cheap signal for behaviour that no citation covers yet. For each entry with such commits, read the subjects and, where one names a feature (skills, events, elicitation, a new transport, OAuth, a protocol revision), check the client's release notes or changelog for that version and grep for the setting or feature name. Hand a likely hit to an agent with the client-read brief scoped to that capability. A capability across many clients at once is the `sweep-capability` skill.

## Step 5: Telemetry and declared sources

When the check says the telemetry dataset moved, run `npm run ingest:observed`. Entries with no source read (the closed-source ones and Hugging Face Chat UI) take some extension rows straight from the overlay; check those against the new feed. When Apify's list moved, compare the records `declared` evidence cites. A new disagreement between tiers goes in the capability's `notes`.

## Step 6: Rebuild and check

```
npm run build:cards
npm run build
npm run refresh:check
```

## Step 7: Deliver and publish

Asking for this skill is asking for one PR, its merge and a deploy of the result. It does not cover a rollback or anything posted upstream.

Commit on the branch and push it. The commit message names each client whose claims changed and what changed, and gives the count of citations re-pinned without review. Then open a pull request with `gh pr create`. The PR body lists the changed claims by client, what the skeptics refuted, and what was not checked.

Then follow the `publish` skill from its Step 4 (`.claude/skills/publish/SKILL.md`): compare the build with the live site, wait for the `check` workflow, merge, deploy from `main`, check the live site and record the deploy. A served page the build drops is expected when a capability row was removed. Name it in the PR body. Stop and ask about any other dropped page, a failed check, or a live check that still differs after the retry.

Report the PR link, the merge commit, the Worker version id and the live check result, the counts (re-pinned, reviewed and held, changed), the changed claims, notes that went stale, what the skeptics caught, and new disagreements between tiers.
