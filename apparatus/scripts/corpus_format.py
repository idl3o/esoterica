"""Make corpus markdown display the way it was written.

Two defects, both invisible in a text editor and wrong on every renderer
(the site, GitHub, any CommonMark reader):

1. STACKED LINES. The corpus is written as if a newline were a line break:
   `**Key**: value` runs, an epigraph and its attribution, verse. Markdown
   joins such lines into one run-on paragraph. The fix is the standard hard
   break, two trailing spaces, which changes nothing a reader of the plain
   file can see.

2. EMBEDDED METADATA. A film-slate document that preserves its source below a
   rule carries the source's YAML between two `---` lines in the body. Markdown
   reads the text above a `---` as a heading, so the whole block becomes one
   enormous H2. The fix is to hold the block in a ```yaml fence.

What is left alone, by ruling (2026-12-18):
  - documents whose frontmatter says not to correct them, and anything under
    `personal/` or `internal/`: not one byte;
  - paragraphs hard-wrapped at a column, which are prose and already display
    correctly;
  - code, tables, headings, lists, mathematics, frontmatter.

Whitespace and fence delimiters only. No wording is ever changed, and the
output is a pure function of the input: running --fix twice changes nothing.

    python apparatus/scripts/corpus_format.py            # report
    python apparatus/scripts/corpus_format.py --fix      # rewrite in place
    python apparatus/scripts/corpus_format.py --check    # exit 1 if anything to fix
"""
from __future__ import annotations

import argparse
import re
import sys
from dataclasses import dataclass, field
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[2]
CORPUS = REPO_ROOT / "corpus"

WITHHELD_DIRS = {"personal", "internal"}
DO_NOT = re.compile(r"do[\s_-]*not", re.IGNORECASE)

FENCE = re.compile(r"^\s{0,3}(`{3,}|~{3,})(.*)$")
QUOTE = re.compile(r"^\s{0,3}((?:>[ \t]?)+)")
HEADING = re.compile(r"^#{1,6}(\s|$)")
RULE = re.compile(r"^(?:-[ \t]*){3,}$|^(?:\*[ \t]*){3,}$|^(?:_[ \t]*){3,}$|^=+$|^-+$")
BULLET = re.compile(r"^[-*+][ \t]")
ORDERED = re.compile(r"^(\d+)[.)][ \t]")
LINK_DEF = re.compile(r"^\[[^\]]+\]:\s")
YAML_KEY = re.compile(r"^[A-Za-z_][\w-]*:(\s|$)")

WRAP_MIN = 60
"""Shortest line taken for one that was broken at a wrap column."""
WRAP_SLACK = 22
"""How far short of the file's wrap column a wrapped line may fall."""


@dataclass
class Result:
    text: str
    breaks: int = 0
    fenced: int = 0
    protected: bool = False
    notes: list[str] = field(default_factory=list)

    @property
    def changed(self) -> bool:
        return self.breaks > 0 or self.fenced > 0


def frontmatter_end(lines: list[str]) -> int:
    """Index of the first body line (0 when the document has no frontmatter)."""
    if not lines or lines[0].strip().lstrip("\ufeff") != "---":
        return 0
    for i in range(1, len(lines)):
        if lines[i].strip() == "---":
            return i + 1
    return 0


def is_protected(path: Path, lines: list[str]) -> bool:
    if WITHHELD_DIRS & set(path.parts):
        return True
    end = frontmatter_end(lines)
    return bool(DO_NOT.search("\n".join(lines[:end])))


def fenced_lines(lines: list[str], start: int) -> set[int]:
    """Every line that is a code-fence delimiter or lies inside a fence.

    CommonMark's rule, not a toggle: a fence closes only on a bare delimiter of
    the same character and at least the same length. A second "```python"
    inside an open fence is code, which is how an unclosed block in the corpus
    behaves on the page.
    """
    inside: set[int] = set()
    opener: str | None = None
    for k in range(start, len(lines)):
        m = FENCE.match(lines[k])
        if opener is None:
            if m:
                opener = m.group(1)
                inside.add(k)
            continue
        inside.add(k)
        if m and m.group(1)[0] == opener[0] and len(m.group(1)) >= len(opener) and not m.group(2).strip():
            opener = None
    return inside


# --- 1. embedded metadata -------------------------------------------------

def fence_embedded_yaml(lines: list[str], start: int) -> tuple[list[str], int]:
    """Hold each `---`-delimited YAML block in the body inside a yaml fence."""
    out = lines[:start]
    count = 0
    fenced = fenced_lines(lines, start)
    i = start
    while i < len(lines):
        line = lines[i]
        closing = _embedded_block_end(lines, i) if i not in fenced and line.strip() == "---" else None
        if closing is None:
            out.append(line)
            i += 1
            continue
        out.append("```yaml")
        out.extend(lines[i + 1:closing])
        out.append("```")
        count += 1
        i = closing + 1
    return out, count


def _embedded_block_end(lines: list[str], opening: int) -> int | None:
    """If a YAML block opens at `opening`, the index of its closing `---`."""
    if opening + 1 >= len(lines) or not YAML_KEY.match(lines[opening + 1]):
        return None
    for j in range(opening + 1, len(lines)):
        stripped = lines[j].strip()
        if stripped == "---":
            return j
        if not stripped or FENCE.match(lines[j]):
            return None
    return None


# --- 2. stacked lines -----------------------------------------------------

def _split_quote(line: str) -> tuple[int, str]:
    """Blockquote depth and the line's content with the markers removed."""
    m = QUOTE.match(line)
    if not m:
        return 0, line
    return m.group(1).count(">"), line[m.end():]


def _is_structural(content: str) -> bool:
    s = content.strip()
    return bool(
        not s
        or HEADING.match(s)
        or RULE.match(s)
        or s.startswith(("|", "<", "```", "~~~"))
        or LINK_DEF.match(s)
    )


def _ends_open(content: str) -> bool:
    """A line that stops mid-sentence, as a wrapped line does."""
    s = content.rstrip()
    return bool(s) and (s[-1].isalnum() or s[-1] in ",—–-(")


def _starts_continuing(content: str) -> bool:
    s = content.lstrip().lstrip("*_(\"'“‘[")
    return bool(s) and s[0].islower()


def _wrap_column(lines: list[str], start: int) -> int | None:
    """The column this document's prose is wrapped at, if it is wrapped at all."""
    lengths = [
        len(lines[k].rstrip())
        for k in range(start, len(lines) - 1)
        if len(lines[k].rstrip()) >= WRAP_MIN
        and _ends_open(lines[k])
        and lines[k + 1].strip()
        and _starts_continuing(_split_quote(lines[k + 1])[1])
    ]
    if len(lengths) < 3:
        return None
    lengths.sort()
    return lengths[(len(lengths) * 9) // 10]


def _is_wrap_join(prev: str, cur_content: str, wrap_col: int | None) -> bool:
    """True when `prev` was broken by a wrap column, not by its author."""
    length = len(prev.rstrip())
    if wrap_col is not None and wrap_col - WRAP_SLACK <= length <= wrap_col + 4:
        return True
    return length >= WRAP_MIN and _ends_open(prev) and _starts_continuing(cur_content)


def _code_block_lines(lines: list[str], start: int) -> set[int]:
    """Lines inside fences, indented code blocks and `$$` display mathematics."""
    skip = fenced_lines(lines, start)
    in_math = False
    indented = False
    for k in range(start, len(lines)):
        line = lines[k]
        if k in skip:
            continue
        if line.count("$$") % 2 == 1:
            in_math = not in_math
            skip.add(k)
            continue
        if in_math:
            skip.add(k)
            continue
        if not line.strip():
            indented = False
            continue
        after_blank = k == start or not lines[k - 1].strip()
        if after_blank:
            indented = line.startswith(("    ", "\t")) and not _in_list(lines, k, start)
        if indented:
            skip.add(k)
    return skip


def _in_list(lines: list[str], k: int, start: int) -> bool:
    """Whether the block opening at line k continues a list item above it."""
    for j in range(k - 1, start - 1, -1):
        s = lines[j]
        if not s.strip():
            continue
        body = s.lstrip()
        if BULLET.match(body) or ORDERED.match(body):
            return True
        if not s.startswith((" ", "\t")):
            return False
    return False


def _needs_break(lines: list[str], k: int, skip: set[int], wrap_col: int | None) -> bool:
    """Whether line k-1 must end in a hard break for line k to start a new line."""
    prev, cur = lines[k - 1], lines[k]
    if k in skip or (k - 1) in skip:
        return False
    if prev.endswith(("  ", "\\")) or prev.rstrip().endswith("<br>"):
        return False
    prev_depth, prev_content = _split_quote(prev)
    cur_depth, cur_content = _split_quote(cur)
    if prev_depth != cur_depth:
        return False
    if _is_structural(prev_content) or _is_structural(cur_content):
        return False
    if _opens_list_item(prev_content, cur_content):
        return False  # the renderer already starts a new block here
    if prev_content.count("`") % 2 == 1:
        return False  # a code span runs across the line end
    return not _is_wrap_join(prev, cur_content, wrap_col)


def _opens_list_item(prev_content: str, cur_content: str) -> bool:
    """Whether the renderer reads `cur` as a new list item, needing no break.

    A bullet always opens one. A numbered line does so inside a list, or when
    it is numbered 1; "2." after a plain paragraph line is just text.
    """
    body = cur_content.lstrip()
    if BULLET.match(body):
        return True
    m = ORDERED.match(body)
    if not m:
        return False
    prev = prev_content.lstrip()
    in_list = bool(BULLET.match(prev) or ORDERED.match(prev)) or prev_content.startswith((" ", "\t"))
    return in_list or m.group(1) == "1"


def add_hard_breaks(lines: list[str], start: int) -> tuple[list[str], int]:
    """Append two spaces wherever a stacked line would otherwise be joined."""
    skip = _code_block_lines(lines, start)
    wrap_col = _wrap_column(lines, start)
    out = list(lines)
    count = 0
    for k in range(max(start, 1), len(lines)):
        if k - 1 >= start and _needs_break(lines, k, skip, wrap_col):
            out[k - 1] = lines[k - 1].rstrip() + "  "
            count += 1
    return out, count


# --- driver ---------------------------------------------------------------

def format_text(text: str, path: Path = Path("document.md")) -> Result:
    """Format one document's text. Pure: same input, same output."""
    newline = "\r\n" if "\r\n" in text else "\n"
    lines = text.replace("\r\n", "\n").split("\n")
    if is_protected(path, lines):
        return Result(text=text, protected=True)
    start = frontmatter_end(lines)
    lines, fenced = fence_embedded_yaml(lines, start)
    lines, breaks = add_hard_breaks(lines, start)
    return Result(text=newline.join(lines), breaks=breaks, fenced=fenced)


def corpus_files(root: Path) -> list[Path]:
    return sorted(p for p in root.rglob("*.md") if p.is_file())


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    parser.add_argument("paths", nargs="*", type=Path, help="files or directories (default: the corpus)")
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--fix", action="store_true", help="rewrite files in place")
    mode.add_argument("--check", action="store_true", help="exit 1 if any file would change")
    parser.add_argument("--verbose", action="store_true", help="list every file that would change")
    args = parser.parse_args(argv)
    sys.stdout.reconfigure(encoding="utf-8")

    files: list[Path] = []
    for target in args.paths or [CORPUS]:
        files.extend(corpus_files(target) if target.is_dir() else [target])

    changed = protected = breaks = fenced = 0
    for path in files:
        with path.open(encoding="utf-8", newline="") as fh:
            text = fh.read()
        result = format_text(text, path)
        protected += result.protected
        if not result.changed:
            continue
        changed += 1
        breaks += result.breaks
        fenced += result.fenced
        if args.verbose:
            print(f"{result.breaks:5d} breaks {result.fenced:2d} fenced  {path.relative_to(REPO_ROOT)}")
        if args.fix:
            with path.open("w", encoding="utf-8", newline="") as fh:
                fh.write(result.text)

    verb = "fixed" if args.fix else "to fix"
    print(f"{len(files)} documents · {protected} protected · {changed} {verb} "
          f"({breaks} hard breaks, {fenced} embedded metadata blocks)")
    return 1 if args.check and changed else 0


if __name__ == "__main__":
    raise SystemExit(main())
