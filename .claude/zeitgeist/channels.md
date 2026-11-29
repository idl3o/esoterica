# Zeitgeist channels

The four gather agents' channel lists. Each agent receives its own section verbatim, after `gather-brief.md`. This file is data and it rots: when an endpoint changes, edit it here and nowhere else. Status lines carry the date of the last evidence.

Searches name a channel's territory; replace `[YEAR]` with the current year.

---

## Agent A — World, material

File: `1-gather-a-world-material.md`

1. **Geopolitical** — search "major world news today": conflicts, diplomacy, elections, treaties, power shifts.
2. **Economic** — search "global economy financial markets news today": markets, policy, currencies, trade.
3. **Ecological** — search "climate environment ecology news this week": earth systems, species, weather, energy transition.

---

## Agent B — World, frontier

File: `1-gather-b-world-frontier.md`

4. **Scientific** — search "scientific breakthroughs discoveries research [YEAR]": papers, findings, space, physics, biology. Science feeds recirculate old papers as new; the journal date decides.
5. **Technological** — search "AI technology breakthrough news this week": releases, capabilities, regulation, infrastructure.
6. **Cultural** — search "culture society trends news this week": movements, art, discourse shifts, collective mood.

---

## Agent C — Processing, discourse

File: `1-gather-c-processing-discourse.md`

Fetch these pages directly. Searching for "what is trending" returns listicles. For each bullet say where and in what tone the item is circulating (outrage, humour, grief, indifference, fixation), not only what it is. Record when each list was sampled, in UTC.

7. **X trends** — `https://getdaytrends.com/` (worldwide) and `https://getdaytrends.com/united-states/`, plus at least three territories outside the Atlantic from `/india/`, `/indonesia/`, `/brazil/`, `/japan/` (same URL shape for others). Timestamped; no post counts. If getdaytrends fails, try `https://trends24.in/united-states/` (same shape per country).
8. **Reddit, by proxy** — `https://upstract.com/` (about half its items are Reddit's, each labelled by source; titles only and no scores, so read presence, never tone) and `https://lemmy.world/api/v3/post/list?sort=TopWeek&limit=15` (scores and dates; skews to memes and anti-AI sentiment, so label the skew). Do not try reddit.com, old.reddit.com or their mirrors: the fetch tool itself refuses them.
9. **Tech discourse** — `https://news.ycombinator.com/best` and `https://news.ycombinator.com/` for exact titles with points and comment counts (do not search the literal site name as a phrase), and `https://www.techmeme.com/` for the day's headlines.
10. **Search intent** — Google's public feed per territory, `https://trends.google.com/trending/rss?geo=XX`, for US, GB, JP, DE, IN and BR at least. Each feed shows only its ten or so newest terms with coarse traffic floors, and on a match day football saturates every territory: report that as a fact about the instrument, not as the whole of a country's mind.
11. **Collective look-ups** — Wikipedia's most-viewed articles: `https://wikimedia.org/api/rest_v1/metrics/pageviews/top/en.wikipedia/all-access/YYYY/MM/DD` for the **two most recent days that are published**. Start at yesterday and step back a day on each 404; say which two days you used. Ignore `Main_Page`, `Special:` and `Wikipedia:` entries. Cross-check with `https://en.wikipedia.org/wiki/Wikipedia:Top_25_Report` (curated, a week behind). Also `https://public.api.bsky.app/xrpc/app.bsky.unspecced.getTrendingTopics` (no counts; US-centric).

Close with **Notable absences**: any large story you met while gathering that appears on none of the lists above. Only what the lists show; no speculation about why.

---

## Agent D — Processing, culture

File: `1-gather-d-processing-culture.md`

No fetchable short-form video surface exists, so this agent works from reporting about the platforms. Get beyond listicles: prefer culture desks, trend newsletters and platform reports that say what people are doing and why the source thinks it spreads. When a "trend" appears only in a marketing blog, say so.

12. **Short-form virality** — search "TikTok viral trends this week [YEAR]" (sounds, formats, aesthetics), plus `https://trending.knowyourmeme.com/` for explainer titles (no counts; mixes ranked and editorial items).
13. **Emerging subculture** — search "emerging internet community trend [YEAR]" (niche movements, analogue and offline movements, attitudes to machine-made content), plus `https://www.garbageday.email/archive` (titles only; interpretive, and a useful corroboration of 12).

---

## Endpoint status

Not given to the agents. Update when a run's digest or channel note reports a change.

| Endpoint | Status | Evidence |
|---|---|---|
| getdaytrends.com (worldwide and per country) | reachable | 29 Nov 2026, hosted runner; promoted to primary that day |
| trends24.in | 403 for every territory from the hosted runner; reachable from a residential address on 19 Sep 2026 | 29 Nov 2026. One failure, and possibly the runner's address only. The workflow's network preflight still probes it. |
| upstract.com, lemmy.world API | reachable | 29 Nov 2026 |
| news.ycombinator.com, techmeme.com | reachable | 29 Nov 2026 |
| trends.google.com RSS | reachable (US, GB, DE, JP, IN, BR, FR, AU, MX); NG and ID thin | 29 Nov 2026; 19 Sep 2026 |
| Wikimedia pageviews API | reachable; yesterday's list is not published until some hours into the UTC day | 29 Nov 2026 |
| Bluesky trending topics | reachable | 29 Nov 2026 |
| trending.knowyourmeme.com, garbageday.email/archive | reachable | 19 Sep 2026; not re-checked since |
| reddit.com, old.reddit.com, mirrors | refused by the fetch tool | standing. Do not retry. |
| Short-form video trackers | dead or script-only | 19 Sep 2026 |

## When a channel dies

A channel that returns blocked or empty **two readings running** is dead. Reddit sat blocked for four readings before anyone replaced it.

1. Send one small agent: fetch each candidate replacement once and report reachable, blocked or stale, with three sample titles. Save its report as `channel-probe.md` in that run's directory.
2. Edit the agent's section above and the status table.
3. If the dead endpoint is one the workflow's network preflight probes (`.github/workflows/zeitgeist.yml`), tell Sam: that file is not the writer's to change.
