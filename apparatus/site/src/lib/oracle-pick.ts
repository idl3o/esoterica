/**
 * Which document the Receive button hands over. Pure, and free of Node
 * imports, because the homepage's client script uses it as well as the tests.
 *
 * The pool arrives already in its served order (see oracle.ts), so choosing is
 * arithmetic on an index.
 */

/** One pool entry as /oracle.json carries it: a tuple, to keep the file small. */
export type OracleEntry = readonly [
  title: string,
  subtitle: string,
  /** Corpus-relative path; also the read-tracker's key and the /read/ route. */
  path: string,
  readingTime: number,
  collection: string,
];

/** Everyone who arrives in the same window receives the same document. */
export const SLOT_MS = 3 * 60 * 1000;

/**
 * The index served to a first Receive at time `now`. The pool's order is a
 * fixed shuffle, so stepping through it one slot at a time gives every
 * document exactly one slot per cycle.
 */
export function slotIndex(now: number, poolSize: number): number {
  if (poolSize <= 0) throw new RangeError('The oracle pool is empty.');
  return Math.floor(now / SLOT_MS) % poolSize;
}

/**
 * The index for "Receive Another": at random among what this visit has not
 * yet shown and the reader has not marked as read. When that runs out the
 * read documents come back in, and when everything has been shown the visit
 * starts over, only never repeating the document on screen.
 *
 * `random` is injected (a value in [0, 1)) so the choice can be tested.
 */
export function pickAnother(
  poolSize: number,
  shown: ReadonlySet<number>,
  isRead: (index: number) => boolean,
  current: number,
  random: number,
): number {
  if (poolSize <= 0) throw new RangeError('The oracle pool is empty.');
  if (poolSize === 1) return 0;

  const all = Array.from({ length: poolSize }, (_, i) => i);
  const unseen = all.filter(i => !shown.has(i));
  const fresh = unseen.filter(i => !isRead(i));
  const candidates =
    fresh.length > 0 ? fresh
    : unseen.length > 0 ? unseen
    : all.filter(i => i !== current);

  const at = Math.min(candidates.length - 1, Math.floor(random * candidates.length));
  const choice = candidates[at];
  if (choice === undefined) throw new RangeError('No document to offer.');
  return choice;
}
