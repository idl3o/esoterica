"""Tests for corpus_format.py.  Run:  python -m pytest apparatus/scripts/test_corpus_format.py"""
from __future__ import annotations

import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

import corpus_format as cf  # noqa: E402

LONG = "This line of prose is long enough to have been broken at a wrap column and it carries"


def fmt(text: str, path: str = "synthesis/x.md") -> str:
    return cf.format_text(text, Path(path)).text


def test_stacked_key_lines_get_hard_breaks():
    src = "**Date**: 4 June\n**Status**: live\n**Type**: seed\n\nNext paragraph.\n"
    assert fmt(src) == "**Date**: 4 June  \n**Status**: live  \n**Type**: seed\n\nNext paragraph.\n"


def test_epigraph_and_attribution_inside_a_blockquote():
    src = '> "All that we are is the result of what we have thought."\n> — the Dhammapada\n'
    assert fmt(src) == '> "All that we are is the result of what we have thought."  \n> — the Dhammapada\n'


def test_verse_gets_breaks_and_the_last_line_of_a_stanza_does_not():
    assert fmt("I am not IN a density\nI AM density itself\n\nNext.\n") == (
        "I am not IN a density  \nI AM density itself\n\nNext.\n")


def test_wrapped_prose_is_left_alone():
    src = f"{LONG}\non into the next line, and the next line then {LONG.lower()}\nto its end.\n"
    assert fmt(src) == src


def test_a_wrapped_document_keeps_lines_that_end_a_sentence_at_the_column():
    para = "\n".join([
        "The corpus weighed this in newtons, which is a strange thing to do with a residue and",
        "it did so three times before anyone asked what the unit was supposed to be measuring",
        "in the first place. The answer, when it came, was a pressure and not a weight at all.",
        "The next sentence opens a line, as sentences in wrapped prose sometimes must, and it",
        "ends here.",
    ])
    assert fmt(para + "\n") == para + "\n"


def test_structure_is_never_given_a_break():
    src = "\n".join([
        "# Heading", "Text under a heading", "", "| a | b |", "|---|---|", "| 1 | 2 |", "",
        "- one", "- two", "", "1. first", "2. second", "", "Setext", "===", "",
        "```", "line one", "line two", "```", "", "$$", "a = b", "+ c", "$$", "",
    ])
    assert fmt(src) == src


def test_an_unclosed_fence_reopened_with_an_info_string_stays_code():
    src = "```python\na = 1\nb = 2\n```python\nc = 3\nd = 4\n```\n"
    assert fmt(src) == src


def test_existing_breaks_are_kept_and_the_fix_is_idempotent():
    src = "one  \ntwo\\\nthree\nfour\n"
    once = fmt(src)
    assert once == "one  \ntwo\\\nthree  \nfour\n"
    assert fmt(once) == once


def test_embedded_metadata_block_is_fenced():
    src = "*Source synthesis preserved below.*\n\n---\nprovenance: born in dialogue\ntitle: \"T\"\n---\n\n# T\n"
    out = fmt(src)
    assert out == "*Source synthesis preserved below.*\n\n```yaml\nprovenance: born in dialogue\ntitle: \"T\"\n```\n\n# T\n"
    assert fmt(out) == out


def test_frontmatter_and_ordinary_rules_are_not_fenced():
    src = "---\ntitle: x\ntags: [a]\n---\n\n# T\n\n---\n\nText.\n\n---\n"
    assert fmt(src) == src


def test_protected_documents_are_returned_byte_for_byte():
    body = "**A**: 1\n**B**: 2\n"
    flagged = "---\nprovenance: Do NOT correct toward house style.\n---\n" + body
    assert cf.format_text(flagged, Path("voices/x.md")).protected
    assert fmt(flagged, "voices/x.md") == flagged
    assert fmt(body, "synthesis/personal/x.md") == body
    assert fmt(body, "misc/internal/x.md") == body


def test_crlf_documents_stay_crlf():
    assert fmt("**A**: 1\r\n**B**: 2\r\n") == "**A**: 1  \r\n**B**: 2\r\n"


def test_the_corpus_is_already_formatted():
    """The gate: a document added with stacked lines fails here until --fix is run."""
    pending = [
        str(p.relative_to(cf.REPO_ROOT))
        for p in cf.corpus_files(cf.CORPUS)
        if cf.format_text(p.read_bytes().decode("utf-8"), p).changed
    ]
    assert pending == []
