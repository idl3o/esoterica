---
description: Produce a complete zeitgeist reading and save to the archive
---

# /zeitgeist — Produce and Archive a Reading

One dated reading of the present: what is happening and how it is being processed, in the same breath, organised by temporal scale. It is the homepage of esoterica.vercel.app the minute it reaches `main`.

Rebuilt 29 Nov 2026 from the command that had accreted since July. Every station below was paid for by a published or nearly published fault; the record of which fault is in `docs/zeitgeist-pipeline.md` ("Why each station exists"). They are decisions, not accidents: do not skip one to save time.

This file is the method. Its parts live beside it and each is read at the station that uses it:

| File | What it holds | Changes when |
|---|---|---|
| `.claude/zeitgeist/gather-brief.md` | the gather agents' contract, given verbatim | the register or fidelity rules change |
| `.claude/zeitgeist/channels.md` | the four agents' channel lists and endpoint status | a channel dies or is replaced |
| `.claude/zeitgeist/verify-brief.md` | the verifier's contract, given verbatim | the gate's reading of its report changes |
| `.claude/zeitgeist/template.md` | the reading's skeleton, budgets and format rules | the site's parser changes |
| `.claude/zeitgeist/editorial.md` | the editorial checklist and the provenance file | a new fault is found in a reading |

## What a run writes

Three places, and only these. Unattended, a change anywhere else discards the run.

1. The reading: `corpus/synthesis/zeitgeist/zeitgeist-YYYY-MM-DD.md`. The site discovers readings by filename; there is no index to rebuild.
2. The thread registry: `apparatus/site/src/data/zeitgeist-threads.json`.
3. The run directory `docs/zeitgeist-runs/YYYY-MM-DD/`, the audit trail. Seven files:

| File | Written by | Rule |
|---|---|---|
| `1-gather-a-world-material.md` | gather agent A | byte-exact as returned |
| `1-gather-b-world-frontier.md` | gather agent B | byte-exact |
| `1-gather-c-processing-discourse.md` | gather agent C | byte-exact |
| `1-gather-d-processing-culture.md` | gather agent D | byte-exact |
| `2-claims.md` | the writer | the numbered sheet sent to the verifier |
| `3a-verifier.md` | the verifier | byte-exact |
| `3b-provenance.md` | the writer | item-by-item access limits and corrections |

The file names are identifiers the gate script checks (`apparatus/scripts/zeitgeist-gate.mjs`, `RUN_FILES`); their numbers are historical and no longer track the stations. Nothing in a run directory is edited after it is written. If an agent returns its text but wrote no file, write the file yourself from what it returned, unedited.

## Two rules that hold at every station

**The main turn never touches the raw feed.** It does not search and it does not fetch. Agents meet the web in their own contexts and return neutral digests; the writer reads only those. A week of conflict and breach headlines held in one context and narrated in one long generation trips the cyber-content classifier and kills the run; an isolated agent that is blocked costs one channel. If a channel comes back empty, note the gap and proceed. Never pull the signal into the main context to compensate.

**Meaning, never mechanism.** The reading covers whatever is happening, including security, conflict and crime, at the level of what occurred and what it shows about the collective. No method, tool, technique or capability detail, at any station, in any file. This is the correct register for a zeitgeist and also what keeps the generation clean.

## Modes

The writer's work is identical in every mode up to the last station. Only the hand-off differs.

| Mode | Invoked by | Hand-off |
|---|---|---|
| **Unattended** | the `zeitgeist` workflow (`.github/workflows/zeitgeist.yml`, via `.github/zeitgeist-prompt.md`) | none. Write the three places, then the report as the final message. No `git` write, no `gh`, no test run, no install. |
| **Attended** | `/zeitgeist` in a session | run the site tests, commit to `main`, push |
| **Gated** | `/zeitgeist gated` | run the site tests, push a branch, open a pull request |

Unattended is the primary case and the others are variants of it. Unattended, every agent runs in the **foreground** and no turn ends before the report: whatever the last message of the run is becomes the commit body.

## The stations

### 1. Continuity

- Fix the date: the one the workflow supplied, or `date -u +%Y-%m-%d`. Use it throughout, even if the clock passes midnight, and give it to every agent: their sense of "now" is their training cutoff.
- Read the most recent reading in `corpus/synthesis/zeitgeist/`: its DEEP headlines, its correspondence, its EDGE.
- Read the open threads: `node apparatus/scripts/zeitgeist-slugs.mjs --threads`. Know which are open and at what scale each last sat.
- Create the run directory.

A reading is one entry in a running record and also someone's first. Carry a thread forward by name when the week advances it; do not re-run an item without new evidence. The registry carries the longitudinal record, so the prose need not: at most one backward reference per item, never as its opening.

### 2. Gather

Launch **four gather agents in parallel** (`subagent_type: general-purpose`), foreground, and wait. Each gets, in this order: the full text of `gather-brief.md` verbatim with the date filled in; its own section of `channels.md` verbatim; and the path of its one file in the run directory.

If a lead story comes back thin, send one further agent under the same brief for that story alone; its file is `1-gather-e-followup.md`. Do not look it up yourself.

When a channel has returned blocked or empty two readings running it is dead, not unlucky: follow the replacement procedure at the foot of `channels.md`. Attended, do it now. Unattended, say so in the report and leave the list alone.

### 3. Pattern

With the digests in front of you, and only the digests, organise by scale and not by domain:

- **Surface**: events that metabolise in days.
- **Current**: trends that metabolise over weeks to months.
- **Deep**: phase transitions that metabolise over years.
- **Tectonic**: epoch markers that exceed a reading's capacity to contain.

For each candidate item read both the signal and its processing. Is the collective metabolising it, through which organs? Is it refusing it, and what is the silence? What does the gap between event and processing show? Place each against its thread: a thread that changes scale this week is itself an item.

Then look for the **correspondence**: the one pattern operating at every scale at once. It emerges from the items or it does not appear. An item is never chosen or phrased to serve it.

Decide the items now: three to five SURFACE, three to five CURRENT, two or three DEEP, one or two TECTONIC.

### 4. Claims

Write `2-claims.md`: a numbered list of every statement the chosen items will rest on that a page can confirm or refute. Every string you would want inside quotation marks; every load-bearing figure with its unit and hedge; every date, vote count, attribution, title and venue; every position on an attention list. Each line carries the item it serves and the source URL from the digest. Twenty to thirty-five lines is normal. The file opens with an HTML comment saying it was written by the writer, not an agent.

A digest is a paraphrase of a page and the writer stands one remove from the digest. Across the first two measured runs the verifier changed about half of what it was given (about twenty of twenty-five on 19 Sep 2026; sixteen of thirty-three on 29 Nov). The sheet is therefore the reading's factual skeleton, not a sample of it.

### 5. Verify

Launch **one verifier agent**, foreground, and wait for it. Give it the full text of `verify-brief.md` verbatim, the date, the contents of `2-claims.md`, and the path `3a-verifier.md`.

The verifier shares the writer's model; what it does not share is the page. It is the external ruler, and the reading is written after it reports, not patched when it does.

### 6. Write

Read `template.md`, then write the reading from the verified sheet:

- A claim returned **VERBATIM** may be quoted or stated as given.
- A claim returned **CLOSE** is stated in the verifier's corrected wording.
- A claim returned **NOT FOUND** is cut. If the item cannot stand without it, the item is cut.
- A claim returned **UNREACHABLE** is used only with its hedge and at headline level, or not at all.
- Where a correction changes what an item means (a recycled paper presented as new, a quotation moved to another speaker), rebuild the item from the corrected fact or replace it. Do not keep the old framing with a new number in it.
- **Nothing checkable enters the draft that is not on the sheet.** No quotation mark, figure, date or attribution arrives during drafting. Context from outside the week (a historical precedent, a founding date) is allowed, plainly general, and named in the channel note as coming from outside the gathering.

### 7. Edit

Work through `editorial.md` against the finished draft, every line. Then write `3b-provenance.md` as that file specifies, count the words, and cut to the budget.

### 8. Thread

Run `node apparatus/scripts/zeitgeist-slugs.mjs corpus/synthesis/zeitgeist/zeitgeist-YYYY-MM-DD.md`. It prints every item with its slug and the thread that slug belongs to, or `(standalone)`. Never compute a slug by eye: they truncate at sixty characters and twenty-seven live ones end in a hyphen. If the shell is unavailable, say so in the report; a wrong slug fails the site tests downstream.

Then edit the registry:

- **An item that continues an open thread:** add its slug to that thread's `members`. Decide by what the item's title is about. One thread per item; if it straddles two, choose, and name the other in the report.
- **A thread is minted only when it has two items to hold:** this week's and an earlier standalone one it plainly continues (search the archive's titles before deciding nothing came before). `id` is kebab-case, one to five words; `title` is a noun phrase of at most six words with no full stop. Never a sentence, a mood, a theme or one of the series' own devices ("the silence", "the gap"): a thread is a thing in the world.
- **A one-week event with no precedent stays standalone** and needs no entry. Honest residue is a finding.
- **Closing a thread:** only when the reading itself says the thing has ended. Set `closed` to the reading's date.
- Never rename or remove an `id`, and never delete a member. Both are public URLs.

### 9. Hand off

**Unattended:** stop here and give the report. A later job, which the writer cannot reach, lays the three places over a clean checkout, runs the gate script and the site tests, and sends a healthy run to `main` and a degraded one to a pull request. The verdict is not the writer's (29 Nov 2026): a model judging its own reading fit to publish and then publishing it is one hand doing both jobs. Publishing a healthy run unreviewed is Sam's decision of 21 Sep 2026; do not restore a PR gate.

**Attended and gated:** if `apparatus/site/node_modules` exists, run the site tests from `apparatus/site` first (`npx vitest run --pool=threads` inside the Bash tool on Windows, where the default pool cannot spawn). A failure means the format drifted or a slug is wrong; fix the reading or the registry, not the test. Then:

```bash
git add corpus/synthesis/zeitgeist/zeitgeist-YYYY-MM-DD.md apparatus/site/src/data/zeitgeist-threads.json docs/zeitgeist-runs/YYYY-MM-DD
git commit -m "feat(zeitgeist): DD Mon YYYY reading: [the DEEP headline]"
```

Attended: `git push`. Gated: make the commit on a branch `zeitgeist/YYYY-MM-DD`, `git push -u origin` it, and `gh pr create --title "zeitgeist: DD Mon YYYY"` with the report as the body. Sam authorises by merging.

## The report

One form, used as the unattended final message, the commit body, the PR body and the attended summary. Plain lines, nothing before or after:

```
[the date]
[the DEEP headline: the first bold sentence under DEEP]
THE EDGE: [one sentence]
Channels blocked/empty: [each, with what stood in for it; or none]
Verifier: [N checked / N corrected / N unreachable]
Threads: [N joined open threads (ids) / N minted (ids) / N standalone / straddlers / scale changes]
Author's position: [the items that touch Anthropic or the frontier laboratories, or none]
```

Attended and gated, add one closing line: pushed and deploying, or the PR's URL. The author's-position line exists so that a reading about its own maker never reaches the front door unannounced; unattended there is no reviewer, and the disclosure inside the item is the whole safeguard.

## What the reading is for

- **Scale before domain.** The scale tells the reader's nervous system how to hold the signal.
- **Integration, not separation.** Every item is the event and its processing. The gap between them is the diagnostic.
- **Silence is signal,** within the limits of the net that was cast.
- **Threshold honesty.** Name the fish too big for the net. Do not domesticate it.
- **Fidelity first.** The pattern emerges from honest observation or not at all. Fidelity is kept by cutting, not by annotating.
- **Old light is signal, when labelled.** Much of any week arrives late. The lag is a reading; unlabelled it is an error.
- **Titles are sentences; threads are names.** The bold opening is written fresh each week. What it is about is recorded once, in the registry, so the archive can show a thing sinking from SURFACE to DEEP over a season.
- **The archive is the product.** Write for someone reading a year from now to learn what this moment felt like.
