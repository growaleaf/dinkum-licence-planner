# Dinkum Licence Cost & Prerequisite Planner

Static page. Shows every licence level's family, level, Permit Point cost, skill requirement, licence requirement, effect and items unlocked. Filter by family, search, or sort by any column. The planner below resolves the full prerequisite chain for a goal licence &mdash; every licence that must be owned first, including lower levels of the same family and every branch of a multi-licence requirement &mdash; and totals the Permit Points, counting each licence once.

## Data

Parsed from `../source_bloxodes.html` (bloxodes.com/wiki/dinkum/licences, page states "Updated on November 18, 2026", fetched 2026-12-01) via `../extract_lines.py`, `../parse.py` and `../build_parsed.py` into `../parsed.json`, then embedded in `data.js`.

57 licence levels across 25 families, all parsed, no anomalies. Total of all 57 costs: 102,550 Permit Points. Parsing is label-driven (it finds each field by its label text &mdash; "Level", "Cost", "Skill Needed", "Licence Needed", "What It Does", "New Recipes", "Items Unlocked" &mdash; and takes the value after it, never by counting lines from the top of an entry), because fields are not all present on every entry.

Where a "Licence Needed" field names more than one licence (e.g. Commerce Licence Level 1 needs "Mining, Logging, Fishing and Hunting Licence Level 2", which resolves to four separate licences), the parser splits it into separate prerequisites. Where a prerequisite text cannot be matched to a parsed licence entry, the planner shows the raw text and says it could not be resolved; it never guesses.

## Files

- `index.html` &mdash; the page
- `data.js` &mdash; the 57 licences' data plus the shared `resolveChain` planner function (also usable from Node via `module.exports`)
- `test.js` &mdash; known-answer tests, run with `node test.js`

## Caveat

Single source, game version unstated. Costs can change with game updates. Verify in game before committing real Permit Points.
