<div align="center">

# 紫微斗数 · 开源排盘引擎

### 算法是公开的传统智慧，不应该被锁在围墙里

[![CI](https://github.com/Renhuai123/ziwei-doushu/actions/workflows/ci.yml/badge.svg)](https://github.com/Renhuai123/ziwei-doushu/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/code-MIT-blue.svg)](./LICENSE)
[![Dataset: CC BY 4.0](https://img.shields.io/badge/dataset-CC%20BY%204.0-green.svg)](./DATASET-LICENSE)

**简体中文** · [繁體中文](./README.zh-Hant.md) · [English](./README.en.md) · [日本語](./README.ja.md)

</div>

**一、项目理念**：紫微斗数是中国传统命理学的瑰宝，倪海厦老师在《天纪》中系统梳理了正宗的紫微斗数体系。我们希望通过技术手段让更多人接触和学习这门学问。

开源排盘算法和知识库，是因为我们相信：**算法是公开的传统智慧，不应该被锁在围墙里**。真正的价值在于解读的深度、用户体验的打磨、以及持续运营的积累。

**二、项目信息**：基于<strong>倪海厦《天纪》</strong>教学体系的紫微斗数排盘系统，包含完整排盘算法、四化系统、格局知识库、古籍原文数据，以及完整开源的紫微斗数解读数据集：最新 **`final-edition` 最终版——覆盖公元前 4713 年至公元 2099 年共 6,812 年（2,488,070 个真实日历日）映射至全闭环 518,400 张唯一命盘，含 896,313,600 段（8.96 亿段）完整 13 维 v3.2 解读（本命 + 全 12 步大限 + 1–120 岁逐年大限×流年）+ 6,220,800 条（622 万条）流月/流日/流时 12 宫移宫引动表 + 全球 35,050 地真太阳时与《天纪》64 卦阳宅真值矩阵，未压缩 2.362 TB / 压缩后 38.58 GB**（2026-12-15 发布）；并保留轻量快速入门版 **`v5.0-1950-2050`**（纯本命 885,360 张盘，压缩仅 332 MB）。

| 数据集 | 命盘 | 解读规模 | 大小（原始 / 压缩） | 覆盖年份 | 定位与内容口径 |
|---|---|---|---|---|---|
| `final-edition` 最终版（2026-12-15） | **518,400**（100% 全闭环唯一盘） | **896,313,600 段**（8.96 亿段 13 维）+ **6,220,800 条**流月/流日/流时移宫表 | **2.362 TB** / **38.58 GB**（`61.3×`，66 个资产） | **4713 BC – 2099 AD**（6,812 年 · 2,488,070 日） | **本命 + 全 12 步大限 + 1–120 岁逐年大限×流年 × 13 维 + 移宫表 + 全球 35,050 地真太阳时 + 阳宅 64 卦矩阵 + 离线查询脚本 · v3.2** |
| `v6.0-all-humanity` 全人类全生命周期数据集（2026-12-13） | 516,984（两百年闭环盘） | 678,799,992 段（6.79 亿段 13 维）+ 6,203,808 条流月/流日/流时移宫表 | 1.790 TB / 30.16 GB（`59.3×`，63 个资产） | 1900–2099（200 年 · 73,049 个真实公历日） | 过渡版 · 本命 + 全大限 + 1–90 岁大限×流年 × 13 维 + 移宫表 · v3.1 + 395 组四化融合 |
| `v5.0-1950-2050` 百年本命数据集（2026-12-12 · 轻量快速入门） | 885,360 | 11,509,680 段（纯本命 13 维） | 68.5 GB / **332 MB**（`206×`） | 1950–2050（101 年真实日期） | 轻量快速入门 · 纯本命 13 维 · 《斗数全书》默认亮度 · v3.1 口语 + 395 组四化融合 + 重点标粗 |
| `v4.0` 解读数据集（2026-10-15） | 674,976 | 8,774,688 段 | 56.6 GB / 161 MB | 1950–2026（77 年真实日期） | 旧默认现代修正 v2 · 逐句校勘版 |
| `v3.0` 样本数据集 | 518,400 | 6,739,200 段 | 33.1 GB / 5.5 GB | 1924–1983 | v3 样本版 |

<sub>`final-edition` 原始未压缩 JSONL 共 `2,362,348,330,494` 字节（2.362 TB），采用 `zstd -12 --long=27` 压缩为 38.58 GB（60 个甲子分片 + 6,812 年历法索引 + 全球真太阳时包 + 阳宅 64 卦矩阵 + `query-offline.mjs` + `MANIFEST.json` + `SHA256SUMS.txt`，共 66 个资产；解压需加 `zstd -dc --long=27`）。如只需轻量化本命语料快速上手，推荐先下载仅 332 MB 的 `v5.0-1950-2050`。均按 CC BY 4.0 开源（注明出处 Ouranic 即可商用/科研/训练 AI）。</sub>

在线体验：[ouranic.cn](https://ouranic.cn/?from=gh-readme) · 国际站：[ouranic.ai](https://ouranic.ai/?from=gh-readme)，排盘、AI 解读、命盘历史全部开放。

> **注：关于六亲判断**
>
> 紫微斗数在六亲（父母、兄弟、子女等）判断上存在一定局限。倪师在《天纪》中指出：“斗数批六亲本来就比较差一点。”（[2上 · 00:25:27](https://www.bilibili.com/video/BV1KJsLekEfA?p=3&t=1527)）在传统术数中，铁板神数在核对六亲方面有其独特优势（[2上 · 00:03:15](https://www.bilibili.com/video/BV1KJsLekEfA?p=3&t=195)）；倪师仍以紫微斗数为核心，是因为它能结合地理、环境与人事进行综合判断，形成“上知天文、下知地理、中知人事”的完整体系（[2上 · 00:25:43](https://www.bilibili.com/video/BV1KJsLekEfA?p=3&t=1543)）。因此，与六亲相关的分析仅供参考；[ouranic.cn](https://ouranic.cn/?from=gh-readme) 上父母、兄弟、子女三个维度也附有同样的说明。

---

## 目录

| | 章节 | 一句话 |
|---|------|--------|
| 一 | [本轮更新（12-15）](#一本轮更新2026-12-15) | 发布 `final-edition` 最终版全量开源数据集（4713 BC–2099 AD、518,400 满格闭环盘、8.96 亿段 13 维 v3.2 解读 + 622 万条移宫表 + 全球真太阳时 + 阳宅 64 卦矩阵，2.362 TB / 38.58 GB） |
| | [上一轮更新（12-13）](#上一轮更新2026-12-13) | 发布 `v6.0-all-humanity` 两百年全生命周期过渡版（1900–2099、516,984 盘、6.79 亿段、1.790 TB / 30.16 GB） |
| | [更早更新（12-12）](#上一轮更新2026-12-12) | 发布 `v5.0-1950-2050` 百年本命轻量版（88.5 万盘 × 13 维 = 1,151 万段、68.5 GB 解压 / 332 MB 压缩） |
| | [更早更新（12-06）](#上一轮更新2026-12-06) | 三家合并最终版完工，17 集、613 块、26,337 条说法；有哪些数据、从哪儿看，附五张界面截图；74 条待解的疑问欢迎回报 |
| | [更早更新（12-01）](#上一轮更新2026-12-01-三家-ai-独立学习笔记) | 三家 AI 独立学习笔记，51 份康奈尔笔记、3,121 张自画示意图、80 个并排案例。更早见[11-21 图文笔记](#更早的更新2026-11-21)和[11-13 逐帧精读](#更早一轮2026-11-13) |
| 二·新 | [最终版数据集 final-edition & 轻量版 v5.0](#二新最终版开源数据集-final-edition2026-12-15) | `final-edition`（2.362 TB / 8.96 亿段，60 甲子分片 + 离线脚本）与轻量快速入门版 `v5.0-1950-2050`（332 MB，附 v6.0 / v4.0 归档） |
| 二 | [51.8 万命盘样本数据集](#二518-万命盘样本数据集) | 规格、下载、用途、许可 |
| 三 | [快速开始](#三快速开始) | 克隆到跑起来 |
| 四 | [排盘引擎](#四排盘引擎) | 能做到什么、文件怎么分、古籍数据 |
| 五 | [倪师《天纪·紫微斗数》原话](#五倪师天纪紫微斗数原话) | 14 讲 + 2 段补充、1848 条，一图看全，每条可回放 |
| 五·新 | [160 万帧逐帧精读](#五新160-万帧逐帧精读2026-11-13) | 17 集 1,604,675 帧怎么读、成绩与片源上限、公开摘要、研究目录导览 |
| 六 | [界面是一份 Demo](#六界面是一份-demo) | 不是线上那套，差距写明 |
| 七 | [开源边界](#七开源边界什么不在里面) | 什么开源、什么不开源 |
| 八 | [维护节奏与贡献](#八维护节奏与贡献) | 同步节奏、issue / PR 口径 |
| 九 | [协议](#九协议) | 代码 MIT / 数据 CC BY 4.0 / 古籍公版 / 倪师原话非商用 / 研究目录代码 MIT、文档 CC BY 4.0 |
| 十 | [关于与联系](#十关于与联系) | 项目理念、技术栈、联系方式 |

---

## 一、本轮更新（2026-12-15）

**发布紫微斗数全量开源数据集 · 最终版 [`final-edition`](https://github.com/Renhuai123/ziwei-doushu/releases/tag/final-edition)** —— 基于生产级 **v3.2** 排盘与解读引擎纯 CPU 确定性重算，完整闭环紫微斗数理论空间全部 **518,400 张唯一命盘**（`60 甲子 × 12 有效农历月 × 30 日 × 12 时辰 × 男女`，含罕见 30 日与闰月 30 日零遗漏），随附覆盖公元前 4713 年至公元 2099 年全部 **6,812 年（2,488,070 个真实日历日）** 的索引、全球 **241 国/地区 35,050 地**真太阳时预计算包、《天纪》**64 卦阳宅真值矩阵**与零依赖离线查询脚本 `query-offline.mjs`。全库共 **896,313,600 段（8.96 亿段）完整 13 维解读** + **6,220,800 条（622 万条）流月/流日/流时 12 宫移宫引动表**，原始未压缩 JSONL 总量 **2.362 TB**（`2,362,348,330,494` 字节），经 `zstd -12 --long=27` 压缩为 **38.58 GB**（`61.3×` 压缩比，共 **66 个资产**，全量 0 错误并通过 SHA-256 校验）。下载见 [Release final-edition](https://github.com/Renhuai123/ziwei-doushu/releases/tag/final-edition)，完整规格与离线查询命令见[第二·新章](#二新最终版开源数据集-final-edition2026-12-15)。

- **100% 满格闭环 + 1–120 岁完整生命周期**：每张命盘涵盖本命 13 维（全库 `6,739,200` 段）+ 全部 **12 步大限** × 13 维（`80,870,400` 段）+ **1–120 岁逐年**真实「大限 × 小限流年」叠加态 × 13 维（`808,704,000` 段，附太岁流年地支/落宫/天干/年干四化元数据）+ 12 宫流月/流日/流时移宫表（`6,220,800` 条）。
- **v3.2 引擎核心修正全量落盘**：化忌最高优先不被同宫吉星压掉、补齐文昌/文曲辅星化忌与日月庙忌、空宫借对宫化忌正冲「半空折翅」核注、大限/流年彻底消除「整格判档：有得有失」。
- **6,812 年日历索引 + 全球真太阳时 + 阳宅 64 卦 + 一行离线查盘**：下载对应甲子分片与前置索引包后，直接运行 `node query-offline.mjs --date 1985-07-04 --time 20:10 --gender male --city 上海 --dir .` 即可完全离线查询。

### 上一轮更新（2026-12-13）

**发布全人类全生命周期开源解读数据集 [`v6.0-all-humanity`](https://github.com/Renhuai123/ziwei-doushu/releases/tag/v6.0-all-humanity)** —— 覆盖公历 **1900–2099 两百年（73,049 个真实公历日）** 全人类所有出生组合所映射出的 **516,984 张闭环唯一命盘**，共计 **678,799,992 段（6.79 亿段）完整 13 维解读** + **6,203,808 条（620 万条）流月/流日/流时 12 宫移宫引动表**，原始未压缩 JSONL 总量 **1.790 TB**（`1,790,243,888,169` 字节），经 `zstd -12 --long=27` 压缩为 **30.16 GB**（`59.3×` 压缩比，共 **63 个资产**，全部通过完整性与 SHA-256 校验）。下载见 [Release v6.0-all-humanity](https://github.com/Renhuai123/ziwei-doushu/releases/tag/v6.0-all-humanity)，完整规格、分片清单与流式解压命令见[第二·新章](#二新全人类全生命周期数据集-v602026-12-13)。

- **两百年全人类闭环去重（1900–2099，73,049 个真实公历日）**：随附 `solar-to-universal-1900-2099.jsonl.zst`（384.5 KB）将两百年内任意真实公历日期与时辰、性别映射到 **516,984 张**闭环唯一命盘，按 60 甲子分为 60 片（`jiazi-00-jiazi.jsonl.zst` … `jiazi-59-guihai.jsonl.zst`），并附 `MANIFEST.json` 与 `SHA256SUMS.txt`（共 63 个资产）。
- **6.79 亿段全生命周期 13 维解读 + 620 万条流月/流日/流时移宫表**：
  - 本命 13 维解读：**6,720,792 段**
  - 全大限步 13 维解读：**67,207,920 段**
  - 1–90 岁逐年真实「大限 × 流年」叠加态 13 维解读：**604,871,280 段**
  - 流月 / 流日 / 流时 12 宫移宫引动表：**6,203,808 条**
- **开放许可（CC BY 4.0）**：科研、AI 训练、开源与商业项目均可免费使用，按协议署名 **Ouranic**（[ouranic.cn](https://ouranic.cn) / [ouranic.ai](https://ouranic.ai)）即可；解压时需加 `--long=27`（如 `zstd -dc --long=27`）。如只需轻量化纯本命语料快速上手，可直接使用下方仅 332 MB 的 [`v5.0-1950-2050`](https://github.com/Renhuai123/ziwei-doushu/releases/tag/v5.0-1950-2050)。

### 上一轮更新（2026-12-12）

**发布百年 13 维开源解读数据集 v5.0（轻量本命快速入门版）** —— 覆盖公历 **1950–2050 共 101 年**每一个真实日期 × 12 时辰 × 男女，共 **885,360 张命盘 × 13 维 = 11,509,680 段本命解读**，正文约 **251 亿字**，解压后 **68.52 GB**，压缩后总包仅 **332.2 MB**（206 倍压缩，101 个单年文件与整包均可通过 SHA-256 校验）。下载见 [Release v5.0-1950-2050](https://github.com/Renhuai123/ziwei-doushu/releases/tag/v5.0-1950-2050)，完整规格与字段见[第二·新章](#轻量快速入门版百年本命-13-维解读数据集-v502026-12-12)。

相比 v4.0（1950–2026，67.5 万盘），v5.0 同步了线上 2026-12-12 正式版全部本命核心升级（内容版本 `fc5585a1e513`；断语库仍不开源，结果全部体现在数据集内）：

- **百年全覆盖（+24 年，+31%）**：从 77 年扩展至 1950–2050 整整 101 年，只含真实公历日期。
- **《斗数全书》默认亮度口径**：按 2026-10-20 切换后的线上默认亮度表重算全量，并补齐天姚、天刑、天喜、大耗、解神、截空、副截、旬空等杂曜亮度。
- **本命 13 维 v3.1 口语精校 + 395 组本宫四化融合**：消除“总览说守薪水、四化说经商”的同页打架与未婚硬称「妻子/丈夫」，并在【核心论断】附「本盘核注」，保留完整倪海厦《天纪》集数时间码引证与三方四正/四化/古籍推演。
- **重点标粗 & 无年代绑定**：总览与建议段落按核心结论、风险提醒与行动要点做精准 Markdown 加粗（`**...**`），不写死当下虚岁/流年，永久适用离线检索与语料研究。

### 上一轮更新（2026-12-06）

**三家合并最终版**收录了倪海厦《天纪》紫微斗数 17 集的学习笔记，共 **613 块、26,337 条说法**。「块」是每集按讲课顺序切成的小段，一般 40 句字幕、一分半钟左右（第 1 集每块 20 句）；「说法」是一条笔记，记老师讲的一件事，或黑板、画面上的一处。我们把 GPT-6.2 Astra、Kimi K3.1 Pro、DeepSeek V4.1 Flash 写到的同一件事排在一起，逐条对照字幕或课堂画面，标明最后采用谁的写法、对这条课堂记录有多大把握（定档）。三家都没写对的，就用重新核对后的写法。每条用谁的写法，先由 Astra（10 集）或 Gemini 4 Neon（7 集）在三家匿名的情况下敲定；之后补看复核时又改了其中 1,773 处的采用或写法，网页上用灰底小字写明原来是什么。

- **定档**　确定 26,263 条，可能 29 条，无法确定 45 条。「确定」指字幕或画面能对上；「可能」指有依据，仍有字词或细节存疑；「无法确定」指现有材料分不清几种读法。
- **采用**　Astra 18,388 条，Kimi 3,867 条，DeepSeek 1,422 条，重新核对 2,660 条。

补看和最后的收尾把关已在 2026-12-06 做完；2026-12-14 又请 GPT-6.3 Astra 直接看原录像（连续画面和原声），把当时拿不准的 196 条逐条复核，定下其中 122 条，写进了最终版。[统计数字](./research/nishi-video-reading-final/数据/统计.json)以[最终版目录首页](./research/nishi-video-reading-final/)为准。还拿不准的 74 条，每一条拿不准的地方、有过的几种读法和可以怎么帮，都列在[待解的疑问](./research/nishi-video-reading-final/待解的疑问.md)（[带红框课堂画面的网页版](https://renhuai123.github.io/nishi-ziwei-biji/daijie/)）。看得清、听得出的朋友，欢迎点每条后面的「回报」告诉我们。

#### 这里有什么、从哪儿看

| 想看什么 | 在哪儿 | 是什么 |
|---|---|---|
| **最终版网页**（推荐先看） | [网站 · 最终版目录](https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/) | 一行一件事，三家的写法并排；蓝框是最后采用的那家，紫框是三家都不用、改用重新核对出来的写法；每行带定档。目录页一页看全：每集一行，右边就是三家各自的康奈尔笔记 |
| 文字版（Markdown） | [GitHub · 最终版/](./research/nishi-video-reading-final/最终版/) | 每集一份，每条一行：最后的写法、采用了谁、定档、补看备注。文件较大，GitHub 网页上可能只显示源码，适合下载、复制、搜索 |
| 数据（JSON） | [GitHub · 数据/](./research/nishi-video-reading-final/数据/) | 每集一份，每条说法一条记录：最终写法、采用了谁、定档、三家各自有没有记、采用的理由，适合写程序、做研究。笔记文字 CC BY 4.0，注明出处可商用；其中引的倪师原话只限非商用，见[协议](#九协议) |
| 待解的疑问 | [网站（带红框画面）](https://renhuai123.github.io/nishi-ziwei-biji/daijie/) · [GitHub](./research/nishi-video-reading-final/待解的疑问.md) | 核到最后仍拿不准的 74 条，每条附看原录像后的新线索，欢迎回报 |
| 三家各自的康奈尔笔记 | [网站（同一页，每集右边）](https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/) · [GitHub](./research/nishi-video-reading-sanjia/) | 合并之前三家各写的笔记，笔记旁配当时的课堂画面（网站上；GitHub 上是文字加〔看画面〕链接）；还有三家并排对照 |

#### 看图了解这项工程

**① 最终版：一行一件事，三家并排，逐条定档。** 每一行是老师讲的一件事，三家各自怎么记的都留着。**蓝框**是最后采用的写法，框里的蓝色小字是选它的理由（理由里的 A、B、C 是敲定时隐去名字的代号，每块重新打乱，对照写在「老师讲的」后面）；**紫框**是三家都不用、改用重新核对出来的写法（口述对字幕和录音，画面类回画面核对），紫字是不用三家的理由。几家写得同样好时，程序按 Astra、Kimi、DeepSeek 的先后取一家，框的就可能不是理由里夸的那一家，这种行在理由下面另有一行小字说明。「重新核对出来的」一栏里没加框的灰字，是回画面看到的内容，只作判断依据。灰底小字是补看备注：改过的写明原来是什么，没改但某半句不对的也在这里指出。最右一栏是定档。

<p align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P01.html#第17块"><img src="./docs/final-showcase/final-rows.png" width="860" alt="最终版第 1 集第 17 块：块标题下写明理由代号的对照，每行一件事，Astra、Kimi、DeepSeek 三栏并排，采用的写法框成蓝色，重新核对的框成紫色，最右是定档"></a></p>

**② 三家各自画的图。** 几乎每一块三家都画了图：有的照老师的板书还原，有的是自己整理的关系图，标题后面注明是「倪师讲的」还是「AI 领悟」。采用的图同样框成蓝色，一块可以采用不止一张，这一块就采用了 Astra 一张、Kimi 两张。

<p align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P01.html#第17块"><img src="./docs/final-showcase/final-drawings.png" width="860" alt="最终版第 17 块里三家各自画的图：Astra 的一念之间两种去向、Kimi 的板书布局和时机链、DeepSeek 的板书局部和训练链"></a></p>

**③ 三家各自的康奈尔笔记：笔记旁配当时的课堂画面。** 左栏是线索问句，右栏是倪师讲的：口述、板书分开记，带句子编号（第几句）和时间码，下划线标出引的原话，旁边配当时的画面。画面上视频上传者加的水印、署名和标语都打了码；字幕保留，方便核对原话。

<p align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/biji/P01-Astra.html"><img src="./docs/final-showcase/cornell-notes.png" width="860" alt="Astra 的康奈尔笔记第 1 块：左栏线索问句，右栏倪师讲的口述和板书，配打过码的课堂画面"></a></p>

**④ 三家并排对照：一眼看懂。** 同一集三家各记了多少条、时间码和引的原话对不对得上字幕、各画了几张图、自己说「看不清」几处，都由程序逐项数出来。表里的数只管格式守没守规矩，不管意思对不对。

<p align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01.html"><img src="./docs/final-showcase/three-models-glance.png" width="860" alt="第 1 集三家并排对照的「一眼看懂」表：学完块数、用时、用量、记到的句子、时间码、引的原话、画的图等"></a></p>

**⑤ 待解的疑问：拿不准的地方摊开来。** 看画面的多数配了课堂画面，用红框圈出拿不准的地方；听录音的写明是哪几个字。每条写明最终版现在怎么写、有过哪几种读法、为什么定不下来、可以怎么帮。看得清、听得出的朋友，点「回报这一条」告诉我们。2026-12-14 起，每条下面还附了 GPT-6.3 Astra 看原录像后的新线索。条目里的「一位」「读者」「看截图的人」「截图读者」「翻录像的人」等，都指参与核对的 AI 模型，不是人工。

<p align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/daijie/#P01-块16-说法11"><img src="./docs/final-showcase/open-questions.png" width="860" alt="待解的疑问一例：第 1 集黑板上从「後出」指向「義」的箭头，箭尖是折出尖角还是圆弧，课堂画面上用红框圈出，右边写明现在的写法、有过的读法、为什么定不下来、可以怎么帮，以及看原录像后的新线索"></a></p>

<sub>点图进网站上对应的页面。截图来自第 1 集（P01）。课堂画面上视频上传者加的水印、署名都打了码；本仓库只在这几张介绍图里放打码后的画面，笔记正文不放截图。</sub>

<!-- 进度图：由 进度图.py 生成，勿手改 -->
<details><summary><b>各步完成情况（17 集都已做完，点开看）</b></summary>

<p>分数表示已做块数和本集总块数。第 ② 步核字幕，与第 ④ 步一起完成。第 ⑤ 步裁定、第 ⑥ 步敲定用谁的写法，由「⑤⑥ 由谁做」一栏的模型完成：Astra 做了 10 集，Gemini 4 Neon 做了 7 集。每一步具体做什么，见最终版目录说明的第三节「怎么做出来的」。</p>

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
<!-- /进度图 -->

### 上一轮更新（2026-12-01）· 三家 AI 独立学习笔记

本轮请三家 AI——GPT-6.2 Astra、Kimi K3.1 Pro、DeepSeek V4.1 Flash——**各自独立**把倪师《天纪》紫微 17 集学了一遍：23,282 句字幕每句配一帧画面，切成 613 块，一块一块写康奈尔笔记，三家互相看不到对方写的。三家 × 17 集 **51 份康奈尔笔记**、三家自己用代码画的 **3,121 张示意图**、17 集**三家并排对照**，全部放在 [`research/nishi-video-reading-sanjia/`](./research/nishi-video-reading-sanjia/README.md)。下面是 **80 个案例**：同一段课，三家各画一张，并排看三家理解得一样不一样。

这是合并出最终版之前的**三份原始笔记**——三家一致的、只有一家读到的、说法打架的，都原样留着。合并时遇到分歧，就回课堂画面核对。逐条采用的写法见[三家合并最终版](./research/nishi-video-reading-final/)。上一版逐帧精读见[11 月 21 日更新](#更早的更新2026-11-21)。带课堂画面（已打码）的网页版：[renhuai123.github.io/nishi-ziwei-biji](https://renhuai123.github.io/nishi-ziwei-biji/)。

<div align="center">

<table>
<tr><th>案例</th><th>GPT-6.2 Astra</th><th>Kimi K3.1 Pro</th><th>DeepSeek V4.1 Flash</th></tr>
<tr><td valign="top"><b>三方四正</b><br><sub>P03 · 20:27–22:43</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Astra/%E5%9D%9714-1.svg" width="160" alt="P03 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Kimi/%E5%9D%9714-1.svg" width="160" alt="P03 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-DeepSeek/%E5%9D%9714-1.svg" width="160" alt="P03 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>天柱纹主科</b><br><sub>P05 · 02:58–04:41</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P05-Astra/%E5%9D%9703-1.svg" width="160" alt="P05 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P05-Kimi/%E5%9D%9703-1.svg" width="160" alt="P05 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P05-DeepSeek/%E5%9D%9703-1.svg" width="160" alt="P05 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>日月夹财</b><br><sub>P07 · 17:19–19:21</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-12.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P07-Astra/%E5%9D%9712-1.svg" width="160" alt="P07 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-12.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P07-Kimi/%E5%9D%9712-1.svg" width="160" alt="P07 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-12.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P07-DeepSeek/%E5%9D%9712-1.svg" width="160" alt="P07 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>面相十二宫</b><br><sub>P09 · 29:46–31:23</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Astra/%E5%9D%9723-2.svg" width="160" alt="P09 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Kimi/%E5%9D%9723-2.svg" width="160" alt="P09 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-DeepSeek/%E5%9D%9723-1.svg" width="160" alt="P09 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>客厅主生离</b><br><sub>P11 · 20:24–21:50</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-Astra/%E5%9D%9714-1.svg" width="160" alt="P11 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-Kimi/%E5%9D%9714-1.svg" width="160" alt="P11 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-DeepSeek/%E5%9D%9714-1.svg" width="160" alt="P11 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>巨日会命</b><br><sub>P15 · 01:53–03:21</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-02.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Astra/%E5%9D%9702-2.svg" width="160" alt="P15 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-02.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Kimi/%E5%9D%9702-1.svg" width="160" alt="P15 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-02.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-DeepSeek/%E5%9D%9702-1.svg" width="160" alt="P15 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>中庭短丧偶相</b><br><sub>P17 · 32:58–35:13</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-24.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-Astra/%E5%9D%9724-1.svg" width="160" alt="P17 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-24.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-Kimi/%E5%9D%9724-1.svg" width="160" alt="P17 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-24.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-DeepSeek/%E5%9D%9724-1.svg" width="160" alt="P17 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>龙卷风三户例</b><br><sub>P19 · 18:41–20:24</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-13.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-Astra/%E5%9D%9713-1.svg" width="160" alt="P19 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-13.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-Kimi/%E5%9D%9713-1.svg" width="160" alt="P19 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-13.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-DeepSeek/%E5%9D%9713-2.svg" width="160" alt="P19 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>首限定本地</b><br><sub>P21 · 07:19–08:38</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-06.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-Astra/%E5%9D%9706-1.svg" width="160" alt="P21 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-06.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-Kimi/%E5%9D%9706-1.svg" width="160" alt="P21 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-06.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-DeepSeek/%E5%9D%9706-1.svg" width="160" alt="P21 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>六壬掐指法</b><br><sub>P25 · 19:00–21:03</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-Astra/%E5%9D%9715-1.svg" width="160" alt="P25 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-Kimi/%E5%9D%9715-1.svg" width="160" alt="P25 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-DeepSeek/%E5%9D%9715-1.svg" width="160" alt="P25 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>三十五岁因三十六岁果</b><br><sub>P29 · 08:19–09:45</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-07.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-Astra/%E5%9D%9707-1.svg" width="160" alt="P29 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-07.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-Kimi/%E5%9D%9707-1.svg" width="160" alt="P29 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-07.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-DeepSeek/%E5%9D%9707-1.svg" width="160" alt="P29 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>人脸六神方位</b><br><sub>P37 · 00:00–02:06</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-01.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-Astra/%E5%9D%9701-1.svg" width="160" alt="P37 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-01.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-Kimi/%E5%9D%9701-1.svg" width="160" alt="P37 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-01.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-DeepSeek/%E5%9D%9701-1.svg" width="160" alt="P37 DeepSeek"></a></td></tr>
</table>

<details>
<summary><b>展开看另外 68 个案例</b>（共 80 个）</summary>

<table>
<tr><th>案例</th><th>GPT-6.2 Astra</th><th>Kimi K3.1 Pro</th><th>DeepSeek V4.1 Flash</th></tr>
<tr><td valign="top"><b>乌龟图胜过文字</b><br><sub>P01 · 07:03–07:51</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-08.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Astra/%E5%9D%9708-1.svg" width="150" alt="P01 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-08.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Kimi/%E5%9D%9708-1.svg" width="150" alt="P01 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-08.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-DeepSeek/%E5%9D%9708-1.svg" width="150" alt="P01 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>同名同笔画验姓名学</b><br><sub>P01 · 09:40–10:33</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-11.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Astra/%E5%9D%9711-1.svg" width="150" alt="P01 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-11.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Kimi/%E5%9D%9711-1.svg" width="150" alt="P01 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-11.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-DeepSeek/%E5%9D%9711-1.svg" width="150" alt="P01 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>盗亦有道</b><br><sub>P01 · 12:14–13:30</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Astra/%E5%9D%9714-1.svg" width="150" alt="P01 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Kimi/%E5%9D%9714-1.svg" width="150" alt="P01 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-DeepSeek/%E5%9D%9714-1.svg" width="150" alt="P01 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>陈平受荐遇谗言</b><br><sub>P01 · 22:00–23:01</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Astra/%E5%9D%9723-1.svg" width="150" alt="P01 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Kimi/%E5%9D%9723-1.svg" width="150" alt="P01 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-DeepSeek/%E5%9D%9723-1.svg" width="150" alt="P01 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>算命归天文</b><br><sub>P01 · 30:48–31:56</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-33.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Astra/%E5%9D%9733-1.svg" width="150" alt="P01 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-33.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Kimi/%E5%9D%9733-1.svg" width="150" alt="P01 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-33.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-DeepSeek/%E5%9D%9733-1.svg" width="150" alt="P01 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>买鱼缸与形神</b><br><sub>P01 · 31:56–32:39</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-34.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Astra/%E5%9D%9734-1.svg" width="150" alt="P01 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-34.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Kimi/%E5%9D%9734-1.svg" width="150" alt="P01 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-34.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-DeepSeek/%E5%9D%9734-1.svg" width="150" alt="P01 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>命宫兼看三宫</b><br><sub>P03 · 12:52–14:25</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Astra/%E5%9D%9709-1.svg" width="150" alt="P03 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Kimi/%E5%9D%9709-1.svg" width="150" alt="P03 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-DeepSeek/%E5%9D%9709-1.svg" width="150" alt="P03 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>兄弟宫化忌看眉相</b><br><sub>P03 · 26:13–28:06</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Astra/%E5%9D%9717-2.svg" width="150" alt="P03 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Kimi/%E5%9D%9717-1.svg" width="150" alt="P03 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-DeepSeek/%E5%9D%9717-2.svg" width="150" alt="P03 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>辰宫化忌取胃</b><br><sub>P03 · 50:12–51:58</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-32.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Astra/%E5%9D%9732-2.svg" width="150" alt="P03 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-32.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Kimi/%E5%9D%9732-1.svg" width="150" alt="P03 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-32.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-DeepSeek/%E5%9D%9732-2.svg" width="150" alt="P03 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>言语眼相辨小人</b><br><sub>P03 · 62:30–64:31</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-39.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Astra/%E5%9D%9739-1.svg" width="150" alt="P03 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-39.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Kimi/%E5%9D%9739-1.svg" width="150" alt="P03 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-39.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-DeepSeek/%E5%9D%9739-1.svg" width="150" alt="P03 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>田宅看祖业与置产</b><br><sub>P03 · 66:18–67:59</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-41.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Astra/%E5%9D%9741-1.svg" width="150" alt="P03 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-41.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Kimi/%E5%9D%9741-1.svg" width="150" alt="P03 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-41.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-DeepSeek/%E5%9D%9741-2.svg" width="150" alt="P03 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>狮鼻与悬胆鼻</b><br><sub>P05 · 11:12–12:53</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-08.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P05-Astra/%E5%9D%9708-1.svg" width="150" alt="P05 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-08.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P05-Kimi/%E5%9D%9708-2.svg" width="150" alt="P05 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-08.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P05-DeepSeek/%E5%9D%9708-2.svg" width="150" alt="P05 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>紫微孤帝</b><br><sub>P05 · 29:08–30:37</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-19.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P05-Astra/%E5%9D%9719-1.svg" width="150" alt="P05 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-19.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P05-Kimi/%E5%9D%9719-1.svg" width="150" alt="P05 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-19.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P05-DeepSeek/%E5%9D%9719-1.svg" width="150" alt="P05 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>命好不如限好</b><br><sub>P05 · 32:08–33:49</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-21.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P05-Astra/%E5%9D%9721-1.svg" width="150" alt="P05 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-21.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P05-Kimi/%E5%9D%9721-2.svg" width="150" alt="P05 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-21.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P05-DeepSeek/%E5%9D%9721-1.svg" width="150" alt="P05 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>左眉上纹</b><br><sub>P07 · 12:24–14:04</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P07-Astra/%E5%9D%9709-1.svg" width="150" alt="P07 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P07-Kimi/%E5%9D%9709-1.svg" width="150" alt="P07 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P07-DeepSeek/%E5%9D%9709-1.svg" width="150" alt="P07 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>文昌遇化忌</b><br><sub>P07 · 22:05–23:32</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P07-Astra/%E5%9D%9715-1.svg" width="150" alt="P07 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P07-Kimi/%E5%9D%9715-1.svg" width="150" alt="P07 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P07-DeepSeek/%E5%9D%9715-1.svg" width="150" alt="P07 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>水二局起大限</b><br><sub>P07 · 36:41–37:50</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-24.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P07-Astra/%E5%9D%9724-1.svg" width="150" alt="P07 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-24.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P07-Kimi/%E5%9D%9724-1.svg" width="150" alt="P07 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-24.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P07-DeepSeek/%E5%9D%9724-1.svg" width="150" alt="P07 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>紫微在子贪狼入命</b><br><sub>P09 · 01:19–03:00</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-02.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Astra/%E5%9D%9702-1.svg" width="150" alt="P09 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-02.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Kimi/%E5%9D%9702-1.svg" width="150" alt="P09 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-02.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-DeepSeek/%E5%9D%9702-1.svg" width="150" alt="P09 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>日月反背剋父母</b><br><sub>P09 · 21:01–22:20</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-16.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Astra/%E5%9D%9716-1.svg" width="150" alt="P09 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-16.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Kimi/%E5%9D%9716-1.svg" width="150" alt="P09 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-16.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-DeepSeek/%E5%9D%9716-1.svg" width="150" alt="P09 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>子女宫空断无子</b><br><sub>P09 · 28:29–29:45</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-22.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Astra/%E5%9D%9722-1.svg" width="150" alt="P09 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-22.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Kimi/%E5%9D%9722-1.svg" width="150" alt="P09 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-22.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-DeepSeek/%E5%9D%9722-1.svg" width="150" alt="P09 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>眼尾纹看夫妻</b><br><sub>P09 · 43:12–44:55</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-31.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Astra/%E5%9D%9731-1.svg" width="150" alt="P09 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-31.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Kimi/%E5%9D%9731-1.svg" width="150" alt="P09 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-31.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-DeepSeek/%E5%9D%9731-1.svg" width="150" alt="P09 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>厨房方位取象</b><br><sub>P09 · 48:09–49:22</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-34.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Astra/%E5%9D%9734-1.svg" width="150" alt="P09 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-34.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Kimi/%E5%9D%9734-1.svg" width="150" alt="P09 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-34.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-DeepSeek/%E5%9D%9734-1.svg" width="150" alt="P09 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>半空折翅</b><br><sub>P11 · 03:32–05:06</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-Astra/%E5%9D%9703-1.svg" width="150" alt="P11 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-Kimi/%E5%9D%9703-1.svg" width="150" alt="P11 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-DeepSeek/%E5%9D%9703-1.svg" width="150" alt="P11 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>忧能伤肺，思能伤脾</b><br><sub>P11 · 17:12–18:43</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-12.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-Astra/%E5%9D%9712-1.svg" width="150" alt="P11 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-12.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-Kimi/%E5%9D%9712-1.svg" width="150" alt="P11 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-12.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-DeepSeek/%E5%9D%9712-1.svg" width="150" alt="P11 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>武杀会三条批语</b><br><sub>P11 · 25:50–27:38</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-18.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-Astra/%E5%9D%9718-1.svg" width="150" alt="P11 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-18.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-Kimi/%E5%9D%9718-1.svg" width="150" alt="P11 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-18.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-DeepSeek/%E5%9D%9718-1.svg" width="150" alt="P11 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>合八字不是八字合</b><br><sub>P11 · 35:55–37:14</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-Astra/%E5%9D%9725-2.svg" width="150" alt="P11 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-Kimi/%E5%9D%9725-1.svg" width="150" alt="P11 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-DeepSeek/%E5%9D%9725-1.svg" width="150" alt="P11 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>母子合</b><br><sub>P11 · 37:14–38:31</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-26.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-Astra/%E5%9D%9726-2.svg" width="150" alt="P11 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-26.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-Kimi/%E5%9D%9726-2.svg" width="150" alt="P11 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-26.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-DeepSeek/%E5%9D%9726-1.svg" width="150" alt="P11 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>天仓地库</b><br><sub>P13 · 01:49–03:19</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-02.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Astra/%E5%9D%9702-2.svg" width="150" alt="P13 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-02.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Kimi/%E5%9D%9702-2.svg" width="150" alt="P13 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-02.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-DeepSeek/%E5%9D%9702-2.svg" width="150" alt="P13 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>鼻如灶门</b><br><sub>P13 · 19:08–20:23</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Astra/%E5%9D%9715-1.svg" width="150" alt="P13 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Kimi/%E5%9D%9715-1.svg" width="150" alt="P13 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-DeepSeek/%E5%9D%9715-1.svg" width="150" alt="P13 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>雄宿朝元</b><br><sub>P13 · 21:26–23:23</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Astra/%E5%9D%9717-1.svg" width="150" alt="P13 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Kimi/%E5%9D%9717-1.svg" width="150" alt="P13 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-DeepSeek/%E5%9D%9717-1.svg" width="150" alt="P13 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>廉贪同陷亥宫</b><br><sub>P13 · 46:44–48:20</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-34.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Astra/%E5%9D%9734-2.svg" width="150" alt="P13 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-34.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Kimi/%E5%9D%9734-2.svg" width="150" alt="P13 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-34.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-DeepSeek/%E5%9D%9734-2.svg" width="150" alt="P13 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>武曲七杀兵灾</b><br><sub>P13 · 51:54–53:07</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-38.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Astra/%E5%9D%9738-2.svg" width="150" alt="P13 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-38.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Kimi/%E5%9D%9738-2.svg" width="150" alt="P13 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-38.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-DeepSeek/%E5%9D%9738-2.svg" width="150" alt="P13 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>英星入庙</b><br><sub>P13 · 53:07–54:37</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-39.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Astra/%E5%9D%9739-2.svg" width="150" alt="P13 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-39.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Kimi/%E5%9D%9739-2.svg" width="150" alt="P13 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-39.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-DeepSeek/%E5%9D%9739-1.svg" width="150" alt="P13 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>日丽中天</b><br><sub>P15 · 00:00–01:53</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-01.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Astra/%E5%9D%9701-1.svg" width="150" alt="P15 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-01.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Kimi/%E5%9D%9701-1.svg" width="150" alt="P15 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-01.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-DeepSeek/%E5%9D%9701-1.svg" width="150" alt="P15 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>地劫独守</b><br><sub>P15 · 05:08–06:36</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-04.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Astra/%E5%9D%9704-1.svg" width="150" alt="P15 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-04.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Kimi/%E5%9D%9704-1.svg" width="150" alt="P15 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-04.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-DeepSeek/%E5%9D%9704-1.svg" width="150" alt="P15 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>酉命三方四正</b><br><sub>P15 · 10:33–12:56</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-07.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Astra/%E5%9D%9707-1.svg" width="150" alt="P15 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-07.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Kimi/%E5%9D%9707-1.svg" width="150" alt="P15 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-07.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-DeepSeek/%E5%9D%9707-1.svg" width="150" alt="P15 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>兄弟宫看眉</b><br><sub>P15 · 44:28–46:02</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-32.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Astra/%E5%9D%9732-1.svg" width="150" alt="P15 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-32.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Kimi/%E5%9D%9732-1.svg" width="150" alt="P15 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-32.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-DeepSeek/%E5%9D%9732-1.svg" width="150" alt="P15 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>眼尾纹断生离死别</b><br><sub>P15 · 49:38–50:45</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-35.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Astra/%E5%9D%9735-2.svg" width="150" alt="P15 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-35.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Kimi/%E5%9D%9735-1.svg" width="150" alt="P15 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-35.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-DeepSeek/%E5%9D%9735-1.svg" width="150" alt="P15 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>红鸾落宫看初婚</b><br><sub>P17 · 14:49–16:09</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-11.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-Astra/%E5%9D%9711-1.svg" width="150" alt="P17 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-11.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-Kimi/%E5%9D%9711-2.svg" width="150" alt="P17 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-11.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-DeepSeek/%E5%9D%9711-2.svg" width="150" alt="P17 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>生死一线</b><br><sub>P17 · 18:48–20:05</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-Astra/%E5%9D%9714-1.svg" width="150" alt="P17 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-Kimi/%E5%9D%9714-1.svg" width="150" alt="P17 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-DeepSeek/%E5%9D%9714-1.svg" width="150" alt="P17 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>择年怀孕三盘同格</b><br><sub>P17 · 31:48–32:58</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-Astra/%E5%9D%9723-1.svg" width="150" alt="P17 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-Kimi/%E5%9D%9723-1.svg" width="150" alt="P17 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-DeepSeek/%E5%9D%9723-1.svg" width="150" alt="P17 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>三十三岁奸门黑点</b><br><sub>P19 · 07:21–08:34</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-05.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-Astra/%E5%9D%9705-1.svg" width="150" alt="P19 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-05.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-Kimi/%E5%9D%9705-1.svg" width="150" alt="P19 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-05.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-DeepSeek/%E5%9D%9705-1.svg" width="150" alt="P19 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>全家读卦次子坎水</b><br><sub>P19 · 30:37–32:02</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-20.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-Astra/%E5%9D%9720-2.svg" width="150" alt="P19 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-20.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-Kimi/%E5%9D%9720-2.svg" width="150" alt="P19 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-20.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-DeepSeek/%E5%9D%9720-2.svg" width="150" alt="P19 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>官相高发际细长眼</b><br><sub>P19 · 41:12–42:36</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-27.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-Astra/%E5%9D%9727-2.svg" width="150" alt="P19 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-27.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-Kimi/%E5%9D%9727-2.svg" width="150" alt="P19 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-27.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-DeepSeek/%E5%9D%9727-2.svg" width="150" alt="P19 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>巨日格男女异断</b><br><sub>P21 · 11:39–13:18</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-Astra/%E5%9D%9709-2.svg" width="150" alt="P21 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-Kimi/%E5%9D%9709-2.svg" width="150" alt="P21 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-DeepSeek/%E5%9D%9709-2.svg" width="150" alt="P21 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>七杀天马论儿子</b><br><sub>P21 · 17:15–18:38</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-13.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-Astra/%E5%9D%9713-1.svg" width="150" alt="P21 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-13.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-Kimi/%E5%9D%9713-1.svg" width="150" alt="P21 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-13.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-DeepSeek/%E5%9D%9713-1.svg" width="150" alt="P21 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>三停下停太短</b><br><sub>P21 · 42:57–44:32</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-32.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-Astra/%E5%9D%9732-1.svg" width="150" alt="P21 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-32.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-Kimi/%E5%9D%9732-1.svg" width="150" alt="P21 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-32.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-DeepSeek/%E5%9D%9732-1.svg" width="150" alt="P21 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>眉高断父母先丧</b><br><sub>P23 · 02:59–04:22</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-Astra/%E5%9D%9703-1.svg" width="150" alt="P23 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-Kimi/%E5%9D%9703-1.svg" width="150" alt="P23 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-DeepSeek/%E5%9D%9703-1.svg" width="150" alt="P23 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>死别前后两张宅图</b><br><sub>P23 · 21:19–22:37</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-Astra/%E5%9D%9717-1.svg" width="150" alt="P23 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-Kimi/%E5%9D%9717-1.svg" width="150" alt="P23 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-DeepSeek/%E5%9D%9717-1.svg" width="150" alt="P23 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>大小二限逢疾厄</b><br><sub>P23 · 23:48–25:32</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-19.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-Astra/%E5%9D%9719-1.svg" width="150" alt="P23 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-19.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-Kimi/%E5%9D%9719-1.svg" width="150" alt="P23 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-19.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-DeepSeek/%E5%9D%9719-1.svg" width="150" alt="P23 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>鼻孔外露破祖业</b><br><sub>P23 · 32:22–33:50</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-Astra/%E5%9D%9725-1.svg" width="150" alt="P23 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-Kimi/%E5%9D%9725-2.svg" width="150" alt="P23 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-DeepSeek/%E5%9D%9725-3.svg" width="150" alt="P23 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>山林看祖业</b><br><sub>P25 · 08:08–09:45</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-07.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-Astra/%E5%9D%9707-1.svg" width="150" alt="P25 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-07.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-Kimi/%E5%9D%9707-1.svg" width="150" alt="P25 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-07.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-DeepSeek/%E5%9D%9707-1.svg" width="150" alt="P25 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>科权禄三会</b><br><sub>P25 · 09:45–10:56</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-08.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-Astra/%E5%9D%9708-1.svg" width="150" alt="P25 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-08.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-Kimi/%E5%9D%9708-1.svg" width="150" alt="P25 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-08.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-DeepSeek/%E5%9D%9708-1.svg" width="150" alt="P25 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>女强命妻兼夫职</b><br><sub>P25 · 33:41–35:01</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-Astra/%E5%9D%9725-1.svg" width="150" alt="P25 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-Kimi/%E5%9D%9725-1.svg" width="150" alt="P25 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-DeepSeek/%E5%9D%9725-1.svg" width="150" alt="P25 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>阳宅起图定四方</b><br><sub>P27 · 17:13–18:28</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-Astra/%E5%9D%9714-2.svg" width="150" alt="P27 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-Kimi/%E5%9D%9714-1.svg" width="150" alt="P27 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-DeepSeek/%E5%9D%9714-1.svg" width="150" alt="P27 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>眼下左子右女</b><br><sub>P27 · 25:46–26:57</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-21.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-Astra/%E5%9D%9721-2.svg" width="150" alt="P27 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-21.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-Kimi/%E5%9D%9721-1.svg" width="150" alt="P27 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-21.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-DeepSeek/%E5%9D%9721-1.svg" width="150" alt="P27 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>额角天罗纹</b><br><sub>P27 · 28:03–29:40</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-Astra/%E5%9D%9723-1.svg" width="150" alt="P27 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-Kimi/%E5%9D%9723-1.svg" width="150" alt="P27 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-DeepSeek/%E5%9D%9723-1.svg" width="150" alt="P27 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>孤鸾住西北加凶</b><br><sub>P27 · 31:12–32:27</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-Astra/%E5%9D%9725-1.svg" width="150" alt="P27 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-Kimi/%E5%9D%9725-1.svg" width="150" alt="P27 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-DeepSeek/%E5%9D%9725-1.svg" width="150" alt="P27 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>鸾喜逢太阳落陷</b><br><sub>P29 · 05:34–06:55</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-05.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-Astra/%E5%9D%9705-2.svg" width="150" alt="P29 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-05.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-Kimi/%E5%9D%9705-1.svg" width="150" alt="P29 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-05.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-DeepSeek/%E5%9D%9705-1.svg" width="150" alt="P29 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>眉相浓淡</b><br><sub>P29 · 20:39–22:12</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-Astra/%E5%9D%9715-1.svg" width="150" alt="P29 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-Kimi/%E5%9D%9715-1.svg" width="150" alt="P29 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-DeepSeek/%E5%9D%9715-1.svg" width="150" alt="P29 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>掌上后天八卦明堂</b><br><sub>P29 · 33:42–35:06</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-24.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-Astra/%E5%9D%9724-1.svg" width="150" alt="P29 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-24.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-Kimi/%E5%9D%9724-1.svg" width="150" alt="P29 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-24.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-DeepSeek/%E5%9D%9724-1.svg" width="150" alt="P29 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>青龙朱雀辨形</b><br><sub>P37 · 04:09–05:53</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-Astra/%E5%9D%9703-1.svg" width="150" alt="P37 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-Kimi/%E5%9D%9703-1.svg" width="150" alt="P37 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-DeepSeek/%E5%9D%9703-1.svg" width="150" alt="P37 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>勾陈断节之象</b><br><sub>P37 · 15:06–16:34</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-Astra/%E5%9D%9709-1.svg" width="150" alt="P37 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-Kimi/%E5%9D%9709-1.svg" width="150" alt="P37 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-DeepSeek/%E5%9D%9709-1.svg" width="150" alt="P37 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>山龙结穴与朝向</b><br><sub>P37 · 32:07–33:58</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-19.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-Astra/%E5%9D%9719-2.svg" width="150" alt="P37 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-19.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-Kimi/%E5%9D%9719-2.svg" width="150" alt="P37 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-19.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-DeepSeek/%E5%9D%9719-2.svg" width="150" alt="P37 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>风水涣先后天婚断</b><br><sub>P48 · 07:32–09:56</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-05.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-Astra/%E5%9D%9705-1.svg" width="150" alt="P48 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-05.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-Kimi/%E5%9D%9705-1.svg" width="150" alt="P48 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-05.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-DeepSeek/%E5%9D%9705-1.svg" width="150" alt="P48 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>贪狼在子化禄论赌</b><br><sub>P48 · 37:23–39:29</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-16.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-Astra/%E5%9D%9716-1.svg" width="150" alt="P48 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-16.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-Kimi/%E5%9D%9716-1.svg" width="150" alt="P48 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-16.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-DeepSeek/%E5%9D%9716-1.svg" width="150" alt="P48 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>风字脸与屠夫相</b><br><sub>P48 · 39:29–41:29</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-Astra/%E5%9D%9717-1.svg" width="150" alt="P48 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-Kimi/%E5%9D%9717-1.svg" width="150" alt="P48 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-DeepSeek/%E5%9D%9717-1.svg" width="150" alt="P48 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>科逢忌劝舍科</b><br><sub>P48 · 48:55–50:24</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-Astra/%E5%9D%9723-1.svg" width="150" alt="P48 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-Kimi/%E5%9D%9723-1.svg" width="150" alt="P48 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-DeepSeek/%E5%9D%9723-1.svg" width="150" alt="P48 DeepSeek"></a></td></tr>
</table>

</details>

<sub>点图进网站上那一块的三家并排对照。图都是 AI 自己画的，可能画错。每个案例配的问题见 [研究目录首页](./research/nishi-video-reading-sanjia/README.md)。</sub>

</div>

### 更早的更新（2026-11-21）

本轮把倪师《天纪》紫微 17 集的**康奈尔笔记全文公开**，并给笔记配上我们**照讲课重画的图**：黑板示意图 **193 幅**、命例命盘 **26 张**，图插在对应问答旁边，图文对照着读。下面是 17 集里挑出的 **16 个图文案例**（每集 1 个）。

<div align="center">

<table>
<tr>
<td align="center" valign="top" width="25%"><a href="./research/nishi-video-reading/康奈尔笔记/P03/P03-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P03/图/图01.svg" width="200" alt="我们重画：渡河之喻（00:01:05 起）"></a><br><b>1 · 渡河之喻</b><br><sub>P03 · 渡河之喻里，河、船、对岸各代表什么？</sub></td>
<td align="center" valign="top" width="25%"><a href="./research/nishi-video-reading/康奈尔笔记/P05/P05-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P05/图/图02.svg" width="200" alt="我们重画：颧部（00:07:51 起）"></a><br><b>2 · 颧部</b><br><sub>P05 · 权在脸上第一个看哪里？颧要长成什么样？</sub></td>
<td align="center" valign="top" width="25%"><a href="./research/nishi-video-reading/康奈尔笔记/P07/P07-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P07/图/图03.svg" width="200" alt="我们重画：晚子时和早子时（00:30:43 起）"></a><br><b>3 · 晚子时和早子时</b><br><sub>P07 · 晚子时和早子时怎么分？日子什么时候换？</sub></td>
<td align="center" valign="top" width="25%"><a href="./research/nishi-video-reading/康奈尔笔记/P09/P09-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P09/图/图02.svg" width="200" alt="我们重画：火贪格与火贵格（00:03:53 起）"></a><br><b>4 · 火贪格与火贵格</b><br><sub>P09 · 什么叫火贪格、火贵格？主什么？</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="25%"><a href="./research/nishi-video-reading/康奈尔笔记/P11/P11-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P11/图/图13.svg" width="200" alt="我们重画：武贪入庙（00:50:59 起）"></a><br><b>5 · 武贪入庙</b><br><sub>P11 · 本盘武曲、贪狼在哪里，是庙是陷？</sub></td>
<td align="center" valign="top" width="25%"><a href="./research/nishi-video-reading/康奈尔笔记/P13/P13-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P13/图/图13.svg" width="200" alt="我们重画：明珠出海格（00:40:28 起）"></a><br><b>6 · 明珠出海格</b><br><sub>P13 · 什么是明珠出海格？要不要有主星？</sub></td>
<td align="center" valign="top" width="25%"><a href="./research/nishi-video-reading/康奈尔笔记/P15/P15-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P15/图/图01.svg" width="200" alt="我们重画：日丽中天与巨日会命（00:01:03 起）"></a><br><b>7 · 日丽中天与巨日会命</b><br><sub>P15 · 紫微在酉时太阳在哪？为什么叫日丽中天？</sub></td>
<td align="center" valign="top" width="25%"><a href="./research/nishi-video-reading/康奈尔笔记/P17/P17-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P17/图/图15.svg" width="200" alt="我们重画：化权在财帛宫（00:45:07 起）"></a><br><b>8 · 化权在财帛宫</b><br><sub>P17 · 化权在财帛宫，这种人做什么工作？</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="25%"><a href="./research/nishi-video-reading/康奈尔笔记/P19/P19-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P19/图/图01.svg" width="200" alt="我们重画：英星入庙与太阴化禄（00:01:11 起）"></a><br><b>9 · 英星入庙与太阴化禄</b><br><sub>P19 · 英星入庙对男命、女命各主什么？</sub></td>
<td align="center" valign="top" width="25%"><a href="./research/nishi-video-reading/康奈尔笔记/P21/P21-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P21/图/图04.svg" width="200" alt="我们重画：巨门太阳会命（00:12:38 起）"></a><br><b>10 · 巨门太阳会命</b><br><sub>P21 · 例二换了哪张盘？倪师把它叫什么格？</sub></td>
<td align="center" valign="top" width="25%"><a href="./research/nishi-video-reading/康奈尔笔记/P23/P23-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P23/图/图05.svg" width="200" alt="我们重画：科权禄忌（00:14:01 起）"></a><br><b>11 · 科权禄忌</b><br><sub>P23 · 批八字时为什么先把科权禄忌圈起来？</sub></td>
<td align="center" valign="top" width="25%"><a href="./research/nishi-video-reading/康奈尔笔记/P25/P25-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P25/图/图04.svg" width="200" alt="我们重画：科权禄三会（00:10:22 起）"></a><br><b>12 · 科权禄三会</b><br><sub>P25 · 什么叫科权禄三会？本例化科、化权、化禄各在哪宫？</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="25%"><a href="./research/nishi-video-reading/康奈尔笔记/P27/P27-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P27/图/图06.svg" width="200" alt="我们重画：天文地理一起参照（00:18:31 起）"></a><br><b>13 · 天文地理一起参照</b><br><sub>P27 · 例三的阳宅图怎么画，怎么跟命盘一起看？</sub></td>
<td align="center" valign="top" width="25%"><a href="./research/nishi-video-reading/康奈尔笔记/P29/P29-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P29/图/图10.svg" width="200" alt="我们重画：手相入后天八卦（00:34:14 起）"></a><br><b>14 · 手相入后天八卦</b><br><sub>P29 · 看手相要放进哪一套八卦？</sub></td>
<td align="center" valign="top" width="25%"><a href="./research/nishi-video-reading/康奈尔笔记/P37/P37-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P37/图/图05.svg" width="200" alt="我们重画：斗君看月令（00:36:12 起）"></a><br><b>15 · 斗君看月令</b><br><sub>P37 · 斗君是什么？从哪一宫起？为什么能管十二个月？</sub></td>
<td align="center" valign="top" width="25%"><a href="./research/nishi-video-reading/康奈尔笔记/P48/P48-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P48/图/图01.svg" width="200" alt="我们重画：贪狼化禄与风字脸（00:38:39 起）"></a><br><b>16 · 贪狼化禄与风字脸</b><br><sub>P48 · 贪狼在命坐庙，又刚好化禄，主什么？</sub></td>
</tr>
</table>

<sub>16 个图文案例，每集 1 个；示意图都是我们照讲课重画的，不是视频截图。点图进那一集的图文全文</sub>

</div>

<details>
<summary><b>展开 16 个案例的倪师原话</b></summary>

**1 · 渡河之喻**：渡河之喻里，河、船、对岸各代表什么？（P03 00:01:05）

> 〔口述〕介绍之前，「开宗明义我要先跟诸位讲个观念」：「首先这是一条河诸位用想的哈」，河上有一艘船停在这里。  
> 〔口述〕船的名字「叫做文字就是书」；全世界的人类都站在这边，「我们人要过河要到对岸」，对岸「它的名字叫做真理」。

[看 P03 图文全文 →](./research/nishi-video-reading/康奈尔笔记/P03/P03-康奈尔笔记.md)

**2 · 颧部**：权在脸上第一个看哪里？颧要长成什么样？（P05 00:07:51）

> 〔口述〕有权的人可以从脸上看出来，第一处是颧部：「这个颧柄很大」「这个颧啊要连到后面」「要像那个烟斗一样到后面去」「连到耳朵后面」，在脸相上「叫做颧部」，「颧部呢掌的就是权」「这是第一个」。

[看 P05 图文全文 →](./research/nishi-video-reading/康奈尔笔记/P05/P05-康奈尔笔记.md)

**3 · 晚子时和早子时**：晚子时和早子时怎么分？日子什么时候换？（P07 00:30:43）

> 〔口述〕「如果你刚好是12点11点到12点」「这一段时间生的」，「这一段叫做晚子」；「晚子时这个是根据前一天来的」，「就是这前面这一天呢最晚的时间」，「最晚的子时叫晚子时」。  
> 〔口述〕「过了12点以后」这一段时间「叫做早子时」，「所以后面呢要日子要换」，「12点换第二天的」。

[看 P07 图文全文 →](./research/nishi-video-reading/康奈尔笔记/P07/P07-康奈尔笔记.md)

**4 · 火贪格与火贵格**：什么叫火贪格、火贵格？主什么？（P09 00:03:53）

> 〔口述〕「所以你们看书上有一句话」，叫做火贪格；「火贪相聚的话我们叫做火贵」，「火贵格」。  
> 〔口述〕为什么叫火贵格？「这就是出武贵」，「武贵武官」。

[看 P09 图文全文 →](./research/nishi-video-reading/康奈尔笔记/P09/P09-康奈尔笔记.md)

**5 · 武贪入庙**：本盘武曲、贪狼在哪里，是庙是陷？（P11 00:50:59）

> 〔口述〕「还有一个」，「武曲星在这边」，「诸位看武曲在这边入庙」；「贪狼啊也是入庙」，贪狼隔壁一个宫也是庙旺，「完全不一样」。

[看 P11 图文全文 →](./research/nishi-video-reading/康奈尔笔记/P11/P11-康奈尔笔记.md)

**6 · 明珠出海格**：什么是明珠出海格？要不要有主星？（P13 00:40:28）

> 〔口述〕「那你有一天不小心刚好命……在这里」「三方四正会到」「左边是月朗天门」「右边是日照雷门」，命在这一格时「不管你有没有星」「我们就叫做明珠出海格」。

[看 P13 图文全文 →](./research/nishi-video-reading/康奈尔笔记/P13/P13-康奈尔笔记.md)

**7 · 日丽中天与巨日会命**：紫微在酉时太阳在哪？为什么叫日丽中天？（P15 00:01:03）

> 〔口述〕接着讲紫微在酉：紫微在这里时，太阳一定在午。「紫微在这个地方的时候」「第一个太阳一定在这里」……「这叫太阳在午宫」。  
> 〔口述〕午是中午 11 点到 1 点，是太阳最当头的时候：「午是中午11-1点」「那中午的时间呢」「是太阳最当头的时候」「刚刚好叫做德桓」「就是说」「太阳出的最好的时机」。  
> 〔口述〕只管这一个宫就有一个格：「所以这个有个格」「我们就是光管这个宫」「它就有个格叫做日丽中天」；又说「太阳正午的时候最热最高」「这是一个这个这个范围」「我们叫做日丽中天格」。

[看 P15 图文全文 →](./research/nishi-video-reading/康奈尔笔记/P15/P15-康奈尔笔记.md)

**8 · 化权在财帛宫**：化权在财帛宫，这种人做什么工作？（P17 00:45:07）

> 〔口述〕倪师说「你看他这个化权在财帛宫」。  
> 〔口述〕规则：财帛宫「不管是化权化科化禄」，「一般来说他都会在私人企业里面」，在私人公司、私人企业上班。  
> 〔口述〕本例「因为他的命里面只有权没有禄」，「所以他只能在私人企业里面上班」，「掌权做个主管」。

[看 P17 图文全文 →](./research/nishi-video-reading/康奈尔笔记/P17/P17-康奈尔笔记.md)

**9 · 英星入庙与太阴化禄**：英星入庙对男命、女命各主什么？（P19 00:01:11）

> 〔口述〕英星入庙「那给男人最好」，男人的话「这个英星入庙发武官」，即「武官的军人警察法官外交官这种人」。  
> 〔口述〕女人拿到破军在午宫或子宫的英星入庙，「主的是会比较孤单」「还有呢比较孤僻」「个性上来说会非常的孤僻」。

[看 P19 图文全文 →](./research/nishi-video-reading/康奈尔笔记/P19/P19-康奈尔笔记.md)

**10 · 巨门太阳会命**：例二换了哪张盘？倪师把它叫什么格？（P21 00:12:38）

> 〔口述〕倪师给这个格起名：「这个八字就叫做什么巨日会命」「巨门太阳会命」「叫做巨日格」。

[看 P21 图文全文 →](./research/nishi-video-reading/康奈尔笔记/P21/P21-康奈尔笔记.md)

**11 · 科权禄忌**：批八字时为什么先把科权禄忌圈起来？（P23 00:14:01）

> 〔口述〕倪师让大家看这一格，说批八字时要先把四化圈出来：「我们批八字的时候……科权禄忌……所以我们要把她的这个……这个科权禄忌呢……给她圈起来」。

[看 P23 图文全文 →](./research/nishi-video-reading/康奈尔笔记/P23/P23-康奈尔笔记.md)

**12 · 科权禄三会**：什么叫科权禄三会？本例化科、化权、化禄各在哪宫？（P25 00:10:22）

> 〔口述〕倪师拿出新一张盘说：「这个八字的就叫做科权禄三会」，又说讲例子要拿极好的，「普通的都没什么」。  
> 〔口述〕本盘三化的位置：「化科在财帛」，权在迁移（字幕作「杈」），「化禄在官禄身宫」，「这叫科权禄」。

[看 P25 图文全文 →](./research/nishi-video-reading/康奈尔笔记/P25/P25-康奈尔笔记.md)

**13 · 天文地理一起参照**：例三的阳宅图怎么画，怎么跟命盘一起看？（P27 00:18:31）

> 〔口述〕倪师换看这张命，说要把阳宅一起参照：「诸位看这个命哦」「阳宅的部分呢」「我们天文地理一起参照」「东南西北」「她的地理位置呢」「一画出来的时候」。  
> 〔口述〕边画边讲宅图：「本人在这里」「……两个浴室厕所」「然后这里是厨房」「儿子住这边」；又说「八字拿到我们手上」「排出来是这样子」「然后她住的阳宅是这样子」「就天文和地理配在一起看」。

[看 P27 图文全文 →](./research/nishi-video-reading/康奈尔笔记/P27/P27-康奈尔笔记.md)

**14 · 手相入后天八卦**：看手相要放进哪一套八卦？（P29 00:34:14）

> 〔口述〕倪师转入手相：「诸位看这个手相」，要把手掌「放到」「文王的后天八卦里面」，并说「这是后天卦啊」「后天卦为用」「所以我们就用后天卦来看的」。

[看 P29 图文全文 →](./research/nishi-video-reading/康奈尔笔记/P29/P29-康奈尔笔记.md)

**15 · 斗君看月令**：斗君是什么？从哪一宫起？为什么能管十二个月？（P37 00:36:12）

> 〔口述〕倪师说前面没有介绍斗君，现在补上：「斗君呢都是起子在子宫起」，「所谓斗君呢就是看月令」。  
> 〔口述〕他说一个宫管一年（「像我们知道一个一个宫一个宫」「一年一年对不对」），而「一年不是12个月」，「12个宫刚好12个月」，所以斗君用来看月。

[看 P37 图文全文 →](./research/nishi-video-reading/康奈尔笔记/P37/P37-康奈尔笔记.md)

**16 · 贪狼化禄与风字脸**：贪狼在命坐庙，又刚好化禄，主什么？（P48 00:38:39）

> 〔口述〕「比如说贪狼贪狼在命」「在子子时啊」「刚好贪狼在命坐庙」；倪师说「那如果一颗星没有关系」，接着「那如果他刚好化禄呢」。  
> 〔口述〕贪狼在命坐庙又化禄，「就是赌财酒色财沾酒色财气的」。

[看 P48 图文全文 →](./research/nishi-video-reading/康奈尔笔记/P48/P48-康奈尔笔记.md)

</details>

**1. 17 集康奈尔笔记全文公开**（2026-11-20）—— 在 [`research/nishi-video-reading/康奈尔笔记/`](./research/nishi-video-reading/康奈尔笔记/)，1,734 个提示、6,413 条笔记，每条标依据（口述 / 叠图 / 板书 / 指代 / 推断），能指回集号、时间码和帧号；倪师原话照字幕原字引在「」里。

**2. 193 幅黑板示意图** —— 17 集 921 条板书分成 410 组，其中 215 组是纯文字（圈字、划线、字间箭头），不画；有图的组由 Astra 照讲课要讲明白的原理画成示意图，每个标注都能在板书或同段字幕里找到原词，再由 Grok 对着原画面逐幅核。画了 195 幅，193 幅核过放进笔记；2 幅两轮没核过（都是阳宅图），暂不放。

**3. 26 张命盘逐格重画**（2026-11-20）—— 命例的命盘按视频里贴出的那张逐格重画，宫名、宫干支、主星、辅星取逐帧核过的叠图转写，每张都由 Astra 和 Grok 各自对着视频帧核过。不公开由命盘反推出的生辰。

**4. 研究目录首页改成图文版** —— [`research/nishi-video-reading/`](./research/nishi-video-reading/README.md) 首页现在是：17 集图文笔记目录（每集几幅图、几张命盘）、**16 个图文案例画廊**（每集 1 个，点图进那一集）、数字总览、流程、片源上限、现状与展望。

### 更早一轮（2026-11-13）

本轮把倪师《天纪》紫微 **17 集、1,604,675 帧**的逐帧精读做完并入本仓：逐帧层 **133,731 窗全部跑满**，17 集康奈尔笔记全部出稿，公开摘要 **344 条要点**发布。原姊妹仓 nishi-ziwei-video-reading 连同提交历史并到 [`research/nishi-video-reading/`](./research/nishi-video-reading/)，原仓库归档只读，后续更新都在本仓。

![本轮更新总览](./docs/update-20261113.png)

**1. 规模：一帧不漏** —— 17 集共 1,604,675 帧，每帧有 sha256 清单，不抽帧；逐帧层（DeepSeek，每窗 12 帧）共 133,731 窗，2026-11-13 全部跑满（试点时只有 P17、P05 两集 16,876 窗）。指代层 2,805 道题由 Claude 看原帧逐题盲标，全部标完。

**2. 17 集康奈尔笔记出稿** —— 1,734 个提示、6,413 条笔记，每条标依据（口述 / 叠图 / 板书 / 指代 / 推断）和帧号。〔口述〕里引的倪师原话 14,825 段，14,824 段在字幕里原字找到（剩 1 段只在语音里，已注明）；拿不准的 2,613 处单列「待核」，不混进正文。笔记正文当时放在私有仓库，2026-11-20 起全文公开（见[11 月 21 日更新](#更早的更新2026-11-21)）。

**3. 公开摘要 17 集、344 条要点** —— 在 [`research/nishi-video-reading/summaries/`](./research/nishi-video-reading/summaries/README.md)，每集一份，每条附时间码，点开跳到 B 站原视频那一秒；倪师原话只引短句，不放截图。

**4. 写明片源上限** —— 视频本身给不出的三项：「这里 / 这个」约四成看不出指哪（全量 2,805 题里 42.5%）；粉笔板书六成多认不出（小考样本 228 个字位里 64%）；最清楚的电子叠图只占全片 29.1% 时长（全量）。详见[第五·新章](#五新160-万帧逐帧精读2026-11-13)。

**5. 目录与边界** —— [`research/nishi-video-reading/`](./research/nishi-video-reading/README.md) 里是方案与两轮独立终审、小考五个实验的设计与成绩、全部脚本和提示词、按时间的工作记录（每个数字的出处）和公开摘要；不含视频画面、帧图片和讲课原话的整段转写。`tsconfig.json` 已把 `research/` 排除在类型检查之外。许可见[第九章](#九协议)。

> **2026-11-19 补充**：新增 [繁體中文](./README.zh-Hant.md) 与 [日本語](./README.ja.md) 说明页。日文版由 @eltociear 贡献（#76）；繁体版由本页按 ouranic.cn 繁体模式同一套规则转换。

### 再上一轮更新（2026-10-15）

本轮跟随网站 2026-10-15 发版（网站内容版本 `ca268829f7a9`）：

![本轮更新总览](./docs/update-20261015.png)

**1. 发布 13 维解读数据集 v4.0** —— 674,976 张命盘（公历 1950–2026 年每一个真实日期 × 12 时辰 × 男女）× 13 维 = **8,774,688 段解读**，正文约 204 亿字。解压后 56.6 GB（v3.0 为 33.1 GB，增加 71%），压缩后只有 161 MB，按年份分 77 个文件，可以只下需要的年份，也可以一次下全年份总包。下载见 [Release v4.0-13d](https://github.com/Renhuai123/ziwei-doushu/releases/tag/v4.0-13d)，规格和字段见[第二·新章](#二新13-维解读数据集-v402026-10-15)。发布前 77 个文件逐个解压，与原始数据逐字节比对一致。

**2. 13 维断语按倪师原话与《全书》原文逐句校正**（断语库仍不开源，校正结果体现在 v4.0 数据集里）：

- 标着倪师或《全书》却查不到出处的引文，删掉或换成逐字可查的原话；倪师原话注明《天纪》第几集、几分几秒
- 不会发生的四化（如七杀化权、紫微化忌）相关的句子删去；只在某种条件下才成立的断语补上条件
- 「力量强时……落陷时……」这类两头说的句子，改为按命盘只显示成立的那一种
- 健康：哪个脏腑要留意，改按倪师的看法——全盘杀星最集中的那一宫，按它的地支对应脏腑；不再按星的五行推脏器
- 网站知识库「古籍引证」由 244 处增至 405 处，每一处都能在《紫微斗数全书》原文里逐字找到

**3. 排盘引擎同步**（[PR #39](https://github.com/Renhuai123/ziwei-doushu/pull/39)）—— `dst-cn.ts` 新增 `chinaDSTSpan(year)`，查某年中国夏令时起止；`cities.ts` 补全省直辖县级单位与新疆兵团各市的经度（神农架、海南各市县、阿拉尔等），出生地选这些城市时真太阳时校正可用。

**4. 许可** —— [`DATASET-LICENSE`](./DATASET-LICENSE) 适用范围加上 v4.0；写明解读里引用的倪师原话不在数据授权范围内，与第五章倪师原话的 CC BY-NC-SA 4.0 一致。v3.0 样本数据集及其条款不变。

> **2026-11-08 补充**：新开公开仓 **[nishi-ziwei-video-reading](./research/nishi-video-reading/)**——用多家大模型把倪师《天纪》紫微 17 集共 160 万帧逐帧精读一遍，方案、脚本、考试成绩和踩过的坑全过程公开，边做边更新，近期动态看那里。（11-13 已并入本仓 research/nishi-video-reading/）

> **2026-11-02 补充**：晚子时换日改按**真太阳时**判断，与时辰支同一口径（#63）——填了出生地时，东经 100° 钟表 23:30（真太阳时 22:10，亥时）留在本日，不再排成「次日亥时」；不填出生地不做校正，结果不变，线上 ouranic.cn 也是这个口径。闰月归属参数写错时当场报错，不再静默按「归本月」排盘（#71）。感谢 Bortlesboat、xunguangzlj-cloud 提交，Verchiel666 复核。

> **2026-10-31 补充**：线上平台更名 **OURANIC**，网址由 metisziwei.com 迁到 **[ouranic.cn](https://ouranic.cn/?from=gh-readme)**（运营主体北京王多鱼科技有限责任公司，京ICP备2026069066号-1）；旧网址会自动跳转，本仓库的代码、数据集与许可都不变。

> **2026-10-27 补充**：排盘引擎同步——`true-solar-time.ts` 支持海外出生地：传 `utcOffsetMinutes`（出生地时区的固定标准偏移），按当地时区中央经线做经度修正，国内不传时结果逐位不变；新增 `clock-adjust.ts`，把夏令时、或当年时区与现在不同时的**钟表读数换成标准时间**（跨日不改，交给用户），建议做成用户亲手点、可撤销的按钮，不要自动改。顺带更正：中国夏令时引擎**只判定、从不自动扣除**，此前「引擎能力」表写成「自动扣除」，有误。

> **2026-10-24 补充**：项目理念移到页首——标题下居中一句「算法是公开的传统智慧，不应该被锁在围墙里」，紧接两段理念原文（前标「项目理念」），原有介绍段前标「项目信息」；第十章「项目理念」改为指向页首。

> **2026-10-20 补充**：星曜亮度默认改为《斗数全书》，与主流排盘软件默认一致，此前默认的「现代修正 v2」仍可在流派设置里选；补齐天姚、天刑、天喜、大耗、解神、截空、副截、旬空的亮度，月德不再标亮度。用 5 张金标准盘逐宫核对，星曜落宫与亮度全部吻合。注意：v4.0 数据集（10-15）是按旧默认「现代修正 v2」生成的，其中亮度字和少量随亮度变化的解读句会与新默认不同。

> **2026-10-06 ~ 10-07 补充**：README 加「注：关于六亲判断」（倪师原话 + 出处链接，中英两份）；网站链接加渠道码 `?from=`；同步倪师原话语料勘误（主星南斗、北斗归属）。

### 更早的更新（2026-09-21）


> **2026-10-03 补充**：倪师《天纪·紫微斗数》原话 1848 条单独成章（第五章）；合并外部贡献 #29（时辰序号校验）；引擎拒绝不存在的公历日期，数据集补字段口径与已知问题；提交 package-lock.json；站点地址改为可配置；合盘演示改用本地引擎起盘、AI 接口缺失时明确提示；补齐贡献指南、行为准则、问题与 PR 模板；新增英文简介 [README.en.md](./README.en.md)；去掉两个用不上的部署工具包（vercel CLI、@cloudflare/next-on-pages），依赖从 483 个减到 185 个；随后升级到 Next.js 16 修掉 postcss 漏洞，GitHub 安全提醒从 51 条清零。

![本轮更新总览](./docs/update-20260921.png)

时隔三个月，本仓库完成一次完整更新（[PR #28](https://github.com/Renhuai123/ziwei-doushu/pull/28)，26 个文件、+2736 / −108 行）：

**1. 排盘引擎同步到线上口径** —— `algorithm.ts` 从 181 行到 641 行，另更新 sihua / types / constants / patterns / cities / famous；新增 8 个模块（1367 行）：

| 模块 | 作用 |
|------|------|
| `true-solar-time.ts` | 真太阳时校正（经度差 + 均时差） |
| `dst-cn.ts` | 中国 1986–1991 夏令时 |
| `clock-adjust.ts` | 钟表读数换成标准时间（夏令时 / 当年时区不同） |
| `lunar-solar.ts` | 农历 / 公历互转与闰月边界 clamp |
| `school-data.ts` / `school-tables.generated.ts` / `school-config.ts` | 星曜亮度流派数据与对照表、闰月与晚子时口径配置 |
| `shier-shen.ts` | 十二神煞 |
| `yunxian-context.ts` | 运限上下文（含童限） |

**2. 补上回归测试与 CI** —— 此前本仓库没有任何测试。现在 5 条排盘回归，`npm test` 一条命令跑完，每次 push 与 PR 在 GitHub Actions 上自动跑。

**3. 修掉样本时辰注释错位**（[#26](https://github.com/Renhuai123/ziwei-doushu/issues/26)）—— `famous.ts` 里 11 条名人样本有 7 条的时辰注释与 `hour` 索引不符（`hour` 一直是**时辰地支索引 0–11**，不是 0–23 的小时数）。已改正并加回归钉住。

**4. 积压 issue 从 18 条清到 4 条**，留下的都是还在走的。

**5. 文档与许可** —— 新增 [`DATASET-LICENSE`](./DATASET-LICENSE)；README 补齐引擎能力清单、维护节奏、开源边界；修正两处不实描述（数据集「口径与线上完全一致」、界面「完整的 Next.js 15 前端」）。

---

## 二·新、最终版开源数据集 `final-edition`（2026-12-15）

> **下载位置：本仓库右侧 [Releases → final-edition](https://github.com/Renhuai123/ziwei-doushu/releases/tag/final-edition)**（轻量纯本命快速入门版见下方 [v5.0-1950-2050](https://github.com/Renhuai123/ziwei-doushu/releases/tag/v5.0-1950-2050)；历史版本 [v6.0-all-humanity](https://github.com/Renhuai123/ziwei-doushu/releases/tag/v6.0-all-humanity) / [v4.0-13d](https://github.com/Renhuai123/ziwei-doushu/releases/tag/v4.0-13d) 均保留在 Releases）

`final-edition` 是本仓库的**最终版全量开源数据集**，以生产级 **v3.2** 排盘与断语引擎纯本机 CPU 确定性生成（不经 AI，同一输入恒得同一输出）：完整闭环紫微斗数全部 **518,400 张唯一命盘**，覆盖公元前 4713 年至公元 2099 年全部 **6,812 年（2,488,070 个真实日历日）**，一次打包本命、全部 **12 步大限**、**1–120 岁逐年**真实「大限 × 小限流年」叠加态的完整 13 维解读（共 **896,313,600 段 / 8.96 亿段**）、**6,220,800 条（622 万条）** 流月/流日/流时 12 宫移宫引动表，并随附全球 **35,050 地真太阳时预计算包**、《天纪》**64 卦阳宅真值矩阵**与零依赖离线查询脚本 `query-offline.mjs`。

### 规格（`final-edition`）

| 项目 | 实测精确数值 / 说明 |
|------|------|
| 发布地址 | [Releases → final-edition](https://github.com/Renhuai123/ziwei-doushu/releases/tag/final-edition) |
| 引擎与内容口径 | **Ouranic v3.2**（化忌最高优先、昌曲/日月庙忌补齐、空宫借忌「半空折翅」核注、大限/流年零「有得有失」） |
| 日历索引跨度 | **4713 BC – 2099 AD（6,812 年，2,488,070 个真实日历日）** |
| 全闭环唯一命盘数 | **518,400 张**（`60 甲子 × 8,640 盘/片`，100.000% 闭环零遗漏） |
| 完整 13 维解读总段数 | **896,313,600 段（8.96 亿段）** |
| ├ 本命 13 维解读 | **6,739,200 段** |
| ├ 全 12 步大限 13 维解读 | **80,870,400 段** |
| └ 1–120 岁真实大限 × 流年 13 维解读 | **808,704,000 段**（附太岁流年地支/落宫/天干/年干四化元数据） |
| 流月 / 流日 / 流时 12 宫移宫引动表 | **6,220,800 条（622 万条）** |
| 配套数据包与工具 | 全球真太阳时（`241 国/地区 · 35,050 地` + 366 天 NOAA 均时差）、《天纪》阳宅 64 卦真值矩阵、零依赖 `query-offline.mjs` |
| 原始未压缩大小 | **2.362 TB**（`2,362,348,330,494` 字节，JSONL） |
| 压缩后总大小 | **38.58 GB**（`zstd -12 --long=27`，**`61.3×`** 压缩比，全量 0 错误） |
| 资产数量（共 66 个） | 60 个甲子分片 `jiazi-00-jiazi.jsonl.zst` … `jiazi-59-guihai.jsonl.zst` + `solar-to-universal-bc4713-ad2099.jsonl.zst`（12.3 MB）+ `global-true-solar-time.jsonl.zst`（976 KB）+ `yangzhai-64-tianji.json.zst`（13.2 KB）+ `query-offline.mjs` + `MANIFEST.json` + `SHA256SUMS.txt` |
| 许可协议 | **CC BY 4.0**（科研、AI 训练、开源与商业均可免费使用，按协议署名 Ouranic：`https://ouranic.cn` / `https://ouranic.ai`；倪师原话短引用遵循 CC BY-NC-SA 4.0，《紫微斗数全书》属公有领域，GeoNames 坐标为 CC BY 4.0） |

### 下载、流式解压与离线查询（`final-edition`）

```bash
# 1) 下载索引、真太阳时、阳宅矩阵、离线脚本与校验清单
gh release download final-edition --repo Renhuai123/ziwei-doushu \
  -p "solar-to-universal-bc4713-ad2099.jsonl.zst" -p "global-true-solar-time.jsonl.zst" \
  -p "yangzhai-64-tianji.json.zst" -p "query-offline.mjs" -p "MANIFEST.json" -p "SHA256SUMS.txt"

# 2) 按需下载指定甲子分片（或去掉 -p 下载全部 66 个资产，共 38.58 GB）
gh release download final-edition --repo Renhuai123/ziwei-doushu -p "jiazi-00-jiazi.jsonl.zst"

# 3) 校验已下载文件
shasum -a 256 -c SHA256SUMS.txt --ignore-missing

# 4) 离线端到端查询示例（需 Node.js >= 18 与 zstd）
node query-offline.mjs --date 1985-07-04 --time 20:10 --gender male --city 上海 --dir .
node query-offline.mjs --date -0550-09-28 --time 08:00 --gender male --city 曲阜 --dir .

# 5) 流式解压查看（必须带 --long=27；全量解压需预留 ~2.4 TB 磁盘空间，强烈建议流式读取）
zstd -dc --long=27 jiazi-00-jiazi.jsonl.zst | head -n 1 | jq '{k, jzName, wxj, mingBranch, natalKeys: (.natal|keys), daxianSteps: (.daxian|length), liunianAges: (.liunian|length), flow12: (.flow12|length)}'
```

`--long=27` 必须带上（压缩时使用了长窗口，推荐直接通过 `zstd -dc --long=27` 流式管道处理，无需先落盘 2.362 TB）。Windows 可用 [zstd 官方发布包](https://github.com/facebook/zstd/releases) 里的 `zstd.exe`，参数相同。

### 许可与引用（`final-edition`）

**CC BY 4.0**：科研、AI 训练、开源与商业均可免费使用，唯一要求是保留来源标注（解读中引用的倪海厦《天纪》短句遵循 CC BY-NC-SA 4.0，完整条款见 [DATASET-LICENSE](./DATASET-LICENSE)）。引用时请注明：

> 本项目使用了 **紫微斗数全量开源数据集 · 最终版（`final-edition`，518,400 张全闭环命盘 / 896,313,600 段 13 维解读，4713 BC – 2099 AD）**
> 来源：Ouranic（https://ouranic.cn / https://ouranic.ai）· https://github.com/Renhuai123/ziwei-doushu

---

### 历史版本：`v6.0-all-humanity`（2026-12-13 · 1900–2099 过渡版）

> **下载位置：[Releases → v6.0-all-humanity](https://github.com/Renhuai123/ziwei-doushu/releases/tag/v6.0-all-humanity)**（基于 v3.1 引擎、覆盖 1900–2099 两百年 516,984 盘、1–90 岁、6.79 亿段、1.790 TB / 30.16 GB；新项目推荐直接使用上方满格 `final-edition`）。

---

### 轻量快速入门版：百年本命 13 维解读数据集 v5.0（2026-12-12）

> **下载位置：[Releases → v5.0-1950-2050](https://github.com/Renhuai123/ziwei-doushu/releases/tag/v5.0-1950-2050)**（纯本命轻量版，压缩仅 **332 MB**，适合快速体验与轻量检索；上一代 v4.0 1950–2026 仍保留在 [Releases → v4.0-13d](https://github.com/Renhuai123/ziwei-doushu/releases/tag/v4.0-13d)）

v5.0 由 2026-12-12 线上正式站引擎与断语库确定性生成（纯本机 CPU 计算，不经 AI，同一输入恒得同一输出）：采用《斗数全书》默认庙旺亮度表、v3.1 本命 13 维口语精校 + 395 组本宫四化融合与本盘核注、重点标粗（`**...**`），并完整保留倪海厦《天纪》集数时间码引证与《紫微斗数全书》古籍出处。

#### 规格（`v5.0-1950-2050`）

| 项目 | 说明 |
|------|------|
| 命盘数 | **885,360 张**（公历 **1950–2050 共 101 年** × 真实每月天数 × 12 时辰 × 男女） |
| 解读段数 | **11,509,680 段**（每张盘纯本命 13 维） |
| 维度 | 命格总览、性格、感情、事业、财运、健康、兄弟、子女、迁移、人际、田宅、福德、父母 |
| 大小 | 解压后 **68.52 GB**；压缩后 **332.0 MB**（101 个年份文件，`zstd -12 --long=27`；另有全年份一键总包 `ziwei-interp-v5-1950-2050-all.tar`，332.2 MB） |
| 正文 | 约 **251 亿字**，平均每张盘约 2.84 万字 |
| 亮度口径 | 《斗数全书》默认口径（QS），含主星、六吉六煞及天姚/天刑/天喜/大耗/解神/截空/副截/旬空等杂曜 |
| 生成方式 | 排盘引擎 + 断语库确定性生成，不经 AI，同一输入恒得同一输出 |
| 内容版本 | `fc5585a1e513`（与线上 2026-12-12 正式版同期的 `ANALYSIS_CONTENT_VERSION`） |

**每行一张盘**（JSON Lines，与 v4.0 字段 100% 兼容）：

| 字段 | 含义 |
|------|------|
| `k` | 键：`YYYY-MM-DD-时辰序号-性别`，如 `1990-01-01-0-male` |
| `y` / `m` / `d` | **公历**出生日期；只含真实存在的日期（不再有 2 月 30 日之类） |
| `h` | **时辰序号 0–11**（子 = 0 …… 亥 = 11），不是钟点；对照表见下一节 |
| `g` | `male` / `female` |
| `ms` | 命宫第一颗主星；命宫无主星时为 `null` |
| `t` | 各维字数 |
| `c` | 13 维解读全文（Markdown），键为 `overview` / `personality` / `love` / `career` / `wealth` / `health` / `family` / `children` / `move` / `friends` / `home` / `spirit` / `parents` |

**口径说明**
- 是本命盘视图的无年代绑定解读；网站上按读者当前虚岁/大限流年动态拼接的阶段句、合盘、3D 方位参考及 AI 对话不在 v5.0 数据集里（需要全 12 步大限与 1–120 岁流年请使用上方 `final-edition`）。
- 按时辰序号直接排盘，未按出生地做真太阳时校正。

#### 下载与解压（`v5.0-1950-2050`）

```bash
# 一次下全部 101 年总包（332 MB）
gh release download v5.0-1950-2050 --repo Renhuai123/ziwei-doushu -p "ziwei-interp-v5-1950-2050-all.tar"
# 只要某几年就只下那几年，例如 1990 年
zstd -d --long=27 year-1990.jsonl.zst          # 得到 year-1990.jsonl
shasum -a 256 -c SHA256SUMS.txt --ignore-missing # 校验
```

`--long=27` 必须带上（压缩时用了长窗口）。Windows 可用 [zstd 官方发布包](https://github.com/facebook/zstd/releases) 里的 zstd.exe，参数相同。

### 引文说明

解读里引用的倪海厦《天纪》原话**不属于本数据集的授权范围**：它们是为说明断语出处而注明集数与时间码的简短引用，著作权归原权利人；要把这些原话单独成批使用，按第五章倪师原话的 [CC BY-NC-SA 4.0](./docs/tianji-ziwei/LICENSE.md) 处理。《紫微斗数全书》原文属公有领域。

### 许可（`v5.0-1950-2050`）

与 v3.0 / v4.0 / v6.0 相同：**CC BY 4.0，可自由商用，唯一要求是保留来源标注**（上面「引文说明」里的倪师原话除外），完整条款见 [DATASET-LICENSE](./DATASET-LICENSE)。引用时请写：

> 本项目使用了 **紫微斗数开源解读数据集 v5.0**（885,360 张命盘 × 13 维，1950–2050）
> 来源：Ouranic（https://ouranic.cn / https://ouranic.ai）· https://github.com/Renhuai123/ziwei-doushu
> 作者：王多鱼AI

---

## 二、51.8 万命盘样本数据集

> **下载位置：本仓库右侧 [Releases](https://github.com/Renhuai123/ziwei-doushu/releases/tag/v3.0-samples) 页面**

我们开源了一套完整的紫微斗数命盘样本数据集，覆盖 **51.8 万种排盘组合**（年 60 × 月 12 × 日 30 × 时 12 × 性别 2），每条样本包含完整的命盘结构和基于倪海厦体系的解读文本。

### 2.1 数据规格

| 项目 | 说明 |
|------|------|
| 样本数量 | **518,400 条** |
| 总大小 | 压缩后 5.5 GB（分 3 卷），解压后 33.1 GB |
| 体系 | 倪海厦《天纪》正统（纯飞星派已下线） |
| 内容 | 命盘 JSON + 13 主题解读文本（命格总览、财运、事业、感情、健康等） |
| 验证 | 男女命差异化 100%、健康含子午流注 100%、女命含妇科保养 100% |
| 口径 | 由 **v3 版排盘引擎 + 当期断语库**生成；线上引擎在持续更新，新版输出与本数据集可能有差异 |

**字段口径**（每条样本由 `birthInfo` 生成，常被看错的是 `hour`）：

| 字段 | 含义 |
|------|------|
| `birthInfo.year` / `month` / `day` | **公历**出生日期：1924–1983 年（一个完整甲子），每月取 1–30 日 |
| `birthInfo.hour` | **时辰序号 0–11**，不是 0–23 点钟：子 = 0、丑 = 1 …… 亥 = 11 |
| `birthInfo.gender` | `male` / `female` |
| `birthInfo.longitude` | 固定 120（东经 120°，未做各地真太阳时校正） |
| 文件名 `YYYY-MM-DD-hHH-性别.json` | 其中 `hHH` 同样是时辰序号，例如 `h11` 是亥时，不是上午 11 点 |

时辰序号与钟点对照：

| 序号 | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 时辰 | 子 | 丑 | 寅 | 卯 | 辰 | 巳 | 午 | 未 | 申 | 酉 | 戌 | 亥 |
| 钟点 | 23–1 | 1–3 | 3–5 | 5–7 | 7–9 | 9–11 | 11–13 | 13–15 | 15–17 | 17–19 | 19–21 | 21–23 |

23:00–23:59 出生（晚子时）按次日排盘、时辰取 0；00:00–00:59 出生（早子时）按当日排盘、时辰同样取 0。

**已知问题：约 2,520 条样本的日期并不存在。** 生成时每个月都取了 1–30 日，所以 2 月 30 日，以及非闰年的 2 月 29 日也生成了样本，共 105 个日期 × 12 时辰 × 2 性别 = 2,520 条，占 0.49%。v3 引擎遇到这类日期不报错，而是顺延成 3 月 1–2 日排盘，所以这些样本的内容与对应的 3 月 1–2 日样本重复。使用时请过滤掉：`month = 2` 且 `day = 30`，或 `month = 2` 且 `day = 29` 且该年不是闰年。引擎从 2026-10-03 起会直接拒绝不存在的日期，下一版数据集不会再有这类样本。

### 2.2 下载方式

前往 [Releases](https://github.com/Renhuai123/ziwei-doushu/releases/tag/v3.0-samples) 下载以下文件：

```
ziwei-samples-v3-part1.zip.001  (1.9 GB)
ziwei-samples-v3-part2.zip.002  (1.9 GB)
ziwei-samples-v3-part3.zip.003  (1.8 GB)
SHA256SUMS.txt                  (校验文件)
```

下载后合并解压：

```bash
# macOS / Linux
cat ziwei-samples-v3-part*.zip.* > combined.zip
unzip combined.zip

# Windows (PowerShell)
Get-Content ziwei-samples-v3-part*.zip.* -Encoding Byte -ReadCount 0 | Set-Content combined.zip -Encoding Byte
Expand-Archive combined.zip
```

### 2.3 用途

- 微调小模型的训练语料（51.8 万 input-output 配对）
- AI 对话的 RAG 检索源
- 修改 `patterns.ts` 后做 A/B 基线对比
- 紫微斗数研究与数据分析

### 2.4 数据许可与引用

📂 **完全开源 · 可自由商用** —— 你可以在任何项目里使用这套数据，包括但不限于：

- 商业产品 / SaaS / 付费应用
- AI 模型微调（开源或闭源模型均可）
- 二次开发、再分发、衍生数据集
- 学术研究、技术博客、教学课程

无需付费、无需申请、无需事先告知。

**唯一的要求是保留数据来源标注（attribution）**：

> 本项目使用了 **紫微斗数开源样本数据集 v3.0**（518,400 条）
> 来源：https://github.com/Renhuai123/ziwei-doushu
> 作者：王多鱼AI

放在哪里都行：

- **网页 / 产品**：About 页 / 关于我们 / 数据来源 / 页脚，写一行链接即可
- **AI 模型**：模型卡（Model Card）或数据集卡（Dataset Card）的 "Training Data" 字段
- **学术论文**：参考文献或致谢章节
- **二次发布的数据集**：README 或 metadata 文件里注明上游来源

仅此一条，其余都自由。完整条款见 [DATASET-LICENSE](./DATASET-LICENSE)。希望这套数据能帮你做出好东西 —— 做出来记得来小红书 / 抖音 / 闲鱼 **@王多鱼AI** 打个招呼 👋

---

## 三、快速开始

```bash
# 克隆
git clone https://github.com/Renhuai123/ziwei-doushu.git
cd ziwei-doushu

# 安装依赖
npm install

# 配置环境变量（只看排盘可以跳过；AI 配置仅在你自己实现了 /api/* 接口时才用得上）
cp .env.example .env.local

# 启动开发服务器
npm run dev
```

本地验证：

```bash
npm run typecheck   # TypeScript 全量类型检查
npm test            # 排盘引擎回归（768 盘 × 紫微铁律、夏令时、立春边界、红鸾天喜、样本时辰一致性、时辰序号边界、日期合法性、同宫双四化）
```

每次 push 与 PR 都会在 GitHub Actions 上跑同一套（见 [`.github/workflows/ci.yml`](./.github/workflows/ci.yml)）。

> **注意：开源版不含后端 API 路由。**排盘、命盘展示、合盘起盘都在浏览器里用本仓库的引擎完成，**不需要任何 API Key**。AI 解读（`/api/interpret`）和合盘 AI 分析（`/api/heming`）需要你自己实现接口；没实现之前，这两处会直接提示「开源版不含该接口」，配置 API Key 也不会变成可用（#30 就是这个原因）。

---

## 四、排盘引擎

排盘内核全部在 `lib/ziwei/`。

### 4.1 能做到什么（与常见排盘库的差异）

| 能力 | 说明 |
|------|------|
| **真太阳时校正** | 按出生地经度算时差 + 均时差，避免东西向差一个时辰 |
| **中国夏令时** | 1986–1991 年的夏令时区间自动判定（只判定、不自动扣除；钟表读数由用户确认后用 `clock-adjust.ts` 换成标准时间） |
| **闰月四种口径** | 闰月归前月 / 归后月 / 按日切分 / 按本月，可配置，不写死一派 |
| **晚子时换日** | 23:00–23:59 按次日排盘、00:00–00:59 按本日；填了出生地时按真太阳时判断（与时辰同一口径）；换日策略可切换 |
| **星曜亮度 7 档** | 庙 / 旺 / 得 / 利 / 平 / 不 / 陷，另保留 3 档粗分类做显示降级 |
| **亮度流派可切换** | 不同流派（含主流排盘软件的不同版本）对辅星亮度判法不一致，做成开关而非写死 |
| **四化与飞星** | 生年四化、大限 / 流年四化、飞星自化 |
| **十二神煞** | 本命层按生年支起，流年层改按流年支起 |
| **格局判定** | 1100+ 行规则库（紫府同宫、日月并明、七杀朝斗等） |

### 4.2 文件怎么分

| 文件 | 说明 |
|------|------|
| `algorithm.ts` | 完整排盘流程：安命宫、定五行局、安十四主星、安辅星、排大限流年 |
| `constants.ts` | 天干地支、十四主星、辅星常量 |
| `sihua.ts` | 四化飞星系统（禄权科忌），含各天干四化对照表 |
| `patterns.ts` | **1100+ 行格局知识库**：紫府同宫、日月并明、七杀朝斗等经典格局判定规则 |
| `heming-knowledge.ts` | 合盘方法论：倪师体系下双盘比对逻辑 |
| `types.ts` | TypeScript 类型定义 |
| `cities.ts` | 中国城市经纬度，用于真太阳时校正 |
| `famous.ts` | 历史名人命盘示例数据 |
| `school-data.ts` / `school-tables.generated.ts` / `school-config.ts` | 星曜亮度流派数据与对照表、闰月与晚子时口径配置 |
| `shier-shen.ts` | 十二神煞（本命按生年支起、流年层按流年支起） |
| `true-solar-time.ts` | 真太阳时校正（经度差 + 均时差） |
| `dst-cn.ts` | 中国 1986–1991 夏令时年份与区间 |
| `clock-adjust.ts` | 钟表读数按分钟平移成标准时间（跨日不改） |
| `yunxian-context.ts` | 运限上下文（含童限处理） |
| `lunar-solar.ts` | 农历 / 公历互转与闰月边界 clamp |

### 4.3 古籍原文（`lib/classics/`）

- **骨髓赋**（`gusuifu.ts`）— 紫微斗数核心歌诀
- **紫微斗数全集**（`quanji.ts`）— 清代古本
- **紫微斗数全书**（`quanshu.ts`）— 陈希夷传本

### 4.4 SEO 知识图谱（`lib/seo/`）

14 主星 × 12 宫位的结构化知识数据，可用于内容生成或知识库构建。

---

## 五、倪师《天纪·紫微斗数》原话

![倪海厦《天纪·紫微斗数》一图看全](./docs/tianji-ziwei/overview.png)

倪海厦《天纪》紫微斗数部分的原话共 **1848 条**：正课 14 讲（第 2–15 讲上半）加 2 段补充，按讲分成 16 个文件，放在 [`docs/tianji-ziwei/`](./docs/tianji-ziwei/)。每条都带出处时间，点一下就跳回 B 站原视频的那一秒。

- **怎么读**：先在上图里找到想看的主题，再点进对应那一讲，比如 [5上](./docs/tianji-ziwei/5%E4%B8%8A.md)（紫微在子）、[13上](./docs/tianji-ziwei/13%E4%B8%8A.md)（杀破狼、科权禄三会）。
- **从哪来**：取自我们整理的天纪语料库（语料库本身不公开），这里收的是其中紫微斗数的部分。
- **能不能商用**：**不能**。这一章的内容单独采用 CC BY-NC-SA 4.0，详见[九、协议](#九协议)。

---

## 五·新、160 万帧逐帧精读（2026-11-13）

> **目录：[`research/nishi-video-reading/`](./research/nishi-video-reading/README.md)**（原姊妹仓 nishi-ziwei-video-reading，2026-11-13 连同提交历史并入本仓）

**做了什么**：用多家大模型把倪海厦《天纪》紫微斗数 17 集讲课视频一帧不漏地读一遍（**1,604,675 帧**），把他讲的方法、板书、后期贴上的电子命盘、「这里 / 这个」指的是哪，整理成每条都能指回集号、时间码和帧号的康奈尔笔记。之所以逐帧：视频里大量信息不在字幕里——黑板上写了什么、指着哪一宫说「这里」、剪辑贴上的命盘标了什么，只看字幕会丢一半。

**怎么做**（一句一层）：

- **逐帧层**：DeepSeek 每窗 12 帧逐帧读，记下每一帧在做什么（写板书、用手指、字幕说了什么），17 集 133,731 窗全部跑满；帧号按窗口位置对回，不用模型抄的。
- **叠图层**：剪辑后期贴上的电子命盘是印刷字、全片最清楚，由 Claude 两遍独立转写 → 逐格比对 → 看原图裁定，再用苹果系统文字识别交叉核对；定稿 1,726 个叠图状态、16.3 万字，看不清的占 0.98%。
- **指代层**：程序找出「这里 / 这个 / 这边」2,869 处，出题 2,805 道，Claude 看说出前后的原帧、指尖停顿帧和手部裁片逐题盲标。
- **按句拼接**：以苹果字幕参照轨为时间轴，程序给每句字幕挂上逐帧层、逐字语音、叠图、板书、指代，不调接口、不靠模型。
- **康奈尔笔记**：按讲题、命例切块，每块一个 Claude 子代理照材料写，程序逐条核对引文、板书、指代、叠图；每条标依据〔口述〕〔叠图〕〔板书〕〔指代〕〔推断〕。

几条规矩：只依据视频本身，不掺《紫微斗数全书》等外来材料；看不清就写「视频未显示」，不猜、不按紫微知识补字；每一层先用小样本考（小考 5 个实验），门槛事先定好，不过线就改方案、不降标准。

**成绩**

| 项 | 结果 |
|---|---|
| 逐帧层 | 133,731 / 133,731 窗，2026-11-13 全部跑满 |
| 指代层 | 2,805 / 2,805 道题标完 |
| 康奈尔笔记 | 17 / 17 集出稿：1,734 个提示、6,413 条 |
| 引文核对 | 〔口述〕里引的原话 14,825 段，14,824 段在字幕里原字找到（剩 1 段只在语音里，已注明） |
| 待核 | 拿不准的 2,613 处单列，不混进正文 |

**片源上限**：有些信息视频本身就给不出，不是没做，全部写明。

| 项 | 数字 | 样本 |
|---|---|---|
| 「这里 / 这个」看不出指哪 | 2,805 道题里 1,191 道（42.5%）看不出或拿不准；能确定的 1,614 道里，真在指 816 道（占全部 29.1%）、口头用法 798 道（28.4%） | 全量：17 集全部题目 |
| 粉笔板书认不出 | 228 个字位里 146 个（64%） | 只有小考样本（30 个板书格）；全量没有逐字转写板书，笔记只录看得清的 |
| 电子叠图（印刷字，最清楚）只占时长 | 53,491 秒里 15,586 秒（29.1%） | 全量：17 集每秒 1 帧打分 |

**公开摘要**：17 集每集一份、共 344 条要点，见 [`summaries/`](./research/nishi-video-reading/summaries/README.md)。倪师原话只引短句，每条附时间码，点开跳到 B 站那一秒；不放截图和视频画面，不公开从命盘反推的生辰。摘要是对讲课内容的学习整理，不代表我们的判断，也不构成医疗、婚姻、投资等建议。

**康奈尔笔记全文**（2026-11-20 起公开）：见 [`康奈尔笔记/`](./research/nishi-video-reading/康奈尔笔记/)，图文合一——每条〔板书〕后面紧跟一幅我们重画的示意图（共 193 幅），命例旁边是逐格重画的命盘（共 26 张），都不是视频截图。

**研究目录导览**

| 位置 | 内容 |
|---|---|
| [`README.md`](./research/nishi-video-reading/README.md) | 首页：16 个图文案例画廊、17 集图文笔记目录、流程、片源上限、现状 |
| [`康奈尔笔记/`](./research/nishi-video-reading/康奈尔笔记/) | 17 集笔记全文，图文合一；每集 `图/` 里是示意图（`图NN.svg`）和命盘（`命盘-*.svg`） |
| [`summaries/`](./research/nishi-video-reading/summaries/README.md) | 17 集公开摘要 |
| [`docs/工作记录.md`](./research/nishi-video-reading/docs/%E5%B7%A5%E4%BD%9C%E8%AE%B0%E5%BD%95.md) | 按时间的全过程：做了什么、每个数字的出处、走过的弯路 |
| `docs/` 其余文件 | 方案与两轮独立终审、小考五个实验的报告、标注说明、叠图定稿说明、康奈尔笔记模板 |
| `prompts/`、`scripts/` | 提示词与全部脚本：抽样、逐帧层调度、本机预处理、指代盲标、按句拼接、切块、校验渲染、叠图处理、出图 |

各家接口的钥匙不在仓库里；脚本里的路径按我们本机的目录写，复现时请改成自己的。许可见[九、协议](#九协议)。

---

## 六、界面是一份 Demo

界面代码在 `app/` 与 `components/`。仓库里的界面是**一套最小可运行示例**，作用是把排盘引擎跑起来、把盘画出来，方便你在它基础上做自己的产品。**线上商业版的界面不在开源范围内**，两者差距很大：

| 页面 / 组件 | 本仓库（Demo） | 线上商业版 |
|------|------|------|
| 排盘页 `app/chart/page.tsx` | 75 行 | 1227 行 |
| 解读面板 `InsightPanel` | 467 行 | 5088 行 |
| 命盘方格 `ChartBoard` | 285 行 | 1334 行 |
| 宫位格 `PalaceCell` | 201 行 | 1192 行 |
| 合盘页 `app/heming/page.tsx` | 368 行 | 1937 行 |

**Demo 能跑通的**：出生信息表单、命盘方格与宫位详情、本命 / 大限 / 流年切换、古籍阅读器（全文搜索）、命理百科（14 主星 × 12 宫位）、亮暗主题、移动端适配。

**Demo 里没有的**：线上重做过的交互界面、AI 流式解读、合盘图谱、分享卡片，以及**断语内容本身**（`db-analysis.ts` 是占位实现）。也就是说，Demo 画得出盘，但给不出线上那套解读。

---

## 七、开源边界：什么不在里面

| | 内容 |
|---|---|
| ✅ **开源** | 排盘引擎（`lib/ziwei/`）、古籍公版原文（`lib/classics/`）、SEO 知识图谱（`lib/seo/`）、Demo 界面、51.8 万样本数据集 v3.0、13 维解读数据集 v4.0、百年本命 13 维解读数据集 v5.0（1950–2050）、两百年过渡版 v6.0（`v6.0-all-humanity`）、最终版全量开源数据集（`final-edition`，4713 BC–2099 AD，518,400 满格闭环盘 / 8.96 亿段 13 维 v3.2 解读 + 全球真太阳时 + 阳宅 64 卦矩阵）、160 万帧逐帧精读的方法 / 脚本 / 提示词与 17 集公开摘要（`research/nishi-video-reading/`）、三家独立学习笔记（`research/nishi-video-reading-sanjia/`）、三家合并最终版（文字版、数据 JSON、示意图、待解的疑问，`research/nishi-video-reading-final/`） |
| ❌ **不开源** | 断语库（`lib/ziwei/db-analysis.ts` 是占位，线上是上万行的 13 主题断语）、AI 解读 prompt、后端 API（`/api/interpret` 等）、用户系统（登录 / 会员 / 支付）、服务端安全（签名、防刷、水印）、部署配置、160 万帧精读用到的视频画面 / 帧图片（康奈尔笔记全文 2026-11-20 起已公开）。另：第一章的介绍截图（`docs/final-showcase/`）里有几张打过码的课堂画面，只作介绍，不授权 |

如果你需要 AI 解读能力，可以参考 `lib/ziwei/patterns.ts` 和 `heming-knowledge.ts` 里的知识库，结合任意 LLM 自行构建 prompt。

---

## 八、维护节奏与贡献

这个仓库是**排盘引擎 + 数据集的开放快照**，不是一个全职维护的开源产品，说清楚免得大家猜：

- **引擎同步**：随线上发版同步 `lib/ziwei/` 的引擎层并打 tag；断语库、AI 解读、商业站前端不在同步范围内。
- **Issue**：会看，但回复可能不及时；带复现步骤或具体盘例（年月日时 + 性别 + 哪一条不对）的问题优先处理。
- **PR**：欢迎，尤其是回归测试、口径修正、文档。动到排盘口径的改动请附上依据（古籍原文或可核对的对照）。

---

## 九、协议

本仓库分五部分授权。除倪师原话目录**不许商用**外，其余都是宽松协议，**商用没有限制**（第一章的介绍截图只作介绍、不授权，见表下说明）：

| 内容 | 协议 | 简单说 |
|------|------|--------|
| **代码**（`lib/`、`app/`、`components/`） | [MIT License](./LICENSE) | 拿去随便用，保留 LICENSE 文件即可 |
| **数据**（Releases 中的 51.8 万样本数据集 v3.0、13 维解读数据集 v4.0、百年本命数据集 v5.0、全人类全生命周期数据集 v6.0） | [CC BY 4.0](./DATASET-LICENSE) · 要求 attribution | 科研 / AI 训练 / 商用皆可，**注明数据来源 Ouranic 即可** |
| **古籍原文**（骨髓赋、紫微斗数全集 / 全书等） | Public Domain | 古书都是公有领域，不存在版权 |
| **倪师原话**（[`docs/tianji-ziwei/`](./docs/tianji-ziwei/)） | [CC BY-NC-SA 4.0](./docs/tianji-ziwei/LICENSE.md) | 可以引用、转载，注明出处；**不许商用**，改编后用同样协议 |
| **研究目录**（[`research/nishi-video-reading/`](./research/nishi-video-reading/) 160 万帧逐帧精读、[`-sanjia/`](./research/nishi-video-reading-sanjia/) 三家独立学习笔记、[`-final/`](./research/nishi-video-reading-final/) 三家合并最终版） | 代码 [MIT](./research/nishi-video-reading/LICENSE)；文档 CC BY 4.0（沿用原仓库） | 代码拿去随便用；文档转载注明出处；**其中引用的倪师原话短句不在授权内** |

**研究目录里的倪师原话**：公开摘要和文档里引用的倪师原话短句不在上表 MIT / CC BY 4.0 的授权范围内，著作权归原权利人，只作学习引用；要把这些原话单独成批使用，按第五章倪师原话的 [CC BY-NC-SA 4.0](./docs/tianji-ziwei/LICENSE.md) 处理。

**介绍截图**：`docs/final-showcase/` 的五张界面截图只作介绍。截图里的课堂画面和字幕（倪师原话）著作权归原权利人，不在上表 MIT / CC BY 4.0 的授权范围内。

**一句话**：代码和数据拿去用，商用也行，把来源链接带上就行；倪师原话只限非商业的学习研究（数据集解读、研究目录里引用的倪师原话同样不在授权范围内）；介绍截图只作介绍，不授权。

---

## 十、关于与联系

### 项目理念

见本页开头。想自己搭？代码都在这里，拿去用。嫌麻烦？来 [ouranic.cn](https://ouranic.cn/?from=gh-readme) 直接用。

### 技术栈

- **框架**：Next.js 16（App Router）
- **语言**：TypeScript
- **样式**：Tailwind CSS + CSS Variables 设计系统
- **排盘**：基于 [iztro](https://github.com/SylarLong/iztro) + lunar-javascript
- **动画**：Framer Motion

### 联系

- 线上平台：[ouranic.cn](https://ouranic.cn/?from=gh-readme)（已完成 ICP 备案：京ICP备2026069066号-1）
- 提问题、提修复：见 [CONTRIBUTING.md](./CONTRIBUTING.md)；使用交流请到 [讨论区](https://github.com/Renhuai123/ziwei-doushu/discussions)
- 💕 发财的小手点一下：小红书 / 抖音 / 闲鱼 / X 关注 **王多鱼AI**，第一时间看上线 + 解锁更多紫微干货～
