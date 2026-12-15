<div align="center">

# 紫微斗數 · 開源排盤引擎

### 算法是公開的傳統智慧，不應該被鎖在圍牆裡

[![CI](https://github.com/Renhuai123/ziwei-doushu/actions/workflows/ci.yml/badge.svg)](https://github.com/Renhuai123/ziwei-doushu/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/code-MIT-blue.svg)](./LICENSE)
[![Dataset: CC BY 4.0](https://img.shields.io/badge/dataset-CC%20BY%204.0-green.svg)](./DATASET-LICENSE)

[简体中文](./README.md) · **繁體中文** · [English](./README.en.md) · [日本語](./README.ja.md)

</div>

## 一、計畫背景與現狀

紫微斗數根據出生年月日和時辰，把星曜排入十二宮。本計畫以倪海廈的《天紀》課程為線索，整理課堂上的圖文資料，並公開排盤規則和程式碼，方便讀者**對照原課學習，按相同的條件重算**。

整理課程時，我們發現有些話離開板書就很難讀懂。倪老師講三方四正，邊畫命盤邊說「命宮在這裡」。等他移開手，才看清[黑板上的「命」字](https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P03.html#块14-说法26)寫在「巳」旁邊。只看字幕，就漏掉了這個「巳」字。

排盤也有類似的問題。即使輸入同一個出生時刻，是否校正真太陽時、晚子時算哪一天，都可能改變結果。把這些選擇寫明白，讀者才能看出兩張盤從哪一步開始不同。

**[課堂筆記](https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/)** · [線上排盤](https://ouranic.cn/?from=gh-readme-hant) · [下載資料](#datasets) · [本機執行](#start)

## 二、研究方法與工程實作

1. **分段記錄。** 按授課順序把 17 集影片分成 613 段。Astra、Kimi 和 DeepSeek 各自做筆記，再將[同一段的三份紀錄](https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-14.html)並排對讀。
2. **核對原課。** 口述有疑問，就查字幕、聽原聲。要辨認手勢和板書，就連看前後幾幀。[選用筆記時](./research/nishi-video-reading-final/README.md#三怎么做出来的)隱去紀錄者的名字，難以辨認的地方保留不同讀法。
3. **驗證排盤。** 把曆法換算、時辰劃分和安星規則寫成程式碼，用[同一組範例](./scripts/regression/)重算。比如 [2000 年 1 月 31 日 23:30](./scripts/regression/form-true-solar-day.test.ts)，按預設值校正為真太陽時後，東經 120° 已到次日子時，東經 100° 還在當日亥時。
4. **編制索引。** 用 Ouranic v3.2 生成解讀，再把公曆日期與命盤編號對應起來。查一張盤時，[日期索引](#offline)會給出對應的檔名。

## 三、計畫成果

<table>
  <thead>
    <tr><th width="94">公開成果</th><th>可以用來做什麼</th></tr>
  </thead>
  <tbody>
    <tr><td><a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/">課堂筆記</a></td><td>按時間查閱《天紀》的 26,337 條課堂紀錄，對照口述、板書和手勢。</td></tr>
    <tr><td><a href="#engine">排盤引擎</a></td><td>用開源程式碼在本機排盤，核對十二宮的星曜分佈和四化。</td></tr>
    <tr><td><a href="#datasets">命盤資料集</a></td><td>按出生時間檢索 518,400 張命盤，查本命、大限與流年。</td></tr>
  </tbody>
</table>

<a name="一本輪更新2026-12-15"></a>

<a name="latest"></a>

### 本輪更新（2026-12-15）

<a name="天紀課堂筆記校訂"></a>

**《天紀》課堂筆記校訂**　這次複查了 418 條紀錄，包括上次留下的 74 處疑問和 344 條相關紀錄。其中 272 條改了正文，146 條只補了校記。原有疑問釐清了 29 條，餘下 45 條。另有 3 條從「確定」改為「可能」。

> **確定 26,289 條 · 可能 47 條 · 無法確定 1 條**
>
> 分級只表示我們對原話和畫面有多大把握。筆記由 AI 與程式整理，尚未逐條人工核對。

[48 條待核紀錄](https://renhuai123.github.io/nishi-ziwei-biji/daijie/) · [P15 未辨出的字](https://renhuai123.github.io/nishi-ziwei-biji/daijie/#P15-块16-说法20) · [校訂紀錄](./research/nishi-video-reading-final/更新记录.md)

<details>
<summary>校訂舉例 · P25「速喜」在黑板上怎麼寫？</summary>

[這段課](https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P25.html#块17-说法5)裡，老師口中說的是「速喜」，黑板上重寫的白字卻像「連」。這次把聽見的和看見的分開記，也保留了[當時的畫面](https://renhuai123.github.io/nishi-ziwei-biji/daijie/#P25-块17-说法5)。

</details>

<a name="紫微斗數資料集最終版"></a>

**紫微斗數資料集最終版**　每張盤都有本命、十二步大限和 1 至 120 歲的流年解讀，由 Ouranic v3.2 生成。整套壓縮後約 38.58 GB。只查一張盤，可以先下載索引，再取對應的甲子檔案。

[查一張盤](#offline) · [下載最終版](https://github.com/Renhuai123/ziwei-doushu/releases/tag/final-edition) · [下載輕量版](https://github.com/Renhuai123/ziwei-doushu/releases/tag/v5.0-1950-2050)

<a name="目錄"></a>

---

[圖文示例](#lessons) · [排盤引擎](#engine) · [開源範圍](#scope) · [參與校訂](#contribute) · [使用許可](#license) · [歷次更新](#history)

<a name="lessons"></a>
<a name="上一輪更新2026-12-06"></a>
<a name="這裡有什麼從哪兒看"></a>

### 跟著課堂讀

**命宮在巳，三方四正要看哪幾宮？** 在 [P03 的這段課](https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-14.html)裡，先看巳、酉、丑連成的三角形，再沿斜線看對宮亥。點圖可以並排看三份筆記，比較各自怎麼畫這幾條線。

<p align="center">
  <a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Astra/%E5%9D%9714-1.svg" alt="三方四正示意圖。巳、酉、丑連成三角，巳的對宮是亥。" width="440"></a><br>
  <sub>《天紀》P03　20:27–22:43　·　Astra 根據板書重繪</sub>
</p>

| 想怎麼讀 | 從這裡開始 |
| --- | --- |
| 跟著課堂讀 | [最終版網頁](https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/)按時間排列。藍框標出選用的筆記，紫框標出重新核對的寫法。 |
| 對照原來怎麼記 | [三份獨立筆記](./research/nishi-video-reading-sanjia/)保留了各自的圖和文字，可以從 [80 個對照案例](./research/nishi-video-reading-sanjia/README.md#三80-个案例三家画同一处)讀起。 |
| 下載和檢索 | [文字版](./research/nishi-video-reading-final/最终版/)每集一份。[JSON](./research/nishi-video-reading-final/数据/)可按集、塊和說法編號定位。 |
| 查一句原話 | [原話索引](#quotes)按講次整理，點時間可以回到影片。 |
| 幫忙辨認 | [待核清單](./research/nishi-video-reading-final/待解的疑问.md)列出看不清的字、手勢和聽不清的地方，可逐條補充線索。 |

<a name="看圖瞭解這項工程"></a>

<details>
<summary>看 P01 的五張示例圖</summary>

以下截圖保留了當時的頁面。點圖可以打開對應位置，看校訂後的筆記。

**1　同一段話的三份筆記，選用的寫法帶有邊框。**

<p align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P01.html#第17块"><img src="./docs/final-showcase/final-rows.png" width="860" alt="同一段話的三份筆記，選用的寫法帶有邊框。"></a></p>

**2　同一塊板書，三份筆記各自畫了圖。**

<p align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P01.html#第17块"><img src="./docs/final-showcase/final-drawings.png" width="860" alt="同一塊板書，三份筆記各自畫了圖。"></a></p>

**3　課堂畫面旁列出時間、原話和筆記，方便逐句對照。**

<p align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/biji/P01-Astra.html"><img src="./docs/final-showcase/cornell-notes.png" width="860" alt="課堂畫面旁列出時間、原話和筆記，方便逐句對照。"></a></p>

**4　按集比較條數、時間和引文。表中數字只統計記錄情況。**

<p align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01.html"><img src="./docs/final-showcase/three-models-glance.png" width="860" alt="按集比較條數、時間和引文。表中數字只統計記錄情況。"></a></p>

**5　上版曾存疑的箭頭。校訂後可以辨出，箭尖呈淺弧。**

<p align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/daijie/#P01-块16-说法11"><img src="./docs/final-showcase/open-questions.png" width="860" alt="上版曾存疑的箭頭。校訂後可以辨出，箭尖呈淺弧。"></a></p>

</details>

<details>
<summary>三份筆記怎樣合成一份？各集進度與下載入口</summary>

GPT-6.2 Astra、Kimi K3.1 Pro 和 DeepSeek V4.1 Flash 各自整理了 17 集課。我們按講課順序把它們分成 613 段，逐條對照字幕、錄音和畫面。每段在筆記裡稱為一「塊」。

最終版選用了 Astra 的 18,234 條、Kimi 的 3,827 條、DeepSeek 的 1,406 條，另有 2,870 條按複核結果重新寫過。三份原稿仍可查閱。校訂由 AI 輔助完成，尚未經過人工逐條驗證。

[整理方法](./research/nishi-video-reading-final/README.md#三怎么做出来的) · [各集統計](./research/nishi-video-reading-final/数据/统计.json)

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

</details>

<a name="datasets"></a>
<a name="二新最終版開源數據集-final-edition2026-12-15"></a>

<a name="二資料集與離線查詢"></a>

## 資料集與離線查詢

選版本時，先看需不需要大限和流年。只讀本命可以按公曆年份下載，查運限則按出生日期找對應的甲子檔案。

| 版本 | 收錄內容 | 壓縮後 |
| --- | --- | ---: |
| [最終版](https://github.com/Renhuai123/ziwei-doushu/releases/tag/final-edition) | 518,400 張盤，含本命、大限、流年，附曆法索引 | 38.58 GB |
| [輕量版 v5.0](https://github.com/Renhuai123/ziwei-doushu/releases/tag/v5.0-1950-2050) | 1950–2050 年，885,360 張盤的本命解讀 | 332 MB |

<a name="offline"></a>
<a name="下載流式解壓與離線查詢final-edition"></a>

### 按日期查一張盤

下面以 1985 年 7 月 4 日上海時間 20:10 為例。需要 Node.js 18 或以上版本、[GitHub CLI](https://cli.github.com/) 和 [zstd](https://github.com/facebook/zstd/releases)。也可以從[發布頁](https://github.com/Renhuai123/ziwei-doushu/releases/tag/final-edition)手動下載同名檔案，放在同一個空目錄裡。

**第一步　查檔名。** 下載索引、工具和校驗清單，在這個目錄裡執行以下指令。

```bash
gh release download final-edition --repo Renhuai123/ziwei-doushu \
  -p "solar-to-universal-bc4713-ad2099.jsonl.zst" \
  -p "global-true-solar-time.jsonl.zst" -p "yangzhai-64-tianji.json.zst" \
  -p "query-offline.mjs" -p "MANIFEST.json" -p "SHA256SUMS.txt"
shasum -a 256 -c SHA256SUMS.txt --ignore-missing
node query-offline.mjs --date 1985-07-04 --time 20:10 --gender male --city 上海 --dir .
```

**第二步　讀這張盤。** 找到輸出裡的 `datasetPointer.shardFile`。本例對應乙丑，檔名是 `jiazi-01-yichou.jsonl.zst`。換日期時，請按第一步的結果換檔名，同時改下面的查詢參數。

```bash
gh release download final-edition --repo Renhuai123/ziwei-doushu -p "jiazi-01-yichou.jsonl.zst"
shasum -a 256 -c SHA256SUMS.txt --ignore-missing
node query-offline.mjs --date 1985-07-04 --time 20:10 --gender male --city 上海 --dir . --extract
```

本例的命盤編號為 `01-05-17-10-male`。`--extract` 會顯示命盤摘要和本命節選。要讀取完整記錄，可在本機執行第一步輸出的 `datasetPointer.decompressCmd`。

<a name="規格final-edition"></a>

<details>
<summary>最終版的文件、欄位和資料量</summary>

[發佈清單](https://github.com/Renhuai123/ziwei-doushu/releases/download/final-edition/MANIFEST.json)列出了各文件的大小和校驗值。最終版由 Ouranic v3.2 生成，每張盤按 13 個主題整理。

| 項目 | 數量或範圍 |
| --- | --- |
| 曆法索引 | 公元前 4713 年至公元 2099 年，2,488,070 個公曆日期 |
| 命盤 | 60 個甲子檔案，每個 8,640 張，共 518,400 張 |
| 本命 | 每盤 13 段，共 6,739,200 段 |
| 大限 | 每盤 12 步，共 80,870,400 段 |
| 流年 | 每盤 1 至 120 歲，共 808,704,000 段 |
| 以上合計 | 896,313,600 段解讀 |
| 流月、流日、流時 | 另有 6,220,800 條移宮記錄 |
| 配套資料 | 241 個國家和地區、35,050 個地點的真太陽時資料，《天紀》陽宅 64 卦表 |
| 發佈文件 | 60 個甲子檔案、3 個配套資料檔案、查詢腳本、清單、校驗檔案，共 66 個 |

JSONL 原始大小為 2,362,348,330,494 字節，約 2.36 TB。處理時建議邊解壓邊讀。例如，安裝 [jq](https://jqlang.org/) 後，可以這樣查看乙丑文件的第一條記錄。

```bash
zstd -dc --long=27 jiazi-01-yichou.jsonl.zst | head -n 1 | jq '{k, jzName, wxj, mingBranch, natalKeys: (.natal|keys), daxianSteps: (.daxian|length), liunianAges: (.liunian|length), flow12: (.flow12|length)}'
```

v3.2 調整了同宮吉星與化忌並見時的處理，補充了文昌、文曲及日月化忌的說明。已發佈的文件保留生成時的內容。

</details>

<a name="輕量快速入門版百年本命-13-維解讀資料集-v502026-12-12"></a>

<details>
<summary>輕量版 v5.0 的下載與欄位說明</summary>

[下載全年份壓縮包](https://github.com/Renhuai123/ziwei-doushu/releases/download/v5.0-1950-2050/ziwei-interp-v5-1950-2050-all.tar)或單獨下載某一年。下面以 1990 年為例，請在新目錄裡執行，避免和其他版本的校驗檔案混在一起。

```bash
gh release download v5.0-1950-2050 --repo Renhuai123/ziwei-doushu \
  -p "year-1990.jsonl.zst" -p "SHA256SUMS.txt"
shasum -a 256 -c SHA256SUMS.txt --ignore-missing
zstd -d --long=27 year-1990.jsonl.zst
```

每行一張盤。全套 101 年共 11,509,680 段本命解讀。此版按時辰序號排盤，未按出生地校正真太陽時。

| 欄位 | 含義 |
|------|------|
| `k` | 編號為 `YYYY-MM-DD-时辰序号-性别`，如 `1990-01-01-0-male` |
| `y` / `m` / `d` | 公曆出生日期 |
| `h` | 時辰序號 0 至 11，子為 0，亥為 11 |
| `g` | `male` / `female` |
| `ms` | 命宮第一顆主星；命宮無主星時為 `null` |
| `t` | 各維字數 |
| `c` | 13 維解讀全文（Markdown），欄位名為 `overview` / `personality` / `love` / `career` / `wealth` / `health` / `family` / `children` / `move` / `friends` / `home` / `spirit` / `parents` |

</details>

<a name="二518-萬命盤樣本數據集"></a>
<a name="二新13-維解讀資料集-v402026-10-15"></a>

<details>
<summary>舊版下載和 v3.0 日期問題</summary>

| 版本 | 收錄範圍 | 壓縮後 |
| --- | --- | ---: |
| [v6.0](https://github.com/Renhuai123/ziwei-doushu/releases/tag/v6.0-all-humanity) | 1900–2099 年，516,984 張盤，含大限和流年 | 30.16 GB |
| [v4.0](https://github.com/Renhuai123/ziwei-doushu/releases/tag/v4.0-13d) | 1950–2026 年，674,976 張盤的本命解讀 | 161 MB |
| [v3.0](https://github.com/Renhuai123/ziwei-doushu/releases/tag/v3.0-samples) | 1924–1983 年，按每月 30 日生成的 518,400 條樣本 | 5.5 GB |

**使用 v3.0 前請過濾無效日期。** 舊版固定取每月 1 至 30 日，包括 2 月 30 日和非閏年的 2 月 29 日。共有 2,520 條這樣的樣本，內容會與 3 月初的記錄重複。最終版和 v3.0 的總數恰好相同，兩版的編號和取樣方式不同。

下載三個分卷和 `SHA256SUMS.txt` 後，可在 macOS 或 Linux 上合併。

```bash
shasum -a 256 -c SHA256SUMS.txt --ignore-missing
cat ziwei-samples-v3-part*.zip.* > combined.zip
unzip combined.zip
```

| 欄位 | 含義 |
|------|------|
| `birthInfo.year` / `month` / `day` | 出生公曆日期，1924–1983 年（一個完整甲子），每月取 1–30 日 |
| `birthInfo.hour` | 時辰序號 0 至 11，子為 0，丑為 1，依次至亥為 11 |
| `birthInfo.gender` | `male` / `female` |
| `birthInfo.longitude` | 固定 120（東經 120°，未做各地真太陽時校正） |
| 檔名 `YYYY-MM-DD-hHH-性别.json` | 其中 `hHH` 同樣是時辰序號，例如 `h11` 表示亥時 |

</details>

<a name="start"></a>

<a name="三快速開始"></a>

## 快速開始

只在本機排盤，可以直接執行倉庫裡的示例，無需下載資料集或配置密鑰。建議使用與[持續集成](./.github/workflows/ci.yml)相同的 Node.js 22。

```bash
git clone https://github.com/Renhuai123/ziwei-doushu.git
cd ziwei-doushu
npm ci
npm run dev
```

打開 [localhost:3000/chart](http://localhost:3000/chart)，填入出生日期、時間和地點。排好盤後，點開宮位看詳情，或切換本命、大限和流年。

<details>
<summary>修改程式碼後怎樣驗證？</summary>

在另一個終端進入倉庫目錄，先做類型檢查，再執行[排盤迴歸測試](./scripts/regression/)。

```bash
npm run typecheck
npm test
```

測試覆蓋公曆日期、夏令時、立春、閏月、時辰邊界、星曜和格局等。提交到主分支或發起拉取請求時，GitHub Actions 會執行同樣的檢查。

</details>

<a name="engine"></a>

<a name="四排盤引擎"></a>

## 排盤引擎

從 [`chart-entry.ts`](./lib/ziwei/chart-entry.ts) 看出生資訊怎樣傳給排盤引擎，再讀 [`algorithm.ts`](./lib/ziwei/algorithm.ts) 裡的安星過程。如果同一時刻排出了兩張不同的盤，可以先核對地點、閏月和晚子時設置。

| 要核對的地方 | 相關程式碼 |
| --- | --- |
| 出生時間 | [真太陽時](./lib/ziwei/true-solar-time.ts)按經度差和均時差校正。遇到[中國夏令時](./lib/ziwei/dst-cn.ts)，先確認鐘錶讀數，再[換算成標準時間](./lib/ziwei/clock-adjust.ts)。 |
| 跨月和換日 | [曆法轉換](./lib/ziwei/lunar-solar.ts)和[流派設置](./lib/ziwei/school-config.ts)處理閏月和晚子時。預設將 23 時至午夜前的子時歸入次日。 |
| 星曜與四化 | [亮度表](./lib/ziwei/school-data.ts)區分廟、旺、得、利、平、不、陷。[四化](./lib/ziwei/sihua.ts)包括生年、大限和流年。 |
| 格局與合盤 | [格局](./lib/ziwei/patterns.ts)包括紫府同宮、日月並明、七殺朝斗等。[合盤](./lib/ziwei/heming-knowledge.ts)另有雙盤對照說明。 |

<details>
<summary>更多源碼與古籍</summary>

[排盤源碼](./lib/ziwei/)還包括[類型定義](./lib/ziwei/types.ts)、[城市座標](./lib/ziwei/cities.ts)、[十二神煞](./lib/ziwei/shier-shen.ts)、[人物示例](./lib/ziwei/famous.ts)和[常量表](./lib/ziwei/constants.ts)。[星曜資料](./lib/seo/)按十四主星和十二宮排列。

[古籍目錄](./lib/classics/data/)收有[《骨髓賦》](./lib/classics/data/gusuifu.ts)、[《紫微斗數全集》](./lib/classics/data/quanji.ts)和[《紫微斗數全書》](./lib/classics/data/quanshu.ts)。

</details>

<a name="quotes"></a>

<a name="五倪師天紀紫微斗數原話"></a>

## 倪師《天紀·紫微斗數》原話

[按講次查原話](./docs/tianji-ziwei/)收了 14 講和 2 段補充，共 1,848 條短引文。想找「紫微在子」，可以看[第 5 講上](./docs/tianji-ziwei/5上.md)。想查「殺破狼」，可以看[第 13 講上](./docs/tianji-ziwei/13上.md)。點條目旁的時間，能回到原影片的相應位置。

講到父母、兄弟和子女時，倪老師也提到判斷六親有侷限。可以連着聽第 2 講上的[方法比較](https://www.bilibili.com/video/BV1KJsLekEfA?p=3&t=195)、[六親判斷](https://www.bilibili.com/video/BV1KJsLekEfA?p=3&t=1527)和[後面的解釋](https://www.bilibili.com/video/BV1KJsLekEfA?p=3&t=1543)。課程資料供學習參考。

<details>
<summary>展開各講主題圖</summary>

[![《天紀》紫微斗數各講主題](./docs/tianji-ziwei/overview.png)](./docs/tianji-ziwei/)

</details>

<a name="五新160-萬幀逐幀精讀2026-11-13"></a>

<details>
<summary>早期的逐幀筆記、命盤重繪與整理方法</summary>

[第一版](./research/nishi-video-reading/)按字幕和畫面整理了 17 集、1,604,675 幀錄像。碰到「這裡」「這個宮」，要結合手指的方向、板書和隨後出現的命盤來看。攝像機沒拍到的地方，仍有可能無法辨認。

- [每集摘要](./research/nishi-video-reading/summaries/)共 344 條，附影片時間。
- [圖文筆記](./research/nishi-video-reading/康奈尔笔记/)配有 193 幅示意圖和 26 張重繪命盤。重繪可能有誤，引用時請對照課堂原文。
- [整理記錄](./research/nishi-video-reading/docs/工作记录.md)、[腳本](./research/nishi-video-reading/scripts/)和[早期提示詞](./research/nishi-video-reading/prompts/)說明了當時如何對齊字幕、板書和畫面。

</details>

<a name="六界面是一份-demo"></a>

<a name="六示例界面"></a>

## 示例界面

[頁面](./app/)和[元件](./components/)展示了怎樣輸入出生資訊、繪製命盤和查看各宮。也可以打開[古籍閱讀器](./app/library/)檢索原文。若只想在瀏覽器裡使用，可以直接訪問 [Ouranic](https://ouranic.cn/?from=gh-readme-hant)。

<a name="scope"></a>
<a name="七開源邊界什麼不在裡面"></a>

<a name="七開源範圍"></a>

## 開源範圍

倉庫提供排盤引擎、示例界面、古籍資料和課堂筆記。[發布頁](https://github.com/Renhuai123/ziwei-doushu/releases)另有生成好的解讀資料，可在本機查詢。

線上使用的斷語庫、AI 解讀提示詞、後端接口、賬戶與支付系統、部署配置均未公開。[`db-analysis.ts`](./lib/ziwei/db-analysis.ts) 只保留示例所需的結構。若要使用 AI 解讀或合盤問答，需自行實現 `/api/interpret` 和 `/api/heming`。

<a name="contribute"></a>
<a name="八維護節奏與貢獻"></a>

<a name="八參與校訂與開發"></a>

## 參與校訂與開發

- **筆記有誤**　請在[待核清單](https://renhuai123.github.io/nishi-ziwei-biji/daijie/)點「補充線索」，寫明聽到了什麼，或哪一筆看得更清楚。其他條目也可以[直接反饋](https://github.com/Renhuai123/ziwei-doushu/issues/new/choose)，附上集數和時間即可。
- **排盤有差異**　請附能復現問題的示例、所選設置和預期結果。公開討論時請隱去個人資訊。
- **提交修正**　歡迎補充測試、文檔或排盤依據。修改排盤規則時，請一併附上可核對的出處，詳見[貢獻指南](./CONTRIBUTING.md)。

<a name="license"></a>

<a name="九協議"></a>

## 協議

| 內容 | 使用說明 |
| --- | --- |
| [程式碼](./LICENSE) | MIT。請保留版權聲明和許可文本。 |
| 資料集 | 最終版見[發佈清單](https://github.com/Renhuai123/ziwei-doushu/releases/download/final-edition/MANIFEST.json)，歷版見[資料許可](./DATASET-LICENSE)。解讀正文和資料結構按 CC BY 4.0 署名使用。 |
| [課堂筆記](./research/nishi-video-reading-final/README.md#六版权与许可) | 整理文字採用 CC BY 4.0，研究目錄的程式碼採用 MIT。 |
| [倪師原話](./docs/tianji-ziwei/LICENSE.md) | 按 CC BY-NC-SA 4.0 使用，限非商業用途。資料集和筆記中的原話也不包含在一般資料授權內。 |
| 古籍與圖片 | 古籍原文屬公有領域。介紹截圖中的課堂畫面與字幕歸原權利人所有，截圖僅供介紹。 |

引用時請寫明作者、版本、來源連結和相應許可。修改過內容時請註明改動。最終版的地點座標來自 GeoNames，發佈清單單列了其署名要求。


<a name="十關於與聯繫"></a>

## 關於與聯繫

Ouranic 的排盤示例使用 TypeScript、Next.js、Tailwind CSS 和 Framer Motion，排盤與曆法計算用到了 [iztro](https://github.com/SylarLong/iztro) 和 lunar-javascript。依賴版本見 [package.json](./package.json)。

[使用討論](https://github.com/Renhuai123/ziwei-doushu/discussions) · [問題反饋](https://github.com/Renhuai123/ziwei-doushu/issues) · [國內站](https://ouranic.cn/?from=gh-readme-hant) · [國際站](https://ouranic.ai/?from=gh-readme-hant)

在小紅書、抖音、閒魚或 X 搜索「王多魚AI」，也能找到項目近況。

<a name="history"></a>

## 歷次更新

<details>
<summary>2026 年 12 月 · 課堂筆記與資料集</summary>

<a name="上一輪更新2026-12-13"></a>
<a name="上一輪更新2026-12-12"></a>
<a name="上一輪更新2026-12-01-三家-ai-獨立學習筆記"></a>

- **12 月 14 日**　複核當時的 196 條疑問，確認 122 條。餘下 74 條的校訂見[本輪更新](#latest)。
- **12 月 13 日**　發佈 [v6.0](https://github.com/Renhuai123/ziwei-doushu/releases/tag/v6.0-all-humanity)，收錄 1900–2099 年的 516,984 張盤。
- **12 月 12 日**　發佈 [v5.0](https://github.com/Renhuai123/ziwei-doushu/releases/tag/v5.0-1950-2050)，可按年份下載本命資料。
- **12 月 6 日**　合併 [17 集課堂筆記](./research/nishi-video-reading-final/)，按時間並排展示三份寫法。
- **12 月 1 日**　公開 [51 份獨立筆記](./research/nishi-video-reading-sanjia/)，包括 3,121 張示意圖。

[查閱合併前的 80 個圖文案例](./research/nishi-video-reading-sanjia/README.md#三80-个案例三家画同一处)

</details>

<details>
<summary>2026 年 9 至 11 月 · 圖文筆記、逐幀精讀與引擎更新</summary>

<a name="更早的更新2026-11-21"></a>
<a name="更早一輪2026-11-13"></a>
<a name="再上一輪更新2026-10-15"></a>
<a name="更早的更新2026-09-21"></a>

- **11 月 21 日**　[圖文筆記](./research/nishi-video-reading/README.md#四16-个图文案例)加入板書示意圖和重繪命盤。
- **11 月 13 日**　發佈[逐幀精讀](./research/nishi-video-reading/)和課堂摘要。
- **10 月 15 日**　發佈 [v4.0 本命解讀](https://github.com/Renhuai123/ziwei-doushu/releases/tag/v4.0-13d)。
- **9 月 21 日**　更新排盤引擎和示例界面，詳見[當時的記錄](https://github.com/Renhuai123/ziwei-doushu/blob/220fc4dc57aa91bc37e9b7cb3e12a8f7bd051740/README.md#更早的更新2026-09-21)。

[查看改版前的完整更新記錄與案例圖冊](https://github.com/Renhuai123/ziwei-doushu/blob/220fc4dc57aa91bc37e9b7cb3e12a8f7bd051740/README.md#上一轮更新2026-12-13)

</details>

[回到頁首](#紫微斗數--開源排盤引擎)
