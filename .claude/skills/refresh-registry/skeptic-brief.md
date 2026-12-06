# Skeptical check of a review batch

Your job is to refute the verdicts in one review batch of a registry refresh. Treat every verdict as possibly wrong, overstated, or attached to the wrong cause until the code shows otherwise.

## What is under review

Work from the canimcp repo root. Your task names two files in the refresh's scratch folder:

- `review-<batch>.json`: a list of registry citations. Each item has `client` or `note`, `capability`, `repo`, `from` (the commit the claim was read at), `head`, `path` (`file`, `file:Symbol` or `file:A,B`), `claim` (what the registry says), `diff` (that symbol's change from `from` to `head`) and the reviewer's `verdict`: `holds`, `holds` with `newPath` (the behaviour moved there), or `changed` with a `finding`.
- `features-<batch>.json`: claims that the registry entry in `data/clients.json` is now wrong or missing something, each with a proposed status and a citation at `head`.

The claim text in `claim` and the entries in `data/clients.json` describe the code at `from`. The verdicts and findings say whether that still holds at `head`.

## Evidence

The only evidence is the client source in `../../_clients/<clone>`. A clone may have moved past `head` since the review, so read at `head` with `git -C <clone> show <head>:<file>`, `git -C <clone> diff <from> <head> -- <file>` and `git -C <clone> log <from>..<head>`, plus the release changelogs and tags in the clone. Pass `-c gc.auto=0` to git so it does not repack.

The reviewer's `finding` text, `newPath` choice and reply do not count as evidence. Neither do the research notes in the canimcp repo.

## Checklist

1. Every `changed` item: does the code at `head` do what the `finding` says? Is the proposed status right under the registry's meanings? `full` means it works with no setup, `opt-in` means a documented user setting turns it on, `partial` means some of it works or only on some paths, and `unsupported` means it does not happen.
2. Every `holds` with `newPath`: does the symbol at `newPath` do what the `claim` says? Does it exist at `head` under exactly that name? Also check `file:Symbol` spelling, such as `Class.method` and a bare function name.
3. `holds` items: read every diff and pick the ones where the change plausibly touches what the claim states, such as a default, a condition, a status, a version, or a removed branch. Check those against the code at `head`. List how many you picked and why.
4. Every feature finding: is it true at `head`, is the proposed status right, and does the cited symbol show it? Is the release it names correct? A change can be in a release even when the clone has no tag for it; check the changelog.
5. What was missed: look at the client's MCP-related commits from `from` to `head` for behaviour the registry tracks that no verdict or finding covers. That covers protocol revisions, transports, auth, elicitation, sampling, roots, resources, prompts, list-changed handling, logging, tasks, skills, events and MCP Apps.

## Rules

Read-only. No edits to the repo or the clones, and no commit, branch, checkout, fetch or pull. Scratch files go in `skeptic-<batch>/` inside the scratch folder.

## Report

Reply in plain text in these sections. Give the item's index in the review file, or the feature finding, plus a `file:Symbol` at `head` for every entry.

- WRONG: the code contradicts the verdict or finding. Quote it and say what is true.
- OVERSTATED OR IMPRECISE: roughly right, but it says more than the code shows, drops a condition, or names the wrong status, path or release.
- MISSED: behaviour the batch does not record.
- CONFIRMED: one line each for the `changed`, `newPath` and feature items that survived, then a count of the `holds` you checked that survived.
- NOT CHECKED: what you could not verify, and why.

Do not pad WRONG. Anything that holds goes under CONFIRMED.
