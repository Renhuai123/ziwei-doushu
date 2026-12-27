<div align="center">

# Zi Wei Dou Shu · Open-Source Charting Engine

### Algorithms are openly shared traditional wisdom; they shouldn’t be locked behind walls.

[![CI](https://github.com/Renhuai123/ziwei-doushu/actions/workflows/ci.yml/badge.svg)](https://github.com/Renhuai123/ziwei-doushu/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/code-MIT-blue.svg)](./LICENSE)
[![Dataset: CC BY 4.0](https://img.shields.io/badge/dataset-CC%20BY%204.0-green.svg)](./DATASET-LICENSE)

[简体中文](./README.md) · [繁體中文](./README.zh-Hant.md) · **English** · [日本語](./README.ja.md)

**Product site** · International [ouranic.ai](https://ouranic.ai/?from=gh-readme-en) · Mainland China [ouranic.cn](https://ouranic.cn/?from=gh-readme-en)

</div>

**Lecture archive** · GPT-6.2 Astra · Kimi K3.1 Pro · DeepSeek V4.1 Flash

<table>
<thead>
<tr>
<th width="174" nowrap>Episodes</th>
<th width="174" nowrap>Video frames</th>
<th width="174" nowrap>Subtitle cues</th>
<th width="174" nowrap>Notebooks</th>
<th width="174" nowrap>Sections</th>
<th width="174" nowrap>Edited entries</th>
</tr>
</thead>
<tbody>
<tr>
<td align="center" nowrap>17</td>
<td align="center" nowrap>1,604,675</td>
<td align="center" nowrap>23,282</td>
<td align="center" nowrap>51</td>
<td align="center" nowrap>613</td>
<td align="center" nowrap><a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/"><b>26,337</b></a></td>
</tr>
</tbody>
</table>

**Chart dataset** · 896,313,600 Total passages · Raw JSONL **2.362&nbsp;TB**

<table>
<thead>
<tr>
<th width="140" align="left" nowrap>Version</th>
<th width="110" align="left" nowrap>Released</th>
<th width="170" align="left" nowrap>Coverage</th>
<th width="110" align="right" nowrap>Charts</th>
<th width="90" align="center" nowrap>Natal</th>
<th width="100" align="center" nowrap>Decades</th>
<th width="90" align="center" nowrap>Years</th>
<th width="140" align="right" nowrap>Raw JSONL</th>
<th width="140" align="right" nowrap>Compressed</th>
</tr>
</thead>
<tbody>
<tr>
<td nowrap><a href="https://github.com/Renhuai123/ziwei-doushu/releases/tag/v3.0-samples">v3.0</a></td>
<td nowrap>2026-05</td>
<td nowrap>1924–1983</td>
<td align="right" nowrap>518,400</td>
<td colspan="3" align="center" nowrap>Samples</td>
<td align="right" nowrap>—</td>
<td align="right" nowrap>5.5&nbsp;GB</td>
</tr>
<tr>
<td nowrap><a href="https://github.com/Renhuai123/ziwei-doushu/releases/tag/v4.0-13d">v4.0</a></td>
<td nowrap>2026-10</td>
<td nowrap>1950–2026</td>
<td align="right" nowrap>674,976</td>
<td align="center">●</td>
<td align="center">○</td>
<td align="center">○</td>
<td align="right" nowrap>~57&nbsp;GB</td>
<td align="right" nowrap>161&nbsp;MB</td>
</tr>
<tr>
<td nowrap><a href="https://github.com/Renhuai123/ziwei-doushu/releases/tag/v5.0-1950-2050">v5.0</a></td>
<td nowrap>2026-12</td>
<td nowrap>1950–2050</td>
<td align="right" nowrap>885,360</td>
<td align="center">●</td>
<td align="center">○</td>
<td align="center">○</td>
<td align="right" nowrap>68.52&nbsp;GB</td>
<td align="right" nowrap>332&nbsp;MB</td>
</tr>
<tr>
<td nowrap><a href="https://github.com/Renhuai123/ziwei-doushu/releases/tag/v6.0-all-humanity">v6.0</a></td>
<td nowrap>2026-12</td>
<td nowrap>1900–2099</td>
<td align="right" nowrap>516,984</td>
<td align="center">●</td>
<td align="center">●</td>
<td align="center">●</td>
<td align="right" nowrap><b>1.790&nbsp;TB</b></td>
<td align="right" nowrap>30.16&nbsp;GB</td>
</tr>
<tr>
<td nowrap><a href="https://github.com/Renhuai123/ziwei-doushu/releases/tag/final-edition"><b>Final&nbsp;edition</b></a></td>
<td nowrap>2026-12</td>
<td nowrap><b>60-year&nbsp;cycle</b></td>
<td align="right" nowrap><b>518,400</b></td>
<td align="center">●</td>
<td align="center">●</td>
<td align="center">●</td>
<td align="right" nowrap><b>2.362&nbsp;TB</b></td>
<td align="right" nowrap><b>38.58&nbsp;GB</b></td>
</tr>
</tbody>
</table>

## 1. Background and purpose

Ni Haixia’s *Tian Ji* lectures preserve a valuable record of how traditional Chinese astrology was taught. Classical texts often express a rule in a few words. By placing charts side by side, Ni shows how a change in the palaces can lead to a different reading of the same pattern. **We started this open-source project so that readers can study the texts, follow the reasoning and build on the work.**

We processed [1,604,675 frames across 17 episodes](./research/nishi-video-reading/README.md#五数字总览). GPT-6.2 Astra, Kimi K3.1 Pro and DeepSeek V4.1 Flash took notes independently. We compared the drafts and revisited the recordings to compile [26,337 time-coded entries](https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/).

We also published the charting engine and [**2.362 TB of raw data**](#open-data). Across **518,400 charts**, the v3.2 engine generated **896,313,600 passages** covering natal charts, twelve ten-year periods and annual readings through age 120. The full download is 38.58 GB compressed. Individual files are available separately.

Zi Wei Dou Shu is our first project at [Ouranic](https://ouranic.ai/?from=gh-readme-en). We want to bring classical texts, lectures and practical tools together. A reader studying the four related palaces could go from a passage in a book to the moment Ni draws the connections, then trace them on another chart.

[Lecture notes](https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/) · [Gallery](#gallery) · [Download data](https://github.com/Renhuai123/ziwei-doushu/releases/tag/final-edition) · [Run locally](#start) · [Latest update](#latest)

## 2. Methods and implementation

<p><img src="./docs/guide/overview-en.svg#gh-light-mode-only" alt="17 lectures lead to 26,337 entries. Birth data determine a chart. A calendar index locates readings for 518,400 charts." width="100%"><img src="./docs/guide/overview-en-dark.svg#gh-dark-mode-only" alt="17 lectures lead to 26,337 entries. Birth data determine a chart. A calendar index locates readings for 518,400 charts." width="100%"></p>

<p align="center"><a href="#reading-example">Read a passage</a> · <a href="#chart-example">Trace a chart</a> · <a href="#index-example">Look up a file</a> · <a href="#results">Results</a></p>

<a name="reading-example"></a>

### 1. Where is “here” on the board?

Look at the top left of [section 14 of P03](https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-14.html). In cue 544, Ni points to the Life Palace, but his hand hides part of the writing. In cue 545, he moves his hand and [the word for Life appears next to Si](https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P03.html#块14-说法26).

<p align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-14.html"><img src="https://renhuai123.github.io/nishi-ziwei-biji/huamian/P03/f0039479.jpg" alt="Cue 544. Ni’s hand covers part of the Si cell." width="49%"></a> <a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P03.html#块14-说法26"><img src="https://renhuai123.github.io/nishi-ziwei-biji/huamian/P03/f0039566.jpg" alt="Cue 545. The word for Life appears beside Si." width="49%"></a></p>

Trace the triangle from Si to You and Chou, then follow the line from Si to the opposite palace, Hai. The three drawings use different colors and line styles. Compare the endpoints in each one.

<table>
<tr><th align="center" width="33%">Astra</th><th align="center" width="34%">Kimi</th><th align="center" width="33%">DeepSeek</th></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Astra/%E5%9D%9714-1.svg" alt="Three-way &amp; four-square aspects · P03 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Kimi/%E5%9D%9714-1.svg" alt="Three-way &amp; four-square aspects · P03 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-DeepSeek/%E5%9D%9714-1.svg" alt="Three-way &amp; four-square aspects · P03 · DeepSeek" width="100%"></a></td>
</tr>
</table>

All three sketches connect the same palaces. The [recording leaves one detail open](https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P03.html#块14-说法29). Did the diagonal end in an arrowhead?

**P03 · 20:27–22:43**　[Compare all three notes and frames](https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-14.html) · [Read the edited entry](https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P03.html#块14-说法26) · [More examples](#gallery)

### 2. From a recording to a searchable entry

**Align the sources.** We split 17 episodes into 613 sections and paired each of the 23,282 subtitle cues with a frame. Astra, Kimi and DeepSeek independently recorded speech, gestures and writing. Their interpretations sit apart from those observations. The archive contains [51 notebooks and 3,121 drawings](./research/nishi-video-reading-sanjia/).

**Resolve differences.** We aligned accounts of the same event, listened to the audio for spoken words and checked adjacent frames for handwriting and gestures. Reviewers chose between drafts with the authors’ names hidden. When none fit, they wrote a new entry. Unresolved readings retain the alternatives and the reasons for doubt.

<p align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P01.html#第17块"><img src="./docs/final-showcase/final-rows.png" alt="A comparison of three notes in P01. Blue marks a selected draft and purple marks a rewrite." width="720"></a></p>

In this [P01 example](https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P01.html#第17块), **blue** marks a selected draft and **purple** marks a rewrite. You can find each entry in the [JSON files](./research/nishi-video-reading-final/数据/) by episode, section and entry number. [Review method](./research/nishi-video-reading-final/README.md#三怎么做出来的)

How can the same pattern lead to a different reading? In [P11, section 6](https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P11.html#块6-说法18), Ni swaps the Life and Travel palaces to compare staying at home with moving away. The preceding entry describes where he points.

<a name="chart-example"></a>

### 3. Why can the same clock time give two charts?

Take a [regression test](./scripts/regression/form-true-solar-day.test.ts) for 23:30 on 31 January 2000. Keep the time zone at UTC+8 and move the birthplace from 120° E to 100° E.

Those 20 degrees of longitude account for 80 minutes. The equation of time adds a correction of about −13 minutes on that date. The two [solar times](./lib/ziwei/true-solar-time.ts) now fall on opposite sides of 23:00. Under the default late Zi rule one chart uses 1 February and the other uses 31 January.

<p><img src="./docs/guide/solar-en.svg#gh-light-mode-only" alt="100° E gives 21:56:56, Hai on 31 January. 120° E gives 23:16:56, Zi on 1 February." width="100%"><img src="./docs/guide/solar-en-dark.svg#gh-dark-mode-only" alt="100° E gives 21:56:56, Hai on 31 January. 120° E gives 23:16:56, Zi on 1 February." width="100%"></p>

**Follow the 120° E example.** The [chart entry point](./lib/ziwei/chart-entry.ts) passes the adjusted date and hour branch to the [engine](./lib/ziwei/algorithm.ts). The diagram shows only the 14 major stars. Start at Chou, the green Life Palace with Tianji. Find Jumen in Si, Tiantong in You and Tianliang opposite in Wei.

<p><img src="./docs/guide/chart-en.svg#gh-light-mode-only" alt="Tianji in the Life Palace at Chou, Career at Si, Wealth at You and Travel at Wei." width="100%"><img src="./docs/guide/chart-en-dark.svg#gh-dark-mode-only" alt="Tianji in the Life Palace at Chou, Career at Si, Wealth at You and Travel at Wei." width="100%"></p>

The lecture starts at Si. This example starts at Chou. The triangle stays the same, but **the opposite palace moves from Hai to Wei**. [Compare the lecture drawings](#reading-example).

<details>
<summary>Two entry points for developers</summary>

With clock time and longitude, call [`generateTrueSolarChart`](./lib/ziwei/chart-entry.ts). It derives the date and hour branch from the same solar time. If you already have the adjusted date and branch, use [`generateChart`](./lib/ziwei/algorithm.ts) with `hour` from 0 (Zi) to 11 (Hai). The [entry point tests](./scripts/regression/chart-entry.test.ts) compare palace and star placements and transformations.

</details>

Search the [excerpts from the Zi Wei Dou Shu Quan Shu](./lib/classics/data/quanshu.ts) for the four related palaces and compare the [selection logic in the code](./lib/ziwei/patterns.ts).

<a name="index-example"></a>

### 4. Which file contains a given chart?

The [final dataset](https://github.com/Renhuai123/ziwei-doushu/releases/tag/final-edition) has one file for each year of the sixty-year cycle, with 8,640 charts per file. Start with the index, then download the single file it names.

For a male born in Shanghai at 20:10 on 4 July 1985, the offline tool converts the clock reading to solar time. The calendar index gives month 5, day 17 of the Yichou year. Adding the Xu hour and sex gives the chart key `01-05-17-10-male`.

<p><img src="./docs/guide/lookup-en.svg#gh-light-mode-only" alt="Chart 01-05-17-10-male is stored in jiazi-01-yichou.jsonl.zst." width="100%"><img src="./docs/guide/lookup-en-dark.svg#gh-dark-mode-only" alt="Chart 01-05-17-10-male is stored in jiazi-01-yichou.jsonl.zst." width="100%"></p>

The initial `01` selects the Yichou file. This example needs about **666 MB** including the indexes and tools. Run the [lookup commands](#datasets) to retrieve natal readings, 12 ten-year periods and yearly readings for ages 1 to 120.

<a name="results"></a>

## 3. Results

<table>
  <thead>
    <tr><th width="156">Resource</th><th>What you can do</th></tr>
  </thead>
  <tbody>
    <tr><td><a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/">Lecture notes</a></td><td>Browse 26,337 entries by time, including speech, diagrams and gestures.</td></tr>
    <tr><td><a href="./lib/ziwei/">Charting engine</a></td><td>Generate a chart locally and check the calculations behind each placement.</td></tr>
    <tr><td><a href="#datasets">Chart dataset</a></td><td>Look up natal, ten-year and annual readings for 518,400 charts.</td></tr>
  </tbody>
</table>

<a name="open-data"></a>

### Inside the 2.362 TB dataset

Each chart covers 13 topics at three scales. There is one natal reading per topic, one for each of 12 ten-year periods and one for every age from 1 to 120. That gives **1,729 passages per chart**.

<p><a href="https://github.com/Renhuai123/ziwei-doushu/releases/tag/final-edition#gh-light-mode-only"><img src="./docs/guide/dataset-en.svg" alt="2.362 TB of JSONL compresses to 38.58 GB. Each of 518,400 charts has 1,729 passages, for 896,313,600 in total." width="100%"></a><a href="https://github.com/Renhuai123/ziwei-doushu/releases/tag/final-edition#gh-dark-mode-only"><img src="./docs/guide/dataset-en-dark.svg" alt="2.362 TB of JSONL compresses to 38.58 GB. Each of 518,400 charts has 1,729 passages, for 896,313,600 in total." width="100%"></a></p>

**[Download the dataset](https://github.com/Renhuai123/ziwei-doushu/releases/tag/final-edition)** · [Look up a chart](#datasets) · [Manifest](https://github.com/Renhuai123/ziwei-doushu/releases/download/final-edition/MANIFEST.json) · [SHA-256 checksums](https://github.com/Renhuai123/ziwei-doushu/releases/download/final-edition/SHA256SUMS.txt)

**Where do the 518,400 charts come from?** Each key combines a year in the 60-year cycle, 12 effective lunar months, 30 day numbers, 12 hour branches and two sex values. That gives `60 × 12 × 30 × 12 × 2` combinations. Ouranic v3.2 generated these readings for study and comparison. The counts measure output volume and provide no estimate of predictive accuracy.

The calendar index spans 2,488,070 days from 4713 BCE to 2099 CE. The release also includes solar-time data for 35,050 locations across 241 countries and territories, plus 6,220,800 entries for monthly, daily and hourly palace shifts.

<a name="latest"></a>

### Latest update (2026-12-15)

<a name="revised-notes-for-all-17-episodes-of-tian-ji"></a>

**Lecture notes.** We revisited 74 open questions and checked 344 related entries. We revised the text of 272 entries and annotated 146 others. We resolved 29 questions and reclassified three previously confirmed entries as tentative.

> **26,289 confirmed · 47 tentative · 1 unresolved**
>
> These labels describe how well the recording supports each entry. The review was automated. A full human review is still pending.

[48 open questions](https://renhuai123.github.io/nishi-ziwei-biji/daijie/) · [Speech and handwriting in P25](https://renhuai123.github.io/nishi-ziwei-biji/daijie/#P25-块17-说法5) · [Chinese notes](./research/nishi-video-reading-final/最终版/) · [JSON files](./research/nishi-video-reading-final/数据/)

<a name="final-edition-of-the-chart-dataset"></a>

**Chart dataset.** The [final edition](https://github.com/Renhuai123/ziwei-doushu/releases/tag/final-edition) includes natal readings, 12 ten-year periods and annual readings for ages 1 through 120. The 2.362 TB of JSONL compresses to 38.58 GB. To look up one chart, [download the index and the relevant file](#datasets).

[Reading guide](#walkthrough) · [80 comparisons](#gallery) · [16 early drawings](#sketches) · [Charting engine](#engine)

<details>
<summary>How we compared three sets of notes, with links to each episode</summary>

Astra, Kimi and DeepSeek each took notes independently. We compared the three versions across 613 sections. The final text uses 18,234 entries from Astra, 3,827 from Kimi and 1,406 from DeepSeek. We rewrote another 2,870 after checking the source material.

<p align="center">
<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/#gh-light-mode-only"><img src="./docs/final-progress/progress-en-light.svg" width="900" alt="Progress of all 17 episodes: blocks per episode, how many blocks finished steps ① diff, ③ Kimi blind read, ③ DeepSeek blind read, ④ match, ⑤ ruling and ⑥ final pick, which model did steps ⑤⑥, and whether the episode recap is finalized"></a>
<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/#gh-dark-mode-only"><img src="./docs/final-progress/progress-en-dark.svg" width="900" alt="Progress of all 17 episodes: blocks per episode, how many blocks finished steps ① diff, ③ Kimi blind read, ③ DeepSeek blind read, ④ match, ⑤ ruling and ⑥ final pick, which model did steps ⑤⑥, and whether the episode recap is finalized"></a>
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

<a name="engine"></a>

## What the engine handles

| Feature | Notes |
|---|---|
| True solar time | Longitude offset plus the equation of time, so births near hour boundaries are not off by one double-hour |
| Daylight saving | Mainland China 1986–1991 ([dst-cn.ts](./lib/ziwei/dst-cn.ts)) and the Hong Kong, Macao and Taiwan records ([dst-regions.ts](./lib/ziwei/dst-regions.ts)) are detected (not subtracted automatically; convert the clock reading with `clock-adjust.ts` once the user confirms) |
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

One direction we would like to explore is the course material on traditional house layouts. The [release](https://github.com/Renhuai123/ziwei-doushu/releases/tag/final-edition) includes `yangzhai-64-tianji.json.zst`, which pairs eight family roles with eight directions. We hope to let readers move from a floor plan to the relevant passage in the lectures.

[Browse 1,848 short quotations](./docs/tianji-ziwei/) by lecture and click a timestamp to play that passage. In [lecture 2](https://www.bilibili.com/video/BV1KJsLekEfA?p=3&t=1527), Ni discusses the limits of reading family relationships from a chart.

[Illustrated notes](./research/nishi-video-reading/康奈尔笔记/) · [Summaries](./research/nishi-video-reading/summaries/) · [80 side-by-side examples](./research/nishi-video-reading-sanjia/) · [Earlier updates](https://github.com/Renhuai123/ziwei-doushu/blob/220fc4dc57aa91bc37e9b7cb3e12a8f7bd051740/README.en.md)

<a name="walkthrough"></a>

### How to read the notes

These screenshots show P01 during editing. Select an image to see the current entry in Chinese.

**Locate a passage.** A question sits on the left, the words and time in the middle, and the frame on the right. If Ni says “here,” look across the row.

<p align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/biji/P01-Astra.html"><img src="./docs/final-showcase/cornell-notes.png" alt="Locate a passage. A question sits on the left, the words and time in the middle, and the frame on the right. If Ni says “here,” look across the row." width="680"></a></p>

**Compare the drawings.** The first uses boxes. The other two show circles. Check the recording to see which connections were drawn on the board and which came from the note-taker.

<p align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P01.html#第17块"><img src="./docs/final-showcase/final-drawings.png" alt="Compare the drawings. The first uses boxes. The other two show circles. Check the recording to see which connections were drawn on the board and which came from the note-taker." width="780"></a></p>

**Check the arrowhead.** An earlier draft left its shape open. The curved tip stops just short of the first stroke of the character below it.

<p align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/daijie/#P01-块16-说法11"><img src="./docs/final-showcase/open-questions.png" alt="Check the arrowhead. An earlier draft left its shape open. The curved tip stops just short of the first stroke of the character below it." width="650"></a></p>

**Review the episode.** Compare timestamps, quotations and counts to spot gaps. A longer notebook does not establish greater accuracy.

<p align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01.html"><img src="./docs/final-showcase/three-models-glance.png" alt="Review the episode. Compare timestamps, quotations and counts to spot gaps. A longer notebook does not establish greater accuracy." width="740"></a></p>

<a name="gallery"></a>

### The same passage, three drawings

The [first comparison](#reading-example) appears above. Explore 11 more here and open the remaining 68 by episode. **Each row shows the same passage.** Select a drawing to see the frames, subtitles and notes in Chinese. These are reconstructions and may contain mistakes.

[Choose episodes](#all-episodes) · [16 early drawings](#sketches) · [Reading guide](#walkthrough) · [Latest update](#latest)

#### Palaces and their connections

In the first two rows, locate the Life Palace and its opposite. In the next two, compare adjacent stars with stars linked across the chart.

<table>
<tr><th align="center" width="33%">Astra</th><th align="center" width="34%">Kimi</th><th align="center" width="33%">DeepSeek</th></tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-09.html"><b>Three palaces read alongside Life</b></a>　<sub>P03 · 12:52–14:25</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Astra/%E5%9D%9709-1.svg" alt="Three palaces read alongside Life · P03 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Kimi/%E5%9D%9709-1.svg" alt="Three palaces read alongside Life · P03 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-DeepSeek/%E5%9D%9709-1.svg" alt="Three palaces read alongside Life · P03 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-07.html"><b>Four palaces with Life in You</b></a>　<sub>P15 · 10:33–12:56</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-07.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Astra/%E5%9D%9707-1.svg" alt="Four palaces with Life in You · P15 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-07.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Kimi/%E5%9D%9707-1.svg" alt="Four palaces with Life in You · P15 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-07.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-DeepSeek/%E5%9D%9707-1.svg" alt="Four palaces with Life in You · P15 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-12.html"><b>Sun and Moon flanking wealth</b></a>　<sub>P07 · 17:19–19:21</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-12.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P07-Astra/%E5%9D%9712-1.svg" alt="Sun and Moon flanking wealth · P07 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-12.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P07-Kimi/%E5%9D%9712-1.svg" alt="Sun and Moon flanking wealth · P07 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-12.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P07-DeepSeek/%E5%9D%9712-1.svg" alt="Sun and Moon flanking wealth · P07 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-02.html"><b>Ju Men and Tai Yang meet the Life palace</b></a>　<sub>P15 · 01:53–03:21</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-02.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Astra/%E5%9D%9702-2.svg" alt="Ju Men and Tai Yang meet the Life palace · P15 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-02.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Kimi/%E5%9D%9702-1.svg" alt="Ju Men and Tai Yang meet the Life palace · P15 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-02.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-DeepSeek/%E5%9D%9702-1.svg" alt="Ju Men and Tai Yang meet the Life palace · P15 · DeepSeek" width="100%"></a></td>
</tr>
</table>

#### Ages, stars and transformations

Find ages 2–11 and 12–21 in the first row. One drawing puts them inside the chart, another on a timeline.

<table>
<tr><th align="center" width="33%">Astra</th><th align="center" width="34%">Kimi</th><th align="center" width="33%">DeepSeek</th></tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-24.html"><b>The first ten-year period in Water Two</b></a>　<sub>P07 · 36:41–37:50</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-24.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P07-Astra/%E5%9D%9724-1.svg" alt="The first ten-year period in Water Two · P07 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-24.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P07-Kimi/%E5%9D%9724-1.svg" alt="The first ten-year period in Water Two · P07 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-24.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P07-DeepSeek/%E5%9D%9724-1.svg" alt="The first ten-year period in Water Two · P07 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-15.html"><b>Wenchang and Hua Ji</b></a>　<sub>P07 · 22:05–23:32</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P07-Astra/%E5%9D%9715-1.svg" alt="Wenchang and Hua Ji · P07 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P07-Kimi/%E5%9D%9715-1.svg" alt="Wenchang and Hua Ji · P07 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P07-DeepSeek/%E5%9D%9715-1.svg" alt="Wenchang and Hua Ji · P07 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-08.html"><b>Ke, Quan and Lu together</b></a>　<sub>P25 · 09:45–10:56</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-08.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-Astra/%E5%9D%9708-1.svg" alt="Ke, Quan and Lu together · P25 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-08.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-Kimi/%E5%9D%9708-1.svg" alt="Ke, Quan and Lu together · P25 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-08.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-DeepSeek/%E5%9D%9708-1.svg" alt="Ke, Quan and Lu together · P25 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-01.html"><b>The midday Sun</b></a>　<sub>P15 · 00:00–01:53</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-01.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Astra/%E5%9D%9701-1.svg" alt="The midday Sun · P15 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-01.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Kimi/%E5%9D%9701-1.svg" alt="The midday Sun · P15 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-01.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-DeepSeek/%E5%9D%9701-1.svg" alt="The midday Sun · P15 · DeepSeek" width="100%"></a></td>
</tr>
</table>

#### Gestures, directions and analogies

Compare the palm and the nine-cell grid. In the final row, follow the tornado’s path past three houses and check the direction against the recording.

<table>
<tr><th align="center" width="33%">Astra</th><th align="center" width="34%">Kimi</th><th align="center" width="33%">DeepSeek</th></tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-15.html"><b>Counting on the fingers: Liu Ren</b></a>　<sub>P25 · 19:00–21:03</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-Astra/%E5%9D%9715-1.svg" alt="Counting on the fingers: Liu Ren · P25 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-Kimi/%E5%9D%9715-1.svg" alt="Counting on the fingers: Liu Ren · P25 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-DeepSeek/%E5%9D%9715-1.svg" alt="Counting on the fingers: Liu Ren · P25 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-24.html"><b>The Later Heaven trigrams on the palm</b></a>　<sub>P29 · 33:42–35:06</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-24.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-Astra/%E5%9D%9724-1.svg" alt="The Later Heaven trigrams on the palm · P29 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-24.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-Kimi/%E5%9D%9724-1.svg" alt="The Later Heaven trigrams on the palm · P29 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-24.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-DeepSeek/%E5%9D%9724-1.svg" alt="The Later Heaven trigrams on the palm · P29 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-13.html"><b>A tornado and three houses</b></a>　<sub>P19 · 18:41–20:24</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-13.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-Astra/%E5%9D%9713-1.svg" alt="A tornado and three houses · P19 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-13.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-Kimi/%E5%9D%9713-1.svg" alt="A tornado and three houses · P19 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-13.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-DeepSeek/%E5%9D%9713-2.svg" alt="A tornado and three houses · P19 · DeepSeek" width="100%"></a></td>
</tr>
</table>

<a name="all-episodes"></a>

#### The other 68 comparisons by episode

<details>
<summary>P01 / P03　Analogies and palaces · 10 sets</summary>

<table>
<tr><th align="center" width="33%">Astra</th><th align="center" width="34%">Kimi</th><th align="center" width="33%">DeepSeek</th></tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-08.html"><b>A turtle in words and in pictures</b></a>　<sub>P01 · 07:03–07:51</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-08.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Astra/%E5%9D%9708-1.svg" alt="A turtle in words and in pictures · P01 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-08.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Kimi/%E5%9D%9708-1.svg" alt="A turtle in words and in pictures · P01 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-08.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-DeepSeek/%E5%9D%9708-1.svg" alt="A turtle in words and in pictures · P01 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-11.html"><b>Testing two names with the same stroke count</b></a>　<sub>P01 · 09:40–10:33</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-11.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Astra/%E5%9D%9711-1.svg" alt="Testing two names with the same stroke count · P01 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-11.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Kimi/%E5%9D%9711-1.svg" alt="Testing two names with the same stroke count · P01 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-11.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-DeepSeek/%E5%9D%9711-1.svg" alt="Testing two names with the same stroke count · P01 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-14.html"><b>A code among thieves</b></a>　<sub>P01 · 12:14–13:30</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Astra/%E5%9D%9714-1.svg" alt="A code among thieves · P01 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Kimi/%E5%9D%9714-1.svg" alt="A code among thieves · P01 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-DeepSeek/%E5%9D%9714-1.svg" alt="A code among thieves · P01 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-23.html"><b>Chen Ping and the accusations against him</b></a>　<sub>P01 · 22:00–23:01</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Astra/%E5%9D%9723-1.svg" alt="Chen Ping and the accusations against him · P01 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Kimi/%E5%9D%9723-1.svg" alt="Chen Ping and the accusations against him · P01 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-DeepSeek/%E5%9D%9723-1.svg" alt="Chen Ping and the accusations against him · P01 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-33.html"><b>Divination in the lecture’s classification</b></a>　<sub>P01 · 30:48–31:56</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-33.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Astra/%E5%9D%9733-1.svg" alt="Divination in the lecture’s classification · P01 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-33.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Kimi/%E5%9D%9733-1.svg" alt="Divination in the lecture’s classification · P01 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-33.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-DeepSeek/%E5%9D%9733-1.svg" alt="Divination in the lecture’s classification · P01 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-34.html"><b>A fish tank, form and spirit</b></a>　<sub>P01 · 31:56–32:39</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-34.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Astra/%E5%9D%9734-1.svg" alt="A fish tank, form and spirit · P01 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-34.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Kimi/%E5%9D%9734-1.svg" alt="A fish tank, form and spirit · P01 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-34.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-DeepSeek/%E5%9D%9734-1.svg" alt="A fish tank, form and spirit · P01 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-17.html"><b>The Siblings Palace and the eyebrows</b></a>　<sub>P03 · 26:13–28:06</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Astra/%E5%9D%9717-2.svg" alt="The Siblings Palace and the eyebrows · P03 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Kimi/%E5%9D%9717-1.svg" alt="The Siblings Palace and the eyebrows · P03 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-DeepSeek/%E5%9D%9717-2.svg" alt="The Siblings Palace and the eyebrows · P03 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-32.html"><b>Chen, Hua Ji and the stomach</b></a>　<sub>P03 · 50:12–51:58</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-32.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Astra/%E5%9D%9732-2.svg" alt="Chen, Hua Ji and the stomach · P03 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-32.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Kimi/%E5%9D%9732-1.svg" alt="Chen, Hua Ji and the stomach · P03 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-32.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-DeepSeek/%E5%9D%9732-2.svg" alt="Chen, Hua Ji and the stomach · P03 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-39.html"><b>Speech and the eyes</b></a>　<sub>P03 · 62:30–64:31</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-39.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Astra/%E5%9D%9739-1.svg" alt="Speech and the eyes · P03 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-39.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Kimi/%E5%9D%9739-1.svg" alt="Speech and the eyes · P03 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-39.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-DeepSeek/%E5%9D%9739-1.svg" alt="Speech and the eyes · P03 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-41.html"><b>Property and inheritance</b></a>　<sub>P03 · 66:18–67:59</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-41.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Astra/%E5%9D%9741-1.svg" alt="Property and inheritance · P03 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-41.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Kimi/%E5%9D%9741-1.svg" alt="Property and inheritance · P03 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-41.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-DeepSeek/%E5%9D%9741-2.svg" alt="Property and inheritance · P03 · DeepSeek" width="100%"></a></td>
</tr>
</table>

</details>

<details>
<summary>P05 / P07 / P09　Ziwei, Tanlang, Sun and Moon · 11 sets</summary>

<table>
<tr><th align="center" width="33%">Astra</th><th align="center" width="34%">Kimi</th><th align="center" width="33%">DeepSeek</th></tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-03.html"><b>The Heaven Pillar line and Ke</b></a>　<sub>P05 · 02:58–04:41</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P05-Astra/%E5%9D%9703-1.svg" alt="The Heaven Pillar line and Ke · P05 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P05-Kimi/%E5%9D%9703-1.svg" alt="The Heaven Pillar line and Ke · P05 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P05-DeepSeek/%E5%9D%9703-1.svg" alt="The Heaven Pillar line and Ke · P05 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-08.html"><b>Two nose shapes</b></a>　<sub>P05 · 11:12–12:53</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-08.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P05-Astra/%E5%9D%9708-1.svg" alt="Two nose shapes · P05 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-08.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P05-Kimi/%E5%9D%9708-2.svg" alt="Two nose shapes · P05 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-08.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P05-DeepSeek/%E5%9D%9708-2.svg" alt="Two nose shapes · P05 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-19.html"><b>Ziwei as a lone emperor</b></a>　<sub>P05 · 29:08–30:37</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-19.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P05-Astra/%E5%9D%9719-1.svg" alt="Ziwei as a lone emperor · P05 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-19.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P05-Kimi/%E5%9D%9719-1.svg" alt="Ziwei as a lone emperor · P05 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-19.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P05-DeepSeek/%E5%9D%9719-1.svg" alt="Ziwei as a lone emperor · P05 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-21.html"><b>The natal chart and its periods</b></a>　<sub>P05 · 32:08–33:49</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-21.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P05-Astra/%E5%9D%9721-1.svg" alt="The natal chart and its periods · P05 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-21.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P05-Kimi/%E5%9D%9721-2.svg" alt="The natal chart and its periods · P05 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-21.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P05-DeepSeek/%E5%9D%9721-1.svg" alt="The natal chart and its periods · P05 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-09.html"><b>Lines above the left eyebrow</b></a>　<sub>P07 · 12:24–14:04</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P07-Astra/%E5%9D%9709-1.svg" alt="Lines above the left eyebrow · P07 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P07-Kimi/%E5%9D%9709-1.svg" alt="Lines above the left eyebrow · P07 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P07-DeepSeek/%E5%9D%9709-1.svg" alt="Lines above the left eyebrow · P07 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-02.html"><b>Ziwei in Zi and Tanlang in Life</b></a>　<sub>P09 · 01:19–03:00</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-02.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Astra/%E5%9D%9702-1.svg" alt="Ziwei in Zi and Tanlang in Life · P09 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-02.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Kimi/%E5%9D%9702-1.svg" alt="Ziwei in Zi and Tanlang in Life · P09 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-02.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-DeepSeek/%E5%9D%9702-1.svg" alt="Ziwei in Zi and Tanlang in Life · P09 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-16.html"><b>Reversed Sun and Moon</b></a>　<sub>P09 · 21:01–22:20</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-16.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Astra/%E5%9D%9716-1.svg" alt="Reversed Sun and Moon · P09 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-16.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Kimi/%E5%9D%9716-1.svg" alt="Reversed Sun and Moon · P09 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-16.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-DeepSeek/%E5%9D%9716-1.svg" alt="Reversed Sun and Moon · P09 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-22.html"><b>An empty Children Palace</b></a>　<sub>P09 · 28:29–29:45</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-22.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Astra/%E5%9D%9722-1.svg" alt="An empty Children Palace · P09 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-22.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Kimi/%E5%9D%9722-1.svg" alt="An empty Children Palace · P09 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-22.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-DeepSeek/%E5%9D%9722-1.svg" alt="An empty Children Palace · P09 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-23.html"><b>Twelve palaces on the face</b></a>　<sub>P09 · 29:46–31:23</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Astra/%E5%9D%9723-2.svg" alt="Twelve palaces on the face · P09 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Kimi/%E5%9D%9723-2.svg" alt="Twelve palaces on the face · P09 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-DeepSeek/%E5%9D%9723-1.svg" alt="Twelve palaces on the face · P09 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-31.html"><b>Lines at the corner of the eye</b></a>　<sub>P09 · 43:12–44:55</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-31.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Astra/%E5%9D%9731-1.svg" alt="Lines at the corner of the eye · P09 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-31.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Kimi/%E5%9D%9731-1.svg" alt="Lines at the corner of the eye · P09 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-31.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-DeepSeek/%E5%9D%9731-1.svg" alt="Lines at the corner of the eye · P09 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-34.html"><b>The location of the kitchen</b></a>　<sub>P09 · 48:09–49:22</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-34.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Astra/%E5%9D%9734-1.svg" alt="The location of the kitchen · P09 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-34.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Kimi/%E5%9D%9734-1.svg" alt="The location of the kitchen · P09 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-34.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-DeepSeek/%E5%9D%9734-1.svg" alt="The location of the kitchen · P09 · DeepSeek" width="100%"></a></td>
</tr>
</table>

</details>

<details>
<summary>P11 / P13　Patterns and star combinations · 12 sets</summary>

<table>
<tr><th align="center" width="33%">Astra</th><th align="center" width="34%">Kimi</th><th align="center" width="33%">DeepSeek</th></tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-03.html"><b>The Broken Wing pattern</b></a>　<sub>P11 · 03:32–05:06</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-Astra/%E5%9D%9703-1.svg" alt="The Broken Wing pattern · P11 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-Kimi/%E5%9D%9703-1.svg" alt="The Broken Wing pattern · P11 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-DeepSeek/%E5%9D%9703-1.svg" alt="The Broken Wing pattern · P11 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-12.html"><b>Worry and thought in the lecture</b></a>　<sub>P11 · 17:12–18:43</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-12.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-Astra/%E5%9D%9712-1.svg" alt="Worry and thought in the lecture · P11 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-12.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-Kimi/%E5%9D%9712-1.svg" alt="Worry and thought in the lecture · P11 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-12.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-DeepSeek/%E5%9D%9712-1.svg" alt="Worry and thought in the lecture · P11 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-14.html"><b>Living-room placement and separation</b></a>　<sub>P11 · 20:24–21:50</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-Astra/%E5%9D%9714-1.svg" alt="Living-room placement and separation · P11 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-Kimi/%E5%9D%9714-1.svg" alt="Living-room placement and separation · P11 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-DeepSeek/%E5%9D%9714-1.svg" alt="Living-room placement and separation · P11 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-18.html"><b>Three readings of Wuqu and Qisha</b></a>　<sub>P11 · 25:50–27:38</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-18.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-Astra/%E5%9D%9718-1.svg" alt="Three readings of Wuqu and Qisha · P11 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-18.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-Kimi/%E5%9D%9718-1.svg" alt="Three readings of Wuqu and Qisha · P11 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-18.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-DeepSeek/%E5%9D%9718-1.svg" alt="Three readings of Wuqu and Qisha · P11 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-25.html"><b>Comparing two birth charts</b></a>　<sub>P11 · 35:55–37:14</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-Astra/%E5%9D%9725-2.svg" alt="Comparing two birth charts · P11 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-Kimi/%E5%9D%9725-1.svg" alt="Comparing two birth charts · P11 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-DeepSeek/%E5%9D%9725-1.svg" alt="Comparing two birth charts · P11 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-26.html"><b>A mother and child</b></a>　<sub>P11 · 37:14–38:31</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-26.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-Astra/%E5%9D%9726-2.svg" alt="A mother and child · P11 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-26.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-Kimi/%E5%9D%9726-2.svg" alt="A mother and child · P11 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-26.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-DeepSeek/%E5%9D%9726-1.svg" alt="A mother and child · P11 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-02.html"><b>The upper and lower regions of the face</b></a>　<sub>P13 · 01:49–03:19</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-02.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Astra/%E5%9D%9702-2.svg" alt="The upper and lower regions of the face · P13 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-02.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Kimi/%E5%9D%9702-2.svg" alt="The upper and lower regions of the face · P13 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-02.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-DeepSeek/%E5%9D%9702-2.svg" alt="The upper and lower regions of the face · P13 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-15.html"><b>Nostrils and the stove door analogy</b></a>　<sub>P13 · 19:08–20:23</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Astra/%E5%9D%9715-1.svg" alt="Nostrils and the stove door analogy · P13 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Kimi/%E5%9D%9715-1.svg" alt="Nostrils and the stove door analogy · P13 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-DeepSeek/%E5%9D%9715-1.svg" alt="Nostrils and the stove door analogy · P13 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-17.html"><b>The Hero Star pattern</b></a>　<sub>P13 · 21:26–23:23</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Astra/%E5%9D%9717-1.svg" alt="The Hero Star pattern · P13 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Kimi/%E5%9D%9717-1.svg" alt="The Hero Star pattern · P13 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-DeepSeek/%E5%9D%9717-1.svg" alt="The Hero Star pattern · P13 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-34.html"><b>Lianzhen and Tanlang in Hai</b></a>　<sub>P13 · 46:44–48:20</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-34.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Astra/%E5%9D%9734-2.svg" alt="Lianzhen and Tanlang in Hai · P13 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-34.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Kimi/%E5%9D%9734-2.svg" alt="Lianzhen and Tanlang in Hai · P13 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-34.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-DeepSeek/%E5%9D%9734-2.svg" alt="Lianzhen and Tanlang in Hai · P13 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-38.html"><b>Wuqu and Qisha</b></a>　<sub>P13 · 51:54–53:07</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-38.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Astra/%E5%9D%9738-2.svg" alt="Wuqu and Qisha · P13 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-38.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Kimi/%E5%9D%9738-2.svg" alt="Wuqu and Qisha · P13 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-38.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-DeepSeek/%E5%9D%9738-2.svg" alt="Wuqu and Qisha · P13 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-39.html"><b>The Hero Star in its Temple</b></a>　<sub>P13 · 53:07–54:37</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-39.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Astra/%E5%9D%9739-2.svg" alt="The Hero Star in its Temple · P13 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-39.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Kimi/%E5%9D%9739-2.svg" alt="The Hero Star in its Temple · P13 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-39.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-DeepSeek/%E5%9D%9739-1.svg" alt="The Hero Star in its Temple · P13 · DeepSeek" width="100%"></a></td>
</tr>
</table>

</details>

<details>
<summary>P15 / P17 / P19　Palaces, faces and case studies · 10 sets</summary>

<table>
<tr><th align="center" width="33%">Astra</th><th align="center" width="34%">Kimi</th><th align="center" width="33%">DeepSeek</th></tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-04.html"><b>Dijie alone</b></a>　<sub>P15 · 05:08–06:36</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-04.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Astra/%E5%9D%9704-1.svg" alt="Dijie alone · P15 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-04.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Kimi/%E5%9D%9704-1.svg" alt="Dijie alone · P15 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-04.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-DeepSeek/%E5%9D%9704-1.svg" alt="Dijie alone · P15 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-32.html"><b>Eyebrows and siblings</b></a>　<sub>P15 · 44:28–46:02</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-32.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Astra/%E5%9D%9732-1.svg" alt="Eyebrows and siblings · P15 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-32.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Kimi/%E5%9D%9732-1.svg" alt="Eyebrows and siblings · P15 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-32.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-DeepSeek/%E5%9D%9732-1.svg" alt="Eyebrows and siblings · P15 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-35.html"><b>Lines beside the eyes</b></a>　<sub>P15 · 49:38–50:45</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-35.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Astra/%E5%9D%9735-2.svg" alt="Lines beside the eyes · P15 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-35.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Kimi/%E5%9D%9735-1.svg" alt="Lines beside the eyes · P15 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-35.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-DeepSeek/%E5%9D%9735-1.svg" alt="Lines beside the eyes · P15 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-11.html"><b>Hongluan and the timing of marriage</b></a>　<sub>P17 · 14:49–16:09</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-11.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-Astra/%E5%9D%9711-1.svg" alt="Hongluan and the timing of marriage · P17 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-11.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-Kimi/%E5%9D%9711-2.svg" alt="Hongluan and the timing of marriage · P17 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-11.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-DeepSeek/%E5%9D%9711-2.svg" alt="Hongluan and the timing of marriage · P17 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-14.html"><b>A fine line between life and death</b></a>　<sub>P17 · 18:48–20:05</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-Astra/%E5%9D%9714-1.svg" alt="A fine line between life and death · P17 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-Kimi/%E5%9D%9714-1.svg" alt="A fine line between life and death · P17 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-DeepSeek/%E5%9D%9714-1.svg" alt="A fine line between life and death · P17 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-23.html"><b>Three charts with one pattern</b></a>　<sub>P17 · 31:48–32:58</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-Astra/%E5%9D%9723-1.svg" alt="Three charts with one pattern · P17 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-Kimi/%E5%9D%9723-1.svg" alt="Three charts with one pattern · P17 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-DeepSeek/%E5%9D%9723-1.svg" alt="Three charts with one pattern · P17 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-24.html"><b>A short middle section of the face</b></a>　<sub>P17 · 32:58–35:13</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-24.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-Astra/%E5%9D%9724-1.svg" alt="A short middle section of the face · P17 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-24.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-Kimi/%E5%9D%9724-1.svg" alt="A short middle section of the face · P17 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-24.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-DeepSeek/%E5%9D%9724-1.svg" alt="A short middle section of the face · P17 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-05.html"><b>A mark beside the eye at age 33</b></a>　<sub>P19 · 07:21–08:34</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-05.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-Astra/%E5%9D%9705-1.svg" alt="A mark beside the eye at age 33 · P19 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-05.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-Kimi/%E5%9D%9705-1.svg" alt="A mark beside the eye at age 33 · P19 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-05.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-DeepSeek/%E5%9D%9705-1.svg" alt="A mark beside the eye at age 33 · P19 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-20.html"><b>The second son and the Kan trigram</b></a>　<sub>P19 · 30:37–32:02</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-20.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-Astra/%E5%9D%9720-2.svg" alt="The second son and the Kan trigram · P19 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-20.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-Kimi/%E5%9D%9720-2.svg" alt="The second son and the Kan trigram · P19 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-20.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-DeepSeek/%E5%9D%9720-2.svg" alt="The second son and the Kan trigram · P19 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-27.html"><b>The hairline and eye shape</b></a>　<sub>P19 · 41:12–42:36</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-27.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-Astra/%E5%9D%9727-2.svg" alt="The hairline and eye shape · P19 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-27.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-Kimi/%E5%9D%9727-2.svg" alt="The hairline and eye shape · P19 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-27.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-DeepSeek/%E5%9D%9727-2.svg" alt="The hairline and eye shape · P19 · DeepSeek" width="100%"></a></td>
</tr>
</table>

</details>

<details>
<summary>P21 / P23 / P25　Charts and house plans · 10 sets</summary>

<table>
<tr><th align="center" width="33%">Astra</th><th align="center" width="34%">Kimi</th><th align="center" width="33%">DeepSeek</th></tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-06.html"><b>Which place counts as &#x27;home&#x27;</b></a>　<sub>P21 · 07:19–08:38</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-06.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-Astra/%E5%9D%9706-1.svg" alt="Which place counts as &#x27;home&#x27; · P21 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-06.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-Kimi/%E5%9D%9706-1.svg" alt="Which place counts as &#x27;home&#x27; · P21 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-06.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-DeepSeek/%E5%9D%9706-1.svg" alt="Which place counts as &#x27;home&#x27; · P21 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-09.html"><b>Two examples of Jumen and the Sun</b></a>　<sub>P21 · 11:39–13:18</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-Astra/%E5%9D%9709-2.svg" alt="Two examples of Jumen and the Sun · P21 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-Kimi/%E5%9D%9709-2.svg" alt="Two examples of Jumen and the Sun · P21 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-DeepSeek/%E5%9D%9709-2.svg" alt="Two examples of Jumen and the Sun · P21 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-13.html"><b>Qisha, Tianma and the son</b></a>　<sub>P21 · 17:15–18:38</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-13.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-Astra/%E5%9D%9713-1.svg" alt="Qisha, Tianma and the son · P21 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-13.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-Kimi/%E5%9D%9713-1.svg" alt="Qisha, Tianma and the son · P21 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-13.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-DeepSeek/%E5%9D%9713-1.svg" alt="Qisha, Tianma and the son · P21 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-32.html"><b>A short lower face</b></a>　<sub>P21 · 42:57–44:32</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-32.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-Astra/%E5%9D%9732-1.svg" alt="A short lower face · P21 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-32.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-Kimi/%E5%9D%9732-1.svg" alt="A short lower face · P21 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-32.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-DeepSeek/%E5%9D%9732-1.svg" alt="A short lower face · P21 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-03.html"><b>Eyebrow height in a reading about parents</b></a>　<sub>P23 · 02:59–04:22</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-Astra/%E5%9D%9703-1.svg" alt="Eyebrow height in a reading about parents · P23 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-Kimi/%E5%9D%9703-1.svg" alt="Eyebrow height in a reading about parents · P23 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-DeepSeek/%E5%9D%9703-1.svg" alt="Eyebrow height in a reading about parents · P23 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-17.html"><b>Two house plans before and after a loss</b></a>　<sub>P23 · 21:19–22:37</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-Astra/%E5%9D%9717-1.svg" alt="Two house plans before and after a loss · P23 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-Kimi/%E5%9D%9717-1.svg" alt="Two house plans before and after a loss · P23 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-DeepSeek/%E5%9D%9717-1.svg" alt="Two house plans before and after a loss · P23 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-19.html"><b>Two time periods and the Health Palace</b></a>　<sub>P23 · 23:48–25:32</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-19.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-Astra/%E5%9D%9719-1.svg" alt="Two time periods and the Health Palace · P23 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-19.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-Kimi/%E5%9D%9719-1.svg" alt="Two time periods and the Health Palace · P23 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-19.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-DeepSeek/%E5%9D%9719-1.svg" alt="Two time periods and the Health Palace · P23 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-25.html"><b>Nostrils in a reading about inheritance</b></a>　<sub>P23 · 32:22–33:50</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-Astra/%E5%9D%9725-1.svg" alt="Nostrils in a reading about inheritance · P23 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-Kimi/%E5%9D%9725-2.svg" alt="Nostrils in a reading about inheritance · P23 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-DeepSeek/%E5%9D%9725-3.svg" alt="Nostrils in a reading about inheritance · P23 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-07.html"><b>The temple region and inheritance</b></a>　<sub>P25 · 08:08–09:45</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-07.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-Astra/%E5%9D%9707-1.svg" alt="The temple region and inheritance · P25 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-07.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-Kimi/%E5%9D%9707-1.svg" alt="The temple region and inheritance · P25 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-07.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-DeepSeek/%E5%9D%9707-1.svg" alt="The temple region and inheritance · P25 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-25.html"><b>Roles of spouses in a case study</b></a>　<sub>P25 · 33:41–35:01</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-Astra/%E5%9D%9725-1.svg" alt="Roles of spouses in a case study · P25 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-Kimi/%E5%9D%9725-1.svg" alt="Roles of spouses in a case study · P25 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-DeepSeek/%E5%9D%9725-1.svg" alt="Roles of spouses in a case study · P25 · DeepSeek" width="100%"></a></td>
</tr>
</table>

</details>

<details>
<summary>P27 / P29　Directions, eyebrows and stars · 7 sets</summary>

<table>
<tr><th align="center" width="33%">Astra</th><th align="center" width="34%">Kimi</th><th align="center" width="33%">DeepSeek</th></tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-14.html"><b>Orienting a house plan</b></a>　<sub>P27 · 17:13–18:28</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-Astra/%E5%9D%9714-2.svg" alt="Orienting a house plan · P27 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-Kimi/%E5%9D%9714-1.svg" alt="Orienting a house plan · P27 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-DeepSeek/%E5%9D%9714-1.svg" alt="Orienting a house plan · P27 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-21.html"><b>The areas beneath both eyes</b></a>　<sub>P27 · 25:46–26:57</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-21.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-Astra/%E5%9D%9721-2.svg" alt="The areas beneath both eyes · P27 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-21.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-Kimi/%E5%9D%9721-1.svg" alt="The areas beneath both eyes · P27 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-21.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-DeepSeek/%E5%9D%9721-1.svg" alt="The areas beneath both eyes · P27 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-23.html"><b>Lines at the forehead</b></a>　<sub>P27 · 28:03–29:40</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-Astra/%E5%9D%9723-1.svg" alt="Lines at the forehead · P27 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-Kimi/%E5%9D%9723-1.svg" alt="Lines at the forehead · P27 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-DeepSeek/%E5%9D%9723-1.svg" alt="Lines at the forehead · P27 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-25.html"><b>The northwest room and Guluan</b></a>　<sub>P27 · 31:12–32:27</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-Astra/%E5%9D%9725-1.svg" alt="The northwest room and Guluan · P27 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-Kimi/%E5%9D%9725-1.svg" alt="The northwest room and Guluan · P27 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-DeepSeek/%E5%9D%9725-1.svg" alt="The northwest room and Guluan · P27 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-05.html"><b>Hongluan, Tianxi and the Sun</b></a>　<sub>P29 · 05:34–06:55</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-05.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-Astra/%E5%9D%9705-2.svg" alt="Hongluan, Tianxi and the Sun · P29 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-05.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-Kimi/%E5%9D%9705-1.svg" alt="Hongluan, Tianxi and the Sun · P29 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-05.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-DeepSeek/%E5%9D%9705-1.svg" alt="Hongluan, Tianxi and the Sun · P29 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-07.html"><b>Cause at 35, effect at 36</b></a>　<sub>P29 · 08:19–09:45</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-07.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-Astra/%E5%9D%9707-1.svg" alt="Cause at 35, effect at 36 · P29 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-07.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-Kimi/%E5%9D%9707-1.svg" alt="Cause at 35, effect at 36 · P29 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-07.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-DeepSeek/%E5%9D%9707-1.svg" alt="Cause at 35, effect at 36 · P29 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-15.html"><b>Heavy and light eyebrows</b></a>　<sub>P29 · 20:39–22:12</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-Astra/%E5%9D%9715-1.svg" alt="Heavy and light eyebrows · P29 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-Kimi/%E5%9D%9715-1.svg" alt="Heavy and light eyebrows · P29 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-DeepSeek/%E5%9D%9715-1.svg" alt="Heavy and light eyebrows · P29 · DeepSeek" width="100%"></a></td>
</tr>
</table>

</details>

<details>
<summary>P37 / P48　Landforms, trigrams and charts · 8 sets</summary>

<table>
<tr><th align="center" width="33%">Astra</th><th align="center" width="34%">Kimi</th><th align="center" width="33%">DeepSeek</th></tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-01.html"><b>The Six Spirits on the face</b></a>　<sub>P37 · 00:00–02:06</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-01.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-Astra/%E5%9D%9701-1.svg" alt="The Six Spirits on the face · P37 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-01.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-Kimi/%E5%9D%9701-1.svg" alt="The Six Spirits on the face · P37 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-01.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-DeepSeek/%E5%9D%9701-1.svg" alt="The Six Spirits on the face · P37 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-03.html"><b>The Azure Dragon and Vermilion Bird</b></a>　<sub>P37 · 04:09–05:53</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-Astra/%E5%9D%9703-1.svg" alt="The Azure Dragon and Vermilion Bird · P37 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-Kimi/%E5%9D%9703-1.svg" alt="The Azure Dragon and Vermilion Bird · P37 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-DeepSeek/%E5%9D%9703-1.svg" alt="The Azure Dragon and Vermilion Bird · P37 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-09.html"><b>Gouchen in the lecture</b></a>　<sub>P37 · 15:06–16:34</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-Astra/%E5%9D%9709-1.svg" alt="Gouchen in the lecture · P37 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-Kimi/%E5%9D%9709-1.svg" alt="Gouchen in the lecture · P37 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-DeepSeek/%E5%9D%9709-1.svg" alt="Gouchen in the lecture · P37 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-19.html"><b>Ridges and orientation</b></a>　<sub>P37 · 32:07–33:58</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-19.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-Astra/%E5%9D%9719-2.svg" alt="Ridges and orientation · P37 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-19.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-Kimi/%E5%9D%9719-2.svg" alt="Ridges and orientation · P37 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-19.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-DeepSeek/%E5%9D%9719-2.svg" alt="Ridges and orientation · P37 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-05.html"><b>The Huan hexagram and marriage</b></a>　<sub>P48 · 07:32–09:56</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-05.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-Astra/%E5%9D%9705-1.svg" alt="The Huan hexagram and marriage · P48 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-05.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-Kimi/%E5%9D%9705-1.svg" alt="The Huan hexagram and marriage · P48 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-05.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-DeepSeek/%E5%9D%9705-1.svg" alt="The Huan hexagram and marriage · P48 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-16.html"><b>Tanlang and Hua Lu in Zi</b></a>　<sub>P48 · 37:23–39:29</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-16.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-Astra/%E5%9D%9716-1.svg" alt="Tanlang and Hua Lu in Zi · P48 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-16.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-Kimi/%E5%9D%9716-1.svg" alt="Tanlang and Hua Lu in Zi · P48 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-16.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-DeepSeek/%E5%9D%9716-1.svg" alt="Tanlang and Hua Lu in Zi · P48 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-17.html"><b>The wind-shaped face</b></a>　<sub>P48 · 39:29–41:29</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-Astra/%E5%9D%9717-1.svg" alt="The wind-shaped face · P48 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-Kimi/%E5%9D%9717-1.svg" alt="The wind-shaped face · P48 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-DeepSeek/%E5%9D%9717-1.svg" alt="The wind-shaped face · P48 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-23.html"><b>Ke and Ji in the same reading</b></a>　<sub>P48 · 48:55–50:24</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-Astra/%E5%9D%9723-1.svg" alt="Ke and Ji in the same reading · P48 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-Kimi/%E5%9D%9723-1.svg" alt="Ke and Ji in the same reading · P48 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-DeepSeek/%E5%9D%9723-1.svg" alt="Ke and Ji in the same reading · P48 · DeepSeek" width="100%"></a></td>
</tr>
</table>

</details>

<a name="sketches"></a>

### 16 drawings from the first edition

The first edition placed drawings beside questions and answers. Select any of these 16 illustrations to read the lesson in Chinese, or [browse the full collection](./research/nishi-video-reading/README.md#四16-个图文案例).

<table>
<tr>
<td align="center" valign="top" width="50%"><a href="./research/nishi-video-reading/康奈尔笔记/P03/P03-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P03/图/图01.svg" alt="P03 · The river-crossing parable" width="100%"></a><br><a href="./research/nishi-video-reading/康奈尔笔记/P03/P03-康奈尔笔记.md"><b>P03</b> · The river-crossing parable</a></td>
<td align="center" valign="top" width="50%"><a href="./research/nishi-video-reading/康奈尔笔记/P05/P05-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P05/图/图02.svg" alt="P05 · Cheekbones and authority" width="100%"></a><br><a href="./research/nishi-video-reading/康奈尔笔记/P05/P05-康奈尔笔记.md"><b>P05</b> · Cheekbones and authority</a></td>
</tr>
<tr>
<td align="center" valign="top" width="50%"><a href="./research/nishi-video-reading/康奈尔笔记/P07/P07-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P07/图/图03.svg" alt="P07 · Late and early Zi hour" width="100%"></a><br><a href="./research/nishi-video-reading/康奈尔笔记/P07/P07-康奈尔笔记.md"><b>P07</b> · Late and early Zi hour</a></td>
<td align="center" valign="top" width="50%"><a href="./research/nishi-video-reading/康奈尔笔记/P09/P09-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P09/图/图02.svg" alt="P09 · Huo Tan and Huo Gui patterns" width="100%"></a><br><a href="./research/nishi-video-reading/康奈尔笔记/P09/P09-康奈尔笔记.md"><b>P09</b> · Huo Tan and Huo Gui patterns</a></td>
</tr>
<tr>
<td align="center" valign="top" width="50%"><a href="./research/nishi-video-reading/康奈尔笔记/P11/P11-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P11/图/图13.svg" alt="P11 · Wu Qu and Tan Lang in their temples" width="100%"></a><br><a href="./research/nishi-video-reading/康奈尔笔记/P11/P11-康奈尔笔记.md"><b>P11</b> · Wu Qu and Tan Lang in their temples</a></td>
<td align="center" valign="top" width="50%"><a href="./research/nishi-video-reading/康奈尔笔记/P13/P13-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P13/图/图13.svg" alt="P13 · Bright Pearl Out of the Sea" width="100%"></a><br><a href="./research/nishi-video-reading/康奈尔笔记/P13/P13-康奈尔笔记.md"><b>P13</b> · Bright Pearl Out of the Sea</a></td>
</tr>
<tr>
<td align="center" valign="top" width="50%"><a href="./research/nishi-video-reading/康奈尔笔记/P15/P15-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P15/图/图01.svg" alt="P15 · Sun at Midday" width="100%"></a><br><a href="./research/nishi-video-reading/康奈尔笔记/P15/P15-康奈尔笔记.md"><b>P15</b> · Sun at Midday</a></td>
<td align="center" valign="top" width="50%"><a href="./research/nishi-video-reading/康奈尔笔记/P17/P17-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P17/图/图15.svg" alt="P17 · Hua Quan in the Wealth palace" width="100%"></a><br><a href="./research/nishi-video-reading/康奈尔笔记/P17/P17-康奈尔笔记.md"><b>P17</b> · Hua Quan in the Wealth palace</a></td>
</tr>
<tr>
<td align="center" valign="top" width="50%"><a href="./research/nishi-video-reading/康奈尔笔记/P19/P19-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P19/图/图01.svg" alt="P19 · Ying Star in its Temple" width="100%"></a><br><a href="./research/nishi-video-reading/康奈尔笔记/P19/P19-康奈尔笔记.md"><b>P19</b> · Ying Star in its Temple</a></td>
<td align="center" valign="top" width="50%"><a href="./research/nishi-video-reading/康奈尔笔记/P21/P21-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P21/图/图04.svg" alt="P21 · Ju Men and the Sun meet the Life palace" width="100%"></a><br><a href="./research/nishi-video-reading/康奈尔笔记/P21/P21-康奈尔笔记.md"><b>P21</b> · Ju Men and the Sun meet the Life palace</a></td>
</tr>
<tr>
<td align="center" valign="top" width="50%"><a href="./research/nishi-video-reading/康奈尔笔记/P23/P23-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P23/图/图05.svg" alt="P23 · Circling Ke, Quan, Lu and Ji first" width="100%"></a><br><a href="./research/nishi-video-reading/康奈尔笔记/P23/P23-康奈尔笔记.md"><b>P23</b> · Circling Ke, Quan, Lu and Ji first</a></td>
<td align="center" valign="top" width="50%"><a href="./research/nishi-video-reading/康奈尔笔记/P25/P25-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P25/图/图04.svg" alt="P25 · Ke, Quan and Lu meet" width="100%"></a><br><a href="./research/nishi-video-reading/康奈尔笔记/P25/P25-康奈尔笔记.md"><b>P25</b> · Ke, Quan and Lu meet</a></td>
</tr>
<tr>
<td align="center" valign="top" width="50%"><a href="./research/nishi-video-reading/康奈尔笔记/P27/P27-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P27/图/图06.svg" alt="P27 · Chart and house read together" width="100%"></a><br><a href="./research/nishi-video-reading/康奈尔笔记/P27/P27-康奈尔笔记.md"><b>P27</b> · Chart and house read together</a></td>
<td align="center" valign="top" width="50%"><a href="./research/nishi-video-reading/康奈尔笔记/P29/P29-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P29/图/图10.svg" alt="P29 · Palm on the Later Heaven Bagua" width="100%"></a><br><a href="./research/nishi-video-reading/康奈尔笔记/P29/P29-康奈尔笔记.md"><b>P29</b> · Palm on the Later Heaven Bagua</a></td>
</tr>
<tr>
<td align="center" valign="top" width="50%"><a href="./research/nishi-video-reading/康奈尔笔记/P37/P37-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P37/图/图05.svg" alt="P37 · Dou Jun for the months" width="100%"></a><br><a href="./research/nishi-video-reading/康奈尔笔记/P37/P37-康奈尔笔记.md"><b>P37</b> · Dou Jun for the months</a></td>
<td align="center" valign="top" width="50%"><a href="./research/nishi-video-reading/康奈尔笔记/P48/P48-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P48/图/图01.svg" alt="P48 · Tan Lang Hua Lu and the &quot;wind&quot; face" width="100%"></a><br><a href="./research/nishi-video-reading/康奈尔笔记/P48/P48-康奈尔笔记.md"><b>P48</b> · Tan Lang Hua Lu and the &quot;wind&quot; face</a></td>
</tr>
</table>

[Gallery](#gallery) · [Find a chart](#datasets) · [Run locally](#start)

<details>
<summary>Lecture map and earlier updates (Chinese)</summary>

<p align="center"><a href="./docs/tianji-ziwei/"><img src="./docs/tianji-ziwei/overview.png" alt="Tian Ji lecture topics" width="540"></a></p>

#### Earlier release figures

Each figure describes the edition published on that date. See the [latest update](#latest) for current figures.

<p align="center"><a href="./docs/update-20261113.png"><img src="./docs/update-20261113.png" alt="2026-11-13 · Frame-by-frame review" width="635"></a><br><sub>2026-11-13 · Frame-by-frame review</sub></p>

<p align="center"><a href="./docs/update-20261015.png"><img src="./docs/update-20261015.png" alt="2026-10-15 · Natal data" width="635"></a><br><sub>2026-10-15 · Natal data</sub></p>

<p align="center"><a href="./docs/update-20260921.png"><img src="./docs/update-20260921.png" alt="2026-09-21 · Engine and interface" width="635"></a><br><sub>2026-09-21 · Engine and interface</sub></p>

</details>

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
