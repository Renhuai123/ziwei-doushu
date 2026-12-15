<div align="center">

# 紫微斗数 · 开源排盘引擎

### 算法是公开的传统智慧，不应该被锁在围墙里

[![CI](https://github.com/Renhuai123/ziwei-doushu/actions/workflows/ci.yml/badge.svg)](https://github.com/Renhuai123/ziwei-doushu/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/code-MIT-blue.svg)](./LICENSE)
[![Dataset: CC BY 4.0](https://img.shields.io/badge/dataset-CC%20BY%204.0-green.svg)](./DATASET-LICENSE)

**简体中文** · [繁體中文](./README.zh-Hant.md) · [English](./README.en.md) · [日本語](./README.ja.md)

</div>

## 一、项目背景与现状

紫微斗数根据出生年月日和时辰，把星曜排入十二宫。本项目以倪海厦的《天纪》课程为线索，整理课堂上的图文资料，并公开排盘规则和代码，方便读者**对照原课学习，按相同的条件复算**。

整理课程时，我们发现有些话离开板书就很难读懂。倪老师讲三方四正，边画命盘边说「命宫在这里」。等他移开手，才看清[黑板上的「命」字](https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P03.html#块14-说法26)写在「巳」旁边。只看字幕，就漏掉了这个「巳」字。

排盘也有类似的问题。即使输入同一个出生时刻，是否校正真太阳时、晚子时算哪一天，都可能改变结果。把这些选择写明白，读者才能看出两张盘从哪一步开始不同。

**[课堂笔记](https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/)** · [在线排盘](https://ouranic.cn/?from=gh-readme) · [下载数据](#datasets) · [本地运行](#start)

## 二、研究方法与工程实现

1. **分段记录。** 按授课顺序把 17 集录像分成 613 段。Astra、Kimi 和 DeepSeek 各自做笔记，再将[同一段的三份记录](https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-14.html)并排对读。
2. **核对原课。** 口述有疑问，就查字幕、听原声。要辨认手势和板书，就连看前后几帧。[选用笔记时](./research/nishi-video-reading-final/README.md#三怎么做出来的)隐去记录者的名字，难以辨认的地方保留不同读法。
3. **验证排盘。** 把历法换算、时辰划分和安星规则写成代码，用[同一组样例](./scripts/regression/)复算。以 [2000 年 1 月 31 日 23:30](./scripts/regression/form-true-solar-day.test.ts) 为例，按默认设置校正真太阳时后，东经 120° 已到次日子时，东经 100° 还在当日亥时。
4. **编制索引。** 用 Ouranic v3.2 生成解读，再把公历日期与命盘编号对应起来。查一张盘时，[日期索引](#offline)会给出对应的文件名。

## 三、项目成果

<table>
  <thead>
    <tr><th width="94">公开成果</th><th>可以用来做什么</th></tr>
  </thead>
  <tbody>
    <tr><td><a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/">课堂笔记</a></td><td>按时间查阅《天纪》的 26,337 条课堂记录，对照口述、板书和手势。</td></tr>
    <tr><td><a href="#engine">排盘引擎</a></td><td>用开源代码在本地排盘，核对十二宫的星曜分布和四化。</td></tr>
    <tr><td><a href="#datasets">命盘数据集</a></td><td>按出生时间检索 518,400 张命盘，查本命、大限与流年。</td></tr>
  </tbody>
</table>

<a name="一本轮更新2026-12-15"></a>

<a name="latest"></a>

### 本轮更新（2026-12-15）

<a name="天纪课堂笔记校订"></a>

**《天纪》课堂笔记校订**　这次复查了 418 条记录，包括上次留下的 74 处疑问和 344 条相关记录。其中 272 条改了正文，146 条只补了校记。原有疑问核清了 29 条，余下 45 条。另有 3 条从「确定」改为「可能」。

> **确定 26,289 条 · 可能 47 条 · 无法确定 1 条**
>
> 分级只表示我们对原话和画面有多大把握。笔记由 AI 与程序整理，尚未逐条人工核对。

[48 条待核记录](https://renhuai123.github.io/nishi-ziwei-biji/daijie/) · [P15 未辨出的字](https://renhuai123.github.io/nishi-ziwei-biji/daijie/#P15-块16-说法20) · [校订记录](./research/nishi-video-reading-final/更新记录.md)

<details>
<summary>校订举例 · P25「速喜」在黑板上怎么写？</summary>

[这段课](https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P25.html#块17-说法5)里，老师口中说的是「速喜」，黑板上重写的白字却像「連」。这次把听见的和看见的分开记，也保留了[当时的画面](https://renhuai123.github.io/nishi-ziwei-biji/daijie/#P25-块17-说法5)。

</details>

<a name="紫微斗数数据集最终版"></a>

**紫微斗数数据集最终版**　每张盘都有本命、十二步大限和 1 至 120 岁的流年解读，由 Ouranic v3.2 生成。整套压缩后约 38.58 GB。只查一张盘，可以先下载索引，再取对应的甲子文件。

[查一张盘](#offline) · [下载最终版](https://github.com/Renhuai123/ziwei-doushu/releases/tag/final-edition) · [下载轻量版](https://github.com/Renhuai123/ziwei-doushu/releases/tag/v5.0-1950-2050)

<a name="目录"></a>

---

[图文示例](#lessons) · [排盘引擎](#engine) · [开源范围](#scope) · [参与校订](#contribute) · [使用许可](#license) · [历次更新](#history)

<a name="lessons"></a>
<a name="上一轮更新2026-12-06"></a>
<a name="这里有什么从哪儿看"></a>

### 跟着课堂读

**命宫在巳，三方四正要看哪几宫？** 在 [P03 的这段课](https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-14.html)里，先看巳、酉、丑连成的三角形，再沿斜线看对宫亥。点图可以并排看三份笔记，比较各自怎么画这几条线。

<p align="center">
  <a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Astra/%E5%9D%9714-1.svg" alt="三方四正示意图。巳、酉、丑连成三角，巳的对宫是亥。" width="440"></a><br>
  <sub>《天纪》P03　20:27–22:43　·　Astra 根据板书重绘</sub>
</p>

| 想怎么读 | 从这里开始 |
| --- | --- |
| 跟着课堂读 | [最终版网页](https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/)按时间排列。蓝框标出选用的笔记，紫框标出重新核对的写法。 |
| 对照原来怎么记 | [三份独立笔记](./research/nishi-video-reading-sanjia/)保留了各自的图和文字，可以从 [80 个对照案例](./research/nishi-video-reading-sanjia/README.md#三80-个案例三家画同一处)读起。 |
| 下载和检索 | [文字版](./research/nishi-video-reading-final/最终版/)每集一份。[JSON](./research/nishi-video-reading-final/数据/)可按集、块和说法编号定位。 |
| 查一句原话 | [原话索引](#quotes)按讲次整理，点时间可以回到视频。 |
| 帮忙辨认 | [待核清单](./research/nishi-video-reading-final/待解的疑问.md)列出看不清的字、手势和听不清的地方，可逐条补充线索。 |

<a name="看图了解这项工程"></a>

<details>
<summary>看 P01 的五张示例图</summary>

以下截图保留了当时的页面。点图可以打开对应位置，看校订后的笔记。

**1　同一段话的三份笔记，选用的写法带有边框。**

<p align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P01.html#第17块"><img src="./docs/final-showcase/final-rows.png" width="860" alt="同一段话的三份笔记，选用的写法带有边框。"></a></p>

**2　同一块板书，三份笔记各自画了图。**

<p align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P01.html#第17块"><img src="./docs/final-showcase/final-drawings.png" width="860" alt="同一块板书，三份笔记各自画了图。"></a></p>

**3　课堂画面旁列出时间、原话和笔记，方便逐句对照。**

<p align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/biji/P01-Astra.html"><img src="./docs/final-showcase/cornell-notes.png" width="860" alt="课堂画面旁列出时间、原话和笔记，方便逐句对照。"></a></p>

**4　按集比较条数、时间和引文。表中数字只统计记录情况。**

<p align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01.html"><img src="./docs/final-showcase/three-models-glance.png" width="860" alt="按集比较条数、时间和引文。表中数字只统计记录情况。"></a></p>

**5　上版曾存疑的箭头。校订后可以辨出，箭尖呈浅弧。**

<p align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/daijie/#P01-块16-说法11"><img src="./docs/final-showcase/open-questions.png" width="860" alt="上版曾存疑的箭头。校订后可以辨出，箭尖呈浅弧。"></a></p>

</details>

<details>
<summary>三份笔记怎样合成一份？各集进度与下载入口</summary>

GPT-6.2 Astra、Kimi K3.1 Pro 和 DeepSeek V4.1 Flash 各自整理了 17 集课。我们按讲课顺序把它们分成 613 段，逐条对照字幕、录音和画面。每段在笔记里称为一「块」。

最终版选用了 Astra 的 18,234 条、Kimi 的 3,827 条、DeepSeek 的 1,406 条，另有 2,870 条按复核结果重新写过。三份原稿仍可查阅。校订由 AI 辅助完成，尚未经过人工逐条验证。

[整理方法](./research/nishi-video-reading-final/README.md#三怎么做出来的) · [各集统计](./research/nishi-video-reading-final/数据/统计.json)

<p align="center">
<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/"><picture>
<source media="(prefers-color-scheme: dark)" srcset="./docs/final-progress/progress-zh-dark.svg">
<img src="./docs/final-progress/progress-zh-light.svg" width="900" alt="17 集各步的完成情况：每集的块数，① 找不同、③ Kimi 盲看、③ DeepSeek 盲看、④ 比对、⑤ 裁定、⑥ 敲定各做完多少块，第 ⑤⑥ 步由谁做，全集总结是否已敲定">
</picture></a>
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
| 出生时间 | [真太阳时](./lib/ziwei/true-solar-time.ts)按经度差和均时差校正。遇到[中国夏令时](./lib/ziwei/dst-cn.ts)，先确认钟表读数，再[换算成标准时间](./lib/ziwei/clock-adjust.ts)。 |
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

Ouranic 的排盘示例使用 TypeScript、Next.js、Tailwind CSS 和 Framer Motion，排盘与历法计算用到了 [iztro](https://github.com/SylarLong/iztro) 和 lunar-javascript。依赖版本见 [package.json](./package.json)。

[使用讨论](https://github.com/Renhuai123/ziwei-doushu/discussions) · [问题反馈](https://github.com/Renhuai123/ziwei-doushu/issues) · [国内站](https://ouranic.cn/?from=gh-readme) · [国际站](https://ouranic.ai/?from=gh-readme)

在小红书、抖音、闲鱼或 X 搜索「王多鱼AI」，也能找到项目近况。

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

</details>

[回到页首](#紫微斗数--开源排盘引擎)
