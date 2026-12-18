# Refreshing the skill catalog notes

`.github/workflows/refresh-skill-catalogs.md` follows this file once a week. It also works by hand, reading the clones in `_clients`.

## Never rewrite the existing prose

The notes and HTML pages are Ola's own writing. Facts change and prose does not.

- Change a sentence only when it states something the code no longer does. Correct the path, name, number or mechanism and leave the rest alone.
- Do not reword, tighten, expand or re-order text that is still accurate.
- New text is only for new behavior. Match the sections around it.
- Delete text only when the behavior it describes is gone.
- Describe the current state only. History goes in `CHANGELOG.md`.

## Steps

1. Compare each upstream's default branch with its pin in `sources.json`. Skip matching pins.
2. For each changed client, read the whole note and check every claim against the code: paths, names, constants, mechanisms and rendered formats. Change a claim only with the current source lines that prove the new wording. Reverting a recent correction needs the same proof.
3. Check both HTML pages in full against the notes, including captions, lists and intro paragraphs that name no client. Update the commit links in the regimes page's table. If a client moves between regimes, update the figure labels too.
4. Update the pins in `sources.json` and the commit in each note's opening lines.
5. Add a dated entry to the top of `CHANGELOG.md` with the new page versions, one bullet per client whose behavior changed, and one line for pins that moved with no change.

## Pages

`skills_catalog_regimes.html` fetches `skills_catalog_creature.svg` by relative path, so keep the two together and preview with a local server. The drawing is in the SVG. The labels and captions are in the HTML. `scripts/build-site.js` publishes the pages under `/skill-catalogs/` and rewrites the links between them.

Each page's footer has a version and a last verified date. Set the date on both pages whenever at least one client was verified. Change the version only when the page changes in some other way:

- Minor: new behavior, a new section, a client moving between regimes, or a central claim reversed.
- Patch: pins, constants, paths or example output.
