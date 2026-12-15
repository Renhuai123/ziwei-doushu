<div align="center">

# Zi Wei Dou Shu · Open-Source Charting Engine

### Algorithms are openly shared traditional wisdom; they shouldn’t be locked behind walls.

[![CI](https://github.com/Renhuai123/ziwei-doushu/actions/workflows/ci.yml/badge.svg)](https://github.com/Renhuai123/ziwei-doushu/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/code-MIT-blue.svg)](./LICENSE)
[![Dataset: CC BY 4.0](https://img.shields.io/badge/dataset-CC%20BY%204.0-green.svg)](./DATASET-LICENSE)

[简体中文](./README.md) · [繁體中文](./README.zh-Hant.md) · **English** · [日本語](./README.ja.md)

</div>

## 1. Background and purpose

Zi Wei Dou Shu uses a person’s birth date and time to place stars in twelve palaces. This project pairs an open-source charting engine with annotated notes from Ni Haixia’s *Tian Ji* lectures.

In one lecture, Ni points to a chart and says the Life Palace is “here.” Only when he moves his hand [in episode P03](https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P03.html#块14-说法26) can you see where he wrote it, next to the branch Si. A transcript alone loses that detail.

A finished chart leaves questions of its own. Did the calculation account for longitude? When did the charting day begin? We want readers to be able to check a passage against the recording and reproduce the calculation for themselves.

[Read the notes](https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/) · [Try Ouranic](https://ouranic.ai/?from=gh-readme-en) · [Download data](#datasets) · [Run locally](#start)

## 2. Methods and implementation

1. **Align the notes.** We divided 17 episodes into 613 sections. Astra, Kimi and DeepSeek took notes independently. Readers can [compare all three accounts of a single passage](https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-14.html).
2. **Check the recording.** We used subtitles and audio for speech, and consecutive frames for gestures and writing. The [review process](./research/nishi-video-reading-final/README.md#三怎么做出来的) hid the authors’ names during selection and preserved alternative readings where the evidence was inconclusive.
3. **Test the calculations.** The [regression suite](./scripts/regression/) checks calendar conversion, time boundaries and star placement. In [one test](./scripts/regression/form-true-solar-day.test.ts), the same clock reading on January 31, 2000 at 23:30 falls in the next day’s Zi hour at 120° E and in the same day’s Hai hour at 100° E after solar time correction.
4. **Index the dataset.** We used Ouranic v3.2 to generate readings and built a [calendar index](#datasets) that maps dates to chart identifiers. It tells you which file to download.

## 3. Results

<table>
  <thead>
    <tr><th width="110">Resource</th><th>What you can do</th></tr>
  </thead>
  <tbody>
    <tr><td><a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/">Lecture notes</a></td><td>Browse 26,337 entries by time, including speech, diagrams and gestures.</td></tr>
    <tr><td><a href="./lib/ziwei/">Charting engine</a></td><td>Generate a chart locally and check the calculations behind each placement.</td></tr>
    <tr><td><a href="#datasets">Chart dataset</a></td><td>Look up natal, ten-year and annual readings for 518,400 charts.</td></tr>
  </tbody>
</table>

<a name="latest"></a>

### Latest update (2026-12-15)

<a name="revised-notes-for-all-17-episodes-of-tian-ji"></a>

**Lecture notes.** We revisited 74 open questions and checked 344 related entries. We revised the text of 272 entries and annotated 146 others. We resolved 29 questions and reclassified three previously confirmed entries as tentative.

> **26,289 confirmed · 47 tentative · 1 unresolved**
>
> These labels describe how well the recording supports each entry. The review was automated. A full human review is still pending.

[48 open questions](https://renhuai123.github.io/nishi-ziwei-biji/daijie/) · [Speech and handwriting in P25](https://renhuai123.github.io/nishi-ziwei-biji/daijie/#P25-块17-说法5) · [Chinese notes](./research/nishi-video-reading-final/最终版/) · [JSON files](./research/nishi-video-reading-final/数据/)

<a name="final-edition-of-the-chart-dataset"></a>

**Chart dataset.** The [final edition](https://github.com/Renhuai123/ziwei-doushu/releases/tag/final-edition) includes natal readings, 12 ten-year periods and annual readings for ages 1 through 120. The full download is 38.58 GB. To look up one chart, [download the index and the relevant file](#datasets).

<details>
<summary>How we compared three sets of notes, with links to each episode</summary>

Astra, Kimi and DeepSeek each took notes independently. We compared the three versions across 613 sections. The final text uses 18,234 entries from Astra, 3,827 from Kimi and 1,406 from DeepSeek. We rewrote another 2,870 after checking the source material.

<p align="center">
<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/"><picture>
<source media="(prefers-color-scheme: dark)" srcset="./docs/final-progress/progress-en-dark.svg">
<img src="./docs/final-progress/progress-en-light.svg" width="900" alt="Progress of all 17 episodes: blocks per episode, how many blocks finished steps ① diff, ③ Kimi blind read, ③ DeepSeek blind read, ④ match, ⑤ ruling and ⑥ final pick, which model did steps ⑤⑥, and whether the episode recap is finalized">
</picture></a>
</p>
<p align="center"><sub>Click the table to open the final-version index on the website</sub></p>
<p align="center"><sub>
<b>Web pages</b>&nbsp;&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P01.html">P01</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P03.html">P03</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P05.html">P05</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P07.html">P07</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P09.html">P09</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P11.html">P11</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P13.html">P13</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P15.html">P15</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P17.html">P17</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P19.html">P19</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P21.html">P21</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P23.html">P23</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P25.html">P25</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P27.html">P27</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P29.html">P29</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P37.html">P37</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P48.html">P48</a><br>
<b>Text notes</b>&nbsp;&nbsp;<a href="./research/nishi-video-reading-final/最终版/P01.md">P01</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/最终版/P03.md">P03</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/最终版/P05.md">P05</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/最终版/P07.md">P07</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/最终版/P09.md">P09</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/最终版/P11.md">P11</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/最终版/P13.md">P13</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/最终版/P15.md">P15</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/最终版/P17.md">P17</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/最终版/P19.md">P19</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/最终版/P21.md">P21</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/最终版/P23.md">P23</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/最终版/P25.md">P25</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/最终版/P27.md">P27</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/最终版/P29.md">P29</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/最终版/P37.md">P37</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/最终版/P48.md">P48</a><br>
<b>Data</b>&nbsp;&nbsp;<a href="./research/nishi-video-reading-final/数据/P01.json">P01</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/数据/P03.json">P03</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/数据/P05.json">P05</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/数据/P07.json">P07</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/数据/P09.json">P09</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/数据/P11.json">P11</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/数据/P13.json">P13</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/数据/P15.json">P15</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/数据/P17.json">P17</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/数据/P19.json">P19</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/数据/P21.json">P21</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/数据/P23.json">P23</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/数据/P25.json">P25</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/数据/P27.json">P27</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/数据/P29.json">P29</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/数据/P37.json">P37</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/数据/P48.json">P48</a>
</sub></p>

</details>

<a name="start"></a>

## Quick start

```bash
git clone https://github.com/Renhuai123/ziwei-doushu.git
cd ziwei-doushu
npm ci
npm run dev
```

For the type check and regression tests, open a second terminal in the same directory.

```bash
npm run typecheck
npm test
```

Open [localhost:3000/chart](http://localhost:3000/chart). Charting runs in the browser without an API key. The hosted interpretation library, AI prompts, backend routes, accounts and payments are outside the scope of this repository.

## What the engine handles

| Feature | Notes |
|---|---|
| True solar time | Longitude offset plus the equation of time, so births near hour boundaries are not off by one double-hour |
| China DST | 1986–1991 daylight-saving periods are detected (not subtracted automatically; convert the clock reading with `clock-adjust.ts` once the user confirms) |
| Leap months | Four configurable conventions (previous month / next month / split by day / same month) |
| Late Zi hour | 23:00–23:59 is charted on the next day, 00:00–00:59 on the same day; with a birthplace the cutoff uses true solar time (same as the hour branch); switchable |
| Star brightness | 7 levels (庙 旺 得 利 平 不 陷); brightness tables of different schools are switchable, not hard-coded |
| Four Transformations | Natal, decade (大限) and annual (流年) transformations, plus flying-star self-transformations |
| Twelve spirits | Natal layer by year branch, annual layer by the annual branch |
| Patterns | 1,100+ lines of pattern rules (紫府同宫, 日月并明, 七杀朝斗, …) |

Engine code lives in `lib/ziwei/` (entry point: `generateChart()` in `algorithm.ts`). Inputs are a **Gregorian** date and an **hour branch index 0–11** (子 = 0 … 亥 = 11), not a clock hour.

<a name="datasets"></a>

## Look up a chart offline

The [release](https://github.com/Renhuai123/ziwei-doushu/releases/tag/final-edition) groups charts by year in the sixty-year cycle. Use Node.js 18 or later, the GitHub CLI and zstd. Start in an empty directory and look up the file for the date you want.

```bash
gh release download final-edition --repo Renhuai123/ziwei-doushu \
  -p "solar-to-universal-bc4713-ad2099.jsonl.zst" \
  -p "global-true-solar-time.jsonl.zst" -p "yangzhai-64-tianji.json.zst" \
  -p "query-offline.mjs" -p "MANIFEST.json" -p "SHA256SUMS.txt"
shasum -a 256 -c SHA256SUMS.txt --ignore-missing
node query-offline.mjs --date 1985-07-04 --time 20:10 --gender male --city 上海 --dir .
```

Look for `datasetPointer.shardFile` in the output. This example uses the Yichou file. For another date, substitute the file returned by your query and repeat the same birth details below.

```bash
gh release download final-edition --repo Renhuai123/ziwei-doushu -p "jiazi-01-yichou.jsonl.zst"
shasum -a 256 -c SHA256SUMS.txt --ignore-missing
node query-offline.mjs --date 1985-07-04 --time 20:10 --gender male --city 上海 --dir . --extract
```

Ouranic v3.2 generated 896,313,600 readings across 13 topics and 6,220,800 palace shifts. The calendar index spans 4713 BCE to 2099 CE. The raw JSONL takes about 2.36 TB. See the [manifest](https://github.com/Renhuai123/ziwei-doushu/releases/download/final-edition/MANIFEST.json) for file sizes, checksums and licensing.

<details>
<summary>Smaller downloads and earlier editions</summary>

[v5.0](https://github.com/Renhuai123/ziwei-doushu/releases/tag/v5.0-1950-2050) contains natal readings for 885,360 charts from 1950 through 2050. Download one year or the full 332 MB archive. [v6.0](https://github.com/Renhuai123/ziwei-doushu/releases/tag/v6.0-all-humanity) and [v4.0](https://github.com/Renhuai123/ziwei-doushu/releases/tag/v4.0-13d) are also available.

- Every real solar date from **1950 to 2050** (101 years) × 12 double-hours × male/female; one chart per line (JSON Lines, 100% schema-compatible with `v4.0-13d`).
- Fields: `k` key, `y`/`m`/`d` solar date, `h` double-hour index 0–11 (not clock hours), `g` gender, `ms` first major star of the Life Palace (`null` if empty), `t` character counts, `c` the 13 topic readings in Markdown.

```bash
gh release download v5.0-1950-2050 --repo Renhuai123/ziwei-doushu \
  -p "year-1990.jsonl.zst" -p "SHA256SUMS.txt"
shasum -a 256 -c SHA256SUMS.txt --ignore-missing
zstd -d --long=27 year-1990.jsonl.zst
```

## Sample dataset (518,400 charts)

Download from [Releases](https://github.com/Renhuai123/ziwei-doushu/releases/tag/v3.0-samples) (3 parts, 5.5 GB in total). Each sample is generated from `birthInfo`:

- `year` / `month` / `day`: **Gregorian** date, 1924–1983 (one full 60-year cycle), days 1–30 of every month
- `hour`: **hour branch index 0–11** (子 = 0 … 亥 = 11), *not* a clock hour; the `hHH` part of each file name is the same index
- `gender`: `male` / `female`; `longitude` is fixed at 120 (no local true-solar-time correction)

**Known issue:** about 2,520 samples (0.49%) carry dates that do not exist: Feb 30, and Feb 29 in non-leap years. The engine silently rolled them over to Mar 1–2, so their content duplicates the Mar 1–2 samples. Filter out `month = 2 && day = 30`, and `month = 2 && day = 29` in non-leap years. From 2026-10-03 the engine rejects non-existent dates.

</details>

## Lecture materials and project history

[Browse 1,848 short quotations](./docs/tianji-ziwei/) by lecture and click a timestamp to play that passage. In [lecture 2](https://www.bilibili.com/video/BV1KJsLekEfA?p=3&t=1527), Ni discusses the limits of reading family relationships from a chart.

[Illustrated notes](./research/nishi-video-reading/康奈尔笔记/) · [Summaries](./research/nishi-video-reading/summaries/) · [80 side-by-side examples](./research/nishi-video-reading-sanjia/) · [Earlier updates](https://github.com/Renhuai123/ziwei-doushu/blob/220fc4dc57aa91bc37e9b7cb3e12a8f7bd051740/README.en.md)

## License

| Part | License |
|---|---|
| Code (`lib/`, `app/`, `components/`) | [MIT](./LICENSE) |
| Final edition dataset | See the [release manifest](https://github.com/Renhuai123/ziwei-doushu/releases/download/final-edition/MANIFEST.json) for the terms covering data, quotations and GeoNames coordinates. |
| Datasets (Releases: 518,400-chart samples v3.0, 13-topic interpretations v4.0, lightweight natal v5.0 & all-humanity full-lifecycle v6.0) | [CC BY 4.0](./DATASET-LICENSE): free for research, AI training, open-source & commercial use with attribution to Ouranic ([ouranic.cn](https://ouranic.cn) / [ouranic.ai](https://ouranic.ai)) |
| Classical texts | Public domain |
| Ni Haixia quotes (`docs/tianji-ziwei/`) | [CC BY-NC-SA 4.0](./docs/tianji-ziwei/LICENSE.md): **non-commercial only** |
| Research directories (`research/nishi-video-reading/` frame-by-frame study, [`-sanjia/`](./research/nishi-video-reading-sanjia/) independent study notes, [`-final/`](./research/nishi-video-reading-final/) merged final edition) | Code [MIT](./research/nishi-video-reading/LICENSE); docs CC BY 4.0 (as in the original repo). Short quotations of Ni Haixia inside it are **not covered**: copyright stays with the rights holder and they are quoted for study only; bulk reuse of them falls under the [CC BY-NC-SA 4.0](./docs/tianji-ziwei/LICENSE.md) terms of the quotes above |

Contributions are welcome. Please read [CONTRIBUTING.md](./CONTRIBUTING.md); questions go to [Discussions](https://github.com/Renhuai123/ziwei-doushu/discussions).
