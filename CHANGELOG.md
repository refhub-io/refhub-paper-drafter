# Changelog

All notable changes to `refhub-paper-drafter` are documented in this file.

Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/); this
project uses [Semantic Versioning](https://semver.org/). History prior to
1.3.0 was not tracked in this file.

## [3.1.3] - 2026-12-28

### Changed
- **Installing the CLI notes its Node version**: `@refhub/cli` 4.0 needs Node 22.12 or newer; on Node 18 or 20, `npm install -g @refhub/cli@3` installs the last 3.x. In `SKILL.md` and `AGENTS.md` (the same setup step, kept in step).

## [3.1.2] - 2026-12-26

### Changed
- README, `AGENTS.md`, `CLAUDE.md` and `SKILL.md` say who writes a synthesis (the agent, from local notes, item search results or vault exports, citing the source map) instead of that there's no `refhub synthesis` command. The note was added when an early version told agents to run a `refhub-cli synthesis` command that never existed; stating the negative only confused.

## [3.1.1] - 2026-12-25

### Changed
- README: `/refhub paper <request>` (from `refhub-skill` 3.2.0) runs this skill in Claude Code, Pi and OpenCode (`$refhub paper …` in Codex); the Pi section said `/refhub draft …`.
- README install lists Claude Code, Codex, Pi and a new OpenCode section; everything else (Cursor, Windsurf, Copilot, Gemini, …) is under one "other harnesses" section pointing to `SKILL.md` and `AGENTS.md`, with an invitation to open a pull request. `scripts/pi-package.test.mjs` checks that list.

## [3.1.0] - 2026-12-25

### Added
- **Pi support.** `pi install git:github.com/refhub-io/refhub-paper-drafter` installs the skill in [Pi](https://pi.dev), from git, without an npm package: `package.json` declares a Pi package that loads `skills/` and `prompts/`.
- **`/refhub-paper-drafter <request>` in Pi** (`prompts/refhub-paper-drafter.md`), the same command as in Claude Code.
- **"Running in Pi"** in `SKILL.md` and `AGENTS.md`: the workflow is unchanged in Pi for a full draft and for review-only mode; questions go in the chat, the R2 reviewer needs no subagent, and the CFP check uses curl.
- `scripts/pi-package.test.mjs` (`node --test scripts/`): the Pi manifest and prompt, matching versions across manifests, `AGENTS.md` matching `SKILL.md` from "Operating RefHub" on, and no harness-only tool in the workflow.

### Changed
- The optional CFP page check in Phase 2h names no Claude Code tool: it uses the agent's web tool, or `curl -sL` where there is none.

### Fixed
- `CLAUDE.md` called `refhub-skill` a requirement; it is an optional companion, as `SKILL.md` and `AGENTS.md` say (this skill only reads from RefHub).

## [3.0.0] - 2026-12-19

### Changed
- Version 3.0.0, to match refhub 3.0. The drafting workflow is the same as in 1.3.2.

## [1.3.2] - 2026-08-09

### Added
- Added review-only R2 loop mode for reviewer comments and review points
  without modifying manuscript, bibliography, figure, or supplementary files.

### Changed
- Tightened review-only guidance so declared future evaluation/demo/study
  scope is treated as context without hiding claim-support or submission
  readiness risks.

## [1.3.1] - 2026-07-27

### Added
- Added VIS-calibrated review-loop checks for contribution fit, positioning,
  data/task abstraction, visual encoding rationale, evaluation match,
  evidence strength, reproducibility, figure sufficiency, limitations, and
  presentation clarity.

## [1.3.0] - 2026-07-08

### Added
- RELATION MAP, a new tracked structure (parallel to SOURCE MAP / FIGURE-TABLE
  INVENTORY) built in Phase 1 from the `relations` field already present in
  the vault export/read response — no new API call. One entry per relation
  (`cites`/`extends`/`builds_on`/`contradicts`/`reviews`/`related`), with a
  `usage` field defaulting to `not yet used`.
- Phase 2e (Related Work Positioning) now cross-references the RELATION MAP
  alongside vault tags — an actual `cites`/`extends`/`contradicts`/etc.
  relation is treated as stronger positioning evidence than tag
  co-occurrence alone.
- Phase 2d (Argument Map) may cite a RELATION MAP entry alongside SOURCE MAP
  entries to justify why a section addresses a gap relative to a specific
  prior item.
- Phase 3's drafting rule notes that a cited RELATION MAP entry can become
  actual prose (e.g. "prior work assumes X; we relax X because Y"), not just
  backstage bookkeeping.
- Phase 5 (R2 Hostile Reviewer) now scans the RELATION MAP for entries still
  marked `usage: not yet used` that plausibly bear on a claim in the draft,
  and flags them the same way an ungrounded claim is flagged.
- When the `refhub` CLI isn't found, the skill now asks the user upfront
  (with the install command included) whether to set it up, instead of
  silently falling back to direct API calls. Declining (or not responding)
  still falls back to direct HTTP calls — this is a nudge, not a hard
  requirement.

### Fixed
- Prerequisites table no longer lists `refhub-skill` as required — it's now
  documented as an optional companion (this skill's own workflow only needs
  `vaults:read`/`vaults:export`), resolving a contradiction with the "works
  standalone without refhub-skill" line elsewhere in the doc.
