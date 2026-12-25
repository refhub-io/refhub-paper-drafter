// The Pi package (pi.dev) and the copies the skill keeps for each harness. Run with `node --test scripts/`
// (Node 20+, no install).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const read = (p) => readFileSync(join(root, p), 'utf8');
const json = (p) => JSON.parse(read(p));
const pkg = existsSync(join(root, 'package.json')) ? json('package.json') : {};
const skill = read('skills/refhub-paper-drafter/SKILL.md');
const agents = read('AGENTS.md');
const fromOperating = (s) => s.slice(s.indexOf('## Operating RefHub'));

test('package.json declares a Pi package that loads the skill and the prompts', () => {
  assert.ok(pkg.keywords?.includes('pi-package'), 'pi-package keyword');
  assert.deepEqual(pkg.pi?.skills, ['./skills']);
  assert.deepEqual(pkg.pi?.prompts, ['./prompts/*.md']);
});

test('/refhub-paper-drafter loads the skill and passes the request through', () => {
  const prompt = read('prompts/refhub-paper-drafter.md');
  assert.match(prompt, /^---\ndescription: .+\nargument-hint: .+\n---\n/);
  assert.match(prompt, /`refhub-paper-drafter` skill/);
  assert.match(prompt, /\$\{@:-[^}]+\}|\$@|\$ARGUMENTS/);
});

test('every manifest carries the same version', () => {
  const versions = {
    'package.json': pkg.version,
    '.claude-plugin/plugin.json': json('.claude-plugin/plugin.json').version,
    '.codex-plugin/plugin.json': json('.codex-plugin/plugin.json').version,
    '.claude-plugin/marketplace.json (metadata)': json('.claude-plugin/marketplace.json').metadata.version,
    '.claude-plugin/marketplace.json (plugin)': json('.claude-plugin/marketplace.json').plugins[0].version,
  };
  assert.equal(new Set(Object.values(versions)).size, 1, JSON.stringify(versions));
});

test('the workflow needs no harness-only tool: the CFP check works with curl where there is no web tool', () => {
  assert.doesNotMatch(skill, /^\d+\. `WebFetch`/m);
  assert.match(skill, /curl/);
});

test('the skill says how it runs in Pi, for full drafting and review-only', () => {
  assert.match(skill, /### Running in Pi/);
  const pi = skill.slice(skill.indexOf('### Running in Pi')).split('\n## ')[0];
  assert.match(pi, /review-only/i);
  assert.match(pi, /full draft/i);
});

test('AGENTS.md carries the same workflow as SKILL.md, from Operating RefHub on', () => {
  assert.equal(fromOperating(agents), fromOperating(skill));
});

test('CLAUDE.md does not call refhub-skill a requirement (it is an optional companion)', () => {
  assert.doesNotMatch(read('CLAUDE.md'), /Requires:.*refhub-skill/);
});

test('the README lists Claude Code, Codex, Pi and OpenCode, and every other harness under one generic section', () => {
  const readme = read('README.md');
  const install = readme.slice(readme.indexOf('## // install'), readme.indexOf('## // grounding'));
  const harnesses = [...install.matchAll(/^### (.+)$/gm)].map((m) => m[1]);
  assert.deepEqual(harnesses, ['claude code', 'codex', 'pi', 'opencode', 'other harnesses']);
  assert.match(install, /open a pull request/);
});
