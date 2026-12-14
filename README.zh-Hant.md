<div align="center">

# 紫微斗數 · 開源排盤引擎

### 算法是公開的傳統智慧，不應該被鎖在圍牆裡

[![CI](https://github.com/Renhuai123/ziwei-doushu/actions/workflows/ci.yml/badge.svg)](https://github.com/Renhuai123/ziwei-doushu/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/code-MIT-blue.svg)](./LICENSE)
[![Dataset: CC BY 4.0](https://img.shields.io/badge/dataset-CC%20BY%204.0-green.svg)](./DATASET-LICENSE)

[简体中文](./README.md) · **繁體中文** · [English](./README.en.md) · [日本語](./README.ja.md)

</div>

> 本頁由[簡體中文版](./README.md)按 ouranic.cn 繁體模式同一套規則轉換而成；內容如有出入，以簡體中文版為準。

**一、項目理念**：紫微斗數是中國傳統命理學的瑰寶，倪海廈老師在《天紀》中系統梳理了正宗的紫微斗數體系。我們希望通過技術手段讓更多人接觸和學習這門學問。

開源排盤算法和知識庫，是因為我們相信：**算法是公開的傳統智慧，不應該被鎖在圍牆裡**。真正的價值在於解讀的深度、用戶體驗的打磨、以及持續運營的積累。

**二、項目信息**：基於<strong>倪海廈《天紀》</strong>教學體系的紫微斗數排盤系統，包含完整排盤算法、四化系統、格局知識庫、古籍原文數據，以及完整開源的紫微斗數解讀數據集：最新 **`final-edition` 最終版——覆蓋公元前 4713 年至公元 2099 年共 6,812 年（2,488,070 個真實日曆日）映射至全閉環 518,400 張唯一命盤，含 896,313,600 段（8.96 億段）完整 13 維 v3.2 解讀（本命 + 全 12 步大限 + 1–120 歲逐年大限×流年）+ 6,220,800 條（622 萬條）流月/流日/流時 12 宮移宮引動表 + 全球 35,050 地真太陽時與《天紀》64 卦陽宅真值矩陣，未壓縮 2.362 TB / 壓縮後 38.58 GB**（2026-12-15 發佈）；並保留輕量快速入門版 **`v5.0-1950-2050`**（純本命 885,360 張盤，壓縮僅 332 MB）。

| 數據集 | 命盤 | 解讀規模 | 大小（原始 / 壓縮） | 覆蓋年份 | 定位與內容口徑 |
|---|---|---|---|---|---|
| `final-edition` 最終版（2026-12-15） | **518,400**（100% 全閉環唯一盤） | **896,313,600 段**（8.96 億段 13 維）+ **6,220,800 條**流月/流日/流時移宮表 | **2.362 TB** / **38.58 GB**（`61.3×`，66 個資產） | **4713 BC – 2099 AD**（6,812 年 · 2,488,070 日） | **本命 + 全 12 步大限 + 1–120 歲逐年大限×流年 × 13 維 + 移宮表 + 全球 35,050 地真太陽時 + 陽宅 64 卦矩陣 + 離線查詢腳本 · v3.2** |
| `v6.0-all-humanity` 全人類全生命週期數據集（2026-12-13） | 516,984（兩百年閉環盤） | 678,799,992 段（6.79 億段 13 維）+ 6,203,808 條流月/流日/流時移宮表 | 1.790 TB / 30.16 GB（`59.3×`，63 個資產） | 1900–2099（200 年 · 73,049 個真實公曆日） | 過渡版 · 本命 + 全大限 + 1–90 歲大限×流年 × 13 維 + 移宮表 · v3.1 + 395 組四化融合 |
| `v5.0-1950-2050` 百年本命數據集（2026-12-12 · 輕量快速入門） | 885,360 | 11,509,680 段（純本命 13 維） | 68.5 GB / **332 MB**（`206×`） | 1950–2050（101 年真實日期） | 輕量快速入門 · 純本命 13 維 · 《斗數全書》默認亮度 · v3.1 口語 + 395 組四化融合 + 重點標粗 |
| `v4.0` 解讀數據集（2026-10-15） | 674,976 | 8,774,688 段 | 56.6 GB / 161 MB | 1950–2026（77 年真實日期） | 舊默認現代修正 v2 · 逐句校勘版 |
| `v3.0` 樣本數據集 | 518,400 | 6,739,200 段 | 33.1 GB / 5.5 GB | 1924–1983 | v3 樣本版 |

<sub>`final-edition` 原始未壓縮 JSONL 共 `2,362,348,330,494` 字節（2.362 TB），採用 `zstd -12 --long=27` 壓縮為 38.58 GB（60 個甲子分片 + 6,812 年曆法索引 + 全球真太陽時包 + 陽宅 64 卦矩陣 + `query-offline.mjs` + `MANIFEST.json` + `SHA256SUMS.txt`，共 66 個資產；解壓需加 `zstd -dc --long=27`）。如只需輕量化本命語料快速上手，推薦先下載僅 332 MB 的 `v5.0-1950-2050`。均按 CC BY 4.0 開源（註明出處 Ouranic 即可商用/科研/訓練 AI）。</sub>

在線體驗：[ouranic.cn](https://ouranic.cn/?from=gh-readme-hant) · 國際站：[ouranic.ai](https://ouranic.ai/?from=gh-readme-hant)，排盤、AI 解讀、命盤歷史全部開放。

> **注：關於六親判斷**
>
> 紫微斗數在六親（父母、兄弟、子女等）判斷上存在一定侷限。倪師在《天紀》中指出：“斗數批六親本來就比較差一點。”（[2上 · 00:25:27](https://www.bilibili.com/video/BV1KJsLekEfA?p=3&t=1527)）在傳統術數中，鐵板神數在核對六親方面有其獨特優勢（[2上 · 00:03:15](https://www.bilibili.com/video/BV1KJsLekEfA?p=3&t=195)）；倪師仍以紫微斗數為核心，是因為它能結合地理、環境與人事進行綜合判斷，形成“上知天文、下知地理、中知人事”的完整體系（[2上 · 00:25:43](https://www.bilibili.com/video/BV1KJsLekEfA?p=3&t=1543)）。因此，與六親相關的分析僅供參考；[ouranic.cn](https://ouranic.cn/?from=gh-readme-hant) 上父母、兄弟、子女三個維度也附有同樣的說明。

---

## 目錄

| | 章節 | 一句話 |
|---|------|--------|
| 一 | [本輪更新（12-15）](#一本輪更新2026-12-15) | 發佈 `final-edition` 最終版全量開源數據集（4713 BC–2099 AD、518,400 滿格閉環盤、8.96 億段 13 維 v3.2 解讀 + 622 萬條移宮表 + 全球真太陽時 + 陽宅 64 卦矩陣，2.362 TB / 38.58 GB） |
| | [上一輪更新（12-13）](#上一輪更新2026-12-13) | 發佈 `v6.0-all-humanity` 兩百年全生命週期過渡版（1900–2099、516,984 盤、6.79 億段、1.790 TB / 30.16 GB） |
| | [更早更新（12-12）](#上一輪更新2026-12-12) | 發佈 `v5.0-1950-2050` 百年本命輕量版（88.5 萬盤 × 13 維 = 1,151 萬段、68.5 GB 解壓 / 332 MB 壓縮） |
| | [更早更新（12-06）](#上一輪更新2026-12-06) | 三家合併最終版完工，17 集、613 個區塊、26,337 條說法；74 條待解的疑問歡迎回報 |
| | [更早更新（12-01）](#上一輪更新2026-12-01-三家-ai-獨立學習筆記) | 三家 AI 獨立學習筆記，51 份康奈爾筆記、3,121 張自繪示意圖、80 個並排案例。更早見[11-21 圖文筆記](#更早的更新2026-11-21)和[11-13 逐幀精讀](#更早一輪2026-11-13) |
| 二·新 | [最終版數據集 final-edition & 輕量版 v5.0](#二新最終版開源數據集-final-edition2026-12-15) | `final-edition`（2.362 TB / 8.96 億段，60 甲子分片 + 離線腳本）與輕量快速入門版 `v5.0-1950-2050`（332 MB，附 v6.0 / v4.0 歸檔） |
| 二 | [51.8 萬命盤樣本數據集](#二518-萬命盤樣本數據集) | 規格、下載、用途、許可 |
| 三 | [快速開始](#三快速開始) | 克隆到跑起來 |
| 四 | [排盤引擎](#四排盤引擎) | 能做到什麼、文件怎麼分、古籍數據 |
| 五 | [倪師《天紀·紫微斗數》原話](#五倪師天紀紫微斗數原話) | 14 講 + 2 段補充、1848 條，一圖看全，每條可回放 |
| 五·新 | [160 萬幀逐幀精讀](#五新160-萬幀逐幀精讀2026-11-13) | 17 集 1,604,675 幀怎麼讀、成績與片源上限、公開摘要、研究目錄導覽 |
| 六 | [界面是一份 Demo](#六界面是一份-demo) | 不是線上那套，差距寫明 |
| 七 | [開源邊界](#七開源邊界什麼不在裡面) | 什麼開源、什麼不開源 |
| 八 | [維護節奏與貢獻](#八維護節奏與貢獻) | 同步節奏、issue / PR 口徑 |
| 九 | [協議](#九協議) | 代碼 MIT / 數據 CC BY 4.0 / 古籍公版 / 倪師原話非商用 / 研究目錄代碼 MIT、文檔 CC BY 4.0 |
| 十 | [關於與聯繫](#十關於與聯繫) | 項目理念、技術棧、聯繫方式 |

---

## 一、本輪更新（2026-12-15）

**發佈紫微斗數全量開源數據集 · 最終版 [`final-edition`](https://github.com/Renhuai123/ziwei-doushu/releases/tag/final-edition)** —— 基於生產級 **v3.2** 排盤與解讀引擎純 CPU 確定性重算，完整閉環紫微斗數理論空間全部 **518,400 張唯一命盤**（`60 甲子 × 12 有效農曆月 × 30 日 × 12 時辰 × 男女`，含罕見 30 日與閏月 30 日零遺漏），隨附覆蓋公元前 4713 年至公元 2099 年全部 **6,812 年（2,488,070 個真實日曆日）** 的索引、全球 **241 國/地區 35,050 地**真太陽時預計算包、《天紀》**64 卦陽宅真值矩陣**與零依賴離線查詢腳本 `query-offline.mjs`。全庫共 **896,313,600 段（8.96 億段）完整 13 維解讀** + **6,220,800 條（622 萬條）流月/流日/流時 12 宮移宮引動表**，原始未壓縮 JSONL 總量 **2.362 TB**（`2,362,348,330,494` 字節），經 `zstd -12 --long=27` 壓縮為 **38.58 GB**（`61.3×` 壓縮比，共 **66 個資產**，全量 0 錯誤並通過 SHA-256 校驗）。下載見 [Release final-edition](https://github.com/Renhuai123/ziwei-doushu/releases/tag/final-edition)，完整規格與離線查詢命令見[第二·新章](#二新最終版開源數據集-final-edition2026-12-15)。

- **100% 滿格閉環 + 1–120 歲完整生命週期**：本命 13 維（`6,739,200` 段）+ 全部 **12 步大限** × 13 維（`80,870,400` 段）+ **1–120 歲逐年**真實「大限 × 小限流年」疊加態 × 13 維（`808,704,000` 段，附太歲流年地支/落宮/天干/年干四化元數據）+ 12 宮流月/流日/流時移宮表（`6,220,800` 條）。
- **v3.2 引擎核心修正全量落盤**：化忌最高優先不被同宮吉星壓掉、補齊文昌/文曲輔星化忌與日月廟忌、空宮借對宮化忌正沖「半空折翅」核註、大限/流年徹底消除「整格判檔：有得有失」。
- **6,812 年日曆索引 + 全球真太陽時 + 陽宅 64 卦 + 一行離線查盤**：下載對應甲子分片與前置索引包後，直接運行 `node query-offline.mjs --date 1985-07-04 --time 20:10 --gender male --city 上海 --dir .` 即可完全離線查詢。

### 上一輪更新（2026-12-13）

**發佈全人類全生命週期開源解讀數據集 [`v6.0-all-humanity`](https://github.com/Renhuai123/ziwei-doushu/releases/tag/v6.0-all-humanity)** —— 覆蓋公曆 **1900–2099 兩百年（73,049 個真實公曆日）** 全人類所有出生組合所映射出的 **516,984 張閉環唯一命盤**，共計 **678,799,992 段（6.79 億段）完整 13 維解讀** + **6,203,808 條（620 萬條）流月/流日/流時 12 宮移宮引動表**，原始未壓縮 JSONL 總量 **1.790 TB**（`1,790,243,888,169` 字節），經 `zstd -12 --long=27` 壓縮為 **30.16 GB**（`59.3×` 壓縮比，共 **63 個資產**，全部通過完整性與 SHA-256 校驗）。下載見 [Release v6.0-all-humanity](https://github.com/Renhuai123/ziwei-doushu/releases/tag/v6.0-all-humanity)，完整規格與流式解壓命令見[第二·新章](#二新全人類全生命週期數據集-v602026-12-13)。

- **兩百年全人類閉環去重（1900–2099，73,049 個真實公曆日）**：隨附 `solar-to-universal-1900-2099.jsonl.zst`（384.5 KB）將兩百年內任意真實公曆日期與時辰、性別映射到 **516,984 張**閉環唯一命盤，按 60 甲子分為 60 片（`jiazi-00-jiazi.jsonl.zst` … `jiazi-59-guihai.jsonl.zst`），並附 `MANIFEST.json` 與 `SHA256SUMS.txt`（共 63 個資產）。
- **6.79 億段全生命週期 13 維解讀 + 620 萬條流月/流日/流時移宮表**：本命 13 維 **6,720,792 段** + 全大限步 13 維 **67,207,920 段** + 1–90 歲逐年真實「大限 × 流年」13 維 **604,871,280 段**，另含 **6,203,808 條**流月/流日/流時 12 宮移宮引動表。
- **開放許可（CC BY 4.0）**：科研、AI 訓練、開源與商業項目均可免費使用，按協議署名 **Ouranic**（[ouranic.cn](https://ouranic.cn) / [ouranic.ai](https://ouranic.ai)）即可；解壓時需加 `--long=27`（如 `zstd -dc --long=27`）。如只需輕量化純本命語料快速上手，可直接使用下方僅 332 MB 的 [`v5.0-1950-2050`](https://github.com/Renhuai123/ziwei-doushu/releases/tag/v5.0-1950-2050)。

### 上一輪更新（2026-12-12）

**發佈百年 13 維開源解讀數據集 v5.0（輕量本命快速入門版）** —— 覆蓋公曆 **1950–2050 共 101 年**每一個真實日期 × 12 時辰 × 男女，共 **885,360 張命盤 × 13 維 = 11,509,680 段本命解讀**，正文約 **251 億字**，解壓後 **68.52 GB**，壓縮後總包僅 **332.2 MB**（206 倍壓縮）。下載見 [Release v5.0-1950-2050](https://github.com/Renhuai123/ziwei-doushu/releases/tag/v5.0-1950-2050)，完整規格見[第二·新章](#輕量快速入門版百年本命-13-維解讀數據集-v502026-12-12)。相比 v4.0，v5.0 同步了 2026-12-12 線上版全部本命升級（內容版本 `fc5585a1e513`）：《斗數全書》默認亮度口徑、本命 13 維 v3.1 口語精校 + 395 組本宮四化融合與本盤核註、重點標粗（`**...**`），並完全無年代綁定。

### 上一輪更新（2026-12-06）

**三家合併最終版**收錄了倪海廈《天紀》紫微斗數 17 集的學習筆記，共 **613 個區塊、26,337 條說法**。我們把 GPT-6.2 Astra、Kimi K3.1 Pro、DeepSeek V4.1 Flash 寫到的同一件事排在一起，逐條對照字幕或課堂畫面，標明最後採用誰的寫法、對這條課堂紀錄有多大把握。三家都沒寫對的，就用重新核對後的寫法。

- **定檔**　確定 26,263 條，可能 29 條，無法確定 45 條。
- **採用**　Astra 18,388 條，Kimi 3,867 條，DeepSeek 1,422 條，重新核對 2,660 條。

補看和最後的收尾把關已在 2026-12-06 做完；2026-12-14 又請 GPT-6.3 Astra 直接看原錄影（連續畫面和原聲），把當時拿不準的 196 條逐條複核，定下其中 122 條，寫進了最終版。[統計數字](./research/nishi-video-reading-final/数据/统计.json)以[最終版目錄首頁](./research/nishi-video-reading-final/)為準。仍拿不準的 74 條，每一條拿不準的地方、有過的幾種讀法和可以怎麼幫，都列在[待解的疑問](./research/nishi-video-reading-final/待解的疑问.md)（[附紅框課堂畫面的網頁版](https://renhuai123.github.io/nishi-ziwei-biji/daijie/)）。看得清、聽得出的朋友，歡迎點每條後面的「回報」告訴我們。

每集有一份可以直接閱讀的筆記和一份結構化資料（JSON），內容為簡體中文。最終版不含影片截圖。想看三家原來各自怎麼寫，可以讀[上一輪的三家獨立學習筆記](./research/nishi-video-reading-sanjia/)。

<!-- 进度图：由 进度图.py 生成，勿手改 -->
<p align="center">
<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/"><picture>
<source media="(prefers-color-scheme: dark)" srcset="./docs/final-progress/progress-zh-Hant-dark.svg">
<img src="./docs/final-progress/progress-zh-Hant-light.svg" width="900" alt="17 集各步的完成情況：每集的塊數，① 找不同、③ Kimi 盲看、③ DeepSeek 盲看、④ 比對、⑤ 裁定、⑥ 敲定各做完多少塊，第 ⑤⑥ 步由誰做，全集總結是否已敲定">
</picture></a>
</p>
<p align="center"><sub>點表格進入網站上的最終版目錄</sub></p>
<p align="center"><sub>
<b>網頁版</b>&nbsp;&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P01.html">P01</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P03.html">P03</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P05.html">P05</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P07.html">P07</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P09.html">P09</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P11.html">P11</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P13.html">P13</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P15.html">P15</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P17.html">P17</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P19.html">P19</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P21.html">P21</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P23.html">P23</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P25.html">P25</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P27.html">P27</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P29.html">P29</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P37.html">P37</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P48.html">P48</a><br>
<b>文字版</b>&nbsp;&nbsp;<a href="./research/nishi-video-reading-final/最终版/P01.md">P01</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/最终版/P03.md">P03</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/最终版/P05.md">P05</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/最终版/P07.md">P07</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/最终版/P09.md">P09</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/最终版/P11.md">P11</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/最终版/P13.md">P13</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/最终版/P15.md">P15</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/最终版/P17.md">P17</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/最终版/P19.md">P19</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/最终版/P21.md">P21</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/最终版/P23.md">P23</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/最终版/P25.md">P25</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/最终版/P27.md">P27</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/最终版/P29.md">P29</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/最终版/P37.md">P37</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/最终版/P48.md">P48</a><br>
<b>資料</b>&nbsp;&nbsp;<a href="./research/nishi-video-reading-final/数据/P01.json">P01</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/数据/P03.json">P03</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/数据/P05.json">P05</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/数据/P07.json">P07</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/数据/P09.json">P09</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/数据/P11.json">P11</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/数据/P13.json">P13</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/数据/P15.json">P15</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/数据/P17.json">P17</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/数据/P19.json">P19</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/数据/P21.json">P21</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/数据/P23.json">P23</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/数据/P25.json">P25</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/数据/P27.json">P27</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/数据/P29.json">P29</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/数据/P37.json">P37</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/数据/P48.json">P48</a>
</sub></p>
<!-- /进度图 -->

### 上一輪更新（2026-12-01）· 三家 AI 獨立學習筆記

本輪請三家 AI——GPT-6.2 Astra、Kimi K3.1 Pro、DeepSeek V4.1 Flash——**各自獨立**把倪師《天紀》紫微 17 集學了一遍：23,282 句字幕每句配一幀畫面，切成 613 塊，一塊一塊寫康奈爾筆記，三家互相看不到對方寫的。三家 × 17 集 **51 份康奈爾筆記**、三家自己用程式碼畫的 **3,121 張示意圖**、17 集**三家並排對照**，全部放在 [`research/nishi-video-reading-sanjia/`](./research/nishi-video-reading-sanjia/README.md)（內容為簡體）。下面是 **80 個案例**：同一段課，三家各畫一張，並排看三家理解得一樣不一樣。

這是合併出最終版之前的**三份原始筆記**。合併時遇到分歧，就回到課堂畫面核對。逐條採用的寫法見[三家合併最終版](./research/nishi-video-reading-final/)。上一版逐幀精讀見[11 月 21 日更新](#更早的更新2026-11-21)。帶課堂畫面（已打碼）的網頁版：[renhuai123.github.io/nishi-ziwei-biji](https://renhuai123.github.io/nishi-ziwei-biji/)。

<div align="center">

<table>
<tr><th>案例</th><th>GPT-6.2 Astra</th><th>Kimi K3.1 Pro</th><th>DeepSeek V4.1 Flash</th></tr>
<tr><td valign="top"><b>三方四正</b><br><sub>P03 · 20:27–22:43</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Astra/%E5%9D%9714-1.svg" width="160" alt="P03 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Kimi/%E5%9D%9714-1.svg" width="160" alt="P03 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-DeepSeek/%E5%9D%9714-1.svg" width="160" alt="P03 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>天柱紋主科</b><br><sub>P05 · 02:58–04:41</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P05-Astra/%E5%9D%9703-1.svg" width="160" alt="P05 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P05-Kimi/%E5%9D%9703-1.svg" width="160" alt="P05 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P05-DeepSeek/%E5%9D%9703-1.svg" width="160" alt="P05 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>日月夾財</b><br><sub>P07 · 17:19–19:21</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-12.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P07-Astra/%E5%9D%9712-1.svg" width="160" alt="P07 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-12.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P07-Kimi/%E5%9D%9712-1.svg" width="160" alt="P07 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-12.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P07-DeepSeek/%E5%9D%9712-1.svg" width="160" alt="P07 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>面相十二宮</b><br><sub>P09 · 29:46–31:23</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Astra/%E5%9D%9723-2.svg" width="160" alt="P09 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Kimi/%E5%9D%9723-2.svg" width="160" alt="P09 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-DeepSeek/%E5%9D%9723-1.svg" width="160" alt="P09 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>客廳主生離</b><br><sub>P11 · 20:24–21:50</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-Astra/%E5%9D%9714-1.svg" width="160" alt="P11 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-Kimi/%E5%9D%9714-1.svg" width="160" alt="P11 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-DeepSeek/%E5%9D%9714-1.svg" width="160" alt="P11 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>巨日會命</b><br><sub>P15 · 01:53–03:21</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-02.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Astra/%E5%9D%9702-2.svg" width="160" alt="P15 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-02.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Kimi/%E5%9D%9702-1.svg" width="160" alt="P15 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-02.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-DeepSeek/%E5%9D%9702-1.svg" width="160" alt="P15 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>中庭短喪偶相</b><br><sub>P17 · 32:58–35:13</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-24.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-Astra/%E5%9D%9724-1.svg" width="160" alt="P17 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-24.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-Kimi/%E5%9D%9724-1.svg" width="160" alt="P17 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-24.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-DeepSeek/%E5%9D%9724-1.svg" width="160" alt="P17 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>龍捲風三戶例</b><br><sub>P19 · 18:41–20:24</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-13.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-Astra/%E5%9D%9713-1.svg" width="160" alt="P19 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-13.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-Kimi/%E5%9D%9713-1.svg" width="160" alt="P19 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-13.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-DeepSeek/%E5%9D%9713-2.svg" width="160" alt="P19 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>首限定本地</b><br><sub>P21 · 07:19–08:38</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-06.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-Astra/%E5%9D%9706-1.svg" width="160" alt="P21 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-06.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-Kimi/%E5%9D%9706-1.svg" width="160" alt="P21 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-06.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-DeepSeek/%E5%9D%9706-1.svg" width="160" alt="P21 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>六壬掐指法</b><br><sub>P25 · 19:00–21:03</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-Astra/%E5%9D%9715-1.svg" width="160" alt="P25 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-Kimi/%E5%9D%9715-1.svg" width="160" alt="P25 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-DeepSeek/%E5%9D%9715-1.svg" width="160" alt="P25 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>三十五歲因三十六歲果</b><br><sub>P29 · 08:19–09:45</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-07.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-Astra/%E5%9D%9707-1.svg" width="160" alt="P29 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-07.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-Kimi/%E5%9D%9707-1.svg" width="160" alt="P29 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-07.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-DeepSeek/%E5%9D%9707-1.svg" width="160" alt="P29 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>人臉六神方位</b><br><sub>P37 · 00:00–02:06</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-01.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-Astra/%E5%9D%9701-1.svg" width="160" alt="P37 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-01.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-Kimi/%E5%9D%9701-1.svg" width="160" alt="P37 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-01.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-DeepSeek/%E5%9D%9701-1.svg" width="160" alt="P37 DeepSeek"></a></td></tr>
</table>

<details>
<summary><b>展開看另外 68 個案例</b>（共 80 個）</summary>

<table>
<tr><th>案例</th><th>GPT-6.2 Astra</th><th>Kimi K3.1 Pro</th><th>DeepSeek V4.1 Flash</th></tr>
<tr><td valign="top"><b>烏龜圖勝過文字</b><br><sub>P01 · 07:03–07:51</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-08.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Astra/%E5%9D%9708-1.svg" width="150" alt="P01 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-08.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Kimi/%E5%9D%9708-1.svg" width="150" alt="P01 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-08.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-DeepSeek/%E5%9D%9708-1.svg" width="150" alt="P01 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>同名同筆畫驗姓名學</b><br><sub>P01 · 09:40–10:33</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-11.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Astra/%E5%9D%9711-1.svg" width="150" alt="P01 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-11.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Kimi/%E5%9D%9711-1.svg" width="150" alt="P01 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-11.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-DeepSeek/%E5%9D%9711-1.svg" width="150" alt="P01 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>盜亦有道</b><br><sub>P01 · 12:14–13:30</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Astra/%E5%9D%9714-1.svg" width="150" alt="P01 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Kimi/%E5%9D%9714-1.svg" width="150" alt="P01 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-DeepSeek/%E5%9D%9714-1.svg" width="150" alt="P01 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>陳平受薦遇讒言</b><br><sub>P01 · 22:00–23:01</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Astra/%E5%9D%9723-1.svg" width="150" alt="P01 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Kimi/%E5%9D%9723-1.svg" width="150" alt="P01 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-DeepSeek/%E5%9D%9723-1.svg" width="150" alt="P01 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>算命歸天文</b><br><sub>P01 · 30:48–31:56</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-33.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Astra/%E5%9D%9733-1.svg" width="150" alt="P01 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-33.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Kimi/%E5%9D%9733-1.svg" width="150" alt="P01 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-33.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-DeepSeek/%E5%9D%9733-1.svg" width="150" alt="P01 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>買魚缸與形神</b><br><sub>P01 · 31:56–32:39</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-34.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Astra/%E5%9D%9734-1.svg" width="150" alt="P01 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-34.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Kimi/%E5%9D%9734-1.svg" width="150" alt="P01 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-34.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-DeepSeek/%E5%9D%9734-1.svg" width="150" alt="P01 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>命宮兼看三宮</b><br><sub>P03 · 12:52–14:25</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Astra/%E5%9D%9709-1.svg" width="150" alt="P03 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Kimi/%E5%9D%9709-1.svg" width="150" alt="P03 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-DeepSeek/%E5%9D%9709-1.svg" width="150" alt="P03 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>兄弟宮化忌看眉相</b><br><sub>P03 · 26:13–28:06</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Astra/%E5%9D%9717-2.svg" width="150" alt="P03 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Kimi/%E5%9D%9717-1.svg" width="150" alt="P03 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-DeepSeek/%E5%9D%9717-2.svg" width="150" alt="P03 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>辰宮化忌取胃</b><br><sub>P03 · 50:12–51:58</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-32.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Astra/%E5%9D%9732-2.svg" width="150" alt="P03 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-32.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Kimi/%E5%9D%9732-1.svg" width="150" alt="P03 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-32.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-DeepSeek/%E5%9D%9732-2.svg" width="150" alt="P03 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>言語眼相辨小人</b><br><sub>P03 · 62:30–64:31</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-39.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Astra/%E5%9D%9739-1.svg" width="150" alt="P03 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-39.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Kimi/%E5%9D%9739-1.svg" width="150" alt="P03 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-39.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-DeepSeek/%E5%9D%9739-1.svg" width="150" alt="P03 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>田宅看祖業與置產</b><br><sub>P03 · 66:18–67:59</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-41.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Astra/%E5%9D%9741-1.svg" width="150" alt="P03 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-41.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Kimi/%E5%9D%9741-1.svg" width="150" alt="P03 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-41.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-DeepSeek/%E5%9D%9741-2.svg" width="150" alt="P03 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>獅鼻與懸膽鼻</b><br><sub>P05 · 11:12–12:53</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-08.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P05-Astra/%E5%9D%9708-1.svg" width="150" alt="P05 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-08.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P05-Kimi/%E5%9D%9708-2.svg" width="150" alt="P05 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-08.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P05-DeepSeek/%E5%9D%9708-2.svg" width="150" alt="P05 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>紫微孤帝</b><br><sub>P05 · 29:08–30:37</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-19.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P05-Astra/%E5%9D%9719-1.svg" width="150" alt="P05 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-19.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P05-Kimi/%E5%9D%9719-1.svg" width="150" alt="P05 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-19.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P05-DeepSeek/%E5%9D%9719-1.svg" width="150" alt="P05 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>命好不如限好</b><br><sub>P05 · 32:08–33:49</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-21.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P05-Astra/%E5%9D%9721-1.svg" width="150" alt="P05 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-21.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P05-Kimi/%E5%9D%9721-2.svg" width="150" alt="P05 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-21.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P05-DeepSeek/%E5%9D%9721-1.svg" width="150" alt="P05 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>左眉上紋</b><br><sub>P07 · 12:24–14:04</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P07-Astra/%E5%9D%9709-1.svg" width="150" alt="P07 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P07-Kimi/%E5%9D%9709-1.svg" width="150" alt="P07 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P07-DeepSeek/%E5%9D%9709-1.svg" width="150" alt="P07 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>文昌遇化忌</b><br><sub>P07 · 22:05–23:32</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P07-Astra/%E5%9D%9715-1.svg" width="150" alt="P07 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P07-Kimi/%E5%9D%9715-1.svg" width="150" alt="P07 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P07-DeepSeek/%E5%9D%9715-1.svg" width="150" alt="P07 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>水二局起大限</b><br><sub>P07 · 36:41–37:50</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-24.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P07-Astra/%E5%9D%9724-1.svg" width="150" alt="P07 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-24.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P07-Kimi/%E5%9D%9724-1.svg" width="150" alt="P07 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-24.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P07-DeepSeek/%E5%9D%9724-1.svg" width="150" alt="P07 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>紫微在子貪狼入命</b><br><sub>P09 · 01:19–03:00</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-02.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Astra/%E5%9D%9702-1.svg" width="150" alt="P09 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-02.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Kimi/%E5%9D%9702-1.svg" width="150" alt="P09 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-02.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-DeepSeek/%E5%9D%9702-1.svg" width="150" alt="P09 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>日月反背剋父母</b><br><sub>P09 · 21:01–22:20</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-16.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Astra/%E5%9D%9716-1.svg" width="150" alt="P09 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-16.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Kimi/%E5%9D%9716-1.svg" width="150" alt="P09 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-16.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-DeepSeek/%E5%9D%9716-1.svg" width="150" alt="P09 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>子女宮空斷無子</b><br><sub>P09 · 28:29–29:45</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-22.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Astra/%E5%9D%9722-1.svg" width="150" alt="P09 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-22.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Kimi/%E5%9D%9722-1.svg" width="150" alt="P09 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-22.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-DeepSeek/%E5%9D%9722-1.svg" width="150" alt="P09 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>眼尾紋看夫妻</b><br><sub>P09 · 43:12–44:55</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-31.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Astra/%E5%9D%9731-1.svg" width="150" alt="P09 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-31.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Kimi/%E5%9D%9731-1.svg" width="150" alt="P09 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-31.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-DeepSeek/%E5%9D%9731-1.svg" width="150" alt="P09 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>廚房方位取象</b><br><sub>P09 · 48:09–49:22</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-34.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Astra/%E5%9D%9734-1.svg" width="150" alt="P09 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-34.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Kimi/%E5%9D%9734-1.svg" width="150" alt="P09 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-34.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-DeepSeek/%E5%9D%9734-1.svg" width="150" alt="P09 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>半空折翅</b><br><sub>P11 · 03:32–05:06</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-Astra/%E5%9D%9703-1.svg" width="150" alt="P11 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-Kimi/%E5%9D%9703-1.svg" width="150" alt="P11 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-DeepSeek/%E5%9D%9703-1.svg" width="150" alt="P11 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>憂能傷肺，思能傷脾</b><br><sub>P11 · 17:12–18:43</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-12.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-Astra/%E5%9D%9712-1.svg" width="150" alt="P11 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-12.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-Kimi/%E5%9D%9712-1.svg" width="150" alt="P11 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-12.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-DeepSeek/%E5%9D%9712-1.svg" width="150" alt="P11 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>武殺會三條批語</b><br><sub>P11 · 25:50–27:38</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-18.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-Astra/%E5%9D%9718-1.svg" width="150" alt="P11 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-18.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-Kimi/%E5%9D%9718-1.svg" width="150" alt="P11 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-18.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-DeepSeek/%E5%9D%9718-1.svg" width="150" alt="P11 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>合八字不是八字合</b><br><sub>P11 · 35:55–37:14</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-Astra/%E5%9D%9725-2.svg" width="150" alt="P11 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-Kimi/%E5%9D%9725-1.svg" width="150" alt="P11 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-DeepSeek/%E5%9D%9725-1.svg" width="150" alt="P11 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>母子合</b><br><sub>P11 · 37:14–38:31</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-26.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-Astra/%E5%9D%9726-2.svg" width="150" alt="P11 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-26.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-Kimi/%E5%9D%9726-2.svg" width="150" alt="P11 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-26.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-DeepSeek/%E5%9D%9726-1.svg" width="150" alt="P11 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>天倉地庫</b><br><sub>P13 · 01:49–03:19</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-02.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Astra/%E5%9D%9702-2.svg" width="150" alt="P13 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-02.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Kimi/%E5%9D%9702-2.svg" width="150" alt="P13 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-02.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-DeepSeek/%E5%9D%9702-2.svg" width="150" alt="P13 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>鼻如竈門</b><br><sub>P13 · 19:08–20:23</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Astra/%E5%9D%9715-1.svg" width="150" alt="P13 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Kimi/%E5%9D%9715-1.svg" width="150" alt="P13 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-DeepSeek/%E5%9D%9715-1.svg" width="150" alt="P13 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>雄宿朝元</b><br><sub>P13 · 21:26–23:23</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Astra/%E5%9D%9717-1.svg" width="150" alt="P13 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Kimi/%E5%9D%9717-1.svg" width="150" alt="P13 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-DeepSeek/%E5%9D%9717-1.svg" width="150" alt="P13 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>廉貪同陷亥宮</b><br><sub>P13 · 46:44–48:20</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-34.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Astra/%E5%9D%9734-2.svg" width="150" alt="P13 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-34.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Kimi/%E5%9D%9734-2.svg" width="150" alt="P13 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-34.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-DeepSeek/%E5%9D%9734-2.svg" width="150" alt="P13 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>武曲七殺兵災</b><br><sub>P13 · 51:54–53:07</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-38.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Astra/%E5%9D%9738-2.svg" width="150" alt="P13 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-38.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Kimi/%E5%9D%9738-2.svg" width="150" alt="P13 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-38.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-DeepSeek/%E5%9D%9738-2.svg" width="150" alt="P13 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>英星入廟</b><br><sub>P13 · 53:07–54:37</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-39.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Astra/%E5%9D%9739-2.svg" width="150" alt="P13 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-39.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Kimi/%E5%9D%9739-2.svg" width="150" alt="P13 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-39.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-DeepSeek/%E5%9D%9739-1.svg" width="150" alt="P13 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>日麗中天</b><br><sub>P15 · 00:00–01:53</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-01.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Astra/%E5%9D%9701-1.svg" width="150" alt="P15 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-01.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Kimi/%E5%9D%9701-1.svg" width="150" alt="P15 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-01.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-DeepSeek/%E5%9D%9701-1.svg" width="150" alt="P15 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>地劫獨守</b><br><sub>P15 · 05:08–06:36</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-04.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Astra/%E5%9D%9704-1.svg" width="150" alt="P15 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-04.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Kimi/%E5%9D%9704-1.svg" width="150" alt="P15 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-04.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-DeepSeek/%E5%9D%9704-1.svg" width="150" alt="P15 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>酉命三方四正</b><br><sub>P15 · 10:33–12:56</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-07.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Astra/%E5%9D%9707-1.svg" width="150" alt="P15 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-07.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Kimi/%E5%9D%9707-1.svg" width="150" alt="P15 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-07.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-DeepSeek/%E5%9D%9707-1.svg" width="150" alt="P15 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>兄弟宮看眉</b><br><sub>P15 · 44:28–46:02</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-32.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Astra/%E5%9D%9732-1.svg" width="150" alt="P15 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-32.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Kimi/%E5%9D%9732-1.svg" width="150" alt="P15 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-32.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-DeepSeek/%E5%9D%9732-1.svg" width="150" alt="P15 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>眼尾紋斷生離死別</b><br><sub>P15 · 49:38–50:45</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-35.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Astra/%E5%9D%9735-2.svg" width="150" alt="P15 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-35.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Kimi/%E5%9D%9735-1.svg" width="150" alt="P15 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-35.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-DeepSeek/%E5%9D%9735-1.svg" width="150" alt="P15 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>紅鸞落宮看初婚</b><br><sub>P17 · 14:49–16:09</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-11.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-Astra/%E5%9D%9711-1.svg" width="150" alt="P17 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-11.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-Kimi/%E5%9D%9711-2.svg" width="150" alt="P17 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-11.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-DeepSeek/%E5%9D%9711-2.svg" width="150" alt="P17 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>生死一線</b><br><sub>P17 · 18:48–20:05</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-Astra/%E5%9D%9714-1.svg" width="150" alt="P17 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-Kimi/%E5%9D%9714-1.svg" width="150" alt="P17 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-DeepSeek/%E5%9D%9714-1.svg" width="150" alt="P17 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>擇年懷孕三盤同格</b><br><sub>P17 · 31:48–32:58</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-Astra/%E5%9D%9723-1.svg" width="150" alt="P17 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-Kimi/%E5%9D%9723-1.svg" width="150" alt="P17 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-DeepSeek/%E5%9D%9723-1.svg" width="150" alt="P17 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>三十三歲奸門黑點</b><br><sub>P19 · 07:21–08:34</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-05.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-Astra/%E5%9D%9705-1.svg" width="150" alt="P19 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-05.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-Kimi/%E5%9D%9705-1.svg" width="150" alt="P19 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-05.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-DeepSeek/%E5%9D%9705-1.svg" width="150" alt="P19 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>全家讀卦次子坎水</b><br><sub>P19 · 30:37–32:02</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-20.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-Astra/%E5%9D%9720-2.svg" width="150" alt="P19 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-20.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-Kimi/%E5%9D%9720-2.svg" width="150" alt="P19 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-20.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-DeepSeek/%E5%9D%9720-2.svg" width="150" alt="P19 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>官相高發際細長眼</b><br><sub>P19 · 41:12–42:36</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-27.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-Astra/%E5%9D%9727-2.svg" width="150" alt="P19 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-27.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-Kimi/%E5%9D%9727-2.svg" width="150" alt="P19 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-27.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-DeepSeek/%E5%9D%9727-2.svg" width="150" alt="P19 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>巨日格男女異斷</b><br><sub>P21 · 11:39–13:18</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-Astra/%E5%9D%9709-2.svg" width="150" alt="P21 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-Kimi/%E5%9D%9709-2.svg" width="150" alt="P21 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-DeepSeek/%E5%9D%9709-2.svg" width="150" alt="P21 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>七殺天馬論兒子</b><br><sub>P21 · 17:15–18:38</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-13.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-Astra/%E5%9D%9713-1.svg" width="150" alt="P21 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-13.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-Kimi/%E5%9D%9713-1.svg" width="150" alt="P21 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-13.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-DeepSeek/%E5%9D%9713-1.svg" width="150" alt="P21 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>三停下停太短</b><br><sub>P21 · 42:57–44:32</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-32.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-Astra/%E5%9D%9732-1.svg" width="150" alt="P21 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-32.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-Kimi/%E5%9D%9732-1.svg" width="150" alt="P21 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-32.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-DeepSeek/%E5%9D%9732-1.svg" width="150" alt="P21 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>眉高斷父母先喪</b><br><sub>P23 · 02:59–04:22</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-Astra/%E5%9D%9703-1.svg" width="150" alt="P23 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-Kimi/%E5%9D%9703-1.svg" width="150" alt="P23 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-DeepSeek/%E5%9D%9703-1.svg" width="150" alt="P23 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>死別前後兩張宅圖</b><br><sub>P23 · 21:19–22:37</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-Astra/%E5%9D%9717-1.svg" width="150" alt="P23 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-Kimi/%E5%9D%9717-1.svg" width="150" alt="P23 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-DeepSeek/%E5%9D%9717-1.svg" width="150" alt="P23 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>大小二限逢疾厄</b><br><sub>P23 · 23:48–25:32</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-19.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-Astra/%E5%9D%9719-1.svg" width="150" alt="P23 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-19.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-Kimi/%E5%9D%9719-1.svg" width="150" alt="P23 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-19.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-DeepSeek/%E5%9D%9719-1.svg" width="150" alt="P23 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>鼻孔外露破祖業</b><br><sub>P23 · 32:22–33:50</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-Astra/%E5%9D%9725-1.svg" width="150" alt="P23 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-Kimi/%E5%9D%9725-2.svg" width="150" alt="P23 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-DeepSeek/%E5%9D%9725-3.svg" width="150" alt="P23 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>山林看祖業</b><br><sub>P25 · 08:08–09:45</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-07.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-Astra/%E5%9D%9707-1.svg" width="150" alt="P25 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-07.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-Kimi/%E5%9D%9707-1.svg" width="150" alt="P25 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-07.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-DeepSeek/%E5%9D%9707-1.svg" width="150" alt="P25 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>科權祿三會</b><br><sub>P25 · 09:45–10:56</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-08.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-Astra/%E5%9D%9708-1.svg" width="150" alt="P25 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-08.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-Kimi/%E5%9D%9708-1.svg" width="150" alt="P25 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-08.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-DeepSeek/%E5%9D%9708-1.svg" width="150" alt="P25 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>女強命妻兼夫職</b><br><sub>P25 · 33:41–35:01</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-Astra/%E5%9D%9725-1.svg" width="150" alt="P25 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-Kimi/%E5%9D%9725-1.svg" width="150" alt="P25 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-DeepSeek/%E5%9D%9725-1.svg" width="150" alt="P25 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>陽宅起圖定四方</b><br><sub>P27 · 17:13–18:28</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-Astra/%E5%9D%9714-2.svg" width="150" alt="P27 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-Kimi/%E5%9D%9714-1.svg" width="150" alt="P27 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-DeepSeek/%E5%9D%9714-1.svg" width="150" alt="P27 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>眼下左子右女</b><br><sub>P27 · 25:46–26:57</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-21.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-Astra/%E5%9D%9721-2.svg" width="150" alt="P27 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-21.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-Kimi/%E5%9D%9721-1.svg" width="150" alt="P27 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-21.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-DeepSeek/%E5%9D%9721-1.svg" width="150" alt="P27 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>額角天羅紋</b><br><sub>P27 · 28:03–29:40</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-Astra/%E5%9D%9723-1.svg" width="150" alt="P27 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-Kimi/%E5%9D%9723-1.svg" width="150" alt="P27 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-DeepSeek/%E5%9D%9723-1.svg" width="150" alt="P27 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>孤鸞住西北加兇</b><br><sub>P27 · 31:12–32:27</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-Astra/%E5%9D%9725-1.svg" width="150" alt="P27 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-Kimi/%E5%9D%9725-1.svg" width="150" alt="P27 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-DeepSeek/%E5%9D%9725-1.svg" width="150" alt="P27 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>鸞喜逢太陽落陷</b><br><sub>P29 · 05:34–06:55</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-05.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-Astra/%E5%9D%9705-2.svg" width="150" alt="P29 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-05.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-Kimi/%E5%9D%9705-1.svg" width="150" alt="P29 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-05.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-DeepSeek/%E5%9D%9705-1.svg" width="150" alt="P29 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>眉相濃淡</b><br><sub>P29 · 20:39–22:12</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-Astra/%E5%9D%9715-1.svg" width="150" alt="P29 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-Kimi/%E5%9D%9715-1.svg" width="150" alt="P29 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-DeepSeek/%E5%9D%9715-1.svg" width="150" alt="P29 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>掌上後天八卦明堂</b><br><sub>P29 · 33:42–35:06</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-24.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-Astra/%E5%9D%9724-1.svg" width="150" alt="P29 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-24.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-Kimi/%E5%9D%9724-1.svg" width="150" alt="P29 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-24.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-DeepSeek/%E5%9D%9724-1.svg" width="150" alt="P29 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>青龍朱雀辨形</b><br><sub>P37 · 04:09–05:53</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-Astra/%E5%9D%9703-1.svg" width="150" alt="P37 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-Kimi/%E5%9D%9703-1.svg" width="150" alt="P37 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-DeepSeek/%E5%9D%9703-1.svg" width="150" alt="P37 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>勾陳斷節之象</b><br><sub>P37 · 15:06–16:34</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-Astra/%E5%9D%9709-1.svg" width="150" alt="P37 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-Kimi/%E5%9D%9709-1.svg" width="150" alt="P37 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-DeepSeek/%E5%9D%9709-1.svg" width="150" alt="P37 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>山龍結穴與朝向</b><br><sub>P37 · 32:07–33:58</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-19.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-Astra/%E5%9D%9719-2.svg" width="150" alt="P37 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-19.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-Kimi/%E5%9D%9719-2.svg" width="150" alt="P37 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-19.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-DeepSeek/%E5%9D%9719-2.svg" width="150" alt="P37 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>風水渙先後天婚斷</b><br><sub>P48 · 07:32–09:56</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-05.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-Astra/%E5%9D%9705-1.svg" width="150" alt="P48 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-05.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-Kimi/%E5%9D%9705-1.svg" width="150" alt="P48 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-05.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-DeepSeek/%E5%9D%9705-1.svg" width="150" alt="P48 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>貪狼在子化祿論賭</b><br><sub>P48 · 37:23–39:29</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-16.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-Astra/%E5%9D%9716-1.svg" width="150" alt="P48 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-16.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-Kimi/%E5%9D%9716-1.svg" width="150" alt="P48 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-16.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-DeepSeek/%E5%9D%9716-1.svg" width="150" alt="P48 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>風字臉與屠夫相</b><br><sub>P48 · 39:29–41:29</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-Astra/%E5%9D%9717-1.svg" width="150" alt="P48 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-Kimi/%E5%9D%9717-1.svg" width="150" alt="P48 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-DeepSeek/%E5%9D%9717-1.svg" width="150" alt="P48 DeepSeek"></a></td></tr>
<tr><td valign="top"><b>科逢忌勸舍科</b><br><sub>P48 · 48:55–50:24</sub></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-Astra/%E5%9D%9723-1.svg" width="150" alt="P48 Astra"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-Kimi/%E5%9D%9723-1.svg" width="150" alt="P48 Kimi"></a></td><td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-DeepSeek/%E5%9D%9723-1.svg" width="150" alt="P48 DeepSeek"></a></td></tr>
</table>

</details>

<sub>點圖進網站上那一塊的三家並排對照。圖都是 AI 自己畫的，可能畫錯。</sub>

</div>

### 更早的更新（2026-11-21）

本輪把倪師《天紀》紫微 17 集的**康奈爾筆記全文公開**，並給筆記配上我們**照講課重畫的圖**：黑板示意圖 **193 幅**、命例命盤 **26 張**，圖插在對應問答旁邊，圖文對照著讀。下面是 17 集裡挑出的 **16 個圖文案例**（每集 1 個）。

<div align="center">

<table>
<tr>
<td align="center" valign="top" width="25%"><a href="./research/nishi-video-reading/康奈尔笔记/P03/P03-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P03/图/图01.svg" width="200" alt="我們重畫：渡河之喻（00:01:05 起）"></a><br><b>1 · 渡河之喻</b><br><sub>P03 · 渡河之喻裡，河、船、對岸各代表什麼？</sub></td>
<td align="center" valign="top" width="25%"><a href="./research/nishi-video-reading/康奈尔笔记/P05/P05-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P05/图/图02.svg" width="200" alt="我們重畫：顴部（00:07:51 起）"></a><br><b>2 · 顴部</b><br><sub>P05 · 權在臉上第一個看哪裡？顴要長成什麼樣？</sub></td>
<td align="center" valign="top" width="25%"><a href="./research/nishi-video-reading/康奈尔笔记/P07/P07-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P07/图/图03.svg" width="200" alt="我們重畫：晚子時和早子時（00:30:43 起）"></a><br><b>3 · 晚子時和早子時</b><br><sub>P07 · 晚子時和早子時怎麼分？日子什麼時候換？</sub></td>
<td align="center" valign="top" width="25%"><a href="./research/nishi-video-reading/康奈尔笔记/P09/P09-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P09/图/图02.svg" width="200" alt="我們重畫：火貪格與火貴格（00:03:53 起）"></a><br><b>4 · 火貪格與火貴格</b><br><sub>P09 · 什麼叫火貪格、火貴格？主什麼？</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="25%"><a href="./research/nishi-video-reading/康奈尔笔记/P11/P11-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P11/图/图13.svg" width="200" alt="我們重畫：武貪入廟（00:50:59 起）"></a><br><b>5 · 武貪入廟</b><br><sub>P11 · 本盤武曲、貪狼在哪裡，是廟是陷？</sub></td>
<td align="center" valign="top" width="25%"><a href="./research/nishi-video-reading/康奈尔笔记/P13/P13-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P13/图/图13.svg" width="200" alt="我們重畫：明珠出海格（00:40:28 起）"></a><br><b>6 · 明珠出海格</b><br><sub>P13 · 什麼是明珠出海格？要不要有主星？</sub></td>
<td align="center" valign="top" width="25%"><a href="./research/nishi-video-reading/康奈尔笔记/P15/P15-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P15/图/图01.svg" width="200" alt="我們重畫：日麗中天與巨日會命（00:01:03 起）"></a><br><b>7 · 日麗中天與巨日會命</b><br><sub>P15 · 紫微在酉時太陽在哪？為什麼叫日麗中天？</sub></td>
<td align="center" valign="top" width="25%"><a href="./research/nishi-video-reading/康奈尔笔记/P17/P17-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P17/图/图15.svg" width="200" alt="我們重畫：化權在財帛宮（00:45:07 起）"></a><br><b>8 · 化權在財帛宮</b><br><sub>P17 · 化權在財帛宮，這種人做什麼工作？</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="25%"><a href="./research/nishi-video-reading/康奈尔笔记/P19/P19-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P19/图/图01.svg" width="200" alt="我們重畫：英星入廟與太陰化祿（00:01:11 起）"></a><br><b>9 · 英星入廟與太陰化祿</b><br><sub>P19 · 英星入廟對男命、女命各主什麼？</sub></td>
<td align="center" valign="top" width="25%"><a href="./research/nishi-video-reading/康奈尔笔记/P21/P21-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P21/图/图04.svg" width="200" alt="我們重畫：巨門太陽會命（00:12:38 起）"></a><br><b>10 · 巨門太陽會命</b><br><sub>P21 · 例二換了哪張盤？倪師把它叫什麼格？</sub></td>
<td align="center" valign="top" width="25%"><a href="./research/nishi-video-reading/康奈尔笔记/P23/P23-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P23/图/图05.svg" width="200" alt="我們重畫：科權祿忌（00:14:01 起）"></a><br><b>11 · 科權祿忌</b><br><sub>P23 · 批八字時為什麼先把科權祿忌圈起來？</sub></td>
<td align="center" valign="top" width="25%"><a href="./research/nishi-video-reading/康奈尔笔记/P25/P25-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P25/图/图04.svg" width="200" alt="我們重畫：科權祿三會（00:10:22 起）"></a><br><b>12 · 科權祿三會</b><br><sub>P25 · 什麼叫科權祿三會？本例化科、化權、化祿各在哪宮？</sub></td>
</tr>
<tr>
<td align="center" valign="top" width="25%"><a href="./research/nishi-video-reading/康奈尔笔记/P27/P27-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P27/图/图06.svg" width="200" alt="我們重畫：天文地理一起參照（00:18:31 起）"></a><br><b>13 · 天文地理一起參照</b><br><sub>P27 · 例三的陽宅圖怎麼畫，怎麼跟命盤一起看？</sub></td>
<td align="center" valign="top" width="25%"><a href="./research/nishi-video-reading/康奈尔笔记/P29/P29-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P29/图/图10.svg" width="200" alt="我們重畫：手相入後天八卦（00:34:14 起）"></a><br><b>14 · 手相入後天八卦</b><br><sub>P29 · 看手相要放進哪一套八卦？</sub></td>
<td align="center" valign="top" width="25%"><a href="./research/nishi-video-reading/康奈尔笔记/P37/P37-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P37/图/图05.svg" width="200" alt="我們重畫：斗君看月令（00:36:12 起）"></a><br><b>15 · 斗君看月令</b><br><sub>P37 · 斗君是什麼？從哪一宮起？為什麼能管十二個月？</sub></td>
<td align="center" valign="top" width="25%"><a href="./research/nishi-video-reading/康奈尔笔记/P48/P48-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P48/图/图01.svg" width="200" alt="我們重畫：貪狼化祿與風字臉（00:38:39 起）"></a><br><b>16 · 貪狼化祿與風字臉</b><br><sub>P48 · 貪狼在命坐廟，又剛好化祿，主什麼？</sub></td>
</tr>
</table>

<sub>16 個圖文案例，每集 1 個；示意圖都是我們照講課重畫的，不是視頻截圖。點圖進那一集的圖文全文</sub>

</div>

<details>
<summary><b>展開 16 個案例的倪師原話</b></summary>

**1 · 渡河之喻**：渡河之喻裡，河、船、對岸各代表什麼？（P03 00:01:05）

> 〔口述〕介紹之前，「開宗明義我要先跟諸位講個觀念」：「首先這是一條河諸位用想的哈」，河上有一艘船停在這裡。  
> 〔口述〕船的名字「叫做文字就是書」；全世界的人類都站在這邊，「我們人要過河要到對岸」，對岸「它的名字叫做真理」。

[看 P03 圖文全文 →](./research/nishi-video-reading/康奈尔笔记/P03/P03-康奈尔笔记.md)

**2 · 顴部**：權在臉上第一個看哪裡？顴要長成什麼樣？（P05 00:07:51）

> 〔口述〕有權的人可以從臉上看出來，第一處是顴部：「這個顴柄很大」「這個顴啊要連到後面」「要像那個菸斗一樣到後面去」「連到耳朵後面」，在臉相上「叫做顴部」，「顴部呢掌的就是權」「這是第一個」。

[看 P05 圖文全文 →](./research/nishi-video-reading/康奈尔笔记/P05/P05-康奈尔笔记.md)

**3 · 晚子時和早子時**：晚子時和早子時怎麼分？日子什麼時候換？（P07 00:30:43）

> 〔口述〕「如果你剛好是12點11點到12點」「這一段時間生的」，「這一段叫做晚子」；「晚子時這個是根據前一天來的」，「就是這前面這一天呢最晚的時間」，「最晚的子時叫晚子時」。  
> 〔口述〕「過了12點以後」這一段時間「叫做早子時」，「所以後面呢要日子要換」，「12點換第二天的」。

[看 P07 圖文全文 →](./research/nishi-video-reading/康奈尔笔记/P07/P07-康奈尔笔记.md)

**4 · 火貪格與火貴格**：什麼叫火貪格、火貴格？主什麼？（P09 00:03:53）

> 〔口述〕「所以你們看書上有一句話」，叫做火貪格；「火貪相聚的話我們叫做火貴」，「火貴格」。  
> 〔口述〕為什麼叫火貴格？「這就是出武貴」，「武貴武官」。

[看 P09 圖文全文 →](./research/nishi-video-reading/康奈尔笔记/P09/P09-康奈尔笔记.md)

**5 · 武貪入廟**：本盤武曲、貪狼在哪裡，是廟是陷？（P11 00:50:59）

> 〔口述〕「還有一個」，「武曲星在這邊」，「諸位看武曲在這邊入廟」；「貪狼啊也是入廟」，貪狼隔壁一個宮也是廟旺，「完全不一樣」。

[看 P11 圖文全文 →](./research/nishi-video-reading/康奈尔笔记/P11/P11-康奈尔笔记.md)

**6 · 明珠出海格**：什麼是明珠出海格？要不要有主星？（P13 00:40:28）

> 〔口述〕「那你有一天不小心剛好命……在這裡」「三方四正會到」「左邊是月朗天門」「右邊是日照雷門」，命在這一格時「不管你有沒有星」「我們就叫做明珠出海格」。

[看 P13 圖文全文 →](./research/nishi-video-reading/康奈尔笔记/P13/P13-康奈尔笔记.md)

**7 · 日麗中天與巨日會命**：紫微在酉時太陽在哪？為什麼叫日麗中天？（P15 00:01:03）

> 〔口述〕接著講紫微在酉：紫微在這裡時，太陽一定在午。「紫微在這個地方的時候」「第一個太陽一定在這裡」……「這叫太陽在午宮」。  
> 〔口述〕午是中午 11 點到 1 點，是太陽最當頭的時候：「午是中午11-1點」「那中午的時間呢」「是太陽最當頭的時候」「剛剛好叫做德桓」「就是說」「太陽出的最好的時機」。  
> 〔口述〕只管這一個宮就有一個格：「所以這個有個格」「我們就是光管這個宮」「它就有個格叫做日麗中天」；又說「太陽正午的時候最熱最高」「這是一個這個這個範圍」「我們叫做日麗中天格」。

[看 P15 圖文全文 →](./research/nishi-video-reading/康奈尔笔记/P15/P15-康奈尔笔记.md)

**8 · 化權在財帛宮**：化權在財帛宮，這種人做什麼工作？（P17 00:45:07）

> 〔口述〕倪師說「你看他這個化權在財帛宮」。  
> 〔口述〕規則：財帛宮「不管是化權化科化祿」，「一般來說他都會在私人企業裡面」，在私人公司、私人企業上班。  
> 〔口述〕本例「因為他的命裡面只有權沒有祿」，「所以他只能在私人企業裡面上班」，「掌權做個主管」。

[看 P17 圖文全文 →](./research/nishi-video-reading/康奈尔笔记/P17/P17-康奈尔笔记.md)

**9 · 英星入廟與太陰化祿**：英星入廟對男命、女命各主什麼？（P19 00:01:11）

> 〔口述〕英星入廟「那給男人最好」，男人的話「這個英星入廟發武官」，即「武官的軍人警察法官外交官這種人」。  
> 〔口述〕女人拿到破軍在午宮或子宮的英星入廟，「主的是會比較孤單」「還有呢比較孤僻」「個性上來說會非常的孤僻」。

[看 P19 圖文全文 →](./research/nishi-video-reading/康奈尔笔记/P19/P19-康奈尔笔记.md)

**10 · 巨門太陽會命**：例二換了哪張盤？倪師把它叫什麼格？（P21 00:12:38）

> 〔口述〕倪師給這個格起名：「這個八字就叫做什麼巨日會命」「巨門太陽會命」「叫做巨日格」。

[看 P21 圖文全文 →](./research/nishi-video-reading/康奈尔笔记/P21/P21-康奈尔笔记.md)

**11 · 科權祿忌**：批八字時為什麼先把科權祿忌圈起來？（P23 00:14:01）

> 〔口述〕倪師讓大家看這一格，說批八字時要先把四化圈出來：「我們批八字的時候……科權祿忌……所以我們要把她的這個……這個科權祿忌呢……給她圈起來」。

[看 P23 圖文全文 →](./research/nishi-video-reading/康奈尔笔记/P23/P23-康奈尔笔记.md)

**12 · 科權祿三會**：什麼叫科權祿三會？本例化科、化權、化祿各在哪宮？（P25 00:10:22）

> 〔口述〕倪師拿出新一張盤說：「這個八字的就叫做科權祿三會」，又說講例子要拿極好的，「普通的都沒什麼」。  
> 〔口述〕本盤三化的位置：「化科在財帛」，權在遷移（字幕作「杈」），「化祿在官祿身宮」，「這叫科權祿」。

[看 P25 圖文全文 →](./research/nishi-video-reading/康奈尔笔记/P25/P25-康奈尔笔记.md)

**13 · 天文地理一起參照**：例三的陽宅圖怎麼畫，怎麼跟命盤一起看？（P27 00:18:31）

> 〔口述〕倪師換看這張命，說要把陽宅一起參照：「諸位看這個命哦」「陽宅的部分呢」「我們天文地理一起參照」「東南西北」「她的地理位置呢」「一畫出來的時候」。  
> 〔口述〕邊畫邊講宅圖：「本人在這裡」「……兩個浴室廁所」「然後這裡是廚房」「兒子住這邊」；又說「八字拿到我們手上」「排出來是這樣子」「然後她住的陽宅是這樣子」「就天文和地理配在一起看」。

[看 P27 圖文全文 →](./research/nishi-video-reading/康奈尔笔记/P27/P27-康奈尔笔记.md)

**14 · 手相入後天八卦**：看手相要放進哪一套八卦？（P29 00:34:14）

> 〔口述〕倪師轉入手相：「諸位看這個手相」，要把手掌「放到」「文王的後天八卦裡面」，並說「這是後天卦啊」「後天卦為用」「所以我們就用後天卦來看的」。

[看 P29 圖文全文 →](./research/nishi-video-reading/康奈尔笔记/P29/P29-康奈尔笔记.md)

**15 · 斗君看月令**：斗君是什麼？從哪一宮起？為什麼能管十二個月？（P37 00:36:12）

> 〔口述〕倪師說前面沒有介紹斗君，現在補上：「斗君呢都是起子在子宮起」，「所謂斗君呢就是看月令」。  
> 〔口述〕他說一個宮管一年（「像我們知道一個一個宮一個宮」「一年一年對不對」），而「一年不是12個月」，「12個宮剛好12個月」，所以斗君用來看月。

[看 P37 圖文全文 →](./research/nishi-video-reading/康奈尔笔记/P37/P37-康奈尔笔记.md)

**16 · 貪狼化祿與風字臉**：貪狼在命坐廟，又剛好化祿，主什麼？（P48 00:38:39）

> 〔口述〕「比如說貪狼貪狼在命」「在子子時啊」「剛好貪狼在命坐廟」；倪師說「那如果一顆星沒有關係」，接著「那如果他剛好化祿呢」。  
> 〔口述〕貪狼在命坐廟又化祿，「就是賭財酒色財沾酒色財氣的」。

[看 P48 圖文全文 →](./research/nishi-video-reading/康奈尔笔记/P48/P48-康奈尔笔记.md)

</details>

**1. 17 集康奈爾筆記全文公開**（2026-11-20）—— 在 [`research/nishi-video-reading/康奈尔笔记/`](./research/nishi-video-reading/康奈尔笔记/)，1,734 個提示、6,413 條筆記，每條標依據（口述 / 疊圖 / 板書 / 指代 / 推斷），能指回集號、時間碼和幀號；倪師原話照字幕原字引在「」裡。

**2. 193 幅黑板示意圖** —— 17 集 921 條板書分成 410 組，其中 215 組是純文字（圈字、劃線、字間箭頭），不畫；有圖的組由 Astra 照講課要講明白的原理畫成示意圖，每個標註都能在板書或同段字幕裡找到原詞，再由 Grok 對著原畫面逐幅核。畫了 195 幅，193 幅核過放進筆記；2 幅兩輪沒核過（都是陽宅圖），暫不放。

**3. 26 張命盤逐格重畫**（2026-11-20）—— 命例的命盤按視頻裡貼出的那張逐格重畫，宮名、宮干支、主星、輔星取逐幀核過的疊圖轉寫，每張都由 Astra 和 Grok 各自對著視頻幀核過。不公開由命盤反推出的生辰。

**4. 研究目錄首頁改成圖文版** —— [`research/nishi-video-reading/`](./research/nishi-video-reading/README.md) 首頁現在是：17 集圖文筆記目錄（每集幾幅圖、幾張命盤）、**16 個圖文案例畫廊**（每集 1 個，點圖進那一集）、數字總覽、流程、片源上限、現狀與展望。

### 更早一輪（2026-11-13）

本輪把倪師《天紀》紫微 **17 集、1,604,675 幀**的逐幀精讀做完併入本倉：逐幀層 **133,731 窗全部跑滿**，17 集康奈爾筆記全部出稿，公開摘要 **344 條要點**發佈。原姊妹倉 nishi-ziwei-video-reading 連同提交歷史併到 [`research/nishi-video-reading/`](./research/nishi-video-reading/)，原倉庫歸檔只讀，後續更新都在本倉。

![本輪更新總覽](./docs/update-20261113.png)

**1. 規模：一幀不漏** —— 17 集共 1,604,675 幀，每幀有 sha256 清單，不抽幀；逐幀層（DeepSeek，每窗 12 幀）共 133,731 窗，2026-11-13 全部跑滿（試點時只有 P17、P05 兩集 16,876 窗）。指代層 2,805 道題由 Claude 看原幀逐題盲標，全部標完。

**2. 17 集康奈爾筆記出稿** —— 1,734 個提示、6,413 條筆記，每條標依據（口述 / 疊圖 / 板書 / 指代 / 推斷）和幀號。〔口述〕裡引的倪師原話 14,825 段，14,824 段在字幕裡原字找到（剩 1 段只在語音裡，已註明）；拿不準的 2,613 處單列「待核」，不混進正文。筆記正文當時放在私有倉庫，2026-11-20 起全文公開（見[11 月 21 日更新](#更早的更新2026-11-21)）。

**3. 公開摘要 17 集、344 條要點** —— 在 [`research/nishi-video-reading/summaries/`](./research/nishi-video-reading/summaries/README.md)，每集一份，每條附時間碼，點開跳到 B 站原視頻那一秒；倪師原話只引短句，不放截圖。

**4. 寫明片源上限** —— 視頻本身給不出的三項：「這裡 / 這個」約四成看不出指哪（全量 2,805 題裡 42.5%）；粉筆板書六成多認不出（小考樣本 228 個字位裡 64%）；最清楚的電子疊圖只佔全片 29.1% 時長（全量）。詳見[第五·新章](#五新160-萬幀逐幀精讀2026-11-13)。

**5. 目錄與邊界** —— [`research/nishi-video-reading/`](./research/nishi-video-reading/README.md) 裡是方案與兩輪獨立終審、小考五個實驗的設計與成績、全部腳本和提示詞、按時間的工作記錄（每個數字的出處）和公開摘要；不含視頻畫面、幀圖片和講課原話的整段轉寫。`tsconfig.json` 已把 `research/` 排除在類型檢查之外。許可見[第九章](#九協議)。

> **2026-11-19 補充**：新增 [繁體中文](./README.zh-Hant.md) 與 [日本語](./README.ja.md) 說明頁。日文版由 @eltociear 貢獻（#76）；繁體版由本頁按 ouranic.cn 繁體模式同一套規則轉換。

### 再上一輪更新（2026-10-15）

本輪跟隨網站 2026-10-15 發版（網站內容版本 `ca268829f7a9`）：

![本輪更新總覽](./docs/update-20261015.png)

**1. 發佈 13 維解讀數據集 v4.0** —— 674,976 張命盤（公曆 1950–2026 年每一個真實日期 × 12 時辰 × 男女）× 13 維 = **8,774,688 段解讀**，正文約 204 億字。解壓後 56.6 GB（v3.0 為 33.1 GB，增加 71%），壓縮後只有 161 MB，按年份分 77 個文件，可以只下需要的年份，也可以一次下全年份總包。下載見 [Release v4.0-13d](https://github.com/Renhuai123/ziwei-doushu/releases/tag/v4.0-13d)，規格和字段見[第二·新章](#二新13-維解讀數據集-v402026-10-15)。發佈前 77 個文件逐個解壓，與原始數據逐字節比對一致。

**2. 13 維斷語按倪師原話與《全書》原文逐句校正**（斷語庫仍不開源，校正結果體現在 v4.0 數據集裡）：

- 標著倪師或《全書》卻查不到出處的引文，刪掉或換成逐字可查的原話；倪師原話註明《天紀》第幾集、幾分幾秒
- 不會發生的四化（如七殺化權、紫微化忌）相關的句子刪去；只在某種條件下才成立的斷語補上條件
- 「力量強時……落陷時……」這類兩頭說的句子，改為按命盤只顯示成立的那一種
- 健康：哪個臟腑要留意，改按倪師的看法——全盤殺星最集中的那一宮，按它的地支對應臟腑；不再按星的五行推臟器
- 網站知識庫「古籍引證」由 244 處增至 405 處，每一處都能在《紫微斗數全書》原文裡逐字找到

**3. 排盤引擎同步**（[PR #39](https://github.com/Renhuai123/ziwei-doushu/pull/39)）—— `dst-cn.ts` 新增 `chinaDSTSpan(year)`，查某年中國夏令時起止；`cities.ts` 補全省直轄縣級單位與新疆兵團各市的經度（神農架、海南各市縣、阿拉爾等），出生地選這些城市時真太陽時校正可用。

**4. 許可** —— [`DATASET-LICENSE`](./DATASET-LICENSE) 適用範圍加上 v4.0；寫明解讀裡引用的倪師原話不在數據授權範圍內，與第五章倪師原話的 CC BY-NC-SA 4.0 一致。v3.0 樣本數據集及其條款不變。

> **2026-11-08 補充**：新開公開倉 **[nishi-ziwei-video-reading](./research/nishi-video-reading/)**——用多家大模型把倪師《天紀》紫微 17 集共 160 萬幀逐幀精讀一遍，方案、腳本、考試成績和踩過的坑全過程公開，邊做邊更新，近期動態看那裡。（11-13 已併入本倉 research/nishi-video-reading/）

> **2026-11-02 補充**：晚子時換日改按**真太陽時**判斷，與時辰支同一口徑（#63）——填了出生地時，東經 100° 鐘錶 23:30（真太陽時 22:10，亥時）留在本日，不再排成「次日亥時」；不填出生地不做校正，結果不變，線上 ouranic.cn 也是這個口徑。閏月歸屬參數寫錯時當場報錯，不再靜默按「歸本月」排盤（#71）。感謝 Bortlesboat、xunguangzlj-cloud 提交，Verchiel666 複核。

> **2026-10-31 補充**：線上平臺更名 **OURANIC**，網址由 metisziwei.com 遷到 **[ouranic.cn](https://ouranic.cn/?from=gh-readme-hant)**（運營主體北京王多魚科技有限責任公司，京ICP備2026069066號-1）；舊網址會自動跳轉，本倉庫的代碼、數據集與許可都不變。

> **2026-10-27 補充**：排盤引擎同步——`true-solar-time.ts` 支持海外出生地：傳 `utcOffsetMinutes`（出生地時區的固定標準偏移），按當地時區中央經線做經度修正，國內不傳時結果逐位不變；新增 `clock-adjust.ts`，把夏令時、或當年時區與現在不同時的**鐘錶讀數換成標準時間**（跨日不改，交給用戶），建議做成用戶親手點、可撤銷的按鈕，不要自動改。順帶更正：中國夏令時引擎**只判定、從不自動扣除**，此前「引擎能力」表寫成「自動扣除」，有誤。

> **2026-10-24 補充**：項目理念移到頁首——標題下居中一句「算法是公開的傳統智慧，不應該被鎖在圍牆裡」，緊接兩段理念原文（前標「項目理念」），原有介紹段前標「項目信息」；第十章「項目理念」改為指向頁首。

> **2026-10-20 補充**：星曜亮度默認改為《斗數全書》，與主流排盤軟件默認一致，此前默認的「現代修正 v2」仍可在流派設置裡選；補齊天姚、天刑、天喜、大耗、解神、截空、副截、旬空的亮度，月德不再標亮度。用 5 張金標準盤逐宮核對，星曜落宮與亮度全部吻合。注意：v4.0 數據集（10-15）是按舊默認「現代修正 v2」生成的，其中亮度字和少量隨亮度變化的解讀句會與新默認不同。

> **2026-10-06 ~ 10-07 補充**：README 加「注：關於六親判斷」（倪師原話 + 出處鏈接，中英兩份）；網站鏈接加渠道碼 `?from=`；同步倪師原話語料勘誤（主星南斗、北斗歸屬）。

### 更早的更新（2026-09-21）


> **2026-10-03 補充**：倪師《天紀·紫微斗數》原話 1848 條單獨成章（第五章）；合併外部貢獻 #29（時辰序號校驗）；引擎拒絕不存在的公曆日期，數據集補字段口徑與已知問題；提交 package-lock.json；站點地址改為可配置；合盤演示改用本地引擎起盤、AI 接口缺失時明確提示；補齊貢獻指南、行為準則、問題與 PR 模板；新增英文簡介 [README.en.md](./README.en.md)；去掉兩個用不上的部署工具包（vercel CLI、@cloudflare/next-on-pages），依賴從 483 個減到 185 個；隨後升級到 Next.js 16 修掉 postcss 漏洞，GitHub 安全提醒從 51 條清零。

![本輪更新總覽](./docs/update-20260921.png)

時隔三個月，本倉庫完成一次完整更新（[PR #28](https://github.com/Renhuai123/ziwei-doushu/pull/28)，26 個文件、+2736 / −108 行）：

**1. 排盤引擎同步到線上口徑** —— `algorithm.ts` 從 181 行到 641 行，另更新 sihua / types / constants / patterns / cities / famous；新增 8 個模塊（1367 行）：

| 模塊 | 作用 |
|------|------|
| `true-solar-time.ts` | 真太陽時校正（經度差 + 均時差） |
| `dst-cn.ts` | 中國 1986–1991 夏令時 |
| `clock-adjust.ts` | 鐘錶讀數換成標準時間（夏令時 / 當年時區不同） |
| `lunar-solar.ts` | 農曆 / 公曆互轉與閏月邊界 clamp |
| `school-data.ts` / `school-tables.generated.ts` / `school-config.ts` | 星曜亮度流派數據與對照表、閏月與晚子時口徑配置 |
| `shier-shen.ts` | 十二神煞 |
| `yunxian-context.ts` | 運限上下文（含童限） |

**2. 補上回歸測試與 CI** —— 此前本倉庫沒有任何測試。現在 5 條排盤迴歸，`npm test` 一條命令跑完，每次 push 與 PR 在 GitHub Actions 上自動跑。

**3. 修掉樣本時辰註釋錯位**（[#26](https://github.com/Renhuai123/ziwei-doushu/issues/26)）—— `famous.ts` 裡 11 條名人樣本有 7 條的時辰註釋與 `hour` 索引不符（`hour` 一直是**時辰地支索引 0–11**，不是 0–23 的小時數）。已改正並加回歸釘住。

**4. 積壓 issue 從 18 條清到 4 條**，留下的都是還在走的。

**5. 文檔與許可** —— 新增 [`DATASET-LICENSE`](./DATASET-LICENSE)；README 補齊引擎能力清單、維護節奏、開源邊界；修正兩處不實描述（數據集「口徑與線上完全一致」、界面「完整的 Next.js 15 前端」）。

---

## 二·新、最終版開源數據集 `final-edition`（2026-12-15）

> **下載位置：本倉庫右側 [Releases → final-edition](https://github.com/Renhuai123/ziwei-doushu/releases/tag/final-edition)**（輕量純本命快速入門版見下方 [v5.0-1950-2050](https://github.com/Renhuai123/ziwei-doushu/releases/tag/v5.0-1950-2050)；歷史版本 [v6.0-all-humanity](https://github.com/Renhuai123/ziwei-doushu/releases/tag/v6.0-all-humanity) / [v4.0-13d](https://github.com/Renhuai123/ziwei-doushu/releases/tag/v4.0-13d) 均保留在 Releases）

`final-edition` 是本倉庫的**最終版全量開源數據集**，以生產級 **v3.2** 排盤與斷語引擎純本機 CPU 確定性生成（不經 AI，同一輸入恆得同一輸出）：完整閉環紫微斗數全部 **518,400 張唯一命盤**，覆蓋公元前 4713 年至公元 2099 年全部 **6,812 年（2,488,070 個真實日曆日）**，一次打包本命、全部 **12 步大限**、**1–120 歲逐年**真實「大限 × 小限流年」疊加態的完整 13 維解讀（共 **896,313,600 段 / 8.96 億段**）、**6,220,800 條（622 萬條）** 流月/流日/流時 12 宮移宮引動表，並隨附全球 **35,050 地真太陽時預計算包**、《天紀》**64 卦陽宅真值矩陣**與零依賴離線查詢腳本 `query-offline.mjs`。

### 規格（`final-edition`）

| 項目 | 實測精確數值 / 說明 |
|------|------|
| 發佈地址 | [Releases → final-edition](https://github.com/Renhuai123/ziwei-doushu/releases/tag/final-edition) |
| 引擎與內容口徑 | **Ouranic v3.2**（化忌最高優先、昌曲/日月廟忌補齊、空宮借忌「半空折翅」核註、大限/流年零「有得有失」） |
| 日曆索引跨度 | **4713 BC – 2099 AD（6,812 年，2,488,070 個真實日曆日）** |
| 全閉環唯一命盤數 | **518,400 張**（`60 甲子 × 8,640 盤/片`，100.000% 閉環零遺漏） |
| 完整 13 維解讀總段數 | **896,313,600 段（8.96 億段）** |
| ├ 本命 13 維解讀 | **6,739,200 段** |
| ├ 全 12 步大限 13 維解讀 | **80,870,400 段** |
| └ 1–120 歲真實大限 × 流年 13 維解讀 | **808,704,000 段**（附太歲流年地支/落宮/天干/年干四化元數據） |
| 流月 / 流日 / 流時 12 宮移宮引動表 | **6,220,800 條（622 萬條）** |
| 配套數據包與工具 | 全球真太陽時（`241 國/地區 · 35,050 地` + 366 天 NOAA 均時差）、《天紀》陽宅 64 卦真值矩陣、零依賴 `query-offline.mjs` |
| 原始未壓縮大小 | **2.362 TB**（`2,362,348,330,494` 字節，JSONL） |
| 壓縮後總大小 | **38.58 GB**（`zstd -12 --long=27`，**`61.3×`** 壓縮比，全量 0 錯誤） |
| 資產數量（共 66 個） | 60 個甲子分片 `jiazi-00-jiazi.jsonl.zst` … `jiazi-59-guihai.jsonl.zst` + `solar-to-universal-bc4713-ad2099.jsonl.zst`（12.3 MB）+ `global-true-solar-time.jsonl.zst`（976 KB）+ `yangzhai-64-tianji.json.zst`（13.2 KB）+ `query-offline.mjs` + `MANIFEST.json` + `SHA256SUMS.txt` |
| 許可協議 | **CC BY 4.0**（科研、AI 訓練、開源與商業均可免費使用，按協議署名 Ouranic：`https://ouranic.cn` / `https://ouranic.ai`；倪師原話短引用遵循 CC BY-NC-SA 4.0，《紫微斗數全書》屬公有領域，GeoNames 坐標為 CC BY 4.0） |

### 下載、流式解壓與離線查詢（`final-edition`）

```bash
# 1) 下載索引、真太陽時、陽宅矩陣、離線腳本與校驗清單
gh release download final-edition --repo Renhuai123/ziwei-doushu \
  -p "solar-to-universal-bc4713-ad2099.jsonl.zst" -p "global-true-solar-time.jsonl.zst" \
  -p "yangzhai-64-tianji.json.zst" -p "query-offline.mjs" -p "MANIFEST.json" -p "SHA256SUMS.txt"

# 2) 按需下載指定甲子分片（或去掉 -p 下載全部 66 個資產，共 38.58 GB）
gh release download final-edition --repo Renhuai123/ziwei-doushu -p "jiazi-00-jiazi.jsonl.zst"

# 3) 校驗已下載文件
shasum -a 256 -c SHA256SUMS.txt --ignore-missing

# 4) 離線端到端查詢示例（需 Node.js >= 18 與 zstd）
node query-offline.mjs --date 1985-07-04 --time 20:10 --gender male --city 上海 --dir .
node query-offline.mjs --date -0550-09-28 --time 08:00 --gender male --city 曲阜 --dir .

# 5) 流式解壓查看（必須帶 --long=27；全量解壓需預留 ~2.4 TB 磁盤空間，強烈建議流式讀取）
zstd -dc --long=27 jiazi-00-jiazi.jsonl.zst | head -n 1 | jq '{k, jzName, wxj, mingBranch, natalKeys: (.natal|keys), daxianSteps: (.daxian|length), liunianAges: (.liunian|length), flow12: (.flow12|length)}'
```

`--long=27` 必須帶上（壓縮時使用了長窗口，推薦直接透過 `zstd -dc --long=27` 流式管道處理，無需先落盤 2.362 TB）。Windows 可用 [zstd 官方發佈包](https://github.com/facebook/zstd/releases) 裡的 `zstd.exe`，參數相同。

### 許可與引用（`final-edition`）

**CC BY 4.0**：科研、AI 訓練、開源與商業均可免費使用，唯一要求是保留來源標註（解讀中引用的倪海廈《天紀》短句遵循 CC BY-NC-SA 4.0，完整條款見 [DATASET-LICENSE](./DATASET-LICENSE)）。引用時請註明：

> 本項目使用了 **紫微斗數全量開源數據集 · 最終版（`final-edition`，518,400 張全閉環命盤 / 896,313,600 段 13 維解讀，4713 BC – 2099 AD）**
> 來源：Ouranic（https://ouranic.cn / https://ouranic.ai）· https://github.com/Renhuai123/ziwei-doushu

---

### 歷史版本：`v6.0-all-humanity`（2026-12-13 · 1900–2099 過渡版）

> **下載位置：[Releases → v6.0-all-humanity](https://github.com/Renhuai123/ziwei-doushu/releases/tag/v6.0-all-humanity)**（基於 v3.1 引擎、覆蓋 1900–2099 兩百年 516,984 盤、1–90 歲、6.79 億段、1.790 TB / 30.16 GB；新項目推薦直接使用上方滿格 `final-edition`）。

---

### 輕量快速入門版：百年本命 13 維解讀數據集 v5.0（2026-12-12）

> **下載位置：[Releases → v5.0-1950-2050](https://github.com/Renhuai123/ziwei-doushu/releases/tag/v5.0-1950-2050)**（純本命輕量版，壓縮僅 **332 MB**，適合快速體驗與輕量檢索；上一代 v4.0 1950–2026 仍保留在 [Releases → v4.0-13d](https://github.com/Renhuai123/ziwei-doushu/releases/tag/v4.0-13d)）

v5.0 由 2026-12-12 線上正式站引擎與斷語庫確定性生成（純本機 CPU 計算，不經 AI，同一輸入恆得同一輸出）：採用《斗數全書》默認廟旺亮度表、v3.1 本命 13 維口語精校 + 395 組本宮四化融合與本盤核註、重點標粗（`**...**`），並完整保留倪海廈《天紀》集數時間碼引證與《紫微斗數全書》古籍出處。

#### 規格（`v5.0-1950-2050`）

| 項目 | 說明 |
|------|------|
| 命盤數 | **885,360 張**（公曆 **1950–2050 共 101 年** × 真實每月天數 × 12 時辰 × 男女） |
| 解讀段數 | **11,509,680 段**（每張盤純本命 13 維） |
| 維度 | 命格總覽、性格、感情、事業、財運、健康、兄弟、子女、遷移、人際、田宅、福德、父母 |
| 大小 | 解壓後 **68.52 GB**；壓縮後 **332.0 MB**（101 個年份文件，`zstd -12 --long=27`；另有全年份一鍵總包 `ziwei-interp-v5-1950-2050-all.tar`，332.2 MB） |
| 正文 | 約 **251 億字**，平均每張盤約 2.84 萬字 |
| 亮度口徑 | 《斗數全書》默認口徑（QS），含主星、六吉六煞及天姚/天刑/天喜/大耗/解神/截空/副截/旬空等雜曜 |
| 生成方式 | 排盤引擎 + 斷語庫確定性生成，不經 AI，同一輸入恆得同一輸出 |
| 內容版本 | `fc5585a1e513`（與線上 2026-12-12 正式版同期的 `ANALYSIS_CONTENT_VERSION`） |

**每行一張盤**（JSON Lines，與 v4.0 字段 100% 兼容）：

| 字段 | 含義 |
|------|------|
| `k` | 鍵：`YYYY-MM-DD-时辰序号-性别`，如 `1990-01-01-0-male` |
| `y` / `m` / `d` | **公曆**出生日期；只含真實存在的日期（不再有 2 月 30 日之類） |
| `h` | **時辰序號 0–11**（子 = 0 …… 亥 = 11），不是鐘點；對照表見下一節 |
| `g` | `male` / `female` |
| `ms` | 命宮第一顆主星；命宮無主星時為 `null` |
| `t` | 各維字數 |
| `c` | 13 維解讀全文（Markdown），鍵為 `overview` / `personality` / `love` / `career` / `wealth` / `health` / `family` / `children` / `move` / `friends` / `home` / `spirit` / `parents` |

**口徑說明**
- 是本命盤視圖的無年代綁定解讀；網站上按讀者當前虛歲/大限流年動態拼接的階段句、合盤、3D 方位參考及 AI 對話不在 v5.0 數據集裡（需要全 12 步大限與 1–120 歲流年請使用上方 `final-edition`）。
- 按時辰序號直接排盤，未按出生地做真太陽時校正。

#### 下載與解壓（`v5.0-1950-2050`）

```bash
# 一次下全部 101 年總包（332 MB）
gh release download v5.0-1950-2050 --repo Renhuai123/ziwei-doushu -p "ziwei-interp-v5-1950-2050-all.tar"
# 只要某幾年就只下那幾年，例如 1990 年
zstd -d --long=27 year-1990.jsonl.zst          # 得到 year-1990.jsonl
shasum -a 256 -c SHA256SUMS.txt --ignore-missing # 校驗
```

`--long=27` 必須帶上（壓縮時用了長窗口）。Windows 可用 [zstd 官方發佈包](https://github.com/facebook/zstd/releases) 裡的 zstd.exe，參數相同。

### 引文說明

解讀裡引用的倪海廈《天紀》原話**不屬於本數據集的授權範圍**：它們是為說明斷語出處而註明集數與時間碼的簡短引用，著作權歸原權利人；要把這些原話單獨成批使用，按第五章倪師原話的 [CC BY-NC-SA 4.0](./docs/tianji-ziwei/LICENSE.md) 處理。《紫微斗數全書》原文屬公有領域。

### 許可（`v5.0-1950-2050`）

與 v3.0 / v4.0 / v6.0 相同：**CC BY 4.0，可自由商用，唯一要求是保留來源標註**（上面「引文說明」裡的倪師原話除外），完整條款見 [DATASET-LICENSE](./DATASET-LICENSE)。引用時請寫：

> 本項目使用了 **紫微斗數開源解讀數據集 v5.0**（885,360 張命盤 × 13 維，1950–2050）
> 來源：Ouranic（https://ouranic.cn / https://ouranic.ai）· https://github.com/Renhuai123/ziwei-doushu
> 作者：王多魚AI

---

## 二、51.8 萬命盤樣本數據集

> **下載位置：本倉庫右側 [Releases](https://github.com/Renhuai123/ziwei-doushu/releases/tag/v3.0-samples) 頁面**

我們開源了一套完整的紫微斗數命盤樣本數據集，覆蓋 **51.8 萬種排盤組合**（年 60 × 月 12 × 日 30 × 時 12 × 性別 2），每條樣本包含完整的命盤結構和基於倪海廈體系的解讀文本。

### 2.1 數據規格

| 項目 | 說明 |
|------|------|
| 樣本數量 | **518,400 條** |
| 總大小 | 壓縮後 5.5 GB（分 3 卷），解壓後 33.1 GB |
| 體系 | 倪海廈《天紀》正統（純飛星派已下線） |
| 內容 | 命盤 JSON + 13 主題解讀文本（命格總覽、財運、事業、感情、健康等） |
| 驗證 | 男女命差異化 100%、健康含子午流注 100%、女命含婦科保養 100% |
| 口徑 | 由 **v3 版排盤引擎 + 當期斷語庫**生成；線上引擎在持續更新，新版輸出與本數據集可能有差異 |

**字段口徑**（每條樣本由 `birthInfo` 生成，常被看錯的是 `hour`）：

| 字段 | 含義 |
|------|------|
| `birthInfo.year` / `month` / `day` | **公曆**出生日期：1924–1983 年（一個完整甲子），每月取 1–30 日 |
| `birthInfo.hour` | **時辰序號 0–11**，不是 0–23 點鐘：子 = 0、丑 = 1 …… 亥 = 11 |
| `birthInfo.gender` | `male` / `female` |
| `birthInfo.longitude` | 固定 120（東經 120°，未做各地真太陽時校正） |
| 文件名 `YYYY-MM-DD-hHH-性别.json` | 其中 `hHH` 同樣是時辰序號，例如 `h11` 是亥時，不是上午 11 點 |

時辰序號與鐘點對照：

| 序號 | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 時辰 | 子 | 丑 | 寅 | 卯 | 辰 | 巳 | 午 | 未 | 申 | 酉 | 戌 | 亥 |
| 鐘點 | 23–1 | 1–3 | 3–5 | 5–7 | 7–9 | 9–11 | 11–13 | 13–15 | 15–17 | 17–19 | 19–21 | 21–23 |

23:00–23:59 出生（晚子時）按次日排盤、時辰取 0；00:00–00:59 出生（早子時）按當日排盤、時辰同樣取 0。

**已知問題：約 2,520 條樣本的日期並不存在。** 生成時每個月都取了 1–30 日，所以 2 月 30 日，以及非閏年的 2 月 29 日也生成了樣本，共 105 個日期 × 12 時辰 × 2 性別 = 2,520 條，佔 0.49%。v3 引擎遇到這類日期不報錯，而是順延成 3 月 1–2 日排盤，所以這些樣本的內容與對應的 3 月 1–2 日樣本重複。使用時請過濾掉：`month = 2` 且 `day = 30`，或 `month = 2` 且 `day = 29` 且該年不是閏年。引擎從 2026-10-03 起會直接拒絕不存在的日期，下一版數據集不會再有這類樣本。

### 2.2 下載方式

前往 [Releases](https://github.com/Renhuai123/ziwei-doushu/releases/tag/v3.0-samples) 下載以下文件：

```
ziwei-samples-v3-part1.zip.001  (1.9 GB)
ziwei-samples-v3-part2.zip.002  (1.9 GB)
ziwei-samples-v3-part3.zip.003  (1.8 GB)
SHA256SUMS.txt                  (校验文件)
```

下載後合併解壓：

```bash
# macOS / Linux
cat ziwei-samples-v3-part*.zip.* > combined.zip
unzip combined.zip

# Windows (PowerShell)
Get-Content ziwei-samples-v3-part*.zip.* -Encoding Byte -ReadCount 0 | Set-Content combined.zip -Encoding Byte
Expand-Archive combined.zip
```

### 2.3 用途

- 微調小模型的訓練語料（51.8 萬 input-output 配對）
- AI 對話的 RAG 檢索源
- 修改 `patterns.ts` 後做 A/B 基線對比
- 紫微斗數研究與數據分析

### 2.4 數據許可與引用

📂 **完全開源 · 可自由商用** —— 你可以在任何項目裡使用這套數據，包括但不限於：

- 商業產品 / SaaS / 付費應用
- AI 模型微調（開源或閉源模型均可）
- 二次開發、再分發、衍生數據集
- 學術研究、技術博客、教學課程

無需付費、無需申請、無需事先告知。

**唯一的要求是保留數據來源標註（attribution）**：

> 本項目使用了 **紫微斗數開源樣本數據集 v3.0**（518,400 條）
> 來源：https://github.com/Renhuai123/ziwei-doushu
> 作者：王多魚AI

放在哪裡都行：

- **網頁 / 產品**：About 頁 / 關於我們 / 數據來源 / 頁腳，寫一行鏈接即可
- **AI 模型**：模型卡（Model Card）或數據集卡（Dataset Card）的 "Training Data" 字段
- **學術論文**：參考文獻或致謝章節
- **二次發佈的數據集**：README 或 metadata 文件裡註明上游來源

僅此一條，其餘都自由。完整條款見 [DATASET-LICENSE](./DATASET-LICENSE)。希望這套數據能幫你做出好東西 —— 做出來記得來小紅書 / 抖音 / 閒魚 **@王多魚AI** 打個招呼 👋

---

## 三、快速開始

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

本地驗證：

```bash
npm run typecheck   # TypeScript 全量类型检查
npm test            # 排盘引擎回归（768 盘 × 紫微铁律、夏令时、立春边界、红鸾天喜、样本时辰一致性、时辰序号边界、日期合法性、同宫双四化）
```

每次 push 與 PR 都會在 GitHub Actions 上跑同一套（見 [`.github/workflows/ci.yml`](./.github/workflows/ci.yml)）。

> **注意：開源版不含後端 API 路由。**排盤、命盤展示、合盤起盤都在瀏覽器裡用本倉庫的引擎完成，**不需要任何 API Key**。AI 解讀（`/api/interpret`）和合盤 AI 分析（`/api/heming`）需要你自己實現接口；沒實現之前，這兩處會直接提示「開源版不含該接口」，配置 API Key 也不會變成可用（#30 就是這個原因）。

---

## 四、排盤引擎

排盤內核全部在 `lib/ziwei/`。

### 4.1 能做到什麼（與常見排盤庫的差異）

| 能力 | 說明 |
|------|------|
| **真太陽時校正** | 按出生地經度算時差 + 均時差，避免東西向差一個時辰 |
| **中國夏令時** | 1986–1991 年的夏令時區間自動判定（只判定、不自動扣除；鐘錶讀數由用戶確認後用 `clock-adjust.ts` 換成標準時間） |
| **閏月四種口徑** | 閏月歸前月 / 歸後月 / 按日切分 / 按本月，可配置，不寫死一派 |
| **晚子時換日** | 23:00–23:59 按次日排盤、00:00–00:59 按本日；填了出生地時按真太陽時判斷（與時辰同一口徑）；換日策略可切換 |
| **星曜亮度 7 檔** | 廟 / 旺 / 得 / 利 / 平 / 不 / 陷，另保留 3 檔粗分類做顯示降級 |
| **亮度流派可切換** | 不同流派（含主流排盤軟件的不同版本）對輔星亮度判法不一致，做成開關而非寫死 |
| **四化與飛星** | 生年四化、大限 / 流年四化、飛星自化 |
| **十二神煞** | 本命層按生年支起，流年層改按流年支起 |
| **格局判定** | 1100+ 行規則庫（紫府同宮、日月並明、七殺朝斗等） |

### 4.2 文件怎麼分

| 文件 | 說明 |
|------|------|
| `algorithm.ts` | 完整排盤流程：安命宮、定五行局、安十四主星、安輔星、排大限流年 |
| `constants.ts` | 天干地支、十四主星、輔星常量 |
| `sihua.ts` | 四化飛星系統（祿權科忌），含各天干四化對照表 |
| `patterns.ts` | **1100+ 行格局知識庫**：紫府同宮、日月並明、七殺朝斗等經典格局判定規則 |
| `heming-knowledge.ts` | 合盤方法論：倪師體系下雙盤比對邏輯 |
| `types.ts` | TypeScript 類型定義 |
| `cities.ts` | 中國城市經緯度，用於真太陽時校正 |
| `famous.ts` | 歷史名人命盤示例數據 |
| `school-data.ts` / `school-tables.generated.ts` / `school-config.ts` | 星曜亮度流派數據與對照表、閏月與晚子時口徑配置 |
| `shier-shen.ts` | 十二神煞（本命按生年支起、流年層按流年支起） |
| `true-solar-time.ts` | 真太陽時校正（經度差 + 均時差） |
| `dst-cn.ts` | 中國 1986–1991 夏令時年份與區間 |
| `clock-adjust.ts` | 鐘錶讀數按分鐘平移成標準時間（跨日不改） |
| `yunxian-context.ts` | 運限上下文（含童限處理） |
| `lunar-solar.ts` | 農曆 / 公曆互轉與閏月邊界 clamp |

### 4.3 古籍原文（`lib/classics/`）

- **骨髓賦**（`gusuifu.ts`）— 紫微斗數核心歌訣
- **紫微斗數全集**（`quanji.ts`）— 清代古本
- **紫微斗數全書**（`quanshu.ts`）— 陳希夷傳本

### 4.4 SEO 知識圖譜（`lib/seo/`）

14 主星 × 12 宮位的結構化知識數據，可用於內容生成或知識庫構建。

---

## 五、倪師《天紀·紫微斗數》原話

![倪海廈《天紀·紫微斗數》一圖看全](./docs/tianji-ziwei/overview.png)

倪海廈《天紀》紫微斗數部分的原話共 **1848 條**：正課 14 講（第 2–15 講上半）加 2 段補充，按講分成 16 個文件，放在 [`docs/tianji-ziwei/`](./docs/tianji-ziwei/)。每條都帶出處時間，點一下就跳回 B 站原視頻的那一秒。

- **怎麼讀**：先在上圖裡找到想看的主題，再點進對應那一講，比如 [5上](./docs/tianji-ziwei/5%E4%B8%8A.md)（紫微在子）、[13上](./docs/tianji-ziwei/13%E4%B8%8A.md)（殺破狼、科權祿三會）。
- **從哪來**：取自我們整理的天紀語料庫（語料庫本身不公開），這裡收的是其中紫微斗數的部分。
- **能不能商用**：**不能**。這一章的內容單獨採用 CC BY-NC-SA 4.0，詳見[九、協議](#九協議)。

---

## 五·新、160 萬幀逐幀精讀（2026-11-13）

> **目錄：[`research/nishi-video-reading/`](./research/nishi-video-reading/README.md)**（原姊妹倉 nishi-ziwei-video-reading，2026-11-13 連同提交歷史併入本倉）

**做了什麼**：用多家大模型把倪海廈《天紀》紫微斗數 17 集講課視頻一幀不漏地讀一遍（**1,604,675 幀**），把他講的方法、板書、後期貼上的電子命盤、「這裡 / 這個」指的是哪，整理成每條都能指回集號、時間碼和幀號的康奈爾筆記。之所以逐幀：視頻裡大量信息不在字幕裡——黑板上寫了什麼、指著哪一宮說「這裡」、剪輯貼上的命盤標了什麼，只看字幕會丟一半。

**怎麼做**（一句一層）：

- **逐幀層**：DeepSeek 每窗 12 幀逐幀讀，記下每一幀在做什麼（寫板書、用手指、字幕說了什麼），17 集 133,731 窗全部跑滿；幀號按窗口位置對回，不用模型抄的。
- **疊圖層**：剪輯後期貼上的電子命盤是印刷字、全片最清楚，由 Claude 兩遍獨立轉寫 → 逐格比對 → 看原圖裁定，再用蘋果系統文字識別交叉核對；定稿 1,726 個疊圖狀態、16.3 萬字，看不清的佔 0.98%。
- **指代層**：程序找出「這裡 / 這個 / 這邊」2,869 處，出題 2,805 道，Claude 看說出前後的原幀、指尖停頓幀和手部裁片逐題盲標。
- **按句拼接**：以蘋果字幕參照軌為時間軸，程序給每句字幕掛上逐幀層、逐字語音、疊圖、板書、指代，不調接口、不靠模型。
- **康奈爾筆記**：按講題、命例切塊，每塊一個 Claude 子代理照材料寫，程序逐條核對引文、板書、指代、疊圖；每條標依據〔口述〕〔疊圖〕〔板書〕〔指代〕〔推斷〕。

幾條規矩：只依據視頻本身，不摻《紫微斗數全書》等外來材料；看不清就寫「視頻未顯示」，不猜、不按紫微知識補字；每一層先用小樣本考（小考 5 個實驗），門檻事先定好，不過線就改方案、不降標準。

**成績**

| 項 | 結果 |
|---|---|
| 逐幀層 | 133,731 / 133,731 窗，2026-11-13 全部跑滿 |
| 指代層 | 2,805 / 2,805 道題標完 |
| 康奈爾筆記 | 17 / 17 集出稿：1,734 個提示、6,413 條 |
| 引文核對 | 〔口述〕裡引的原話 14,825 段，14,824 段在字幕裡原字找到（剩 1 段只在語音裡，已註明） |
| 待核 | 拿不準的 2,613 處單列，不混進正文 |

**片源上限**：有些信息視頻本身就給不出，不是沒做，全部寫明。

| 項 | 數字 | 樣本 |
|---|---|---|
| 「這裡 / 這個」看不出指哪 | 2,805 道題裡 1,191 道（42.5%）看不出或拿不準；能確定的 1,614 道里，真在指 816 道（佔全部 29.1%）、口頭用法 798 道（28.4%） | 全量：17 集全部題目 |
| 粉筆板書認不出 | 228 個字位裡 146 個（64%） | 只有小考樣本（30 個板書格）；全量沒有逐字轉寫板書，筆記只錄看得清的 |
| 電子疊圖（印刷字，最清楚）只佔時長 | 53,491 秒裡 15,586 秒（29.1%） | 全量：17 集每秒 1 幀打分 |

**公開摘要**：17 集每集一份、共 344 條要點，見 [`summaries/`](./research/nishi-video-reading/summaries/README.md)。倪師原話只引短句，每條附時間碼，點開跳到 B 站那一秒；不放截圖和視頻畫面，不公開從命盤反推的生辰。摘要是對講課內容的學習整理，不代表我們的判斷，也不構成醫療、婚姻、投資等建議。

**康奈爾筆記全文**（2026-11-20 起公開）：見 [`康奈尔笔记/`](./research/nishi-video-reading/康奈尔笔记/)，圖文合一——每條〔板書〕後面緊跟一幅我們重畫的示意圖（共 193 幅），命例旁邊是逐格重畫的命盤（共 26 張），都不是視頻截圖。

**研究目錄導覽**

| 位置 | 內容 |
|---|---|
| [`README.md`](./research/nishi-video-reading/README.md) | 首頁：16 個圖文案例畫廊、17 集圖文筆記目錄、流程、片源上限、現狀 |
| [`康奈尔笔记/`](./research/nishi-video-reading/康奈尔笔记/) | 17 集筆記全文，圖文合一；每集 `图/` 裡是示意圖（`图NN.svg`）和命盤（`命盘-*.svg`） |
| [`summaries/`](./research/nishi-video-reading/summaries/README.md) | 17 集公開摘要 |
| [`docs/工作记录.md`](./research/nishi-video-reading/docs/%E5%B7%A5%E4%BD%9C%E8%AE%B0%E5%BD%95.md) | 按時間的全過程：做了什麼、每個數字的出處、走過的彎路 |
| `docs/` 其餘文件 | 方案與兩輪獨立終審、小考五個實驗的報告、標註說明、疊圖定稿說明、康奈爾筆記模板 |
| `prompts/`、`scripts/` | 提示詞與全部腳本：抽樣、逐幀層調度、本機預處理、指代盲標、按句拼接、切塊、校驗渲染、疊圖處理、出圖 |

各家接口的鑰匙不在倉庫裡；腳本里的路徑按我們本機的目錄寫，復現時請改成自己的。許可見[九、協議](#九協議)。

---

## 六、界面是一份 Demo

界面代碼在 `app/` 與 `components/`。倉庫裡的界面是**一套最小可運行示例**，作用是把排盤引擎跑起來、把盤畫出來，方便你在它基礎上做自己的產品。**線上商業版的界面不在開源範圍內**，兩者差距很大：

| 頁面 / 組件 | 本倉庫（Demo） | 線上商業版 |
|------|------|------|
| 排盤頁 `app/chart/page.tsx` | 75 行 | 1227 行 |
| 解讀面板 `InsightPanel` | 467 行 | 5088 行 |
| 命盤方格 `ChartBoard` | 285 行 | 1334 行 |
| 宮位格 `PalaceCell` | 201 行 | 1192 行 |
| 合盤頁 `app/heming/page.tsx` | 368 行 | 1937 行 |

**Demo 能跑通的**：出生信息表單、命盤方格與宮位詳情、本命 / 大限 / 流年切換、古籍閱讀器（全文搜索）、命理百科（14 主星 × 12 宮位）、亮暗主題、移動端適配。

**Demo 裡沒有的**：線上重做過的交互界面、AI 流式解讀、合盤圖譜、分享卡片，以及**斷語內容本身**（`db-analysis.ts` 是佔位實現）。也就是說，Demo 畫得出盤，但給不出線上那套解讀。

---

## 七、開源邊界：什麼不在裡面

| | 內容 |
|---|---|
| ✅ **開源** | 排盤引擎（`lib/ziwei/`）、古籍公版原文（`lib/classics/`）、SEO 知識圖譜（`lib/seo/`）、Demo 界面、51.8 萬樣本數據集 v3.0、13 維解讀數據集 v4.0、百年本命 13 維解讀數據集 v5.0（1950–2050）、兩百年過渡版 v6.0（`v6.0-all-humanity`）、最終版全量開源數據集（`final-edition`，4713 BC–2099 AD，518,400 滿格閉環盤 / 8.96 億段 13 維 v3.2 解讀 + 全球真太陽時 + 陽宅 64 卦矩陣）、160 萬幀逐幀精讀的方法 / 腳本 / 提示詞與 17 集公開摘要（`research/nishi-video-reading/`）、三家獨立學習筆記（`research/nishi-video-reading-sanjia/`）、三家合併最終版（文字版、數據 JSON、示意圖、待解的疑問，`research/nishi-video-reading-final/`） |
| ❌ **不開源** | 斷語庫（`lib/ziwei/db-analysis.ts` 是佔位，線上是上萬行的 13 主題斷語）、AI 解讀 prompt、後端 API（`/api/interpret` 等）、用戶系統（登錄 / 會員 / 支付）、服務端安全（簽名、防刷、水印）、部署配置、160 萬幀精讀用到的視頻畫面 / 幀圖片（康奈爾筆記全文 2026-11-20 起已公開） |

如果你需要 AI 解讀能力，可以參考 `lib/ziwei/patterns.ts` 和 `heming-knowledge.ts` 裡的知識庫，結合任意 LLM 自行構建 prompt。

---

## 八、維護節奏與貢獻

這個倉庫是**排盤引擎 + 數據集的開放快照**，不是一個全職維護的開源產品，說清楚免得大家猜：

- **引擎同步**：隨線上發版同步 `lib/ziwei/` 的引擎層並打 tag；斷語庫、AI 解讀、商業站前端不在同步範圍內。
- **Issue**：會看，但回覆可能不及時；帶復現步驟或具體盤例（年月日時 + 性別 + 哪一條不對）的問題優先處理。
- **PR**：歡迎，尤其是迴歸測試、口徑修正、文檔。動到排盤口徑的改動請附上依據（古籍原文或可核對的對照）。

---

## 九、協議

本倉庫分五部分授權。除倪師原話目錄**不許商用**外，其餘都是寬鬆協議，**商用沒有限制**：

| 內容 | 協議 | 簡單說 |
|------|------|--------|
| **代碼**（`lib/`、`app/`、`components/`） | [MIT License](./LICENSE) | 拿去隨便用，保留 LICENSE 文件即可 |
| **數據**（Releases 中的 51.8 萬樣本數據集 v3.0、13 維解讀數據集 v4.0、百年本命數據集 v5.0、全人類全生命週期數據集 v6.0） | [CC BY 4.0](./DATASET-LICENSE) · 要求 attribution | 科研 / AI 訓練 / 商用皆可，**註明數據來源 Ouranic 即可** |
| **古籍原文**（骨髓賦、紫微斗數全集 / 全書等） | Public Domain | 古書都是公有領域，不存在版權 |
| **倪師原話**（[`docs/tianji-ziwei/`](./docs/tianji-ziwei/)） | [CC BY-NC-SA 4.0](./docs/tianji-ziwei/LICENSE.md) | 可以引用、轉載，註明出處；**不許商用**，改編後用同樣協議 |
| **研究目錄**（[`research/nishi-video-reading/`](./research/nishi-video-reading/) 160 萬幀逐幀精讀、[`-sanjia/`](./research/nishi-video-reading-sanjia/) 三家獨立學習筆記、[`-final/`](./research/nishi-video-reading-final/) 三家合併最終版） | 代碼 [MIT](./research/nishi-video-reading/LICENSE)；文檔 CC BY 4.0（沿用原倉庫） | 代碼拿去隨便用；文檔轉載註明出處；**其中引用的倪師原話短句不在授權內** |

**研究目錄裡的倪師原話**：公開摘要和文檔裡引用的倪師原話短句不在上表 MIT / CC BY 4.0 的授權範圍內，著作權歸原權利人，只作學習引用；要把這些原話單獨成批使用，按第五章倪師原話的 [CC BY-NC-SA 4.0](./docs/tianji-ziwei/LICENSE.md) 處理。

**一句話**：代碼和數據拿去用，商用也行，把來源鏈接帶上就行；倪師原話只限非商業的學習研究（數據集解讀、研究目錄裡引用的倪師原話同樣不在授權範圍內）。

---

## 十、關於與聯繫

### 項目理念

見本頁開頭。想自己搭？代碼都在這裡，拿去用。嫌麻煩？來 [ouranic.cn](https://ouranic.cn/?from=gh-readme-hant) 直接用。

### 技術棧

- **框架**：Next.js 16（App Router）
- **語言**：TypeScript
- **樣式**：Tailwind CSS + CSS Variables 設計系統
- **排盤**：基於 [iztro](https://github.com/SylarLong/iztro) + lunar-javascript
- **動畫**：Framer Motion

### 聯繫

- 線上平臺：[ouranic.cn](https://ouranic.cn/?from=gh-readme-hant)（已完成 ICP 備案：京ICP備2026069066號-1）
- 提問題、提修復：見 [CONTRIBUTING.md](./CONTRIBUTING.md)；使用交流請到 [討論區](https://github.com/Renhuai123/ziwei-doushu/discussions)
- 💕 發財的小手點一下：小紅書 / 抖音 / 閒魚 / X 關注 **王多魚AI**，第一時間看上線 + 解鎖更多紫微乾貨～
