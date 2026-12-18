/**
 * Mathematics: `$…$` and `$$…$$` typeset with KaTeX at build time.
 *
 * `marked` does not know TeX. Left to it, a formula loses its backslashes
 * (`\,` becomes `,`), has its subscripts read as emphasis, and reaches the
 * page as raw dollar signs. So each formula is lifted out of the markdown
 * before `marked` runs, a private-use placeholder holds its place, and the
 * typeset HTML is put back once the rest of the page has been rendered.
 *
 * The delimiters follow the pandoc rule, which is what keeps prices from being
 * read as formulae: an opening `$` has a non-space character on its right; a
 * closing `$` has a non-space character on its left and no digit on its right.
 * A run of dollar signs with nothing between them ("$$$$") is not mathematics.
 */

import katex from 'katex';

export interface MathSpan {
  tex: string;
  display: boolean;
}

export interface Protected {
  markdown: string;
  spans: MathSpan[];
}

const OPEN = '\uE000';
const CLOSE = '\uE001';

const CODE = /(```[\s\S]*?```|~~~[\s\S]*?~~~|`[^`\n]*`)/g;

// Display first, so that `$$` is never read as two inline delimiters.
// Display: `$$ … $$`, across lines, with something other than `$` inside.
// Inline: one line, the pandoc rule, and not an escaped `\$`.
const MATH = new RegExp(
  [
    String.raw`(?<![\\$])\$\$(?!\$)([^$]*?[^$\s][^$]*?)\$\$(?!\$)`,
    String.raw`(?<![\\$\w])\$(?![\s$])((?:\\.|[^$\\\n])*?(?:\\.|[^$\\\s]))\$(?![\d$])`,
  ].join('|'),
  'g',
);

/** Whether a document contains anything the rules above read as mathematics. */
export function findMath(markdown: string): MathSpan[] {
  return protectMath(markdown).spans;
}

/** Replace every formula outside code with a placeholder `marked` passes through. */
export function protectMath(markdown: string): Protected {
  const spans: MathSpan[] = [];
  const out = markdown.split(CODE).map((part, i) => {
    if (i % 2 === 1) return part;
    return part.replace(MATH, (_m, display: string | undefined, inline: string | undefined) => {
      const isDisplay = display !== undefined;
      const tex = (display ?? inline ?? '').trim();
      spans.push({ tex, display: isDisplay });
      const token = `${OPEN}${spans.length - 1}${CLOSE}`;
      // A displayed formula is a block of its own, wherever the source put it.
      return isDisplay ? `\n\n${token}\n\n` : token;
    });
  }).join('');
  return { markdown: out, spans };
}

/**
 * Typeset one formula. KaTeX throws on TeX it cannot parse, and that is left
 * to fail the build: a formula silently shown as source is the defect this
 * module exists to remove.
 */
export function renderMath(span: MathSpan): string {
  return katex.renderToString(span.tex, {
    displayMode: span.display,
    throwOnError: true,
    output: 'htmlAndMathml',
  });
}

/** Put the typeset formulae back where their placeholders stand. */
export function restoreMath(html: string, spans: MathSpan[]): string {
  if (spans.length === 0) return html;
  const token = `${OPEN}(\\d+)${CLOSE}`;
  return html
    .replace(new RegExp(`<p>\\s*${token}\\s*</p>`, 'g'), (_m, i: string) => block(spans[Number(i)]))
    .replace(new RegExp(token, 'g'), (_m, i: string) => renderMath(spans[Number(i)]));
}

function block(span: MathSpan): string {
  return span.display ? `<div class="math-display">${renderMath(span)}</div>` : `<p>${renderMath(span)}</p>`;
}
