<!-- Written by the writer (the main turn), not by an agent, and not byte-exact from one. Item-by-item provenance for corpus/synthesis/zeitgeist/zeitgeist-2026-12-15.md. Claim numbers refer to 2-claims.md; verdicts to 3a-verifier.md. -->

# Provenance — zeitgeist 2026-12-15

General access notes. All fetches are through tools that summarise, so "verbatim" is at one remove. Live lists (Hacker News, lemmy.world, getdaytrends, Bluesky, Google feeds, Upstract, Techmeme) were sampled by gather agent C at about 03:33–03:35 UTC and re-read by the verifier about seven minutes later; the reading uses the verifier's figures, rounded with "about" where counters drift. Techmeme prints no item dates. Know Your Meme returned 403 to gather agent D for a third reading running (8 Dec, 11 Dec, 15 Dec): by `channels.md` it is dead; unattended, the list was left alone and the report says so. Gather agent A found the prescribed generic searches returned stale pages and used dated follow-up searches. Where the reading quotes words from a CLOSE line, the words are the verifier's "actual wording" from the page, not the sheet's.

An empty directory `.claude/.cc-writes` appeared inside this run directory during the run (created by the agent harness while the shell's working directory sat here); it holds no files, git does not track empty directories, and the harness refused its removal as a protected path. Inside the shell sandbox, `git status` also shows character-device placeholders at the repository root (`scripts`, `.vscode`, `.bashrc` and similar dotfiles), timestamped 03:28 UTC, before the run's first command; they are the sandbox's mounts, not files this run wrote.

## SURFACE

**An earthquake killed at least 62 people in north-western China and a blast at a Serbian explosives plant killed 14, and English Wikipedia's most-read article was an actor who had just died.**
- Claims 1 VERBATIM, 2 CLOSE, 3 VERBATIM, 4 VERBATIM.
- 1: AP read via PBS NewsHour. The 121 injured is a sum (116 Gansu + 5 Ningxia) and is not used in prose.
- 2: "the cause is under investigation" → "authorities are still searching for a cause". Democracy Now's headline calls it a munitions plant; its text says explosives plant, which the reading keeps.
- 4: "most-read" means the top real article after excluding Main_Page, Special: and Wikipedia: entries (raw API ranks 2 and 4).
- The earthquake's absence from every list is from gather digest C (Notable absences), not on the sheet. Digest C also notes a BBC ticker figure of 39 dead on Upstract; not used.

**Iran's Revolutionary Guards claimed burning tankers in the Strait of Hormuz and a strike in Kuwait, and Brent crude rose by one cent.**
- Claims 5 CLOSE, 6 CLOSE, 7 VERBATIM.
- 5: "struck a US-used facility" → "destroyed a US drone communications centre"; "had not commented" → "no immediate comment".
- 6: the two tallies (three on Sunday, Democracy Now; five vessels since early morning, Anadolu, no day given) are not summed and are said to possibly overlap.
- 7: the five-tanker claim re-attributed to "Iran's navy", Oklahoma Energy Today's wording. OET's lede states the mine hits as fact; the reading says the claims were not independently confirmed "in the reports gathered".
- The absence of any strait or war term on the lists is from gather digest C.

**The G20 met at the President's Florida golf resort, and Russia announced a Christmas truce that a Kremlin official said the President had asked for.**
- Claims 8 VERBATIM, 9 NOT FOUND, 10 VERBATIM, 11 CLOSE, 12 VERBATIM.
- 9 cut: the Yahoo page was a Euronews video bulletin with no text. Putin attending by video, Western leaders pressing him, divisions with Trump and Ukraine's exclusion are not in the reading.
- 10: added the ministry's statement that the pauses "were decided by President Vladimir Putin" and Dmitriev's quoted sentence, both from the verifier's line.
- 11: "Trump sells branded water at G20" was absent at the verifier's read and is cut; "Trump appears to fall asleep at events" was present at both reads; "Trump urges respect for Putin" is from the verifier's read only ("minutes later").
- The truce's absence from the lists is from gather digest C.

**OpenAI released a tool that works a computer by voice or text, and DeepSeek said it trained its new model on Huawei chips as well as Nvidia's.**
- Claims 13 CLOSE, 14 CLOSE, 15 VERBATIM.
- 13: live counters; rounded to the verifier's 03:41 figures (1,949/838; 1,153/1,040).
- 14: "Nvidia chips and Huawei Ascend chips" → "unnamed Nvidia chips and Huawei Ascend 950DT GPUs"; "17x faster" → "17x faster than before". Both read only as Techmeme summaries of Axios (Ina Fried) and Bloomberg (Saritha Rai).
- "Among sport and entertainment terms" is gather digest C's characterisation.
- Author's position stated in the item (OpenAI as competitor).

## CURRENT

**American banks led shares lower on fears of higher interest rates, while the AI companies kept announcing money.**
- Claims 16 CLOSE, 17 VERBATIM, 18 VERBATIM.
- 16: cut the sheet's guesses at AP's reasons (chipmakers, AI-financing doubts) and "more than 10% below its record"; replaced with AP's own reasons (banks, worries about higher rates; JPMorgan nearly 19% below its August record; AI-related stocks rose but pared gains). AP read via Yahoo Finance.
- 17: "approximately 10% below its all-time high" and the AI-financing questions are TIMGT's (11 Dec), attributed to "an investment firm's weekly note". TIMGT names no agency for the CPI figure; the reading gives only the year-on-year figure, unattributed beyond the note. The note does not print the date of the Fed decision; the verifier identifies the Wednesday as 9 Dec.
- 18: Techmeme summaries only (CNBC, Bloomberg ×2). Whether the unnamed laboratory is Anthropic is unknown; the item says so.
- The absence from the lists is from gather digest C.

**Researchers said intruders had targeted more than eighty American government agencies, and Britain's prime minister blamed Russian intelligence for a summer attack on the country's energy.**
- Claims 19 VERBATIM, 20 VERBATIM, 21 NOT FOUND, 22 VERBATIM.
- 21 cut: Brazil's feed had rotated by the verifier's read; the France/Iran sanctions headline is not in the reading.
- All three are Techmeme headlines (Politico, FT paywalled, CyberScoop); no article was opened. Headline level only: the Microsoft-flaw detail in the Politico headline is deliberately omitted, and no method was gathered or used. "Calling it a first" (FT headline) dropped as ambiguous. "US patent office" expands USPTO.
- The backward reference (Tesco breach on Britain's Google feed) is from the 11 Dec reading.
- Gather C also listed France's finance ministry notice and a spyware-supply report on Hacker News; not put on the sheet, not used.

**Forecasters cut the odds of a record-strength El Niño to about one in four, and an attribution study found that Fiji's drought was El Niño's doing, not global warming's.**
- Claims 23 VERBATIM, 24 VERBATIM, 25 CLOSE, 26 CLOSE.
- 23: NOAA's figures relayed by Nature World News; the WMO characterisation is NWN's relay. "In an earlier outlook" added from the verifier's line.
- 24: verb changed from "associated with" to the page's "due to the ongoing El Niño".
- 25: "could face acute food insecurity" → "will face high levels of acute food insecurity … through to March 2027" ("are projected to"); release of 27 Nov, older than the ten-day window, used because it covers the period now beginning.
- 26: "relatively common" re-attributed from the report to Dr Blair Trewin of the Bureau of Meteorology, about days in the top 1% on record; added "were almost unknown before 1950". The Guardian's publication is 14 Dec UTC (15 Dec in Australia); the Guardian page loaded only to a plain request.
- Thread scale change: el-nino-2026 sat at DEEP on 29 Nov and 8 Dec; this week CURRENT.

## DEEP

**The Arctic Report Card recorded the lowest winter sea-ice peak in 48 years of satellite measurement, and came out this year without NOAA's support.**
- Claims 27 VERBATIM, 28 VERBATIM.
- 28: the sheet's "about 21,000 km²" → "21,000 square kilometres" (no "about" on the page).
- From outside the gathering: NOAA described as the government's ocean and atmosphere agency, and its earlier role in the card implied by "the agency's support". Eos says only "a lack of production support from NOAA"; the reading gives no reason for it. "Every year for two decades" is derived from "21st annual".
- The absence across lists is from gather digest C; the card was released on 8 Dec and not gathered by the 8 or 11 Dec runs.
- Straddles federal-hollowing; joined warming-acceleration by its title's first clause.

**Merriam-Webster chose agency as its word of the year, for anxiety over losing human control to AI, and Nature reported the same fear among the researchers who build it.**
- Claims 29 VERBATIM, 30 VERBATIM (source shown wrong), 31 CLOSE, 32 CLOSE, 33 CLOSE.
- 29: KTVU with information from Merriam-Webster.com and AP; Merriam-Webster's own page returned 403 to the verifier.
- 30: Euronews (8 Dec) does say doomscrolling, but Smithsonian's editors' note of 8 Dec says the word had not been announced, and KTVU/AP report the announcement on 14 Dec. The 11 Dec reading (CURRENT, Tidal item) repeated Euronews's error; this item corrects it publicly. The 11 Dec reading itself is not edited.
- 31: the Oxford definition completed ("especially via social media"), credited to Oxford University Press / the OED. Cambridge's "human" confirmed only as a pick (by a Euronews-linked headline); the 18 Nov date and the quoted sentence were not found and are not used.
- 32: "delegates' main concern" replaced by the headline's words and a paraphrase of the standfirst; RSS item only, article not opened.
- 33: counters updated (576/675); the Kidscreen article is labelled as of 4 May 2026.
- The word's absence from the general lists is from gather digest C. Author's position stated in the item, with the coincidence with the maker's public view named.

## TECTONIC

**OpenAI posted twelve mathematics manuscripts awaiting review, among them manuscripts on the abc conjecture and on Riemann-family problems, and Nature asked whether mathematics is solved.**
- Claims 34 CLOSE, 35 VERBATIM.
- 34: dropped the Riemann manuscript's date (only the abc manuscript is dated 11 Dec); "no external verification has been completed" → "at different stages of verification" and establishment "depends on full mathematical review" (paraphrased, no marks); Alpöge "and a colleague", "Diophantine and Riemann families"; added "make no priority claim". The gather digest's "extended Riemann hypothesis" is not on the verified page and the title says "Riemann-family problems". Unite.AI's byline is an AI agent ("Jonas Reeve, AI Research Agent"); stated in prose because it changes what a reader may rely on. OpenAI's repository itself was not read.
- 35: Nature RSS headlines only; neither article opened; the prose says so.
- Thread scale change: ai-self-improvement sat at DEEP on 29 Nov, 8 Dec and 11 Dec; this week TECTONIC.
- Author's position stated in the item.

## CORRESPONDENCE and STATE

- Every figure and quotation reuses claims above: 4, 36 CLOSE, 37 CLOSE, 38 VERBATIM.
- 36: wording from the Lemmy post title ("wants $19.99 a year to go ad-free on one PC"); the Windows Latest article was not read.
- 37: rounded to "about 1,670" (1,673 at 03:41). The backward reference to the GitHub fee story is from the 11 Dec reading.
- From outside the gathering: Lee Majors's best-known role (The Six Million Dollar Man), the Ramsey killing's year (1996) and its being unsolved, and the "death of the author" in literary theory (Barthes, 1967).
