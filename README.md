<div align="center">

# 紫微斗数 · 开源排盘引擎

### 算法是公开的传统智慧，不应该被锁在围墙里

[![CI](https://github.com/Renhuai123/ziwei-doushu/actions/workflows/ci.yml/badge.svg)](https://github.com/Renhuai123/ziwei-doushu/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/code-MIT-blue.svg)](./LICENSE)
[![Dataset: CC BY 4.0](https://img.shields.io/badge/dataset-CC%20BY%204.0-green.svg)](./DATASET-LICENSE)

**简体中文** · [繁體中文](./README.zh-Hant.md) · [English](./README.en.md) · [日本語](./README.ja.md)

**产品网站** · 国内 [ouranic.cn](https://ouranic.cn/?from=gh-readme) · 海外 [ouranic.ai](https://ouranic.ai/?from=gh-readme)

</div>

**课堂校读** · GPT-6.2 Astra · Kimi K3.1 Pro · DeepSeek V4.1 Flash

<table>
<thead>
<tr>
<th width="174" nowrap>课堂录像</th>
<th width="174" nowrap>录像帧数</th>
<th width="174" nowrap>字幕句数</th>
<th width="174" nowrap>三家独立记录</th>
<th width="174" nowrap>分段对读</th>
<th width="174" nowrap>校订笔记</th>
</tr>
</thead>
<tbody>
<tr>
<td align="center" nowrap>17&nbsp;集</td>
<td align="center" nowrap>1,604,675</td>
<td align="center" nowrap>23,282</td>
<td align="center" nowrap>51&nbsp;份</td>
<td align="center" nowrap>613&nbsp;段</td>
<td align="center" nowrap><a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/"><b>26,337&nbsp;条</b></a></td>
</tr>
</tbody>
</table>

**命盘数据集** · 896,313,600 解读总段数 · 原始数据 **2.362&nbsp;TB**

<table>
<thead>
<tr>
<th width="140" align="left" nowrap>版本</th>
<th width="110" align="left" nowrap>发布</th>
<th width="170" align="left" nowrap>收录范围</th>
<th width="110" align="right" nowrap>命盘</th>
<th width="90" align="center" nowrap>本命</th>
<th width="100" align="center" nowrap>大限</th>
<th width="90" align="center" nowrap>流年</th>
<th width="140" align="right" nowrap>原始数据</th>
<th width="140" align="right" nowrap>压缩后</th>
</tr>
</thead>
<tbody>
<tr>
<td nowrap><a href="https://github.com/Renhuai123/ziwei-doushu/releases/tag/v3.0-samples">v3.0</a></td>
<td nowrap>2026-05</td>
<td nowrap>1924–1983&nbsp;年</td>
<td align="right" nowrap>518,400</td>
<td colspan="3" align="center" nowrap>样本</td>
<td align="right" nowrap>—</td>
<td align="right" nowrap>5.5&nbsp;GB</td>
</tr>
<tr>
<td nowrap><a href="https://github.com/Renhuai123/ziwei-doushu/releases/tag/v4.0-13d">v4.0</a></td>
<td nowrap>2026-10</td>
<td nowrap>1950–2026&nbsp;年</td>
<td align="right" nowrap>674,976</td>
<td align="center">●</td>
<td align="center">○</td>
<td align="center">○</td>
<td align="right" nowrap>约&nbsp;57&nbsp;GB</td>
<td align="right" nowrap>161&nbsp;MB</td>
</tr>
<tr>
<td nowrap><a href="https://github.com/Renhuai123/ziwei-doushu/releases/tag/v5.0-1950-2050">v5.0</a></td>
<td nowrap>2026-12</td>
<td nowrap>1950–2050&nbsp;年</td>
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
<td nowrap>1900–2099&nbsp;年</td>
<td align="right" nowrap>516,984</td>
<td align="center">●</td>
<td align="center">●</td>
<td align="center">●</td>
<td align="right" nowrap><b>1.790&nbsp;TB</b></td>
<td align="right" nowrap>30.16&nbsp;GB</td>
</tr>
<tr>
<td nowrap><a href="https://github.com/Renhuai123/ziwei-doushu/releases/tag/final-edition"><b>最终版</b></a></td>
<td nowrap>2026-12</td>
<td nowrap><b>六十甲子</b></td>
<td align="right" nowrap><b>518,400</b></td>
<td align="center">●</td>
<td align="center">●</td>
<td align="center">●</td>
<td align="right" nowrap><b>2.362&nbsp;TB</b></td>
<td align="right" nowrap><b>38.58&nbsp;GB</b></td>
</tr>
</tbody>
</table>

## 一、项目背景与现状

倪海厦先生在《天纪》中为后人留下了一部珍贵的紫微斗数教学实录。他以一张张命盘阐释古籍中言简意深的星诀，讲清星曜如何相会、宫位如何呼应，以及同样的格局为何会有不同的判断。

我们希望让更多人有机会系统地学习这门传统学问。为此，我们将**古籍原文、课堂笔记、排盘代码和命盘数据**一同公开，读者既能回到原课考证，也能亲手复算。

我们逐帧整理了 [17 集课堂录像，共 1,604,675 帧](./research/nishi-video-reading/README.md#五数字总览)，再由 GPT-6.2 Astra、Kimi K3.1 Pro 和 DeepSeek V4.1 Flash 分别做笔记。三份原稿逐条比对，有疑问的地方回看原课，最终编成 [26,337 条带时间标记的课堂笔记](https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/)。

按六十甲子逐一推排，v3.2 引擎为 **518,400 张命盘** 生成了约 **8.96 亿段解读**，涵盖本命、十二步大限和 1 至 120 岁的流年。[原始数据共 **2.362 TB**](#open-data)，压缩后约 38.58 GB，可按需下载。

紫微斗数是我们在 [Ouranic](https://ouranic.cn/?from=gh-readme) 做的第一个工程。我们希望把古籍、讲学与实践连在一起。比如将来读到「三方四正」，可以从古籍原文直接找到倪先生讲解的那段录像，再打开一张命盘，自己找出这四个宫位。

**[课堂笔记](https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/)** · [图集](#gallery) · [下载数据](https://github.com/Renhuai123/ziwei-doushu/releases/tag/final-edition) · [本地运行](#start) · [本轮更新](#latest)

## 二、研究方法与工程实现

<p><img src="./docs/guide/overview-zh.svg#gh-light-mode-only" alt="17 集课程整理为 26,337 条笔记。排盘引擎根据出生信息排出十二宫。日期索引指向 518,400 张命盘的解读。" width="100%"><img src="./docs/guide/overview-zh-dark.svg#gh-dark-mode-only" alt="17 集课程整理为 26,337 条笔记。排盘引擎根据出生信息排出十二宫。日期索引指向 518,400 张命盘的解读。" width="100%"></p>

<p align="center"><a href="#reading-example">课堂校读</a> · <a href="#chart-example">排盘示例</a> · <a href="#index-example">离线检索</a> · <a href="#results">看成果</a></p>

<a name="reading-example"></a>

### 1. 「命宫在这里」，究竟是哪一格？

翻到 [P03 第 14 段](https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-14.html)，先看黑板左上角。第 544 句，倪老师举例说「你的命宫在这里」，手还挡着粉笔字。到第 545 句，他把手移开，[黑板上的「命」字](https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P03.html#块14-说法26)就露出来了，正好写在「巳」的左边。

<p align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-14.html"><img src="https://renhuai123.github.io/nishi-ziwei-biji/huamian/P03/f0039479.jpg" alt="第 544 句，老师的手挡住巳旁边的字。" width="49%"></a> <a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P03.html#块14-说法26"><img src="https://renhuai123.github.io/nishi-ziwei-biji/huamian/P03/f0039566.jpg" alt="第 545 句，手移开后能看清命与巳写在同一格。" width="49%"></a></p>

从巳出发，找到酉、丑，三点连成一个三角形。再从巳看向对面的亥。这就是倪老师讲的**三方四正**。对照下面三张图，试着找出这四个字。

<table>
<tr><th align="center" width="33%">Astra</th><th align="center" width="34%">Kimi</th><th align="center" width="33%">DeepSeek</th></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Astra/%E5%9D%9714-1.svg" alt="三方四正 · P03 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Kimi/%E5%9D%9714-1.svg" alt="三方四正 · P03 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-DeepSeek/%E5%9D%9714-1.svg" alt="三方四正 · P03 · DeepSeek" width="100%"></a></td>
</tr>
</table>

三张图连的是同一组宫位。至于斜线末端有没有箭头，[原画面还看不清](https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P03.html#块14-说法29)。

**P03 · 20:27–22:43**　[对照画面和三份笔记](https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-14.html) · [查看校订结果](https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P03.html#块14-说法26) · [更多图例](#gallery)

### 2. 从一段录像到一条可查的笔记

**先按时间对齐。** 17 集录像分成 613 段，23,282 句字幕各配一帧画面。Astra、Kimi 和 DeepSeek 分别记下讲了什么、写了什么、手指向哪里。三家各自的归纳另列，保留了 [51 份原稿和 3,121 张重绘图](./research/nishi-video-reading-sanjia/)。

**再核对分歧。** 把同一处的不同写法排在一行，隐去模型名再选稿。有争议的口述要回听原声，手势和粉笔字要连看前后画面。比如 [GPT-6.3 Astra 复核的 196 处疑问](./research/nishi-video-reading-final/README.md#三怎么做出来的)，当时有 122 处写入了笔记，另 74 处留到[本轮](#latest)继续核对。

<p align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P01.html#第17块"><img src="./docs/final-showcase/final-rows.png" alt="P01 第 17 段，三份笔记逐行比较。蓝框为选用的原稿，紫框为重新核写的条目。" width="720"></a></p>

上图是 [P01 第 17 段](https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P01.html#第17块)的校订示例。**蓝框**是选用的原稿，**紫框**是复核后的新写法。在 [JSON](./research/nishi-video-reading-final/数据/) 里，按「集、块、说法编号」就能查到对应条目。[查看校订步骤](./research/nishi-video-reading-final/README.md#三怎么做出来的)

同一格局，换了宫位，为什么判断会不同？[P11 第 6 段](https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P11.html#块6-说法18)里，倪先生把命宫和迁移宫对调，重新讲了一遍该怎样看本地与外地。读这段课时，可以先看前一条记录里的手势，再读后面的解释。

<a name="chart-example"></a>

### 3. 同一个出生时刻，为什么排出两张盘？

看一个[回归测试](./scripts/regression/form-true-solar-day.test.ts)里的例子。出生时间都填 2000 年 1 月 31 日 23:30，时区都用东八区，只把经度从东经 120° 改成 100°。

经度相差 20°，地方时就差了 80 分钟。再计入当天约 −13 分钟的均时差，两个地点的[真太阳时](./lib/ziwei/true-solar-time.ts)恰好分在 23 点两侧。按默认的晚子时换日规则，一张盘用 2 月 1 日，另一张仍用 1 月 31 日。

<p><img src="./docs/guide/solar-zh.svg#gh-light-mode-only" alt="东经 100° 为 21:56:56，仍为当日亥时。东经 120° 为 23:16:56，按次日子时排盘。" width="100%"><img src="./docs/guide/solar-zh-dark.svg#gh-dark-mode-only" alt="东经 100° 为 21:56:56，仍为当日亥时。东经 120° 为 23:16:56，按次日子时排盘。" width="100%"></p>

**再看东经 120° 的这张盘。** [排盘入口](./lib/ziwei/chart-entry.ts)把校正后的日期和时辰交给[排盘引擎](./lib/ziwei/algorithm.ts)。下图只列十四主星。先看底排绿色的丑宫，命宫主星是天机。沿三角形看过去，巳宫有巨门，酉宫有天同。再看对面的未宫，主星是天梁。

<p><img src="./docs/guide/chart-zh.svg#gh-light-mode-only" alt="命宫在丑，主星天机。巳为官禄宫，酉为财帛宫，未为迁移宫。" width="100%"><img src="./docs/guide/chart-zh-dark.svg#gh-dark-mode-only" alt="命宫在丑，主星天机。巳为官禄宫，酉为财帛宫，未为迁移宫。" width="100%"></p>

课堂示例从巳出发，这里从丑出发。三角形的三个角没有变，**对宫却从亥换到了未**。可以回到[刚才的三张图](#reading-example)对照。

<details>
<summary>开发者可查的两个排盘入口</summary>

有原始钟点和经度时，用 [`generateTrueSolarChart`](./lib/ziwei/chart-entry.ts)。它先校正真太阳时，再用同一个时刻定时辰和排盘日期。已有排盘日期和时辰序号时，可直接用 [`generateChart`](./lib/ziwei/algorithm.ts)。其中 `hour` 取 0 至 11，子为 0，亥为 11。[入口一致性测试](./scripts/regression/chart-entry.test.ts)会核对两种调用的宫位、星曜和四化。

</details>

还可以翻开《紫微斗数全书》的[原文节选](./lib/classics/data/quanshu.ts)，搜索「三方四正」，对照[代码中取宫的写法](./lib/ziwei/patterns.ts)。

<a name="index-example"></a>

### 4. 查一张盘，需要下载哪些文件？

[数据集最终版](https://github.com/Renhuai123/ziwei-doushu/releases/tag/final-edition)按六十甲子分成 60 个文件，每个文件收录 8,640 张盘。查一张盘时，先用索引找出文件名，再下载对应的那一份。

以 1985 年 7 月 4 日 20:10 在上海出生的男性为例。离线查询工具把钟表时间换成真太阳时，再查到乙丑年五月十七日。加上戌时和性别，就得到命盘编号 `01-05-17-10-male`。

<p><img src="./docs/guide/lookup-zh.svg#gh-light-mode-only" alt="上海样例的命盘编号为 01-05-17-10-male，对应文件 jiazi-01-yichou.jsonl.zst。" width="100%"><img src="./docs/guide/lookup-zh-dark.svg#gh-dark-mode-only" alt="上海样例的命盘编号为 01-05-17-10-male，对应文件 jiazi-01-yichou.jsonl.zst。" width="100%"></p>

编号开头的 `01` 对应乙丑。这份文件约 652 MB，加上索引和工具，合计约 **666 MB**。用[下面的查询命令](#offline)读取这张盘，可以分别查看本命、十二步大限和 1 至 120 岁的流年解读。

<a name="results"></a>

## 三、项目成果

<table>
  <thead>
    <tr><th width="116">公开成果</th><th>可以用来做什么</th></tr>
  </thead>
  <tbody>
    <tr><td><a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/">课堂笔记</a></td><td>按时间查阅 26,337 条记录，对照口述、板书和手势。</td></tr>
    <tr><td><a href="#engine">排盘引擎</a></td><td>在本地排盘，核对十二宫的星曜分布和四化。</td></tr>
    <tr><td><a href="#datasets">命盘数据集</a></td><td>从 518,400 张命盘中查本命、大限和流年。</td></tr>
  </tbody>
</table>

<a name="open-data"></a>

### 2.362 TB 的数据里有什么？

每张命盘按 13 个主题展开。本命有 13 段解读，十二步大限有 156 段，120 个流年有 1,560 段，合计 **1,729 段**。

<p><a href="https://github.com/Renhuai123/ziwei-doushu/releases/tag/final-edition#gh-light-mode-only"><img src="./docs/guide/dataset-zh.svg" alt="紫微斗数数据集，原始 2.362 TB，压缩后 38.58 GB。518,400 张命盘，每张 1,729 段，共 896,313,600 段解读。" width="100%"></a><a href="https://github.com/Renhuai123/ziwei-doushu/releases/tag/final-edition#gh-dark-mode-only"><img src="./docs/guide/dataset-zh-dark.svg" alt="紫微斗数数据集，原始 2.362 TB，压缩后 38.58 GB。518,400 张命盘，每张 1,729 段，共 896,313,600 段解读。" width="100%"></a></p>

**[下载最终版](https://github.com/Renhuai123/ziwei-doushu/releases/tag/final-edition)** · [按日期查一张盘](#offline) · [文件清单](https://github.com/Renhuai123/ziwei-doushu/releases/download/final-edition/MANIFEST.json) · [SHA-256 校验表](https://github.com/Renhuai123/ziwei-doushu/releases/download/final-edition/SHA256SUMS.txt)

**518,400 张盘从哪里来？** 六十甲子中，每个年次分 12 个有效农历月，每月按 30 个日期编号，每天分 12 个时辰，再分男女，得到 `60 × 12 × 30 × 12 × 2` 种组合。每种组合对应一个命盘编号。解读由 Ouranic v3.2 按规则生成，适合查阅、比较和复算。这里统计的是程序生成的内容，不能据此衡量现实预测的准确率。

随附的历法索引覆盖公元前 4713 年到公元 2099 年，共 2,488,070 天。另有 241 个国家和地区的 35,050 个地点可查真太阳时，以及 6,220,800 条流月、流日、流时移宫记录。

<a name="一本轮更新2026-12-15"></a>

<a name="latest"></a>

### 本轮更新（2026-12-15）

<a name="天纪课堂笔记校订"></a>

**《天纪》课堂笔记校订**　这次复查了 418 条记录，包括上次留下的 74 处疑问和 344 条相关记录。其中 272 条改了正文，146 条只补了校记。原有疑问核清了 29 条，余下 45 条。另有 3 条从「确定」改为「可能」。

> **确定 26,289 · 可能 47 · 无法确定 1**
>
> 分级只表示我们对原话和画面有多大把握。笔记由 AI 与程序整理，尚未逐条人工核对。

[48 条待核记录](https://renhuai123.github.io/nishi-ziwei-biji/daijie/) · [P15 未辨出的字](https://renhuai123.github.io/nishi-ziwei-biji/daijie/#P15-块16-说法20) · [校订记录](./research/nishi-video-reading-final/更新记录.md)

<details>
<summary>校订举例 · P25「速喜」在黑板上怎么写？</summary>

[这段课](https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P25.html#块17-说法5)里，老师口中说的是「速喜」，黑板上重写的白字却像「連」。这次把听见的和看见的分开记，也保留了[当时的画面](https://renhuai123.github.io/nishi-ziwei-biji/daijie/#P25-块17-说法5)。

</details>

<a name="紫微斗数数据集最终版"></a>

**紫微斗数数据集最终版**　每张盘都有本命、十二步大限和 1 至 120 岁的流年解读，由 Ouranic v3.2 生成。原始 JSONL 共 2.362 TB，压缩后约 38.58 GB。只查一张盘，可以先下载索引，再取对应的甲子文件。

[查一张盘](#offline) · [下载最终版](https://github.com/Renhuai123/ziwei-doushu/releases/tag/final-edition) · [下载轻量版](https://github.com/Renhuai123/ziwei-doushu/releases/tag/v5.0-1950-2050)

<a name="目录"></a>

---

[图文示例](#lessons) · [排盘引擎](#engine) · [开源范围](#scope) · [参与校订](#contribute) · [使用许可](#license) · [历次更新](#history)

<a name="lessons"></a>
<a name="上一轮更新2026-12-06"></a>
<a name="这里有什么从哪儿看"></a>

### 跟着课堂读

先看[校订时的页面](#walkthrough)，或直接翻到[80 组课堂对照图](#gallery)和[16 幅早期重绘](#sketches)。

| 想怎么读 | 从这里开始 |
| --- | --- |
| 跟着课堂读 | [最终版网页](https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/)按时间排列。蓝框标出选用的笔记，紫框标出重新核对的写法。 |
| 对照原来怎么记 | [三份独立笔记](./research/nishi-video-reading-sanjia/)保留了各自的图和文字，可以从 [80 个对照案例](./research/nishi-video-reading-sanjia/README.md#三80-个案例三家画同一处)读起。 |
| 下载和检索 | [文字版](./research/nishi-video-reading-final/最终版/)每集一份。[JSON](./research/nishi-video-reading-final/数据/)可按集、块和说法编号定位。 |
| 查一句原话 | [原话索引](#quotes)按讲次整理，点时间可以回到视频。 |
| 帮忙辨认 | [待核清单](./research/nishi-video-reading-final/待解的疑问.md)列出看不清的字、手势和听不清的地方，可逐条补充线索。 |

<details>
<summary>三份笔记怎样合成一份？各集进度与下载入口</summary>

GPT-6.2 Astra、Kimi K3.1 Pro 和 DeepSeek V4.1 Flash 各自整理了 17 集课。我们按讲课顺序把它们分成 613 段，逐条对照字幕、录音和画面。每段在笔记里称为一「块」。

最终版选用了 Astra 的 18,234 条、Kimi 的 3,827 条、DeepSeek 的 1,406 条，另有 2,870 条按复核结果重新写过。三份原稿仍可查阅。校订由 AI 辅助完成，尚未经过人工逐条验证。

[整理方法](./research/nishi-video-reading-final/README.md#三怎么做出来的) · [各集统计](./research/nishi-video-reading-final/数据/统计.json)

<p align="center">
<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/#gh-light-mode-only"><img src="./docs/final-progress/progress-zh-light.svg" width="900" alt="17 集各步的完成情况：每集的块数，① 找不同、③ Kimi 盲看、③ DeepSeek 盲看、④ 比对、⑤ 裁定、⑥ 敲定各做完多少块，第 ⑤⑥ 步由谁做，全集总结是否已敲定"></a>
<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/#gh-dark-mode-only"><img src="./docs/final-progress/progress-zh-dark.svg" width="900" alt="17 集各步的完成情况：每集的块数，① 找不同、③ Kimi 盲看、③ DeepSeek 盲看、④ 比对、⑤ 裁定、⑥ 敲定各做完多少块，第 ⑤⑥ 步由谁做，全集总结是否已敲定"></a>
</p>
<p align="center"><sub>点表格进入网站上的最终版目录</sub></p>
<p align="center"><sub>
<b>最终版网页</b>&nbsp;&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P01.html">P01</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P03.html">P03</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P05.html">P05</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P07.html">P07</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P09.html">P09</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P11.html">P11</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P13.html">P13</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P15.html">P15</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P17.html">P17</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P19.html">P19</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P21.html">P21</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P23.html">P23</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P25.html">P25</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P27.html">P27</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P29.html">P29</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P37.html">P37</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P48.html">P48</a><br>
<b>文字版</b>&nbsp;&nbsp;<a href="./research/nishi-video-reading-final/最终版/P01.md">P01</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/最终版/P03.md">P03</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/最终版/P05.md">P05</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/最终版/P07.md">P07</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/最终版/P09.md">P09</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/最终版/P11.md">P11</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/最终版/P13.md">P13</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/最终版/P15.md">P15</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/最终版/P17.md">P17</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/最终版/P19.md">P19</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/最终版/P21.md">P21</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/最终版/P23.md">P23</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/最终版/P25.md">P25</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/最终版/P27.md">P27</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/最终版/P29.md">P29</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/最终版/P37.md">P37</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/最终版/P48.md">P48</a><br>
<b>数据 JSON</b>&nbsp;&nbsp;<a href="./research/nishi-video-reading-final/数据/P01.json">P01</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/数据/P03.json">P03</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/数据/P05.json">P05</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/数据/P07.json">P07</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/数据/P09.json">P09</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/数据/P11.json">P11</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/数据/P13.json">P13</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/数据/P15.json">P15</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/数据/P17.json">P17</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/数据/P19.json">P19</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/数据/P21.json">P21</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/数据/P23.json">P23</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/数据/P25.json">P25</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/数据/P27.json">P27</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/数据/P29.json">P29</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/数据/P37.json">P37</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/数据/P48.json">P48</a>
</sub></p>

</details>

<a name="datasets"></a>
<a name="二新最终版开源数据集-final-edition2026-12-15"></a>

<a name="二数据集与离线查询"></a>

## 数据集与离线查询

选版本时，先看需不需要大限和流年。只读本命可以按公历年份下载，查运限则按出生日期找对应的甲子文件。

| 版本 | 收录内容 | 压缩后 |
| --- | --- | ---: |
| [最终版](https://github.com/Renhuai123/ziwei-doushu/releases/tag/final-edition) | 518,400 张盘，含本命、大限、流年，附历法索引 | 38.58 GB |
| [轻量版 v5.0](https://github.com/Renhuai123/ziwei-doushu/releases/tag/v5.0-1950-2050) | 1950–2050 年，885,360 张盘的本命解读 | 332 MB |

<a name="offline"></a>
<a name="下载流式解压与离线查询final-edition"></a>

### 按日期查一张盘

下面以 1985 年 7 月 4 日上海时间 20:10 为例。需要 Node.js 18 或以上版本、[GitHub CLI](https://cli.github.com/) 和 [zstd](https://github.com/facebook/zstd/releases)。也可以从[发布页](https://github.com/Renhuai123/ziwei-doushu/releases/tag/final-edition)手动下载同名文件，放在同一个空目录里。

**第一步　查文件名。** 下载索引、工具和校验清单，在这个目录里运行以下命令。

```bash
gh release download final-edition --repo Renhuai123/ziwei-doushu \
  -p "solar-to-universal-bc4713-ad2099.jsonl.zst" \
  -p "global-true-solar-time.jsonl.zst" -p "yangzhai-64-tianji.json.zst" \
  -p "query-offline.mjs" -p "MANIFEST.json" -p "SHA256SUMS.txt"
shasum -a 256 -c SHA256SUMS.txt --ignore-missing
node query-offline.mjs --date 1985-07-04 --time 20:10 --gender male --city 上海 --dir .
```

**第二步　读这张盘。** 找到输出里的 `datasetPointer.shardFile`。本例对应乙丑，文件名是 `jiazi-01-yichou.jsonl.zst`。换日期时，请按第一步的结果换文件名，同时改下面的查询参数。

```bash
gh release download final-edition --repo Renhuai123/ziwei-doushu -p "jiazi-01-yichou.jsonl.zst"
shasum -a 256 -c SHA256SUMS.txt --ignore-missing
node query-offline.mjs --date 1985-07-04 --time 20:10 --gender male --city 上海 --dir . --extract
```

本例的命盘编号为 `01-05-17-10-male`。`--extract` 会显示命盘摘要和本命节选。要读取完整记录，可在本地执行第一步输出的 `datasetPointer.decompressCmd`。

<a name="规格final-edition"></a>

<details>
<summary>最终版的文件、字段和数据量</summary>

[发布清单](https://github.com/Renhuai123/ziwei-doushu/releases/download/final-edition/MANIFEST.json)列出了各文件的大小和校验值。最终版由 Ouranic v3.2 生成，每张盘按 13 个主题整理。

| 项目 | 数量或范围 |
| --- | --- |
| 历法索引 | 公元前 4713 年至公元 2099 年，2,488,070 个公历日期 |
| 命盘 | 60 个甲子文件，每个 8,640 张，共 518,400 张 |
| 本命 | 每盘 13 段，共 6,739,200 段 |
| 大限 | 每盘 12 步，共 80,870,400 段 |
| 流年 | 每盘 1 至 120 岁，共 808,704,000 段 |
| 以上合计 | 896,313,600 段解读 |
| 流月、流日、流时 | 另有 6,220,800 条移宫记录 |
| 配套资料 | 241 个国家和地区、35,050 个地点的真太阳时数据，《天纪》阳宅 64 卦表 |
| 发布文件 | 60 个甲子文件、3 个配套数据文件、查询脚本、清单、校验文件，共 66 个 |

JSONL 原始大小为 2,362,348,330,494 字节，约 2.36 TB。处理时建议边解压边读。例如，安装 [jq](https://jqlang.org/) 后，可以这样查看乙丑文件的第一条记录。

```bash
zstd -dc --long=27 jiazi-01-yichou.jsonl.zst | head -n 1 | jq '{k, jzName, wxj, mingBranch, natalKeys: (.natal|keys), daxianSteps: (.daxian|length), liunianAges: (.liunian|length), flow12: (.flow12|length)}'
```

v3.2 调整了同宫吉星与化忌并见时的处理，补充了文昌、文曲及日月化忌的说明。已发布的文件保留生成时的内容。

</details>

<a name="轻量快速入门版百年本命-13-维解读数据集-v502026-12-12"></a>

<details>
<summary>轻量版 v5.0 的下载与字段说明</summary>

[下载全年份压缩包](https://github.com/Renhuai123/ziwei-doushu/releases/download/v5.0-1950-2050/ziwei-interp-v5-1950-2050-all.tar)或单独下载某一年。下面以 1990 年为例，请在新目录里运行，避免和其他版本的校验文件混在一起。

```bash
gh release download v5.0-1950-2050 --repo Renhuai123/ziwei-doushu \
  -p "year-1990.jsonl.zst" -p "SHA256SUMS.txt"
shasum -a 256 -c SHA256SUMS.txt --ignore-missing
zstd -d --long=27 year-1990.jsonl.zst
```

每行一张盘。全套 101 年共 11,509,680 段本命解读。此版按时辰序号排盘，未按出生地校正真太阳时。

| 字段 | 含义 |
|------|------|
| `k` | 编号为 `YYYY-MM-DD-时辰序号-性别`，如 `1990-01-01-0-male` |
| `y` / `m` / `d` | 公历出生日期 |
| `h` | 时辰序号 0 至 11，子为 0，亥为 11 |
| `g` | `male` / `female` |
| `ms` | 命宫第一颗主星；命宫无主星时为 `null` |
| `t` | 各维字数 |
| `c` | 13 维解读全文（Markdown），字段名为 `overview` / `personality` / `love` / `career` / `wealth` / `health` / `family` / `children` / `move` / `friends` / `home` / `spirit` / `parents` |

</details>

<a name="二518-万命盘样本数据集"></a>
<a name="二新13-维解读数据集-v402026-10-15"></a>

<details>
<summary>旧版下载和 v3.0 日期问题</summary>

| 版本 | 收录范围 | 压缩后 |
| --- | --- | ---: |
| [v6.0](https://github.com/Renhuai123/ziwei-doushu/releases/tag/v6.0-all-humanity) | 1900–2099 年，516,984 张盘，含大限和流年 | 30.16 GB |
| [v4.0](https://github.com/Renhuai123/ziwei-doushu/releases/tag/v4.0-13d) | 1950–2026 年，674,976 张盘的本命解读 | 161 MB |
| [v3.0](https://github.com/Renhuai123/ziwei-doushu/releases/tag/v3.0-samples) | 1924–1983 年，按每月 30 日生成的 518,400 条样本 | 5.5 GB |

**使用 v3.0 前请过滤无效日期。** 旧版固定取每月 1 至 30 日，包括 2 月 30 日和非闰年的 2 月 29 日。共有 2,520 条这样的样本，内容会与 3 月初的记录重复。最终版和 v3.0 的总数恰好相同，两版的编号和取样方式不同。

下载三个分卷和 `SHA256SUMS.txt` 后，可在 macOS 或 Linux 上合并。

```bash
shasum -a 256 -c SHA256SUMS.txt --ignore-missing
cat ziwei-samples-v3-part*.zip.* > combined.zip
unzip combined.zip
```

| 字段 | 含义 |
|------|------|
| `birthInfo.year` / `month` / `day` | 出生公历日期，1924–1983 年（一个完整甲子），每月取 1–30 日 |
| `birthInfo.hour` | 时辰序号 0 至 11，子为 0，丑为 1，依次至亥为 11 |
| `birthInfo.gender` | `male` / `female` |
| `birthInfo.longitude` | 固定 120（东经 120°，未做各地真太阳时校正） |
| 文件名 `YYYY-MM-DD-hHH-性别.json` | 其中 `hHH` 同样是时辰序号，例如 `h11` 表示亥时 |

</details>

<a name="start"></a>

<a name="三快速开始"></a>

## 快速开始

只在本地排盘，可以直接运行仓库里的示例，无需下载数据集或配置密钥。建议使用与[持续集成](./.github/workflows/ci.yml)相同的 Node.js 22。

```bash
git clone https://github.com/Renhuai123/ziwei-doushu.git
cd ziwei-doushu
npm ci
npm run dev
```

打开 [localhost:3000/chart](http://localhost:3000/chart)，填入出生日期、时间和地点。排好盘后，点开宫位看详情，或切换本命、大限和流年。

<details>
<summary>修改代码后怎样验证？</summary>

在另一个终端进入仓库目录，先做类型检查，再运行[排盘回归测试](./scripts/regression/)。

```bash
npm run typecheck
npm test
```

测试覆盖公历日期、夏令时、立春、闰月、时辰边界、星曜和格局等。提交到主分支或发起拉取请求时，GitHub Actions 会执行同样的检查。

</details>

<a name="engine"></a>

<a name="四排盘引擎"></a>

## 排盘引擎

从 [`chart-entry.ts`](./lib/ziwei/chart-entry.ts) 看出生信息怎样传给排盘引擎，再读 [`algorithm.ts`](./lib/ziwei/algorithm.ts) 里的安星过程。如果同一时刻排出了两张不同的盘，可以先核对地点、闰月和晚子时设置。

| 要核对的地方 | 相关代码 |
| --- | --- |
| 出生时间 | [真太阳时](./lib/ziwei/true-solar-time.ts)按经度差和均时差校正。出生当天实行[中国大陆夏令时](./lib/ziwei/dst-cn.ts)或[港澳台夏令时](./lib/ziwei/dst-regions.ts)的，先确认钟表读数，再[换算成标准时间](./lib/ziwei/clock-adjust.ts)。 |
| 跨月和换日 | [历法转换](./lib/ziwei/lunar-solar.ts)和[流派设置](./lib/ziwei/school-config.ts)处理闰月和晚子时。默认将 23 时至午夜前的子时归入次日。 |
| 星曜与四化 | [亮度表](./lib/ziwei/school-data.ts)区分庙、旺、得、利、平、不、陷。[四化](./lib/ziwei/sihua.ts)包括生年、大限和流年。 |
| 格局与合盘 | [格局](./lib/ziwei/patterns.ts)包括紫府同宫、日月并明、七杀朝斗等。[合盘](./lib/ziwei/heming-knowledge.ts)另有双盘对照说明。 |

<details>
<summary>更多源码与古籍</summary>

[排盘源码](./lib/ziwei/)还包括[类型定义](./lib/ziwei/types.ts)、[城市坐标](./lib/ziwei/cities.ts)、[十二神煞](./lib/ziwei/shier-shen.ts)、[人物示例](./lib/ziwei/famous.ts)和[常量表](./lib/ziwei/constants.ts)。[星曜资料](./lib/seo/)按十四主星和十二宫排列。

[古籍目录](./lib/classics/data/)收有[《骨髓赋》](./lib/classics/data/gusuifu.ts)、[《紫微斗数全集》](./lib/classics/data/quanji.ts)和[《紫微斗数全书》](./lib/classics/data/quanshu.ts)。

</details>

<a name="quotes"></a>

<a name="五倪师天纪紫微斗数原话"></a>

## 倪师《天纪·紫微斗数》原话

[按讲次查原话](./docs/tianji-ziwei/)收了 14 讲和 2 段补充，共 1,848 条短引文。想找「紫微在子」，可以看[第 5 讲上](./docs/tianji-ziwei/5上.md)。想查「杀破狼」，可以看[第 13 讲上](./docs/tianji-ziwei/13上.md)。点条目旁的时间，能回到原视频的相应位置。

讲到父母、兄弟和子女时，倪老师也提到判断六亲有局限。可以连着听第 2 讲上的[方法比较](https://www.bilibili.com/video/BV1KJsLekEfA?p=3&t=195)、[六亲判断](https://www.bilibili.com/video/BV1KJsLekEfA?p=3&t=1527)和[后面的解释](https://www.bilibili.com/video/BV1KJsLekEfA?p=3&t=1543)。课程资料供学习参考。

<details>
<summary>展开各讲主题图</summary>

[![《天纪》紫微斗数各讲主题](./docs/tianji-ziwei/overview.png)](./docs/tianji-ziwei/)

</details>

<a name="五新160-万帧逐帧精读2026-11-13"></a>

<details>
<summary>早期的逐帧笔记、命盘重绘与整理方法</summary>

[第一版](./research/nishi-video-reading/)按字幕和画面整理了 17 集、1,604,675 帧录像。碰到「这里」「这个宫」，要结合手指的方向、板书和随后出现的命盘来看。摄像机没拍到的地方，仍有可能无法辨认。

- [每集摘要](./research/nishi-video-reading/summaries/)共 344 条，附视频时间。
- [图文笔记](./research/nishi-video-reading/康奈尔笔记/)配有 193 幅示意图和 26 张重绘命盘。重绘可能有误，引用时请对照课堂原文。
- [整理记录](./research/nishi-video-reading/docs/工作记录.md)、[脚本](./research/nishi-video-reading/scripts/)和[早期提示词](./research/nishi-video-reading/prompts/)说明了当时如何对齐字幕、板书和画面。

</details>

<a name="六界面是一份-demo"></a>

<a name="六示例界面"></a>

## 示例界面

[页面](./app/)和[组件](./components/)展示了怎样输入出生信息、绘制命盘和查看各宫。也可以打开[古籍阅读器](./app/library/)检索原文。若只想在浏览器里使用，可以直接访问 [Ouranic](https://ouranic.cn/?from=gh-readme)。

<a name="scope"></a>
<a name="七开源边界什么不在里面"></a>

<a name="七开源范围"></a>

## 开源范围

仓库提供排盘引擎、示例界面、古籍资料和课堂笔记。[发布页](https://github.com/Renhuai123/ziwei-doushu/releases)另有生成好的解读数据，可在本地查询。

线上使用的断语库、AI 解读提示词、后端接口、账户与支付系统、部署配置均未公开。[`db-analysis.ts`](./lib/ziwei/db-analysis.ts) 只保留示例所需的结构。若要使用 AI 解读或合盘问答，需自行实现 `/api/interpret` 和 `/api/heming`。

<a name="contribute"></a>
<a name="八维护节奏与贡献"></a>

<a name="八参与校订与开发"></a>

## 参与校订与开发

- **笔记有误**　请在[待核清单](https://renhuai123.github.io/nishi-ziwei-biji/daijie/)点「补充线索」，写明听到了什么，或哪一笔看得更清楚。其他条目也可以[直接反馈](https://github.com/Renhuai123/ziwei-doushu/issues/new/choose)，附上集数和时间即可。
- **排盘有差异**　请附能复现问题的示例、所选设置和预期结果。公开讨论时请隐去个人信息。
- **提交修正**　欢迎补充测试、文档或排盘依据。修改排盘规则时，请一并附上可核对的出处，详见[贡献指南](./CONTRIBUTING.md)。

<a name="license"></a>

<a name="九协议"></a>

## 协议

| 内容 | 使用说明 |
| --- | --- |
| [代码](./LICENSE) | MIT。请保留版权声明和许可文本。 |
| 数据集 | 最终版见[发布清单](https://github.com/Renhuai123/ziwei-doushu/releases/download/final-edition/MANIFEST.json)，历版见[数据许可](./DATASET-LICENSE)。解读正文和数据结构按 CC BY 4.0 署名使用。 |
| [课堂笔记](./research/nishi-video-reading-final/README.md#六版权与许可) | 整理文字采用 CC BY 4.0，研究目录的代码采用 MIT。 |
| [倪师原话](./docs/tianji-ziwei/LICENSE.md) | 按 CC BY-NC-SA 4.0 使用，限非商业用途。数据集和笔记中的原话也不包含在一般数据授权内。 |
| 古籍与图片 | 古籍原文属公有领域。介绍截图中的课堂画面与字幕归原权利人所有，截图仅供介绍。 |

引用时请写明作者、版本、来源链接和相应许可。修改过内容时请注明改动。最终版的地点坐标来自 GeoNames，发布清单单列了其署名要求。


<a name="十关于与联系"></a>

## 关于与联系

《天纪》讲阳宅时，也常常要对着图听。[这次公开的资料](https://github.com/Renhuai123/ziwei-doushu/releases/tag/final-edition)里还有一份阳宅六十四卦表，将八种家庭角色和八个方位逐一配对。往后，我们希望读者从一张方位图出发，也能找到课堂上对应的卦和讲解。

Ouranic 的排盘示例使用 TypeScript、Next.js、Tailwind CSS 和 Framer Motion，排盘与历法计算用到了 [iztro](https://github.com/SylarLong/iztro) 和 lunar-javascript。依赖版本见 [package.json](./package.json)。

[使用讨论](https://github.com/Renhuai123/ziwei-doushu/discussions) · [问题反馈](https://github.com/Renhuai123/ziwei-doushu/issues) · [国内站](https://ouranic.cn/?from=gh-readme) · [国际站](https://ouranic.ai/?from=gh-readme)

在小红书、抖音、闲鱼或 X 搜索「王多鱼AI」，也能找到项目近况。

<a name="看图了解这项工程"></a>

<a name="walkthrough"></a>

### 一页笔记是怎样校出来的

下面用 P01 的页面举例。截图保留了校订时的样子，点图可查现在的记录。

**先找原话。** 左边是问题，中间记原话和时间，右边是当时的课堂画面。读到「这里」时，顺着同一行向右看。

<p align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/biji/P01-Astra.html"><img src="./docs/final-showcase/cornell-notes.png" alt="先找原话。 左边是问题，中间记原话和时间，右边是当时的课堂画面。读到「这里」时，顺着同一行向右看。" width="680"></a></p>

**再比板书。** 左图画成先后相接的方框，中图和右图保留了圆圈。对照原课时，留意哪些线画在黑板上，哪些是整理笔记时补的。

<p align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P01.html#第17块"><img src="./docs/final-showcase/final-drawings.png" alt="再比板书。 左图画成先后相接的方框，中图和右图保留了圆圈。对照原课时，留意哪些线画在黑板上，哪些是整理笔记时补的。" width="780"></a></p>

**放大看一笔。** 旧版把「後出」下的箭头列为疑问。后来核对画面，才看清箭尖是一道浅弧，和「義」的第一点之间留有空隙。

<p align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/daijie/#P01-块16-说法11"><img src="./docs/final-showcase/open-questions.png" alt="放大看一笔。 旧版把「後出」下的箭头列为疑问。后来核对画面，才看清箭尖是一道浅弧，和「義」的第一点之间留有空隙。" width="650"></a></p>

**最后回看整集。** 这张表列出各份笔记覆盖的时间、引文和条数。可以据此找出哪里值得再看。条数只说明各家记了多少。

<p align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01.html"><img src="./docs/final-showcase/three-models-glance.png" alt="最后回看整集。 这张表列出各份笔记覆盖的时间、引文和条数。可以据此找出哪里值得再看。条数只说明各家记了多少。" width="740"></a></p>

<a name="gallery"></a>

### 三份笔记，80 组对照图

上文的[三方四正](#reading-example)是第一组。下面再看 11 组，余下 68 组按集数展开。**同一行的图都取自同一段课**，点图能查到当时的字幕、画面和原稿。重绘图供对照，细节以录像为准。

[按集选图](#all-episodes) · [16 幅早期重绘](#sketches) · [查看笔记页面示例](#walkthrough) · [回到本轮更新](#latest)

#### 先辨宫位，再看连线

对照前两组，先找到命宫，再找它的对宫。后两组换成星曜，留意画在相邻两格和隔宫相会有什么区别。

<table>
<tr><th align="center" width="33%">Astra</th><th align="center" width="34%">Kimi</th><th align="center" width="33%">DeepSeek</th></tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-09.html"><b>命宫兼看三宫</b></a>　<sub>P03 · 12:52–14:25</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Astra/%E5%9D%9709-1.svg" alt="命宫兼看三宫 · P03 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Kimi/%E5%9D%9709-1.svg" alt="命宫兼看三宫 · P03 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-DeepSeek/%E5%9D%9709-1.svg" alt="命宫兼看三宫 · P03 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-07.html"><b>酉命三方四正</b></a>　<sub>P15 · 10:33–12:56</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-07.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Astra/%E5%9D%9707-1.svg" alt="酉命三方四正 · P15 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-07.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Kimi/%E5%9D%9707-1.svg" alt="酉命三方四正 · P15 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-07.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-DeepSeek/%E5%9D%9707-1.svg" alt="酉命三方四正 · P15 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-12.html"><b>日月夹财</b></a>　<sub>P07 · 17:19–19:21</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-12.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P07-Astra/%E5%9D%9712-1.svg" alt="日月夹财 · P07 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-12.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P07-Kimi/%E5%9D%9712-1.svg" alt="日月夹财 · P07 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-12.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P07-DeepSeek/%E5%9D%9712-1.svg" alt="日月夹财 · P07 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-02.html"><b>巨日会命</b></a>　<sub>P15 · 01:53–03:21</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-02.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Astra/%E5%9D%9702-2.svg" alt="巨日会命 · P15 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-02.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Kimi/%E5%9D%9702-1.svg" alt="巨日会命 · P15 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-02.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-DeepSeek/%E5%9D%9702-1.svg" alt="巨日会命 · P15 · DeepSeek" width="100%"></a></td>
</tr>
</table>

#### 数字、星曜和四化

看「水二局起大限」时，找一找 2 至 11、12 至 21 这两段年龄。有人把数字写进宫格，有人把它们画成时间线。

<table>
<tr><th align="center" width="33%">Astra</th><th align="center" width="34%">Kimi</th><th align="center" width="33%">DeepSeek</th></tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-24.html"><b>水二局起大限</b></a>　<sub>P07 · 36:41–37:50</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-24.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P07-Astra/%E5%9D%9724-1.svg" alt="水二局起大限 · P07 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-24.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P07-Kimi/%E5%9D%9724-1.svg" alt="水二局起大限 · P07 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-24.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P07-DeepSeek/%E5%9D%9724-1.svg" alt="水二局起大限 · P07 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-15.html"><b>文昌遇化忌</b></a>　<sub>P07 · 22:05–23:32</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P07-Astra/%E5%9D%9715-1.svg" alt="文昌遇化忌 · P07 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P07-Kimi/%E5%9D%9715-1.svg" alt="文昌遇化忌 · P07 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P07-DeepSeek/%E5%9D%9715-1.svg" alt="文昌遇化忌 · P07 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-08.html"><b>科权禄三会</b></a>　<sub>P25 · 09:45–10:56</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-08.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-Astra/%E5%9D%9708-1.svg" alt="科权禄三会 · P25 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-08.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-Kimi/%E5%9D%9708-1.svg" alt="科权禄三会 · P25 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-08.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-DeepSeek/%E5%9D%9708-1.svg" alt="科权禄三会 · P25 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-01.html"><b>日丽中天</b></a>　<sub>P15 · 00:00–01:53</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-01.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Astra/%E5%9D%9701-1.svg" alt="日丽中天 · P15 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-01.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Kimi/%E5%9D%9701-1.svg" alt="日丽中天 · P15 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-01.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-DeepSeek/%E5%9D%9701-1.svg" alt="日丽中天 · P15 · DeepSeek" width="100%"></a></td>
</tr>
</table>

#### 手势、方位和课堂比喻

同一只手，既可以照手指的位置画，也可以拆成九宫格。看最后一组时，试着沿箭头找出龙卷风经过三户人家的顺序。

<table>
<tr><th align="center" width="33%">Astra</th><th align="center" width="34%">Kimi</th><th align="center" width="33%">DeepSeek</th></tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-15.html"><b>六壬掐指法</b></a>　<sub>P25 · 19:00–21:03</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-Astra/%E5%9D%9715-1.svg" alt="六壬掐指法 · P25 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-Kimi/%E5%9D%9715-1.svg" alt="六壬掐指法 · P25 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-DeepSeek/%E5%9D%9715-1.svg" alt="六壬掐指法 · P25 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-24.html"><b>掌上后天八卦明堂</b></a>　<sub>P29 · 33:42–35:06</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-24.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-Astra/%E5%9D%9724-1.svg" alt="掌上后天八卦明堂 · P29 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-24.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-Kimi/%E5%9D%9724-1.svg" alt="掌上后天八卦明堂 · P29 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-24.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-DeepSeek/%E5%9D%9724-1.svg" alt="掌上后天八卦明堂 · P29 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-13.html"><b>龙卷风三户例</b></a>　<sub>P19 · 18:41–20:24</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-13.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-Astra/%E5%9D%9713-1.svg" alt="龙卷风三户例 · P19 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-13.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-Kimi/%E5%9D%9713-1.svg" alt="龙卷风三户例 · P19 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-13.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-DeepSeek/%E5%9D%9713-2.svg" alt="龙卷风三户例 · P19 · DeepSeek" width="100%"></a></td>
</tr>
</table>

<a name="all-episodes"></a>

#### 按集查另外 68 组图

<details>
<summary>P01 / P03　课堂比喻与十二宫 · 10 组</summary>

<table>
<tr><th align="center" width="33%">Astra</th><th align="center" width="34%">Kimi</th><th align="center" width="33%">DeepSeek</th></tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-08.html"><b>乌龟图胜过文字</b></a>　<sub>P01 · 07:03–07:51</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-08.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Astra/%E5%9D%9708-1.svg" alt="乌龟图胜过文字 · P01 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-08.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Kimi/%E5%9D%9708-1.svg" alt="乌龟图胜过文字 · P01 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-08.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-DeepSeek/%E5%9D%9708-1.svg" alt="乌龟图胜过文字 · P01 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-11.html"><b>同名同笔画验姓名学</b></a>　<sub>P01 · 09:40–10:33</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-11.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Astra/%E5%9D%9711-1.svg" alt="同名同笔画验姓名学 · P01 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-11.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Kimi/%E5%9D%9711-1.svg" alt="同名同笔画验姓名学 · P01 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-11.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-DeepSeek/%E5%9D%9711-1.svg" alt="同名同笔画验姓名学 · P01 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-14.html"><b>盗亦有道</b></a>　<sub>P01 · 12:14–13:30</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Astra/%E5%9D%9714-1.svg" alt="盗亦有道 · P01 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Kimi/%E5%9D%9714-1.svg" alt="盗亦有道 · P01 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-DeepSeek/%E5%9D%9714-1.svg" alt="盗亦有道 · P01 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-23.html"><b>陈平受荐遇谗言</b></a>　<sub>P01 · 22:00–23:01</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Astra/%E5%9D%9723-1.svg" alt="陈平受荐遇谗言 · P01 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Kimi/%E5%9D%9723-1.svg" alt="陈平受荐遇谗言 · P01 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-DeepSeek/%E5%9D%9723-1.svg" alt="陈平受荐遇谗言 · P01 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-33.html"><b>算命归天文</b></a>　<sub>P01 · 30:48–31:56</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-33.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Astra/%E5%9D%9733-1.svg" alt="算命归天文 · P01 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-33.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Kimi/%E5%9D%9733-1.svg" alt="算命归天文 · P01 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-33.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-DeepSeek/%E5%9D%9733-1.svg" alt="算命归天文 · P01 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-34.html"><b>买鱼缸与形神</b></a>　<sub>P01 · 31:56–32:39</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-34.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Astra/%E5%9D%9734-1.svg" alt="买鱼缸与形神 · P01 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-34.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Kimi/%E5%9D%9734-1.svg" alt="买鱼缸与形神 · P01 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-34.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-DeepSeek/%E5%9D%9734-1.svg" alt="买鱼缸与形神 · P01 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-17.html"><b>兄弟宫化忌看眉相</b></a>　<sub>P03 · 26:13–28:06</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Astra/%E5%9D%9717-2.svg" alt="兄弟宫化忌看眉相 · P03 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Kimi/%E5%9D%9717-1.svg" alt="兄弟宫化忌看眉相 · P03 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-DeepSeek/%E5%9D%9717-2.svg" alt="兄弟宫化忌看眉相 · P03 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-32.html"><b>辰宫化忌取胃</b></a>　<sub>P03 · 50:12–51:58</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-32.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Astra/%E5%9D%9732-2.svg" alt="辰宫化忌取胃 · P03 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-32.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Kimi/%E5%9D%9732-1.svg" alt="辰宫化忌取胃 · P03 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-32.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-DeepSeek/%E5%9D%9732-2.svg" alt="辰宫化忌取胃 · P03 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-39.html"><b>言语眼相辨小人</b></a>　<sub>P03 · 62:30–64:31</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-39.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Astra/%E5%9D%9739-1.svg" alt="言语眼相辨小人 · P03 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-39.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Kimi/%E5%9D%9739-1.svg" alt="言语眼相辨小人 · P03 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-39.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-DeepSeek/%E5%9D%9739-1.svg" alt="言语眼相辨小人 · P03 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-41.html"><b>田宅看祖业与置产</b></a>　<sub>P03 · 66:18–67:59</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-41.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Astra/%E5%9D%9741-1.svg" alt="田宅看祖业与置产 · P03 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-41.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Kimi/%E5%9D%9741-1.svg" alt="田宅看祖业与置产 · P03 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-41.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-DeepSeek/%E5%9D%9741-2.svg" alt="田宅看祖业与置产 · P03 · DeepSeek" width="100%"></a></td>
</tr>
</table>

</details>

<details>
<summary>P05 / P07 / P09　紫微、贪狼与日月 · 11 组</summary>

<table>
<tr><th align="center" width="33%">Astra</th><th align="center" width="34%">Kimi</th><th align="center" width="33%">DeepSeek</th></tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-03.html"><b>天柱纹主科</b></a>　<sub>P05 · 02:58–04:41</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P05-Astra/%E5%9D%9703-1.svg" alt="天柱纹主科 · P05 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P05-Kimi/%E5%9D%9703-1.svg" alt="天柱纹主科 · P05 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P05-DeepSeek/%E5%9D%9703-1.svg" alt="天柱纹主科 · P05 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-08.html"><b>狮鼻与悬胆鼻</b></a>　<sub>P05 · 11:12–12:53</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-08.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P05-Astra/%E5%9D%9708-1.svg" alt="狮鼻与悬胆鼻 · P05 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-08.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P05-Kimi/%E5%9D%9708-2.svg" alt="狮鼻与悬胆鼻 · P05 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-08.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P05-DeepSeek/%E5%9D%9708-2.svg" alt="狮鼻与悬胆鼻 · P05 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-19.html"><b>紫微孤帝</b></a>　<sub>P05 · 29:08–30:37</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-19.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P05-Astra/%E5%9D%9719-1.svg" alt="紫微孤帝 · P05 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-19.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P05-Kimi/%E5%9D%9719-1.svg" alt="紫微孤帝 · P05 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-19.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P05-DeepSeek/%E5%9D%9719-1.svg" alt="紫微孤帝 · P05 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-21.html"><b>命好不如限好</b></a>　<sub>P05 · 32:08–33:49</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-21.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P05-Astra/%E5%9D%9721-1.svg" alt="命好不如限好 · P05 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-21.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P05-Kimi/%E5%9D%9721-2.svg" alt="命好不如限好 · P05 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-21.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P05-DeepSeek/%E5%9D%9721-1.svg" alt="命好不如限好 · P05 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-09.html"><b>左眉上纹</b></a>　<sub>P07 · 12:24–14:04</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P07-Astra/%E5%9D%9709-1.svg" alt="左眉上纹 · P07 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P07-Kimi/%E5%9D%9709-1.svg" alt="左眉上纹 · P07 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P07-DeepSeek/%E5%9D%9709-1.svg" alt="左眉上纹 · P07 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-02.html"><b>紫微在子贪狼入命</b></a>　<sub>P09 · 01:19–03:00</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-02.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Astra/%E5%9D%9702-1.svg" alt="紫微在子贪狼入命 · P09 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-02.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Kimi/%E5%9D%9702-1.svg" alt="紫微在子贪狼入命 · P09 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-02.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-DeepSeek/%E5%9D%9702-1.svg" alt="紫微在子贪狼入命 · P09 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-16.html"><b>日月反背剋父母</b></a>　<sub>P09 · 21:01–22:20</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-16.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Astra/%E5%9D%9716-1.svg" alt="日月反背剋父母 · P09 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-16.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Kimi/%E5%9D%9716-1.svg" alt="日月反背剋父母 · P09 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-16.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-DeepSeek/%E5%9D%9716-1.svg" alt="日月反背剋父母 · P09 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-22.html"><b>子女宫空断无子</b></a>　<sub>P09 · 28:29–29:45</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-22.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Astra/%E5%9D%9722-1.svg" alt="子女宫空断无子 · P09 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-22.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Kimi/%E5%9D%9722-1.svg" alt="子女宫空断无子 · P09 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-22.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-DeepSeek/%E5%9D%9722-1.svg" alt="子女宫空断无子 · P09 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-23.html"><b>面相十二宫</b></a>　<sub>P09 · 29:46–31:23</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Astra/%E5%9D%9723-2.svg" alt="面相十二宫 · P09 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Kimi/%E5%9D%9723-2.svg" alt="面相十二宫 · P09 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-DeepSeek/%E5%9D%9723-1.svg" alt="面相十二宫 · P09 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-31.html"><b>眼尾纹看夫妻</b></a>　<sub>P09 · 43:12–44:55</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-31.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Astra/%E5%9D%9731-1.svg" alt="眼尾纹看夫妻 · P09 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-31.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Kimi/%E5%9D%9731-1.svg" alt="眼尾纹看夫妻 · P09 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-31.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-DeepSeek/%E5%9D%9731-1.svg" alt="眼尾纹看夫妻 · P09 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-34.html"><b>厨房方位取象</b></a>　<sub>P09 · 48:09–49:22</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-34.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Astra/%E5%9D%9734-1.svg" alt="厨房方位取象 · P09 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-34.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Kimi/%E5%9D%9734-1.svg" alt="厨房方位取象 · P09 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-34.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-DeepSeek/%E5%9D%9734-1.svg" alt="厨房方位取象 · P09 · DeepSeek" width="100%"></a></td>
</tr>
</table>

</details>

<details>
<summary>P11 / P13　格局与星曜组合 · 12 组</summary>

<table>
<tr><th align="center" width="33%">Astra</th><th align="center" width="34%">Kimi</th><th align="center" width="33%">DeepSeek</th></tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-03.html"><b>半空折翅</b></a>　<sub>P11 · 03:32–05:06</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-Astra/%E5%9D%9703-1.svg" alt="半空折翅 · P11 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-Kimi/%E5%9D%9703-1.svg" alt="半空折翅 · P11 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-DeepSeek/%E5%9D%9703-1.svg" alt="半空折翅 · P11 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-12.html"><b>忧能伤肺，思能伤脾</b></a>　<sub>P11 · 17:12–18:43</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-12.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-Astra/%E5%9D%9712-1.svg" alt="忧能伤肺，思能伤脾 · P11 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-12.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-Kimi/%E5%9D%9712-1.svg" alt="忧能伤肺，思能伤脾 · P11 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-12.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-DeepSeek/%E5%9D%9712-1.svg" alt="忧能伤肺，思能伤脾 · P11 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-14.html"><b>客厅主生离</b></a>　<sub>P11 · 20:24–21:50</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-Astra/%E5%9D%9714-1.svg" alt="客厅主生离 · P11 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-Kimi/%E5%9D%9714-1.svg" alt="客厅主生离 · P11 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-DeepSeek/%E5%9D%9714-1.svg" alt="客厅主生离 · P11 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-18.html"><b>武杀会三条批语</b></a>　<sub>P11 · 25:50–27:38</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-18.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-Astra/%E5%9D%9718-1.svg" alt="武杀会三条批语 · P11 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-18.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-Kimi/%E5%9D%9718-1.svg" alt="武杀会三条批语 · P11 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-18.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-DeepSeek/%E5%9D%9718-1.svg" alt="武杀会三条批语 · P11 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-25.html"><b>合八字不是八字合</b></a>　<sub>P11 · 35:55–37:14</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-Astra/%E5%9D%9725-2.svg" alt="合八字不是八字合 · P11 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-Kimi/%E5%9D%9725-1.svg" alt="合八字不是八字合 · P11 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-DeepSeek/%E5%9D%9725-1.svg" alt="合八字不是八字合 · P11 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-26.html"><b>母子合</b></a>　<sub>P11 · 37:14–38:31</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-26.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-Astra/%E5%9D%9726-2.svg" alt="母子合 · P11 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-26.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-Kimi/%E5%9D%9726-2.svg" alt="母子合 · P11 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-26.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-DeepSeek/%E5%9D%9726-1.svg" alt="母子合 · P11 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-02.html"><b>天仓地库</b></a>　<sub>P13 · 01:49–03:19</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-02.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Astra/%E5%9D%9702-2.svg" alt="天仓地库 · P13 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-02.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Kimi/%E5%9D%9702-2.svg" alt="天仓地库 · P13 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-02.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-DeepSeek/%E5%9D%9702-2.svg" alt="天仓地库 · P13 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-15.html"><b>鼻如灶门</b></a>　<sub>P13 · 19:08–20:23</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Astra/%E5%9D%9715-1.svg" alt="鼻如灶门 · P13 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Kimi/%E5%9D%9715-1.svg" alt="鼻如灶门 · P13 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-DeepSeek/%E5%9D%9715-1.svg" alt="鼻如灶门 · P13 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-17.html"><b>雄宿朝元</b></a>　<sub>P13 · 21:26–23:23</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Astra/%E5%9D%9717-1.svg" alt="雄宿朝元 · P13 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Kimi/%E5%9D%9717-1.svg" alt="雄宿朝元 · P13 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-DeepSeek/%E5%9D%9717-1.svg" alt="雄宿朝元 · P13 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-34.html"><b>廉贪同陷亥宫</b></a>　<sub>P13 · 46:44–48:20</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-34.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Astra/%E5%9D%9734-2.svg" alt="廉贪同陷亥宫 · P13 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-34.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Kimi/%E5%9D%9734-2.svg" alt="廉贪同陷亥宫 · P13 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-34.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-DeepSeek/%E5%9D%9734-2.svg" alt="廉贪同陷亥宫 · P13 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-38.html"><b>武曲七杀兵灾</b></a>　<sub>P13 · 51:54–53:07</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-38.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Astra/%E5%9D%9738-2.svg" alt="武曲七杀兵灾 · P13 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-38.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Kimi/%E5%9D%9738-2.svg" alt="武曲七杀兵灾 · P13 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-38.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-DeepSeek/%E5%9D%9738-2.svg" alt="武曲七杀兵灾 · P13 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-39.html"><b>英星入庙</b></a>　<sub>P13 · 53:07–54:37</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-39.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Astra/%E5%9D%9739-2.svg" alt="英星入庙 · P13 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-39.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Kimi/%E5%9D%9739-2.svg" alt="英星入庙 · P13 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-39.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-DeepSeek/%E5%9D%9739-1.svg" alt="英星入庙 · P13 · DeepSeek" width="100%"></a></td>
</tr>
</table>

</details>

<details>
<summary>P15 / P17 / P19　宫位、面相与命例 · 10 组</summary>

<table>
<tr><th align="center" width="33%">Astra</th><th align="center" width="34%">Kimi</th><th align="center" width="33%">DeepSeek</th></tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-04.html"><b>地劫独守</b></a>　<sub>P15 · 05:08–06:36</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-04.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Astra/%E5%9D%9704-1.svg" alt="地劫独守 · P15 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-04.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Kimi/%E5%9D%9704-1.svg" alt="地劫独守 · P15 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-04.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-DeepSeek/%E5%9D%9704-1.svg" alt="地劫独守 · P15 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-32.html"><b>兄弟宫看眉</b></a>　<sub>P15 · 44:28–46:02</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-32.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Astra/%E5%9D%9732-1.svg" alt="兄弟宫看眉 · P15 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-32.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Kimi/%E5%9D%9732-1.svg" alt="兄弟宫看眉 · P15 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-32.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-DeepSeek/%E5%9D%9732-1.svg" alt="兄弟宫看眉 · P15 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-35.html"><b>眼尾纹断生离死别</b></a>　<sub>P15 · 49:38–50:45</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-35.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Astra/%E5%9D%9735-2.svg" alt="眼尾纹断生离死别 · P15 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-35.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Kimi/%E5%9D%9735-1.svg" alt="眼尾纹断生离死别 · P15 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-35.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-DeepSeek/%E5%9D%9735-1.svg" alt="眼尾纹断生离死别 · P15 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-11.html"><b>红鸾落宫看初婚</b></a>　<sub>P17 · 14:49–16:09</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-11.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-Astra/%E5%9D%9711-1.svg" alt="红鸾落宫看初婚 · P17 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-11.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-Kimi/%E5%9D%9711-2.svg" alt="红鸾落宫看初婚 · P17 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-11.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-DeepSeek/%E5%9D%9711-2.svg" alt="红鸾落宫看初婚 · P17 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-14.html"><b>生死一线</b></a>　<sub>P17 · 18:48–20:05</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-Astra/%E5%9D%9714-1.svg" alt="生死一线 · P17 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-Kimi/%E5%9D%9714-1.svg" alt="生死一线 · P17 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-DeepSeek/%E5%9D%9714-1.svg" alt="生死一线 · P17 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-23.html"><b>择年怀孕三盘同格</b></a>　<sub>P17 · 31:48–32:58</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-Astra/%E5%9D%9723-1.svg" alt="择年怀孕三盘同格 · P17 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-Kimi/%E5%9D%9723-1.svg" alt="择年怀孕三盘同格 · P17 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-DeepSeek/%E5%9D%9723-1.svg" alt="择年怀孕三盘同格 · P17 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-24.html"><b>中庭短丧偶相</b></a>　<sub>P17 · 32:58–35:13</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-24.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-Astra/%E5%9D%9724-1.svg" alt="中庭短丧偶相 · P17 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-24.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-Kimi/%E5%9D%9724-1.svg" alt="中庭短丧偶相 · P17 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-24.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-DeepSeek/%E5%9D%9724-1.svg" alt="中庭短丧偶相 · P17 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-05.html"><b>三十三岁奸门黑点</b></a>　<sub>P19 · 07:21–08:34</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-05.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-Astra/%E5%9D%9705-1.svg" alt="三十三岁奸门黑点 · P19 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-05.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-Kimi/%E5%9D%9705-1.svg" alt="三十三岁奸门黑点 · P19 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-05.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-DeepSeek/%E5%9D%9705-1.svg" alt="三十三岁奸门黑点 · P19 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-20.html"><b>全家读卦次子坎水</b></a>　<sub>P19 · 30:37–32:02</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-20.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-Astra/%E5%9D%9720-2.svg" alt="全家读卦次子坎水 · P19 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-20.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-Kimi/%E5%9D%9720-2.svg" alt="全家读卦次子坎水 · P19 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-20.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-DeepSeek/%E5%9D%9720-2.svg" alt="全家读卦次子坎水 · P19 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-27.html"><b>官相高发际细长眼</b></a>　<sub>P19 · 41:12–42:36</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-27.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-Astra/%E5%9D%9727-2.svg" alt="官相高发际细长眼 · P19 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-27.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-Kimi/%E5%9D%9727-2.svg" alt="官相高发际细长眼 · P19 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-27.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-DeepSeek/%E5%9D%9727-2.svg" alt="官相高发际细长眼 · P19 · DeepSeek" width="100%"></a></td>
</tr>
</table>

</details>

<details>
<summary>P21 / P23 / P25　命盘与住宅图 · 10 组</summary>

<table>
<tr><th align="center" width="33%">Astra</th><th align="center" width="34%">Kimi</th><th align="center" width="33%">DeepSeek</th></tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-06.html"><b>首限定本地</b></a>　<sub>P21 · 07:19–08:38</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-06.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-Astra/%E5%9D%9706-1.svg" alt="首限定本地 · P21 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-06.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-Kimi/%E5%9D%9706-1.svg" alt="首限定本地 · P21 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-06.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-DeepSeek/%E5%9D%9706-1.svg" alt="首限定本地 · P21 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-09.html"><b>巨日格男女异断</b></a>　<sub>P21 · 11:39–13:18</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-Astra/%E5%9D%9709-2.svg" alt="巨日格男女异断 · P21 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-Kimi/%E5%9D%9709-2.svg" alt="巨日格男女异断 · P21 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-DeepSeek/%E5%9D%9709-2.svg" alt="巨日格男女异断 · P21 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-13.html"><b>七杀天马论儿子</b></a>　<sub>P21 · 17:15–18:38</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-13.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-Astra/%E5%9D%9713-1.svg" alt="七杀天马论儿子 · P21 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-13.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-Kimi/%E5%9D%9713-1.svg" alt="七杀天马论儿子 · P21 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-13.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-DeepSeek/%E5%9D%9713-1.svg" alt="七杀天马论儿子 · P21 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-32.html"><b>三停下停太短</b></a>　<sub>P21 · 42:57–44:32</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-32.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-Astra/%E5%9D%9732-1.svg" alt="三停下停太短 · P21 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-32.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-Kimi/%E5%9D%9732-1.svg" alt="三停下停太短 · P21 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-32.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-DeepSeek/%E5%9D%9732-1.svg" alt="三停下停太短 · P21 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-03.html"><b>眉高断父母先丧</b></a>　<sub>P23 · 02:59–04:22</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-Astra/%E5%9D%9703-1.svg" alt="眉高断父母先丧 · P23 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-Kimi/%E5%9D%9703-1.svg" alt="眉高断父母先丧 · P23 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-DeepSeek/%E5%9D%9703-1.svg" alt="眉高断父母先丧 · P23 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-17.html"><b>死别前后两张宅图</b></a>　<sub>P23 · 21:19–22:37</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-Astra/%E5%9D%9717-1.svg" alt="死别前后两张宅图 · P23 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-Kimi/%E5%9D%9717-1.svg" alt="死别前后两张宅图 · P23 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-DeepSeek/%E5%9D%9717-1.svg" alt="死别前后两张宅图 · P23 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-19.html"><b>大小二限逢疾厄</b></a>　<sub>P23 · 23:48–25:32</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-19.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-Astra/%E5%9D%9719-1.svg" alt="大小二限逢疾厄 · P23 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-19.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-Kimi/%E5%9D%9719-1.svg" alt="大小二限逢疾厄 · P23 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-19.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-DeepSeek/%E5%9D%9719-1.svg" alt="大小二限逢疾厄 · P23 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-25.html"><b>鼻孔外露破祖业</b></a>　<sub>P23 · 32:22–33:50</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-Astra/%E5%9D%9725-1.svg" alt="鼻孔外露破祖业 · P23 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-Kimi/%E5%9D%9725-2.svg" alt="鼻孔外露破祖业 · P23 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-DeepSeek/%E5%9D%9725-3.svg" alt="鼻孔外露破祖业 · P23 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-07.html"><b>山林看祖业</b></a>　<sub>P25 · 08:08–09:45</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-07.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-Astra/%E5%9D%9707-1.svg" alt="山林看祖业 · P25 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-07.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-Kimi/%E5%9D%9707-1.svg" alt="山林看祖业 · P25 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-07.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-DeepSeek/%E5%9D%9707-1.svg" alt="山林看祖业 · P25 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-25.html"><b>女强命妻兼夫职</b></a>　<sub>P25 · 33:41–35:01</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-Astra/%E5%9D%9725-1.svg" alt="女强命妻兼夫职 · P25 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-Kimi/%E5%9D%9725-1.svg" alt="女强命妻兼夫职 · P25 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-DeepSeek/%E5%9D%9725-1.svg" alt="女强命妻兼夫职 · P25 · DeepSeek" width="100%"></a></td>
</tr>
</table>

</details>

<details>
<summary>P27 / P29　方位、眉相与鸾喜 · 7 组</summary>

<table>
<tr><th align="center" width="33%">Astra</th><th align="center" width="34%">Kimi</th><th align="center" width="33%">DeepSeek</th></tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-14.html"><b>阳宅起图定四方</b></a>　<sub>P27 · 17:13–18:28</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-Astra/%E5%9D%9714-2.svg" alt="阳宅起图定四方 · P27 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-Kimi/%E5%9D%9714-1.svg" alt="阳宅起图定四方 · P27 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-DeepSeek/%E5%9D%9714-1.svg" alt="阳宅起图定四方 · P27 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-21.html"><b>眼下左子右女</b></a>　<sub>P27 · 25:46–26:57</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-21.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-Astra/%E5%9D%9721-2.svg" alt="眼下左子右女 · P27 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-21.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-Kimi/%E5%9D%9721-1.svg" alt="眼下左子右女 · P27 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-21.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-DeepSeek/%E5%9D%9721-1.svg" alt="眼下左子右女 · P27 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-23.html"><b>额角天罗纹</b></a>　<sub>P27 · 28:03–29:40</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-Astra/%E5%9D%9723-1.svg" alt="额角天罗纹 · P27 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-Kimi/%E5%9D%9723-1.svg" alt="额角天罗纹 · P27 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-DeepSeek/%E5%9D%9723-1.svg" alt="额角天罗纹 · P27 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-25.html"><b>孤鸾住西北加凶</b></a>　<sub>P27 · 31:12–32:27</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-Astra/%E5%9D%9725-1.svg" alt="孤鸾住西北加凶 · P27 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-Kimi/%E5%9D%9725-1.svg" alt="孤鸾住西北加凶 · P27 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-DeepSeek/%E5%9D%9725-1.svg" alt="孤鸾住西北加凶 · P27 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-05.html"><b>鸾喜逢太阳落陷</b></a>　<sub>P29 · 05:34–06:55</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-05.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-Astra/%E5%9D%9705-2.svg" alt="鸾喜逢太阳落陷 · P29 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-05.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-Kimi/%E5%9D%9705-1.svg" alt="鸾喜逢太阳落陷 · P29 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-05.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-DeepSeek/%E5%9D%9705-1.svg" alt="鸾喜逢太阳落陷 · P29 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-07.html"><b>三十五岁因三十六岁果</b></a>　<sub>P29 · 08:19–09:45</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-07.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-Astra/%E5%9D%9707-1.svg" alt="三十五岁因三十六岁果 · P29 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-07.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-Kimi/%E5%9D%9707-1.svg" alt="三十五岁因三十六岁果 · P29 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-07.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-DeepSeek/%E5%9D%9707-1.svg" alt="三十五岁因三十六岁果 · P29 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-15.html"><b>眉相浓淡</b></a>　<sub>P29 · 20:39–22:12</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-Astra/%E5%9D%9715-1.svg" alt="眉相浓淡 · P29 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-Kimi/%E5%9D%9715-1.svg" alt="眉相浓淡 · P29 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-DeepSeek/%E5%9D%9715-1.svg" alt="眉相浓淡 · P29 · DeepSeek" width="100%"></a></td>
</tr>
</table>

</details>

<details>
<summary>P37 / P48　形势、卦象与命例 · 8 组</summary>

<table>
<tr><th align="center" width="33%">Astra</th><th align="center" width="34%">Kimi</th><th align="center" width="33%">DeepSeek</th></tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-01.html"><b>人脸六神方位</b></a>　<sub>P37 · 00:00–02:06</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-01.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-Astra/%E5%9D%9701-1.svg" alt="人脸六神方位 · P37 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-01.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-Kimi/%E5%9D%9701-1.svg" alt="人脸六神方位 · P37 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-01.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-DeepSeek/%E5%9D%9701-1.svg" alt="人脸六神方位 · P37 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-03.html"><b>青龙朱雀辨形</b></a>　<sub>P37 · 04:09–05:53</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-Astra/%E5%9D%9703-1.svg" alt="青龙朱雀辨形 · P37 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-Kimi/%E5%9D%9703-1.svg" alt="青龙朱雀辨形 · P37 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-DeepSeek/%E5%9D%9703-1.svg" alt="青龙朱雀辨形 · P37 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-09.html"><b>勾陈断节之象</b></a>　<sub>P37 · 15:06–16:34</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-Astra/%E5%9D%9709-1.svg" alt="勾陈断节之象 · P37 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-Kimi/%E5%9D%9709-1.svg" alt="勾陈断节之象 · P37 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-DeepSeek/%E5%9D%9709-1.svg" alt="勾陈断节之象 · P37 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-19.html"><b>山龙结穴与朝向</b></a>　<sub>P37 · 32:07–33:58</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-19.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-Astra/%E5%9D%9719-2.svg" alt="山龙结穴与朝向 · P37 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-19.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-Kimi/%E5%9D%9719-2.svg" alt="山龙结穴与朝向 · P37 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-19.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-DeepSeek/%E5%9D%9719-2.svg" alt="山龙结穴与朝向 · P37 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-05.html"><b>风水涣先后天婚断</b></a>　<sub>P48 · 07:32–09:56</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-05.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-Astra/%E5%9D%9705-1.svg" alt="风水涣先后天婚断 · P48 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-05.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-Kimi/%E5%9D%9705-1.svg" alt="风水涣先后天婚断 · P48 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-05.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-DeepSeek/%E5%9D%9705-1.svg" alt="风水涣先后天婚断 · P48 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-16.html"><b>贪狼在子化禄论赌</b></a>　<sub>P48 · 37:23–39:29</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-16.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-Astra/%E5%9D%9716-1.svg" alt="贪狼在子化禄论赌 · P48 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-16.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-Kimi/%E5%9D%9716-1.svg" alt="贪狼在子化禄论赌 · P48 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-16.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-DeepSeek/%E5%9D%9716-1.svg" alt="贪狼在子化禄论赌 · P48 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-17.html"><b>风字脸与屠夫相</b></a>　<sub>P48 · 39:29–41:29</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-Astra/%E5%9D%9717-1.svg" alt="风字脸与屠夫相 · P48 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-Kimi/%E5%9D%9717-1.svg" alt="风字脸与屠夫相 · P48 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-DeepSeek/%E5%9D%9717-1.svg" alt="风字脸与屠夫相 · P48 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-23.html"><b>科逢忌劝舍科</b></a>　<sub>P48 · 48:55–50:24</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-Astra/%E5%9D%9723-1.svg" alt="科逢忌劝舍科 · P48 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-Kimi/%E5%9D%9723-1.svg" alt="科逢忌劝舍科 · P48 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-DeepSeek/%E5%9D%9723-1.svg" alt="科逢忌劝舍科 · P48 · DeepSeek" width="100%"></a></td>
</tr>
</table>

</details>

<a name="sketches"></a>

### 早期图文笔记选读

第一版笔记把课堂上的板书和命盘重画在问答旁。这里选了 16 幅，点图就能读到那一集的问答全文。想继续看，可查[逐帧笔记目录](./research/nishi-video-reading/README.md#四16-个图文案例)。

<table>
<tr>
<td align="center" valign="top" width="50%"><a href="./research/nishi-video-reading/康奈尔笔记/P03/P03-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P03/图/图01.svg" alt="P03 · 渡河之喻" width="100%"></a><br><a href="./research/nishi-video-reading/康奈尔笔记/P03/P03-康奈尔笔记.md"><b>P03</b> · 渡河之喻</a></td>
<td align="center" valign="top" width="50%"><a href="./research/nishi-video-reading/康奈尔笔记/P05/P05-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P05/图/图02.svg" alt="P05 · 颧部" width="100%"></a><br><a href="./research/nishi-video-reading/康奈尔笔记/P05/P05-康奈尔笔记.md"><b>P05</b> · 颧部</a></td>
</tr>
<tr>
<td align="center" valign="top" width="50%"><a href="./research/nishi-video-reading/康奈尔笔记/P07/P07-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P07/图/图03.svg" alt="P07 · 晚子时和早子时" width="100%"></a><br><a href="./research/nishi-video-reading/康奈尔笔记/P07/P07-康奈尔笔记.md"><b>P07</b> · 晚子时和早子时</a></td>
<td align="center" valign="top" width="50%"><a href="./research/nishi-video-reading/康奈尔笔记/P09/P09-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P09/图/图02.svg" alt="P09 · 火贪格与火贵格" width="100%"></a><br><a href="./research/nishi-video-reading/康奈尔笔记/P09/P09-康奈尔笔记.md"><b>P09</b> · 火贪格与火贵格</a></td>
</tr>
<tr>
<td align="center" valign="top" width="50%"><a href="./research/nishi-video-reading/康奈尔笔记/P11/P11-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P11/图/图13.svg" alt="P11 · 武贪入庙" width="100%"></a><br><a href="./research/nishi-video-reading/康奈尔笔记/P11/P11-康奈尔笔记.md"><b>P11</b> · 武贪入庙</a></td>
<td align="center" valign="top" width="50%"><a href="./research/nishi-video-reading/康奈尔笔记/P13/P13-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P13/图/图13.svg" alt="P13 · 明珠出海格" width="100%"></a><br><a href="./research/nishi-video-reading/康奈尔笔记/P13/P13-康奈尔笔记.md"><b>P13</b> · 明珠出海格</a></td>
</tr>
<tr>
<td align="center" valign="top" width="50%"><a href="./research/nishi-video-reading/康奈尔笔记/P15/P15-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P15/图/图01.svg" alt="P15 · 日丽中天与巨日会命" width="100%"></a><br><a href="./research/nishi-video-reading/康奈尔笔记/P15/P15-康奈尔笔记.md"><b>P15</b> · 日丽中天与巨日会命</a></td>
<td align="center" valign="top" width="50%"><a href="./research/nishi-video-reading/康奈尔笔记/P17/P17-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P17/图/图15.svg" alt="P17 · 化权在财帛宫" width="100%"></a><br><a href="./research/nishi-video-reading/康奈尔笔记/P17/P17-康奈尔笔记.md"><b>P17</b> · 化权在财帛宫</a></td>
</tr>
<tr>
<td align="center" valign="top" width="50%"><a href="./research/nishi-video-reading/康奈尔笔记/P19/P19-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P19/图/图01.svg" alt="P19 · 英星入庙与太阴化禄" width="100%"></a><br><a href="./research/nishi-video-reading/康奈尔笔记/P19/P19-康奈尔笔记.md"><b>P19</b> · 英星入庙与太阴化禄</a></td>
<td align="center" valign="top" width="50%"><a href="./research/nishi-video-reading/康奈尔笔记/P21/P21-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P21/图/图04.svg" alt="P21 · 巨门太阳会命" width="100%"></a><br><a href="./research/nishi-video-reading/康奈尔笔记/P21/P21-康奈尔笔记.md"><b>P21</b> · 巨门太阳会命</a></td>
</tr>
<tr>
<td align="center" valign="top" width="50%"><a href="./research/nishi-video-reading/康奈尔笔记/P23/P23-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P23/图/图05.svg" alt="P23 · 科权禄忌" width="100%"></a><br><a href="./research/nishi-video-reading/康奈尔笔记/P23/P23-康奈尔笔记.md"><b>P23</b> · 科权禄忌</a></td>
<td align="center" valign="top" width="50%"><a href="./research/nishi-video-reading/康奈尔笔记/P25/P25-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P25/图/图04.svg" alt="P25 · 科权禄三会" width="100%"></a><br><a href="./research/nishi-video-reading/康奈尔笔记/P25/P25-康奈尔笔记.md"><b>P25</b> · 科权禄三会</a></td>
</tr>
<tr>
<td align="center" valign="top" width="50%"><a href="./research/nishi-video-reading/康奈尔笔记/P27/P27-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P27/图/图06.svg" alt="P27 · 天文地理一起参照" width="100%"></a><br><a href="./research/nishi-video-reading/康奈尔笔记/P27/P27-康奈尔笔记.md"><b>P27</b> · 天文地理一起参照</a></td>
<td align="center" valign="top" width="50%"><a href="./research/nishi-video-reading/康奈尔笔记/P29/P29-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P29/图/图10.svg" alt="P29 · 手相入后天八卦" width="100%"></a><br><a href="./research/nishi-video-reading/康奈尔笔记/P29/P29-康奈尔笔记.md"><b>P29</b> · 手相入后天八卦</a></td>
</tr>
<tr>
<td align="center" valign="top" width="50%"><a href="./research/nishi-video-reading/康奈尔笔记/P37/P37-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P37/图/图05.svg" alt="P37 · 斗君看月令" width="100%"></a><br><a href="./research/nishi-video-reading/康奈尔笔记/P37/P37-康奈尔笔记.md"><b>P37</b> · 斗君看月令</a></td>
<td align="center" valign="top" width="50%"><a href="./research/nishi-video-reading/康奈尔笔记/P48/P48-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P48/图/图01.svg" alt="P48 · 贪狼化禄与风字脸" width="100%"></a><br><a href="./research/nishi-video-reading/康奈尔笔记/P48/P48-康奈尔笔记.md"><b>P48</b> · 贪狼化禄与风字脸</a></td>
</tr>
</table>

[回到图集](#gallery) · [查一张盘](#datasets) · [本地运行](#start)

<a name="history"></a>

## 历次更新

<details>
<summary>2026 年 12 月 · 课堂笔记与数据集</summary>

<a name="上一轮更新2026-12-13"></a>
<a name="上一轮更新2026-12-12"></a>
<a name="上一轮更新2026-12-01-三家-ai-独立学习笔记"></a>

- **12 月 14 日**　复核当时的 196 条疑问，确认 122 条。余下 74 条的校订见[本轮更新](#latest)。
- **12 月 13 日**　发布 [v6.0](https://github.com/Renhuai123/ziwei-doushu/releases/tag/v6.0-all-humanity)，收录 1900–2099 年的 516,984 张盘。
- **12 月 12 日**　发布 [v5.0](https://github.com/Renhuai123/ziwei-doushu/releases/tag/v5.0-1950-2050)，可按年份下载本命数据。
- **12 月 6 日**　合并 [17 集课堂笔记](./research/nishi-video-reading-final/)，按时间并排展示三份写法。
- **12 月 1 日**　公开 [51 份独立笔记](./research/nishi-video-reading-sanjia/)，包括 3,121 张示意图。

[查阅合并前的 80 个图文案例](./research/nishi-video-reading-sanjia/README.md#三80-个案例三家画同一处)

</details>

<details>
<summary>2026 年 9 至 11 月 · 图文笔记、逐帧精读与引擎更新</summary>

<a name="更早的更新2026-11-21"></a>
<a name="更早一轮2026-11-13"></a>
<a name="再上一轮更新2026-10-15"></a>
<a name="更早的更新2026-09-21"></a>

- **11 月 21 日**　[图文笔记](./research/nishi-video-reading/README.md#四16-个图文案例)加入板书示意图和重绘命盘。
- **11 月 13 日**　发布[逐帧精读](./research/nishi-video-reading/)和课堂摘要。
- **10 月 15 日**　发布 [v4.0 本命解读](https://github.com/Renhuai123/ziwei-doushu/releases/tag/v4.0-13d)。
- **9 月 21 日**　更新排盘引擎和示例界面，详见[当时的记录](https://github.com/Renhuai123/ziwei-doushu/blob/220fc4dc57aa91bc37e9b7cb3e12a8f7bd051740/README.md#更早的更新2026-09-21)。

[查看改版前的完整更新记录与案例图册](https://github.com/Renhuai123/ziwei-doushu/blob/220fc4dc57aa91bc37e9b7cb3e12a8f7bd051740/README.md#上一轮更新2026-12-13)

#### 当时的更新图

图中数字属于各自发布时的版本。最新统计见[本轮更新](#latest)。

<p align="center"><a href="./docs/update-20261113.png"><img src="./docs/update-20261113.png" alt="2026-11-13 · 逐帧精读" width="635"></a><br><sub>2026-11-13 · 逐帧精读</sub></p>

<p align="center"><a href="./docs/update-20261015.png"><img src="./docs/update-20261015.png" alt="2026-10-15 · 本命数据" width="635"></a><br><sub>2026-10-15 · 本命数据</sub></p>

<p align="center"><a href="./docs/update-20260921.png"><img src="./docs/update-20260921.png" alt="2026-09-21 · 排盘引擎与界面" width="635"></a><br><sub>2026-09-21 · 排盘引擎与界面</sub></p>

</details>

[回到页首](#紫微斗数--开源排盘引擎)
