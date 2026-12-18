/**
 * Make loosely written frontmatter valid YAML without changing a word of it.
 *
 * The corpus writes provenance as free prose straight after the key:
 *
 *     provenance: born in dialogue 2026-07-02. Role: SYNTHESIS WITH TEETH ...
 *
 * A colon-space inside an unquoted value is a nested mapping to YAML, so the
 * block fails to parse: GitHub shows an error box in place of the metadata
 * table, and the site cannot read the document's attribution. Each value that
 * breaks is moved into a folded block scalar (`key: >-`), which takes any
 * prose verbatim. Values that already parse are not touched, and neither is
 * anything outside the frontmatter.
 *
 *     node scripts/repair-frontmatter.mjs           # report
 *     node scripts/repair-frontmatter.mjs --fix     # rewrite in place
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';

const siteDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const corpus = path.resolve(siteDir, '..', '..', 'corpus');
const fix = process.argv.includes('--fix');

const BLOCK = /^(\uFEFF?---[ \t]*\r?\n)([\s\S]*?)(\r?\n---[ \t]*(?:\r?\n|$))/;
const KEY = /^([A-Za-z_][\w-]*):(?:[ \t]+|$)(.*)$/;

function walk(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else if (entry.name.endsWith('.md')) out.push(full);
  }
  return out.sort();
}

function parses(yaml) {
  try {
    const value = YAML.parse(yaml);
    return value !== null && typeof value === 'object' && !Array.isArray(value);
  } catch {
    return false;
  }
}

/** Split a block into top-level entries: a key line and the lines under it. */
function entries(lines) {
  const out = [];
  for (const line of lines) {
    if (KEY.test(line) || out.length === 0) out.push([line]);
    else out[out.length - 1].push(line);
  }
  return out;
}

const collapse = s => s.replace(/\s+/g, ' ').trim();

/** Rewrite one entry as a folded block scalar holding the same words. */
function fold(entry) {
  const m = KEY.exec(entry[0]);
  if (!m) throw new Error(`not a key line: ${entry[0]}`);
  let pieces = [m[2], ...entry.slice(1)].map(s => s.trim()).filter(Boolean);
  // A value someone tried to quote, with quotation marks inside it: the outer
  // pair was YAML syntax, never part of the text.
  if (pieces.length === 1 && /^".*"$/.test(pieces[0])) pieces = [pieces[0].slice(1, -1)];
  const folded = [`${m[1]}: >-`, ...pieces.map(p => `  ${p}`)];
  const back = YAML.parse(folded.join('\n'))[m[1]];
  if (collapse(back) !== collapse(pieces.join(' '))) {
    throw new Error(`folding "${m[1]}" would change its text`);
  }
  return folded;
}

function repair(yaml, newline) {
  const out = [];
  let folded = 0;
  for (const entry of entries(yaml.split(/\r?\n/))) {
    if (parses(entry.join('\n'))) {
      out.push(...entry);
    } else {
      out.push(...fold(entry));
      folded++;
    }
  }
  const repaired = out.join(newline);
  if (!parses(repaired)) throw new Error('block still does not parse after folding');
  return { repaired, folded };
}

let invalid = 0;
let foldedTotal = 0;
for (const file of walk(corpus)) {
  const raw = fs.readFileSync(file, 'utf-8');
  const m = BLOCK.exec(raw);
  if (!m || parses(m[2])) continue;
  invalid++;
  const rel = path.relative(corpus, file).replace(/\\/g, '/');
  const newline = m[1].endsWith('\r\n') ? '\r\n' : '\n';
  const { repaired, folded } = repair(m[2], newline);
  foldedTotal += folded;
  console.log(`${fix ? 'fixed' : 'invalid'}  ${rel}  (${folded} value${folded === 1 ? '' : 's'} folded)`);
  if (fix) fs.writeFileSync(file, m[1] + repaired + m[3] + raw.slice(m[0].length), 'utf-8');
}

console.log(`${invalid} document${invalid === 1 ? '' : 's'} with invalid frontmatter${fix ? ', repaired' : ''} (${foldedTotal} values folded)`);
