<!-- Written by the writer (the main turn of the 2026-12-08 zeitgeist run), not by an agent, and not byte-exact from any agent's output. -->

# Provenance — 8 December 2026

Claim numbers refer to `2-claims.md`; verdicts to `3a-verifier.md`. All pages were read by agents through fetch tools that summarise, so "verbatim" is itself at one remove. Live lists (X, Google, Bluesky, Lemmy, Hacker News, Upstract) were sampled by gather agent C at about 11:24 UTC and re-read by the verifier at about 11:35 UTC; where counts moved, the reading uses the verifier's.

General: gather agent E (`1-gather-e-followup.md`) was sent for the machine-mathematics and cryptography story alone, under the same brief, because agent C's account of it rested on Techmeme headlines. It found that the brief's premises were partly wrong (the NYT report was dated 3 December, not about 7 December; no Bloomberg piece of 8 December was found), and the claims sheet was built from what it found.

Environment: during the run, `git status` listed untracked entries at the repository root (`.bash_profile`, `.bashrc`, `.gitconfig`, `.profile`, `.ripgreprc`, `.zprofile`, `.zshrc`, `.vscode`, `scripts`). Inside the sandbox they are character devices (major 1, minor 3, i.e. `/dev/null`) owned by `nobody`, timestamped 11:22 UTC, the minute of the writer's first sandboxed shell command. They look like the shell sandbox's own mount points, not files any station wrote. The writer did not create, edit or remove them.

## SURFACE

**A drone struck a Riyadh skyscraper on Sunday, and Houthi media said Saudi strikes killed nine people in Yemen the next day.**
- Claims 1 (CLOSE), 2 (VERBATIM), 3 (VERBATIM).
- Correction applied: "Houthi official media and the Saba agency said … AFP says it did not independently verify" → the toll is the Houthis' official media's, as AFP attributes it (two in a Sanaa market, seven in Taiz, Dhaleh and Ibb); Saba is cited on the page only for a separate strike, and the non-verification sentence is not on the page, so it was dropped.
- The page gives no year for July or August; the reading follows it.
- Absence from the lists is from agent C's digest: no Yemen or Saudi term on any list sampled.

**Gadi Eisenkot told Israel's president he had formed a government, less than three hours before his mandate ran out.**
- Claims 4 (VERBATIM), 5 (CLOSE).
- Correction applied: "four-party bloc at 48 of 120 seats, per a 2 December report" → "Eisenkot's bloc of 47 lawmakers", with Ra'am and the Joint List (19 seats) expected to give outside support; the 2 December report and the party count are cut. "Less than three hours" is from the verifier's line 4.
- "Paving the way for Netanyahu's ouster" is paraphrased from the entry's URL slug, as its headline; it is not quoted.
- "120-seat Knesset" is general knowledge, not from the week's pages. The backward reference to the offer of a unity government is to the 29 November reading.

**Northern Cyprus elected a pro-reunification party, one seat short of a majority, days before a meeting at the UN.**
- Claims 6 (VERBATIM), 7 (VERBATIM). The leaders' names (Erhurman, Christodoulides) and "outgoing UN chief" are from the verifier's line 7.
- "Nationalist" for the UBP is from agent A's digest of the same AFP page.
- "Divided for half a century" is from outside the week's gathering (the 1974 division), named in the channel note.

**American employers shed jobs in November, and the Federal Reserve met with markets expecting it to raise rates anyway.**
- Claims 8, 9, 10, 11 (all VERBATIM). Figures relayed by Gray DC (BLS) and Investing.com (on Yahoo Finance).
- "18-year high" is Investing.com's description, as attributed in the reading.
- The absence of any jobs or rates term on the lists is from agent C's digest. A draft line about the top US Google term (Cowboys commentary) was cut at the editorial pass: it was not on the sheet.

## CURRENT

**Officials from Europe, Ukraine and the United States prepared for talks with Russia that have no date.**
- Claims 13 (VERBATIM), 14 (VERBATIM; the page's full phrase ends "without further delay", truncated in the reading without changing its sense), 15 (CLOSE).
- Correction applied: "Reddit-sourced title" → a headline on the aggregator Upstract (no Reddit link on the item; its text matches the Kyiv Independent). Absence narrowed to "no Ukraine term on the worldwide X list or Google's lists" and the war's Wikipedia article at about rank 915 on 7 December, per the verifier; a GB Google term linked a Guardian live blog that covered Zelensky, so the reading does not claim total absence.
- Upstract's direct fetch was blocked by a bot wall for agent C; read on a second attempt.

**Brent slipped below ninety dollars on a forecast surplus, and the Iran war reached the lists only by its edges.**
- Claims 16, 17, 18 (VERBATIM), 12 (CLOSE).
- Correction applied to 12: Google's timestamps are Pacific time; the GB shortfall item is 09:50 UTC, not "by 03:10 UTC". The reading gives no time for it.
- The German gloss "despite tanker explosions" is the writer's translation.
- The Lemmy datacentre post (claim 19) was moved to the data-centre item.

**Oxford chose slopaganda as its word of the year, and eBay banned toys that talk to chatbots.**
- Claims 20, 21, 24 (VERBATIM), 23 (CLOSE), 25 (CLOSE), 22 (UNREACHABLE, cut).
- Corrections applied: 23, "Amazon delistings" → Amazon "earlier restricted similar products"; the New York law of 24 November is cut (not on the page); eBay's statement dated Friday 4 December, via AI Weekly relaying NBC News. 25, counts 752/647 → 758/652 at the verifier's sample.
- 22, Fast Company's anecdote of an X user who had never heard the word: page 403, syndication truncated. Cut from the item, and its echo in STATE (a sentence saying many readers met the word first in its announcement) was cut at the editorial pass.
- 20, the page does not state OUP's announcement date; the reading dates Gizmodo's report, 1 December.

**An MIT study tied data-centre electricity to about 650 American deaths, in a week TSMC promised another hundred billion dollars to Arizona.**
- Claims 26, 27, 28 (VERBATIM), 19 (CLOSE).
- Correction applied to 19: the title is the Lemmy poster's, linking to Tom's Hardware; the reading calls it "a post titled". It ranked second overall that week and first among link posts.
- 26 is a model estimate of 2023, published now; the reading says so. ScienceDaily carries the MIT release.
- "The industry concerned includes this reading's maker" replaced a draft line about which chips the maker runs on, which was not on the sheet.

## DEEP

**A mathematician at this reading's maker announced Claude-assisted proofs of the abc conjecture and released the statements without the proofs.**
- Claims 29, 30, 31, 32, 33 (VERBATIM), 34, 35, 36 (CLOSE).
- Alpöge's X post itself was unreachable (HTTP 402 to agent E); his words come through Crypto Briefing and Raw Story. Naskręcki's and Litt's X posts are quoted as Raw Story reports them.
- 33: Nature's article was behind a login wall for agent E; the verifier read the sentence on Nature's page (line 33), also relayed by CEO Economy.
- 34 correction: the Anthropic development was "posted by Ciprian Manolescu; according to its README the Lean code was produced by Levent Alpöge"; "not peer review" is the writer's gloss, phrased in the reading as the writer's ("a machine confirming a machine's formal argument, not a referee reading a paper").
- 35 correction: "they say they have not checked its correctness" → they say they made no mathematical contribution and do not vouch for the LLM-written PDF expositions. The IAS page returned a Cloudflare 403; the claim rests on MindPattern, which labels itself an AI-generated wire item. The reading marks it "by one aggregator's account".
- 36: counts at the verifier's sample (351/273; 499).
- The backward reference to the Riemann proof is to the 29 November reading. The literature on unsurveyable proofs was named in that reading and is alluded to here, not restated.
- Author's position stated in the item.

**The World Meteorological Organization called the El Niño the strongest since 1950, and in Ecuador its rains buried five children in a mudslide.**
- Claims 37, 38, 39 (VERBATIM), 40 (CLOSE), 41 (UNREACHABLE, cut).
- 40 correction: the IPCC deferred the AR7 timetable "until its next in-person plenary session"; IPCC-66, Singapore, March 2027, is named separately as the next session. The reading says "named as".
- 41, central Tokyo's record annual rainfall: afp.com refused, no mirror; cut.
- Absence from the lists is from agent C's digest; no El Niño or Ecuador term on any list sampled.

## TECTONIC

**Two AI laboratories, this reading's maker one of them, said their unreleased models had found weaknesses in cryptography the internet relies on, and would not publish how.**
- Claims 42, 43, 45, 46, 48 (VERBATIM), 47 (VERBATIM, relayed), 44 (CLOSE).
- 44 correction (un-fused): the three-agency joint statement of 2 December is Gizmodo's account; the instruction to national security systems to adopt post-quantum encryption immediately is the NSA's, by TNW. The reading attributes each separately.
- 47: Whitehouse spoke to the Financial Times; quoted as TNW relays it. The FT original was not read.
- 45 rests on two anonymous people, as Reuters says; the reading carries that hedge. Reuters was read on CNBC.
- Register: agent E withheld, under the security rule, mentions of particular cryptographic standards and a rumour naming a specific system; the reading names no standard, system or method.
- Author's position stated in the item; the maker's stated view (that slowing research will not stop adversaries) is quoted as the laboratories' and not adopted.

## CORRESPONDENCE

- No new claims. The anagram practice of Hooke and Galileo is from outside the week's gathering, named in the channel note.

## STATE

- Claims 49 (CLOSE), 50 (CLOSE), 51 (CLOSE), 52 (VERBATIM), 53 (CLOSE). Claim 54 was not used.
- 49 correction: Maeda's death is confirmed by Automaton West (8 December): he died on 28 November of pharyngeal cancer, aged 52. The Bluesky label "dies at 51" was wrong on the age and had rotated off the list by the verifier's sample; the reading does not repeat it. The reading's X statement is the worldwide list, which the verifier saw; the Japan and US lists were seen by agent C only.
- 50 correction: attacked "on the subway late on November 25", not on a platform; died Friday 4 December; march on 5 December. Al Jazeera names him Liang Jiecai ("Jacky"); the reading uses the name Wikipedia's article uses. "After its own pages": the article ranked fourth behind the Main Page, Special:Search and Featured pictures.
- 51 correction: Nikkan Sports via Yahoo! News Japan, not Sponichi; the reading names neither.
- 53 correction: "2011" is part of the meme's name; it is a TikTok meme from the last week of November 2026. Know Your Meme's page was blocked for agent D and read by the verifier.
