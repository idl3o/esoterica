import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
// The gate is plain JS so the workflow can run it before any install. It is the
// only thing between an unattended reading and the homepage, so its verdicts are
// pinned here: against every run the archive holds, and against each way a run
// has actually gone wrong.
import {
  MIN_DISCOURSE_URLS,
  MIN_VERIFIER_LINES,
  RUN_FILES,
  commitSubject,
  headline,
  readingPath,
  runDir,
  strayPaths,
  verdict,
  verifierTally,
} from '../../../scripts/zeitgeist-gate.mjs';
import { corpusPath } from './paths';

const REPO = path.resolve(corpusPath(), '..');
const REGISTRY = 'apparatus/site/src/data/zeitgeist-threads.json';
const DATE = '2026-11-28';

const reading = '# ZEITGEIST\n\n## SURFACE\n*Days.*\n\n**A surface item.** Body.\n\n---\n\n## DEEP\n*Years.*\n\n**The deep headline.** Body.\n\nMore.\n';
const verifierOf = (lines: readonly string[]): string => lines.map((l, i) => `${String(i + 1)}. ${l}`).join('\n');
const healthyVerifier = verifierOf(Array.from({ length: 20 }, () => 'VERBATIM — the ministry — https://example.org/a'));
const healthyDiscourse = Array.from({ length: MIN_DISCOURSE_URLS }, (_, i) => `- item (source: https://example.org/${String(i)})`).join('\n');
const healthy = {
  date: DATE,
  changed: [readingPath(DATE), REGISTRY, `${runDir(DATE)}/3a-verifier.md`],
  reading,
  runFiles: [...RUN_FILES],
  discourse: healthyDiscourse,
  verifier: healthyVerifier,
};

describe('zeitgeist-gate verdicts', () => {
  it('publishes a healthy run, with the commit subject every reading has used', () => {
    expect(verdict(healthy)).toEqual({
      outcome: 'publish',
      reasons: [],
      subject: 'feat(zeitgeist): 28 Nov 2026 reading: The deep headline',
      tally: '20 checked / 20 confirmed / 0 unreachable',
    });
  });

  it('fails, pushing nothing, when the run wrote outside its three paths', () => {
    const v = verdict({ ...healthy, changed: [...healthy.changed, '.github/workflows/zeitgeist.yml', 'docs/zeitgeist-runs/2026-11-24/3a-verifier.md'] });
    expect(v.outcome).toBe('fail');
    expect(v.reasons[0]).toContain('.github/workflows/zeitgeist.yml');
    expect(v.reasons[0]).toContain('docs/zeitgeist-runs/2026-11-24/3a-verifier.md');
  });

  it('fails when there is no reading, or none the site can take a headline from', () => {
    expect(verdict({ ...healthy, reading: undefined }).outcome).toBe('fail');
    expect(verdict({ ...healthy, reading: '# ZEITGEIST\n\n## SURFACE\n\n**Only a surface item.** Body.\n' }).outcome).toBe('fail');
  });

  it('gates the blind run of 21 Sep 2026: no lists, nothing verified', () => {
    const v = verdict({
      ...healthy,
      discourse: 'Every endpoint returned 403.',
      verifier: verifierOf(Array.from({ length: 38 }, () => 'UNREACHABLE — https://example.org/a')),
    });
    expect(v.outcome).toBe('gate');
    expect(v.reasons).toHaveLength(3);
    expect(v.subject).toBeDefined();
  });

  it('gates when more than half the verifier lines are unreachable, and not at exactly half', () => {
    const lines = (unreachable: number): string =>
      verifierOf(Array.from({ length: 20 }, (_, i) => (i < unreachable ? 'UNREACHABLE — https://example.org/a' : 'CLOSE (actual wording: "x") — https://example.org/a')));
    expect(verdict({ ...healthy, verifier: lines(10) }).outcome).toBe('publish');
    expect(verdict({ ...healthy, verifier: lines(11) }).outcome).toBe('gate');
  });

  it('gates a thin verifier and a missing audit file', () => {
    const thin = verifierOf(Array.from({ length: MIN_VERIFIER_LINES - 1 }, () => 'VERBATIM — https://example.org/a'));
    expect(verdict({ ...healthy, verifier: thin }).outcome).toBe('gate');
    expect(verdict({ ...healthy, runFiles: RUN_FILES.filter(f => f !== '3b-provenance.md') }).reasons[0]).toContain('3b-provenance.md');
    expect(verdict({ ...healthy, runFiles: [], discourse: undefined, verifier: undefined }).outcome).toBe('gate');
  });

  it('counts a line reached through a mirror as checked, not unreachable', () => {
    const t = verifierTally(verifierOf(['UNREACHABLE at source; VERBATIM via the syndication', 'UNREACHABLE', '(a) NOT FOUND for the phrase']));
    expect(t).toEqual({ checked: 3, confirmed: 1, unreachable: 1 });
  });

  it('permits exactly the reading, the registry and the run directory', () => {
    expect(strayPaths([readingPath(DATE), REGISTRY, `${runDir(DATE)}/x.md`], DATE)).toEqual([]);
    expect(strayPaths([readingPath('2026-11-24'), `${runDir(DATE)}-evil/x.md`, 'README.md'], DATE)).toHaveLength(3);
  });

  it('formats the subject for a single-digit month and day', () => {
    expect(commitSubject('2026-03-02', 'X')).toBe('feat(zeitgeist): 02 Mar 2026 reading: X');
  });
});

describe('zeitgeist-gate over the archive', () => {
  const runs = fs
    .readdirSync(path.join(REPO, 'docs', 'zeitgeist-runs'))
    .filter(d => /^\d{4}-\d{2}-\d{2}$/.test(d))
    // 3b-provenance.md joined the audit trail on 28 Sep 2026; the one earlier run predates it.
    .filter(d => d >= '2026-09-28');
  const read = (rel: string): string => fs.readFileSync(path.join(REPO, rel), 'utf-8');

  it.each(runs)('%s: a reading published by hand passes the gate', date => {
    const md = read(readingPath(date));
    const v = verdict({
      date,
      changed: [readingPath(date)],
      reading: md,
      runFiles: fs.readdirSync(path.join(REPO, runDir(date))),
      discourse: read(`${runDir(date)}/1-gather-c-processing-discourse.md`),
      verifier: read(`${runDir(date)}/3a-verifier.md`),
    });
    expect(v.reasons).toEqual([]);
    expect(v.outcome).toBe('publish');
    expect(headline(md)).toBeDefined();
  });
});
