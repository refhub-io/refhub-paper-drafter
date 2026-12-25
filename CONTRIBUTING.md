# Contributing to refhub-paper-drafter

This is the process guide for changing `refhub-paper-drafter`. `AGENTS.md` and `SKILL.md` are agent-runtime instructions for drafting grounded papers; keep them focused on operation, source grounding, and safety.

## Brand, style, and identity

Agent-facing instructions still carry product voice. Preserve RefHub naming, concise operational wording, grounded examples, and no invented workflow terminology unless it is added deliberately to the skill contract. Use `refhub-style-guide/refhub-identity.md` for public-facing docs/copy.

Core rules:

- Prefer concise, practical wording over marketing copy.
- Preserve lowercase, `//` comment-style headings, snake_case labels, and monospace conventions where the repo surface already uses them.
- Keep examples concrete and operational: vaults, papers, tags, relations, PDFs, exports, agents, and API keys.
- Do not introduce a one-off visual, copy, naming, or interaction style for a single feature.

## Existing conventions

Before changing behavior, read:

- `AGENTS.md`
- `SKILL.md`
- `README.md`
- `CHANGELOG.md`

The skill's core promise is grounded drafting from local notes plus RefHub vault data. Do not weaken SOURCE MAP, RELATION MAP, scaffold approval, or verification requirements casually.

## Scope and branch discipline

Do the work that was asked for. Keep unrelated writing-style rewrites, formatting sweeps, and speculative workflow expansions out of focused PRs.

## Pull requests

Never commit directly to `main`.

Use a fresh branch from current `origin/main`:

- `fix/...` for incorrect instructions or safety issues.
- `feature/...` for new workflow phases or supported outputs.
- `docs/...` for documentation-only changes.
- `chore/...` for packaging or marketplace maintenance.

Open a PR for every change.

## Verification

For instruction changes, trace the edit through the full workflow: input collection, SOURCE MAP, scaffold approval, drafting, review, and final packaging.

For packaging changes, validate manifests and paths:

```sh
python -m json.tool .codex-plugin/plugin.json >/dev/null
python -m json.tool .agents/plugins/marketplace.json >/dev/null
node --test scripts/   # Pi package, matching versions, AGENTS.md = SKILL.md workflow (Node 20+, no install)
```

If a change mentions RefHub API or CLI behavior, verify it against `refhub-skill`, `refhub-cli`, or backend docs before merging.

## Changelog and semver

Keep `CHANGELOG.md` current in the same PR as the shipped change. The file uses Keep a Changelog and Semantic Versioning.

Bump package/plugin metadata when installable skill behavior changes:

- Patch: corrected guidance, safety fixes, packaging tweaks.
- Minor: new workflow capabilities or output formats.
- Major: breaking workflow assumptions, install layout, or grounding guarantees.

Do not include private notes, source-map contents, credentials, or user-specific vault data in examples.

## Security and credentials

Never commit API keys, bearer tokens, local env files, private vault data, source-map contents, or user-specific credentials. Examples must use placeholders only.
