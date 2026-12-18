import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { buildMetaPanel, parseFrontmatter, splitFrontmatter } from './frontmatter';
import { findMath, protectMath, renderMath, restoreMath } from './math';
import { CORPUS_ROOT } from './paths';
import { renderDocument } from './render';

const doc = (frontmatter: string, body = '# Title\n\nBody.\n') => `---\n${frontmatter}\n---\n${body}`;

describe('frontmatter', () => {
  it('takes the block off the body and leaves a document without one alone', () => {
    expect(splitFrontmatter(doc('title: x'))).toEqual({ yaml: 'title: x', body: '# Title\n\nBody.\n' });
    expect(splitFrontmatter('# Title\n\n---\n\nBody.')).toEqual({ yaml: null, body: '# Title\n\n---\n\nBody.' });
  });

  it('reads CRLF documents', () => {
    const fm = parseFrontmatter('---\r\ntitle: x\r\n---\r\n# T\r\n');
    expect(fm).toMatchObject({ kind: 'parsed', data: { title: 'x' }, body: '# T\r\n' });
  });

  it('returns invalid YAML as a value and still keeps the block off the body', () => {
    const fm = parseFrontmatter(doc('provenance: born in dialogue. Role: synthesis'));
    expect(fm.kind).toBe('invalid');
    expect(fm.body).toBe('# Title\n\nBody.\n');
  });

  it('sorts fields into facts, tags, notes and the never-shown', () => {
    const fm = parseFrontmatter(doc([
      'title: "A Talk"', 'source: youtube', 'url: https://example.org/v', 'video_id: abc',
      'upload_date: 2014-04-30', 'duration: 1:27:07', 'tags: [vedanta, advaita]',
      'provenance: >-', '  born in dialogue. Role: a voice', 'do-not-correct: true',
    ].join('\n')));
    if (fm.kind !== 'parsed') throw new Error(`expected parsed frontmatter, got ${fm.kind}`);
    const panel = buildMetaPanel(fm.data);
    expect(panel.facts).toEqual([
      { key: 'upload_date', label: 'Uploaded', value: '2014-04-30' },
      { key: 'duration', label: 'Duration', value: '1:27:07' },
    ]);
    expect(panel.tags).toEqual(['vedanta', 'advaita']);
    expect(panel.notes).toEqual([
      { key: 'provenance', label: 'Provenance', value: 'born in dialogue. Role: a voice' },
      { key: 'do-not-correct', label: 'Do not correct', value: 'true' },
    ]);
  });
});

describe('mathematics', () => {
  const tex = (md: string) => findMath(md).map(s => s.tex);

  it('finds inline and display formulae', () => {
    expect(findMath('the family $p_\\theta(x)$ on $\\mathcal{X}$')).toEqual([
      { tex: 'p_\\theta(x)', display: false },
      { tex: '\\mathcal{X}', display: false },
    ]);
    expect(findMath('so\n\n$$\ng_{ij} = 1\n$$\n\nand $$S \\le A/4$$')).toEqual([
      { tex: 'g_{ij} = 1', display: true },
      { tex: 'S \\le A/4', display: true },
    ]);
  });

  it('reads a number between dollars as mathematics when it is closed', () => {
    expect(tex('a $2$-dimensional manifold')).toEqual(['2']);
  });

  it('does not read prices as mathematics', () => {
    expect(tex('It costs $50 and then $100 more.')).toEqual([]);
    expect(tex('Budget: $5-$10 a day, or $1,200-$1,500 all in.')).toEqual([]);
    expect(tex('- **Risky but can save $$$$**')).toEqual([]);
    expect(tex('Antarctic evac = $$$$$)')).toEqual([]);
    expect(tex('an escaped \\$5 and another \\$6')).toEqual([]);
  });

  it('leaves code alone', () => {
    expect(tex('`$x$` and\n\n```\n$$ y $$\n```\n')).toEqual([]);
  });

  it('keeps TeX out of the markdown renderer and puts it back typeset', () => {
    const { html, hasMath } = renderDocument('The score $\\partial_i \\ell_\\theta$ has\n\n$$\n\\mathbb{E}_\\theta\\!\\big[\\, x_i \\,\\big] = 0\n$$\n', 'synthesis/x.md');
    expect(hasMath).toBe(true);
    expect(html).not.toContain('$');
    expect(html).not.toContain('<em>');
    expect(html).toContain('<div class="math-display"><span class="katex-display">');
    expect(html).toContain('<annotation encoding="application/x-tex">\\partial_i \\ell_\\theta</annotation>');
  });

  it('restores placeholders by index', () => {
    const p = protectMath('$a$ then $b$');
    expect(restoreMath(p.markdown, p.spans)).toBe(`${renderMath({ tex: 'a', display: false })} then ${renderMath({ tex: 'b', display: false })}`);
  });

  it('fails loudly on TeX it cannot typeset', () => {
    expect(() => renderMath({ tex: '\\frac{1}{', display: false })).toThrow();
  });
});

describe('renderDocument', () => {
  it('renders the body without its frontmatter and counts only the body', () => {
    const out = renderDocument(doc('type: voice\nprovenance: a b c d e f g'), 'voices/x.md');
    expect(out.html).toBe('<h1>Title</h1>\n<p>Body.</p>\n');
    expect(out.wordCount).toBe(3);
    expect(out.panel?.facts).toEqual([{ key: 'type', label: 'Type', value: 'voice' }]);
  });

  it('has no panel for a document without frontmatter', () => {
    expect(renderDocument('# T\n', 'synthesis/x.md').panel).toBeNull();
  });
});

// --- The corpus itself ---

function corpusFiles(dir: string, out: string[] = []): string[] {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) corpusFiles(full, out);
    else if (entry.name.endsWith('.md')) out.push(full);
  }
  return out;
}

describe('the corpus', () => {
  const files = corpusFiles(CORPUS_ROOT).map(file => ({
    rel: path.relative(CORPUS_ROOT, file).replace(/\\/g, '/'),
    raw: fs.readFileSync(file, 'utf-8'),
  }));

  // A block that does not parse loses its panel and, for a transcript, the
  // attribution notice that says whose words these are.
  it('has no document whose frontmatter fails to parse', () => {
    const invalid = files.flatMap(({ rel, raw }) => {
      const fm = parseFrontmatter(raw);
      return fm.kind === 'invalid' ? [`${rel}: ${fm.error}`] : [];
    });
    expect(invalid).toEqual([]);
  });

  it('has no formula KaTeX cannot typeset', () => {
    const broken = files.flatMap(({ rel, raw }) =>
      findMath(splitFrontmatter(raw).body).flatMap(span => {
        try { renderMath(span); return []; }
        catch (e) { return [`${rel}: ${span.tex.slice(0, 60)} (${e instanceof Error ? e.message : String(e)})`]; }
      }));
    expect(broken).toEqual([]);
  });

  // The delimiter rule is pinned to the documents known to hold mathematics,
  // so a change that starts reading prices or prose as formulae shows up here.
  it('finds mathematics only where the corpus has mathematics', () => {
    const withMath = files.filter(({ raw }) => findMath(splitFrontmatter(raw).body).length > 0).map(f => f.rel).sort();
    expect(withMath).toMatchSnapshot();
  });
});
