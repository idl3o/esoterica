/**
 * Frontmatter: the YAML block a corpus document may open with.
 *
 * Until this module the read page handed the whole file to `marked`, which
 * drew the block as a rule followed by one enormous heading of raw YAML. The
 * block is metadata for the library's keepers and tools, so it is parsed here,
 * once, taken off the body, and shown as a small panel instead.
 *
 * The corpus writes frontmatter loosely: long prose values, editorial
 * instructions, keys nobody declared in advance. The schema therefore names
 * only the fields the site acts on and lets the rest through as notes.
 */

import YAML from 'yaml';
import { z } from 'zod';

const FRONTMATTER = /^\uFEFF?---[ \t]*\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/;

/** A scalar as YAML may hand it over; the panel only ever shows text. */
const text = z.union([z.string(), z.number(), z.boolean()]).transform(v => String(v));

const schema = z.looseObject({
  title: text.optional(),
  date: text.optional(),
  type: text.optional(),
  status: text.optional(),
  register: text.optional(),
  tradition: text.optional(),
  topic: text.optional(),
  language: text.optional(),
  duration: text.nullish(),
  upload_date: text.nullish(),
  source: text.optional(),
  url: text.optional(),
  channel: text.optional(),
  tags: z.array(text).optional(),
});

export type Frontmatter = z.infer<typeof schema>;

export type FrontmatterResult =
  | { kind: 'none'; body: string }
  | { kind: 'parsed'; data: Frontmatter; body: string }
  | { kind: 'invalid'; error: string; body: string };

/** Split a document into its raw YAML block (if any) and its body. */
export function splitFrontmatter(raw: string): { yaml: string | null; body: string } {
  const m = FRONTMATTER.exec(raw);
  if (!m) return { yaml: null, body: raw };
  return { yaml: m[1], body: raw.slice(m[0].length) };
}

/**
 * Parse a document's frontmatter. The body comes back without the block in
 * every case, so a block that fails to parse is still kept off the page; the
 * failure is returned as a value and gated by the corpus lint, never guessed
 * around.
 */
export function parseFrontmatter(raw: string): FrontmatterResult {
  const { yaml, body } = splitFrontmatter(raw);
  if (yaml === null) return { kind: 'none', body };

  let loaded: unknown;
  try {
    loaded = YAML.parse(yaml);
  } catch (e) {
    return { kind: 'invalid', error: firstLine(e instanceof Error ? e.message : String(e)), body };
  }
  const parsed = schema.safeParse(loaded);
  if (!parsed.success) {
    return { kind: 'invalid', error: firstLine(z.prettifyError(parsed.error)), body };
  }
  return { kind: 'parsed', data: parsed.data, body };
}

function firstLine(message: string): string {
  return message.split('\n', 1)[0] ?? message;
}

// --- The panel ---

export interface PanelField {
  key: string;
  label: string;
  value: string;
}

export interface MetaPanel {
  /** Shown outright: what a reader would want before starting. */
  facts: PanelField[];
  tags: string[];
  /** Behind a disclosure: provenance and notes written for future editors. */
  notes: PanelField[];
}

const FACTS: readonly [key: string, label: string][] = [
  ['date', 'Date'],
  ['upload_date', 'Uploaded'],
  ['duration', 'Duration'],
  ['type', 'Type'],
  ['status', 'Status'],
  ['register', 'Register'],
  ['tradition', 'Tradition'],
  ['topic', 'Topic'],
  ['language', 'Language'],
];

/**
 * Never shown. The title is the page's own heading; the rest is transcript
 * plumbing that the attribution notice already turns into prose.
 */
const HIDDEN = new Set([
  'title', 'tags', 'source', 'url', 'channel', 'video_id', 'slug',
  'transcript_type', 'source_file', 'source_files', 'extracted',
]);

function label(key: string): string {
  const words = key.replace(/[_-]+/g, ' ').trim().toLowerCase();
  return words.charAt(0).toUpperCase() + words.slice(1);
}

function display(value: unknown): string {
  if (value === null || value === undefined) return '';
  if (Array.isArray(value)) return value.map(display).filter(Boolean).join(' · ');
  if (typeof value === 'object') {
    return Object.entries(value)
      .map(([k, v]) => `${k}: ${display(v)}`).join(' · ');
  }
  return String(value).trim();
}

/** Sort parsed frontmatter into what the page shows and what it tucks away. */
export function buildMetaPanel(data: Frontmatter): MetaPanel {
  const record: Record<string, unknown> = data;
  const factKeys = new Set(FACTS.map(([key]) => key));

  const facts = FACTS
    .map(([key, name]) => ({ key, label: name, value: display(record[key]) }))
    .filter(f => f.value !== '');

  const notes = Object.keys(record)
    .filter(key => !factKeys.has(key) && !HIDDEN.has(key))
    .map(key => ({ key, label: label(key), value: display(record[key]) }))
    .filter(f => f.value !== '');

  return { facts, tags: data.tags ?? [], notes };
}

export function isEmptyPanel(panel: MetaPanel): boolean {
  return panel.facts.length === 0 && panel.tags.length === 0 && panel.notes.length === 0;
}
