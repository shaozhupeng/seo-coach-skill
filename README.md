# SEO Coach

**Learn SEO and AI search by making one small decision at a time.** A hands-on Agent Skill for Codex, with a standalone offline workbook.

What would you do with 140 impressions and zero clicks? Before you rewrite the title, check which page Google showed. Another URL may already be doing a better job. SEO Coach walks you through the evidence and waits for your observation.

[Install](#install) · [Try the workbook](#try-the-workbook) · [Field guide](skills/seo-coach/references/field-guide.md) · [Advanced workshops](skills/seo-coach/references/workshops.md) · [MIT license](LICENSE)

## Install

Paste this into Codex with the built-in skill installer available.

```text
Use $skill-installer to install https://github.com/shaozhupeng/seo-coach-skill/tree/main/skills/seo-coach
```

Then start a new turn and try one of these.

```text
$seo-coach I have five minutes. Teach me search intent using a public example.
$seo-coach My page gets impressions but no clicks. Help me decide what to check first.
$seo-coach Teach me to check whether an AI recommendation is backed by its source.
```

For manual installation, [download the repository](https://github.com/shaozhupeng/seo-coach-skill/archive/refs/heads/main.zip), extract it, and copy the entire [skills/seo-coach](skills/seo-coach) directory into your Codex skills folder. Keep SKILL.md, agents, references, scripts and assets together. Other Agent Skills hosts can use the same folder if they support local skills. Scheduling and file access depend on the host.

## Try the workbook

[Download the standalone HTML workbook](https://github.com/shaozhupeng/seo-coach-skill/releases/latest/download/workbook.html) or open [workbook.html](skills/seo-coach/assets/workbook.html) locally after extracting the ZIP. GitHub's file view shows the source. Open the downloaded file in a browser to use it.

Choose **Try a practice project** and write down a prediction. The four starter projects cover a logo compressor, storyboard editor, game directory and product demo maker. Each has a search task and a fixed AI question. Bring your own project whenever you like.

![SEO Coach workbook with a search prediction and five classified results](workbook.png)

The workbook works offline. It stores drafts in this browser when storage is available. It has no analytics, remote scripts or automatic uploads. Search links and external sites require a connection. Use **Download notes** to share one notebook as text or **Back up all** to move private JSON between devices. Keep backups outside public repositories. Importing adds copies.

## What a week looks like

| Lesson | Full session | What you take away |
| --- | ---: | --- |
| Read the results | 15 min | A prediction, a count of what pages deliver and a counterexample |
| Follow a phrase | 20 min | A phrase traced to a source and a decision about intent |
| Check a citation | 20 min | A claim checked against its original evidence |
| Test a promise | 25 min | One obstacle observed on comparable paths |
| Review | 15 min | A rule to reuse and a reason to reopen the decision |

Every session has a five-minute fallback. You can pause without losing your place. If a page is unnecessary, deciding to leave it alone counts as progress.

**A sample exchange**

> **You** · I thought searchers wanted a guide. Four of the five results I opened let me upload a file immediately.
>
> **Coach** · That weakens the guide-first idea. For the next five minutes, inspect one of the four tools. Before uploading anything, can you see whether it accepts a target file size? Bring back the exact label and the page URL.

## Go deeper

- [Practice lab](skills/seo-coach/references/practice-lab.md) · Four projects and three worked drills with fictional data.
- [Field guide](skills/seo-coach/references/field-guide.md) · Search intent, landing pages, the swap test, generative engine optimization (GEO) and experiment reviews.
- [Eight workshops](skills/seo-coach/references/workshops.md) · Find demand from scratch, trace competitors, interpret trends and sitemaps, follow evidence across channels, write a defensible brief, choose pages, diagnose conversion loss and design a reversible test.
- [Practice routine](skills/seo-coach/references/routine.md) · Rotate sites, resume a checkpoint, plan optional reminders and review on days 7, 28 and 56.
- [Private log template](skills/seo-coach/assets/practice-log.md) · Track what you personally observed. Copy it outside the installation.

## Optional local tools

The coaching sessions and workbook need no API keys, plugins or Node.js. The read-only command line tools use Node.js 18+ with no packages. From the repository root, try the included fictional examples.

```sh
node skills/seo-coach/scripts/coach.mjs status skills/seo-coach/assets/plan.example.json 2026-02-02
node skills/seo-coach/scripts/coach.mjs shortlist skills/seo-coach/assets/report.example.json
node --test tests/coach.test.mjs
```

The first command returns the active site and saved step. The second compares query/page pairs in a normalized Search Console report. It flags missing baselines and lists alternate pages. See [input instructions](skills/seo-coach/references/routine.md) before using your own data. The commands do not connect to Google, edit your plan or schedule reminders.

## Contributing

Use fictional or redacted examples. Include one decision the exercise should change and one observation that could reverse it. Run the Node tests above. For the optional browser smoke test, install Playwright in a development checkout, run `npx playwright install chromium`, then `node tests/browser.cjs`. It exercises an isolated offline browser at desktop and mobile widths. No browser dependency ships in the skill.

Released under the [MIT License](LICENSE).
