/**
 * The one path from a corpus document's source to the HTML of its page.
 *
 * Order matters and is fixed here so the read page and the bridge page cannot
 * drift apart: frontmatter comes off, formulae are lifted out, wiki-links are
 * expanded, `marked` renders, relative links are rewritten to their routes,
 * and the formulae go back in typeset.
 */

import { marked } from 'marked';
import { rewriteDocLinks } from './content';
import { buildMetaPanel, isEmptyPanel, parseFrontmatter, type MetaPanel } from './frontmatter';
import { protectMath, restoreMath } from './math';
import { expandWikiLinks } from './wikilinks';

export interface RenderedDocument {
  html: string;
  /** The markdown with its frontmatter removed. */
  body: string;
  /** Null when the document carries no frontmatter worth showing. */
  panel: MetaPanel | null;
  hasMath: boolean;
  wordCount: number;
}

function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/** Frontmatter prose as inline HTML: escaped, with its `[[wiki-links]]` live. */
export function renderNote(value: string): string {
  return expandWikiLinks(escapeHtml(value));
}

/** Render a corpus document. `contentPath` is corpus-relative ("synthesis/x.md"). */
export function renderDocument(raw: string, contentPath: string): RenderedDocument {
  const fm = parseFrontmatter(raw);
  const math = protectMath(fm.body);
  const rendered = marked.parse(expandWikiLinks(math.markdown)) as string;
  const html = restoreMath(rewriteDocLinks(rendered, contentPath), math.spans);

  const panel = fm.kind === 'parsed' ? buildMetaPanel(fm.data) : null;

  return {
    html,
    body: fm.body,
    panel: panel && !isEmptyPanel(panel) ? panel : null,
    hasMath: math.spans.length > 0,
    wordCount: fm.body.split(/\s+/).filter(Boolean).length,
  };
}
