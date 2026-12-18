/**
 * The oracle's pool: what the Receive button may hand a visitor.
 *
 * Ruling (Sam, 2026-12-18): finished writing only. The button is the front
 * door, and the library index it used to draw from also holds the workshop:
 * film production papers, seeds still charging, routing hubs, templates,
 * working maps, and transcripts of other people's talks. Those stay in the
 * library and out of the pool.
 *
 * There is no word floor. The short pieces that survive the rules below (a
 * poem, the voices, the native-form bridges) are short on purpose.
 */

import { loadLibraryIndex, type LibraryDocument } from './content';
import type { OracleEntry } from './oracle-pick';
import { isThirdParty } from './publish';

/** Collections that are material for the work, not the work. */
const WORKSHOP_DIRS = new Set([
  'film-slate',        // dossiers, scripts and blurbs for the films
  'seeds',             // planted questions; their grown forms are in synthesis/
  'threads',           // hub notes that route to other documents
  'audio-transcripts', // transcripts and digests of generated audio
  'negative-space',    // maps of what the corpus lacks
]);

/** Single working documents inside otherwise finished collections. */
const WORKSHOP_FILES = new Set([
  'garden/COMPOST-MANIFEST.md',
  'journey/synchronicity-log.md',
]);

function corpusPath(doc: LibraryDocument): string {
  return doc.readPath.replace(/^\/read\//, '');
}

export function isFinishedWriting(doc: LibraryDocument): boolean {
  const path = corpusPath(doc);
  if (WORKSHOP_DIRS.has(doc.sourceDir) || WORKSHOP_FILES.has(path)) return false;
  if (/(^|\/)templates\/|\.template\.md$/.test(path)) return false;
  return !isThirdParty(path);
}

/** FNV-1a over a path: a fixed, clock-free stand-in for a shuffle key. */
function hash(text: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

/**
 * The pool in served order: shuffled by a hash of each path, so the order is
 * the same on every build, unrelated to title or collection, and mostly
 * undisturbed when a document is added.
 */
export function buildOraclePool(docs: readonly LibraryDocument[] = loadLibraryIndex()): OracleEntry[] {
  return docs
    .filter(isFinishedWriting)
    .map(doc => ({ doc, path: corpusPath(doc) }))
    .sort((a, b) => hash(a.path) - hash(b.path) || a.path.localeCompare(b.path))
    .map(({ doc, path }): OracleEntry => [doc.title, doc.subtitle, path, doc.readingTime, doc.source]);
}
