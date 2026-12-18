# Running a practice routine

The coach works in chat. A browser and a local plan are independent options. No account is required to practice with the examples. Live Google results, analytics and AI answers require their respective services.

## One site per week

Choose a Monday in your time zone and an ordered list of one or more sites. A solo site repeats every week. With four sites, week five returns to site one. The lesson belongs to the site. A calendar date never proves that you completed it.

| Suggested day | Full exercise | Five-minute fallback |
| --- | --- | --- |
| Monday | Predict and classify five results | Predict, then inspect one result |
| Tuesday | Trace a phrase and search a variant | Capture an exact phrase and its URL |
| Wednesday | Verify one AI recommendation | Open one source or record where you were blocked |
| Thursday | Compare the same input on two paths | Compare what the first click does |
| Friday | Review the first prediction | Name one fact that would change your mind |

Review a due live test before a new topic. If several checks passed while away, use the latest useful one. Avoid inventing a missed day-seven observation. A confirmed outage, accidental exclusion or broken primary action can interrupt a plan. Park rumors and one-off rank changes for review.

## Optional local helper

Node.js 18+ is sufficient. No packages or network access are needed. Run from the folder containing SKILL.md. Both commands print JSON and leave input files unchanged.

```sh
node scripts/coach.mjs status assets/plan.example.json 2026-02-02
node scripts/coach.mjs shortlist assets/report.example.json
```

The first example returns the compressor in cycle two. Try 2026-02-01 for the demo site with its D7 review due. On 2026-03-01 the latest due review for that simulated experiment is D28.

**Use your own plan.** Copy [the sample plan](../assets/plan.example.json) and [practice log](../assets/practice-log.md) outside the installation, ideally in a private directory. Use an IANA time zone such as Europe/Paris or Asia/Shanghai. Set the first Monday, site IDs and optional public URLs. Keep site order stable within a cycle. In each site, step is the next lesson (1–5), checkpoint is your last observation and experiments is an optional list. Record a real launch date in live and a completed review date in lastReview. Leave dates null until verified.

```sh
node scripts/coach.mjs status /path/to/plan.json
```

With no test date the helper uses today in the plan's time zone. It does not open notebooks or change progress. When the learner requests tracking, update only the designated local plan or log, preserve the original observation and recheck status. The browser and plan never sync automatically.

## From real Search Console data to one exercise

1. Choose one property, Web search, country and device. Use two complete adjacent windows of equal length. Filter by an exact page and export its Queries table for each window. If using the API, request page and query together. Do not combine separate site-wide page and query totals to invent pairs.
2. Copy [the example report](../assets/report.example.json) to a private folder. Replace every example row. Enter one record per current query and exact page. Keep the same URL format across periods. Join the earlier window by **both** fields. Use null for a missing earlier row. Supply numeric impressions, clicks and position, and set brand to false only for confirmed non-brand queries. Set complete to true only after checking both windows. This normalized JSON is an input format, not a native Search Console export. The coach can transform a supplied redacted export locally.
3. Run `node scripts/coach.mjs shortlist /path/to/report.json`. Inspect the top three increases among non-brand pairs with zero current clicks, improved impression counts and average position above 3 through 20. This exercise focuses attention near the first results. It is a heuristic, not a quality score. A different business goal can justify a different filter. The script lists unknown baselines separately. Other pages are limited to the rows supplied.
4. Confirm one candidate in Search Console. Keep the query filter and clear the page restriction. Check for an alternate URL. Use the [field guide](field-guide.md) before suggesting a title change. If nothing qualifies, investigate one actual customer task from the [workshops](workshops.md).

The sample has five pairs, two candidates and one unknown baseline. The first gain is 120. A guide appears for the same query. A different row gains 180 impressions but sits at position 42, outside this exercise. No row is an instruction to publish.

## Optional reminders and handoff

Only configure a recurring reminder when requested. Use the scheduler supported by the host. Check for an equivalent active task before creating one. Confirm the time zone, days, conversation, workspace and next run where visible. Use the learner's schedule. If they want a suggestion, offer weekdays at 09:30 local time. If scheduling is unavailable, provide the following text for manual use. An install never schedules anything.

> Use $seo-coach for one short session. Read the chosen private plan and the most recent learner response. Use this week's active site. Review one due test or continue its saved step. If the learner has not returned an observation, reduce the same question to five minutes. Give one link or lookup, one action and one reply pattern. Skip a duplicate reminder today. Leave other sites and live systems untouched. Never infer completion from elapsed time, examples or generated answers.

Use a new notebook per site and task. Download notes for a readable checkpoint, or use **Back up all** to move every notebook to another browser. Import adds copies. Keep backups private. Compare site, step, date and observation before entering a shared note twice. Log late evidence against its original site. If two versions disagree, retain both and resolve using the learner's latest explicit correction. When moving machines, check the old reminder before enabling a replacement.
