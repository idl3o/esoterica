# The reading: skeleton, budgets, format

Read at station 6 of `/zeitgeist`. The site parses the file this produces; the format rules below are a contract with `apparatus/site/src/lib/` and are pinned by `zeitgeist-parse.test.ts`, which runs the parsers over the whole archive. Do not vary the skeleton.

## Skeleton

```markdown
# ZEITGEIST — [Full Date]

*A reading of the present moment. Signal and processing integrated. Silence embedded. Scale honoured. Contemplative commentary on public events — analysis, not instruction.*

---

## SURFACE
*Events that metabolise in days.*

[3–5 items]

---

## CURRENT
*Trends that metabolise in weeks to months.*

[3–5 items]

---

## DEEP
*Phase transitions that metabolise in years.*

[2–3 items]

---

## TECTONIC
*Epoch markers. The fish too big for the net.*

[1–2 items]

---

## CORRESPONDENCE
*The same pattern at every scale.*

[2–3 paragraphs]

## STATE
*The reading.*

[2–3 paragraphs, then the paragraph that opens **THE EDGE:**]

---

Sources: [URLs, separated by " · "]

*Channel note: […]*
```

## Format rules (load-bearing)

- **SURFACE and CURRENT items are one paragraph each.** The paragraph opens with a `**bold sentence.**` and closes with its gap in italics.
- **DEEP and TECTONIC items open with a bold sentence and run to several paragraphs.** No later paragraph of the item opens in bold.
- **The bold opening is the item's title** and, slugified, its public URL under `/zeitgeist/meta/item/`. It is a full declarative sentence, written fresh, ending in a full stop inside the bold.
- **The first bold sentence under DEEP is the reading's headline** everywhere: the homepage, the feed, the commit subject.
- **CORRESPONDENCE names its pattern in a short phrase, bold, once,** at first mention. The site indexes that phrase as the reading's pattern. No other bold in that section.
- **STATE's last paragraph opens with the literal marker `**THE EDGE:**`.**
- Section headings, their italic subtitles and the `---` rules are exactly as in the skeleton.

## What each part holds

**SURFACE** — about 120 words an item. What happened; how it is being processed; then the gap between the two, in italics, two or three sentences. The gap is the diagnostic: where integration is happening and where the thermostat is active.

**CURRENT** — about 160 words an item. The same shape. Show how one signal draws different responses from different organs of the collective: markets, feeds, subcultures, the technical press.

**DEEP** — two or three paragraphs an item, under about 550 words. The signal; the silence around it; what the silence means. The silence is part of the item, not a section of its own. Show the correspondence between what the gaze reaches for and what it refuses.

**TECTONIC** — about 300 words an item. Named, pointed at, and plainly said to exceed the format. What the signal is, why it exceeds the container, and what an honest relation to it could be. No false domestication.

**CORRESPONDENCE** — the vertical axis. One pattern operating at personal, social, civilisational, ecological and cosmological scale at once. A different way of reading the items, not an analysis of them.

**STATE** — through metta-darshan and lila. Then THE EDGE: what is pressing against the inside of the moment, and what would have to change for the thermostat to be unnecessary. THE EDGE names what presses. It does not console.

**Sources** — the URLs the verifier actually read, plus digest URLs for anything used at headline level.

**Channel note** — at most 150 words. Which channels were blocked or thin and what stood in; which territories and platforms the lists covered and when they were sampled; the verifier's tally (checked / corrected / unreachable); one line naming the author's position if any item touches Anthropic or the frontier laboratories; what came from outside the week's gathering; and the pointer "Item-by-item provenance: docs/zeitgeist-runs/YYYY-MM-DD/3b-provenance.md".

## Budget

About **4,500 words**, counted to the end of STATE. The archive grew from 2,100 words in July to 8,600 on 21 September as each fidelity check deposited its working into the prose. An item that cannot be stated honestly within its budget is two items, or it is not ready.

## Prose rules

- **Two kinds of hedge.** The source's hedge belongs in the sentence: "preliminary", "an estimate", "by the ministry's count", "single source" where it changes what a reader may rely on. Our access does not: "read through a relay", "in a summary this reading could not open". Those go to `3b-provenance.md`. If an item can only be stated by relaying a relay, cut it.
- **One processing fact per item.** The attention lists are recorded in full in the discourse digest. In the reading give each item the one or two positions that say most: the list that held it, or the telling list that did not. An absence across every list is stated once, where it matters most, with the limits of the net.
- **Few quotation marks.** Only for a claim the verifier returned VERBATIM, and only where the exact words carry something a paraphrase would lose. Paraphrase is attributed after its author and carries no marks.
- **Every reader is new.** The reading is the homepage. Each item must be followable by someone who has seen no earlier reading.
- **Meaning, never mechanism.** Security, cyber and conflict items are read as signs of where the collective is. Nothing about how anything was done.
- British English.
