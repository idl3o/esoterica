#!/usr/bin/env node
/**
 * zeitgeist-gate — decide whether an unattended reading may go to `main`.
 *
 *   node apparatus/scripts/zeitgeist-gate.mjs 2026-11-28
 *
 * The unattended workflow (.github/workflows/zeitgeist.yml) runs this on a fresh
 * checkout with the model's files laid over it. The model that wrote the reading
 * never runs it and cannot reach the push: the verdict is this script's, not the
 * writer's. Three outcomes:
 *
 *   publish  every condition holds; the reading may go to `main`
 *   gate     the run is degraded; it goes to a branch and a pull request
 *   fail     the run broke its contract (wrote outside its paths, or wrote no
 *            parseable reading); nothing is pushed anywhere
 *
 * The site tests are the workflow's next step, not this script's: a red suite
 * also means the gated path.
 *
 * Dependency-free, like zeitgeist-slugs.mjs, so it runs before any install.
 * Tested by apparatus/site/src/lib/zeitgeist-gate.test.ts.
 */
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { itemTitles } from './zeitgeist-slugs.mjs';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const REGISTRY = 'apparatus/site/src/data/zeitgeist-threads.json';
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** The run files the gate requires of every reading (the command's Gather, Verify and Edit stations). */
export const RUN_FILES = [
  '1-gather-a-world-material.md',
  '1-gather-b-world-frontier.md',
  '1-gather-c-processing-discourse.md',
  '1-gather-d-processing-culture.md',
  '3a-verifier.md',
  '3b-provenance.md',
];

/** Fewer checked lines than this and the verifier did not do its station (20 to 30 is normal). */
export const MIN_VERIFIER_LINES = 10;
/** Fewer source URLs than this and the processing-discourse digest is a wall of blocks (the lowest healthy run had 21). */
export const MIN_DISCOURSE_URLS = 10;

export const readingPath = (date) => `corpus/synthesis/zeitgeist/zeitgeist-${date}.md`;
export const runDir = (date) => `docs/zeitgeist-runs/${date}`;

/** Paths the run changed that it had no right to touch. Empty when the contract held. */
export function strayPaths(changed, date) {
  const dir = `${runDir(date)}/`;
  return changed.filter((p) => p !== readingPath(date) && p !== REGISTRY && !p.startsWith(dir));
}

/**
 * Count the verifier's numbered lines. A line is `unreachable` only when it
 * carries that verdict and no other: "UNREACHABLE at source, VERBATIM via the
 * syndication" was checked.
 */
export function verifierTally(text) {
  const lines = text.replace(/\r\n/g, '\n').split('\n').filter((l) => /^\d+\.\s/.test(l));
  const confirmed = lines.filter((l) => /\b(VERBATIM|CLOSE)\b/.test(l)).length;
  const unreachable = lines.filter((l) => /\bUNREACHABLE\b/.test(l) && !/\b(VERBATIM|CLOSE|NOT FOUND)\b/.test(l)).length;
  return { checked: lines.length, confirmed, unreachable };
}

/** Number of source URLs in a digest: the cheap, honest proxy for "returned lists". */
export function urlCount(text) {
  return (text.match(/https?:\/\//g) ?? []).length;
}

/** The reading's headline: the first bold phrase under DEEP, as the site reads it. */
export function headline(markdown) {
  return itemTitles(markdown).find((i) => i.timescale === 'DEEP')?.title;
}

/** `feat(zeitgeist): 28 Nov 2026 reading: <headline>`, the form every reading's commit has used. */
export function commitSubject(date, title) {
  const [y, m, d] = date.split('-');
  return `feat(zeitgeist): ${d} ${MONTHS[Number(m) - 1]} ${y} reading: ${title}`;
}

/** Reasons a run is degraded, read off its audit trail. Empty means healthy. */
export function degradations({ runFiles, discourse, verifier }) {
  const reasons = [];
  const missing = RUN_FILES.filter((f) => !runFiles.includes(f));
  if (missing.length > 0) reasons.push(`run directory is missing ${missing.join(', ')}`);
  if (discourse !== undefined && urlCount(discourse) < MIN_DISCOURSE_URLS) {
    reasons.push(`processing-discourse digest cites ${urlCount(discourse)} URLs (floor ${MIN_DISCOURSE_URLS}): the lists did not come back`);
  }
  if (verifier !== undefined) {
    const t = verifierTally(verifier);
    if (t.checked < MIN_VERIFIER_LINES) reasons.push(`verifier checked ${t.checked} items (floor ${MIN_VERIFIER_LINES})`);
    if (t.confirmed === 0) reasons.push('verifier confirmed nothing against a page');
    if (t.unreachable * 2 > t.checked) reasons.push(`verifier could not reach ${t.unreachable} of ${t.checked} items`);
  }
  return reasons;
}

/**
 * The verdict for one run.
 * @param {{date: string, changed: string[], reading: string|undefined, runFiles: string[], discourse: string|undefined, verifier: string|undefined}} run
 * @returns {{outcome: 'publish'|'gate'|'fail', reasons: string[], subject: string|undefined, tally: string|undefined}}
 */
export function verdict(run) {
  const tally = run.verifier === undefined ? undefined : tallyLine(verifierTally(run.verifier));
  const stray = strayPaths(run.changed, run.date);
  if (stray.length > 0) return { outcome: 'fail', reasons: [`wrote outside the permitted paths: ${stray.join(', ')}`], subject: undefined, tally };
  if (run.reading === undefined) return { outcome: 'fail', reasons: [`no reading at ${readingPath(run.date)}`], subject: undefined, tally };
  const title = headline(run.reading);
  if (title === undefined) return { outcome: 'fail', reasons: ['the reading has no DEEP headline the site can parse'], subject: undefined, tally };
  const reasons = degradations(run);
  return { outcome: reasons.length === 0 ? 'publish' : 'gate', reasons, subject: commitSubject(run.date, title), tally };
}

const tallyLine = (t) => `${t.checked} checked / ${t.confirmed} confirmed / ${t.unreachable} unreachable`;

const readIfPresent = (rel) => (fs.existsSync(path.join(REPO, rel)) ? fs.readFileSync(path.join(REPO, rel), 'utf-8') : undefined);

/** Every path git sees as changed or untracked, one per file, unquoted. */
function changedPaths() {
  const out = execFileSync('git', ['-c', 'core.quotePath=false', 'status', '--porcelain', '--untracked-files=all', '-z'], { cwd: REPO, encoding: 'utf-8' });
  return out.split('\0').filter(Boolean).map((entry) => entry.slice(3));
}

function main(argv) {
  const date = argv[0];
  if (argv.length !== 1 || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    console.error('usage: zeitgeist-gate.mjs YYYY-MM-DD');
    return 2;
  }
  const dir = path.join(REPO, runDir(date));
  const result = verdict({
    date,
    changed: changedPaths(),
    reading: readIfPresent(readingPath(date)),
    runFiles: fs.existsSync(dir) ? fs.readdirSync(dir) : [],
    discourse: readIfPresent(`${runDir(date)}/1-gather-c-processing-discourse.md`),
    verifier: readIfPresent(`${runDir(date)}/3a-verifier.md`),
  });
  console.log(JSON.stringify(result, null, 2));
  if (process.env.GITHUB_OUTPUT) {
    // One value per line; the subject is a single line by construction (a bold phrase holds no newline).
    const lines = [`outcome=${result.outcome}`, `subject=${result.subject ?? ''}`, `tally=${result.tally ?? ''}`, `reasons=${result.reasons.join('; ')}`];
    fs.appendFileSync(process.env.GITHUB_OUTPUT, lines.map((l) => l.replace(/[\r\n]+/g, ' ')).join('\n') + '\n');
  }
  return result.outcome === 'fail' ? 1 : 0;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  process.exitCode = main(process.argv.slice(2));
}
