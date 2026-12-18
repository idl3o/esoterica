import { describe, expect, it } from 'vitest';
import { loadLibraryIndex, type LibraryDocument } from './content';
import { buildOraclePool, isFinishedWriting } from './oracle';
import { SLOT_MS, pickAnother, slotIndex } from './oracle-pick';

const doc = (readPath: string, sourceDir = readPath.split('/')[2] ?? ''): LibraryDocument => ({
  title: readPath, subtitle: '', category: '', wordCount: 1000, readingTime: 4,
  readPath, source: sourceDir, sourceDir,
});

describe('slotIndex', () => {
  it('gives every document exactly one slot per cycle', () => {
    const n = 871;
    const served = new Set(Array.from({ length: n }, (_, slot) => slotIndex(slot * SLOT_MS, n)));
    expect(served.size).toBe(n);
  });

  it('holds for the whole window and moves on at its edge', () => {
    expect(slotIndex(5 * SLOT_MS, 10)).toBe(5);
    expect(slotIndex(6 * SLOT_MS - 1, 10)).toBe(5);
    expect(slotIndex(6 * SLOT_MS, 10)).toBe(6);
  });

  it('refuses an empty pool', () => {
    expect(() => slotIndex(0, 0)).toThrow(RangeError);
  });
});

describe('pickAnother', () => {
  const none = () => false;

  it('never repeats within a visit until the pool is exhausted', () => {
    const shown = new Set<number>([0]);
    let current = 0;
    for (let step = 1; step < 6; step++) {
      current = pickAnother(6, shown, none, current, 0.5);
      expect(shown.has(current)).toBe(false);
      shown.add(current);
    }
    expect(shown.size).toBe(6);
  });

  it('prefers what the reader has not marked as read', () => {
    const isRead = (i: number) => i !== 3;
    for (const r of [0, 0.3, 0.7, 0.999]) {
      expect(pickAnother(5, new Set([0]), isRead, 0, r)).toBe(3);
    }
  });

  it('falls back to read documents, then starts over without repeating the current one', () => {
    expect(pickAnother(3, new Set([0]), () => true, 0, 0)).toBe(1);
    const all = new Set([0, 1, 2]);
    for (const r of [0, 0.5, 0.999]) expect(pickAnother(3, all, none, 2, r)).not.toBe(2);
  });

  it('copes with a pool of one', () => {
    expect(pickAnother(1, new Set([0]), none, 0, 0.9)).toBe(0);
  });
});

describe('the pool', () => {
  it('keeps the workshop out', () => {
    expect(isFinishedWriting(doc('/read/synthesis/cosmology/the-remainder.md'))).toBe(true);
    expect(isFinishedWriting(doc('/read/voices/the-plain.md'))).toBe(true);
    for (const path of [
      '/read/film-slate/wave-1/01-x.md',
      '/read/seeds/a-seed.md',
      '/read/threads/a-hub.md',
      '/read/audio-transcripts/digests/x.md',
      '/read/negative-space/AXES.md',
      '/read/protocols/surface-memory/templates/daily-note.template.md',
      '/read/journey/synchronicity-log.md',
    ]) expect(isFinishedWriting(doc(path)), path).toBe(false);
  });

  it('is in the same order however the index arrives', () => {
    const docs = ['/read/synthesis/a.md', '/read/synthesis/b.md', '/read/traditions/c.md', '/read/voices/d.md'].map(p => doc(p));
    expect(buildOraclePool([...docs].reverse())).toEqual(buildOraclePool(docs));
  });

  it('holds no third-party transcript and no duplicate, from the real library', () => {
    const pool = buildOraclePool();
    const paths = pool.map(entry => entry[2]);
    expect(new Set(paths).size).toBe(paths.length);
    expect(paths.filter(p => /^(film-slate|seeds|threads|audio-transcripts|negative-space)\//.test(p))).toEqual([]);
    // Most of extractions/ is other people's talks; only the library's own harvests may pass.
    expect(paths.filter(p => p.startsWith('extractions/')).length).toBeLessThan(5);
    expect(pool.length).toBeGreaterThan(500);
    expect(pool.length).toBeLessThan(loadLibraryIndex().length);
  });
});
