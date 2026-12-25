# refhub-paper-drafter

> `// draft • ground • review`

agent skill for drafting hci and visualization research papers from a refhub vault and local notes. every claim traces to a source. nothing is invented.

**part of the [refhub](https://github.com/refhub-io) ecosystem.**

---

## // what it does

| phase | action |
|-------|--------|
| `collect` | reads local note files + queries vault by tag hierarchy → builds a source_map |
| `scaffold` | interactive back-and-forth to lock framing, contributions, and argument structure before writing |
| `draft` | writes prose from source_map only — ungrounded sentences flagged `[NEEDS SOURCE]`, never filled |
| `quality` | strips ai-giveaways, hollow intensifiers, filler transitions, vague claims |
| `review` | adversarial r2 reviewer loop — severity-rated critiques (minor / major / fatal) + revision |
| `output` | markdown or functional latex → session, local file, or overleaf via git bridge |

---

## // prerequisites

| tool | repo |
|------|------|
| `refhub` CLI (`@refhub/cli`) | https://github.com/refhub-io/refhub-cli |
| `refhub-skill` agent skill (Claude Code / Codex / generic harnesses) | https://github.com/refhub-io/refhub-skill |

must be installed and authenticated before use. this skill does not configure them.

minimum refhub API scopes: `vaults:read`; add `vaults:export` if using `refhub export`.

---

## // install

**one command, every harness:** with [`refhub-skill`](https://github.com/refhub-io/refhub-skill) 3.2.0 or later installed alongside, `/refhub paper <what to draft or review>` runs this skill in claude code, pi and opencode, and `$refhub paper …` in codex. this skill's own command (`/refhub-paper-drafter`) keeps working.

### claude code

```bash
claude plugin marketplace add https://github.com/refhub-io/refhub-paper-drafter
claude plugin install refhub-paper-drafter@refhub-paper-drafter
```

invoke with `/refhub-paper-drafter`

manifest: `.claude-plugin/plugin.json` — instructions: `CLAUDE.md`

---

### codex

**from github** — add to the Codex/OpenAI agents plugin marketplace configuration:

```json
{
  "name": "refhub-paper-drafter",
  "source": { "source": "github", "repo": "refhub-io/refhub-paper-drafter" },
  "policy": { "installation": "AVAILABLE", "authentication": "ON_INSTALL" },
  "category": "Productivity"
}
```

**locally** — clone then add to marketplace:

```bash
git clone https://github.com/refhub-io/refhub-paper-drafter ~/plugins/refhub-paper-drafter
```

```json
{
  "name": "refhub-paper-drafter",
  "source": { "source": "local", "path": "~/plugins/refhub-paper-drafter" },
  "policy": { "installation": "AVAILABLE", "authentication": "ON_INSTALL" },
  "category": "Productivity"
}
```

**skill only** — no plugin system:

```bash
cp -r skills/refhub-paper-drafter ~/.codex/skills/
# or cross-runtime:
cp -r skills/refhub-paper-drafter ~/.agents/skills/
```

manifest: `.codex-plugin/plugin.json` — instructions: `AGENTS.md`

---

### pi

```bash
pi install git:github.com/refhub-io/refhub-paper-drafter
```

add `-l` to install it for the current project only. invoke with `/refhub-paper-drafter <what to draft or review>`, or `/skill:refhub-paper-drafter`. with [`refhub-skill`](https://github.com/refhub-io/refhub-skill) installed too, `/refhub paper …` runs this skill.

manifest: `package.json` (pi package, from git, no npm needed)

---

### opencode

```bash
mkdir -p ~/.config/opencode/skills
git clone https://github.com/refhub-io/refhub-paper-drafter /tmp/refhub-paper-drafter
cp -r /tmp/refhub-paper-drafter/skills/refhub-paper-drafter ~/.config/opencode/skills/
```

restart opencode. with refhub-skill's `/refhub` command installed (see its readme), `/refhub paper <what to draft or review>` runs this skill; opencode also picks it up when you ask to draft a paper, or `@refhub-paper-drafter` loads it.

---

### other harnesses

anything else (cursor, windsurf, copilot, gemini, …) gets the generic setup, which should work in any agent that reads instructions or [agent skills](https://agentskills.io):

- `skills/refhub-paper-drafter/SKILL.md`: copy the folder into your agent's skills folder if it reads agent skills (many also read `~/.agents/skills/`):
  ```bash
  cp -r skills/refhub-paper-drafter ~/.agents/skills/
  ```
- `AGENTS.md`: the same instructions as plain text; copy it to your project root, or point your agent at it (e.g. `@path/to/refhub-paper-drafter/AGENTS.md`).

using a harness you'd like supported properly, with its own install and command? open a pull request.

---

## // grounding

```
// correct
[NEEDS SOURCE: interaction cost scales with hierarchy depth]

// wrong
interaction cost generally increases as hierarchies become more complex
```

every sentence in the draft must trace to a source_map entry. gaps surface as `[NEEDS SOURCE: <claim>]` — the agent never fills them silently.

citation keys use refhub item `bibtex_key` first, then a stable sanitized item ID fallback. the final `.bib` export must use the same keys referenced by `\cite{}`.

phase 1 uses the real refhub CLI flow:

```bash
refhub vaults list
refhub tags list --vault <vaultId>
refhub items search --vault <vaultId> --tag <tagId>
refhub export --vault <vaultId> --format json
refhub export --vault <vaultId> --format bibtex
```

there is no `refhub synthesis` command requirement. synthesis is produced by the agent from local notes, item search results, and optional vault exports, and every synthesized claim must cite source_map entries.

source_map entries include citation key, locator, evidence role/type/strength, and manuscript-use fields. final output includes an auditable claim-to-source matrix.

## // submission readiness

the skill is a drafting assistant with explicit readiness gates. a manuscript is not marked submission-ready unless all required gates pass:

- zero unresolved `[NEEDS SOURCE]` markers
- zero unresolved fatal r2 findings and explicit disposition of all major findings
- ethics/irb/privacy and consent status, or a not-applicable rationale
- ai-use disclosure
- reproducibility/materials availability statement
- venue/template/checklist status
- paper/evaluation-type reporting fields
- hci/visualization validity checks
- vis-calibrated r2 review checks for contribution fit, task/data abstraction, encoding rationale, evaluation match, evidence strength, reproducibility, figures/examples, limitations, and clarity
- figure/table inventory with source links, takeaway captions, placeholder status, and alt text

---

## // best practices basis

distilled from best-paper-award winners across hci and visualization research:

```
contribution framing   → specific • bounded • falsifiable
related work           → thread-organized • gap-precise • load-bearing citations
design requirements    → labeled t1–tn / d1–dn / rq1–rqn • traceable to data
evaluation             → pre-stated hypotheses • effect sizes • honest negatives
discussion             → interpretation not re-narration • connect back to requirements
limitations            → specific • scope vs validity • each implies an open question
```

---

## // license

[gplv3](LICENSE.md)
