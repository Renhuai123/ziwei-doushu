<div align="center">

# 紫微斗數 · 開源排盤引擎

### 演算法是公開的傳統智慧，不應該被鎖在圍牆裡

[![CI](https://github.com/Renhuai123/ziwei-doushu/actions/workflows/ci.yml/badge.svg)](https://github.com/Renhuai123/ziwei-doushu/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/code-MIT-blue.svg)](./LICENSE)
[![Dataset: CC BY 4.0](https://img.shields.io/badge/dataset-CC%20BY%204.0-green.svg)](./DATASET-LICENSE)

[简体中文](./README.md) · **繁體中文** · [English](./README.en.md) · [日本語](./README.ja.md)

**產品網站** · 國內 [ouranic.cn](https://ouranic.cn/?from=gh-readme-hant) · 海外 [ouranic.ai](https://ouranic.ai/?from=gh-readme-hant)

</div>

**課堂校讀** · GPT-6.2 Astra · Kimi K3.1 Pro · DeepSeek V4.1 Flash

<table>
<thead>
<tr>
<th width="174" nowrap>課堂錄像</th>
<th width="174" nowrap>錄像幀數</th>
<th width="174" nowrap>字幕句數</th>
<th width="174" nowrap>三家獨立記錄</th>
<th width="174" nowrap>分段對讀</th>
<th width="174" nowrap>校訂筆記</th>
</tr>
</thead>
<tbody>
<tr>
<td align="center" nowrap>17&nbsp;集</td>
<td align="center" nowrap>1,604,675</td>
<td align="center" nowrap>23,282</td>
<td align="center" nowrap>51&nbsp;份</td>
<td align="center" nowrap>613&nbsp;段</td>
<td align="center" nowrap><a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/"><b>26,337&nbsp;條</b></a></td>
</tr>
</tbody>
</table>

**命盤數據集** · 896,313,600 解讀總段數 · 原始數據 **2.362&nbsp;TB**

<table>
<thead>
<tr>
<th width="140" align="left" nowrap>版本</th>
<th width="110" align="left" nowrap>發布</th>
<th width="170" align="left" nowrap>收錄範圍</th>
<th width="110" align="right" nowrap>命盤</th>
<th width="90" align="center" nowrap>本命</th>
<th width="100" align="center" nowrap>大限</th>
<th width="90" align="center" nowrap>流年</th>
<th width="140" align="right" nowrap>原始數據</th>
<th width="140" align="right" nowrap>壓縮後</th>
</tr>
</thead>
<tbody>
<tr>
<td nowrap><a href="https://github.com/Renhuai123/ziwei-doushu/releases/tag/v3.0-samples">v3.0</a></td>
<td nowrap>2026-05</td>
<td nowrap>1924–1983&nbsp;年</td>
<td align="right" nowrap>518,400</td>
<td colspan="3" align="center" nowrap>樣本</td>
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
<td align="right" nowrap>約&nbsp;57&nbsp;GB</td>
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
<td nowrap><a href="https://github.com/Renhuai123/ziwei-doushu/releases/tag/final-edition"><b>最終版</b></a></td>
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

## 一、計畫背景與現狀

倪海廈先生在《天紀》中為後人留下了一部珍貴的紫微斗數教學實錄。他以一張張命盤闡釋古籍中言簡意深的星訣，講清星曜如何相會、宮位如何呼應，以及同樣的格局為何會有不同的判斷。

我們希望讓更多人有機會系統地學習這門傳統學問。為此，我們將**古籍原文、課堂筆記、排盤程式碼和命盤資料**一同公開，讀者既能回到原課考證，也能親手重算。

我們逐格整理了 [17 集課堂錄影，共 1,604,675 幀](./research/nishi-video-reading/README.md#五数字总览)，再由 GPT-6.2 Astra、Kimi K3.1 Pro 和 DeepSeek V4.1 Flash 分別做筆記。三份原稿逐條比對，有疑問的地方回看原課，最後編成 [26,337 條附時間標記的課堂筆記](https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/)。

按六十甲子逐一推排，v3.2 引擎為 **518,400 張命盤** 產生了約 **8.96 億段解讀**，涵蓋本命、十二步大限和 1 至 120 歲的流年。[原始資料共 **2.362 TB**](#open-data)，壓縮後約 38.58 GB，可依需要下載。

紫微斗數是我們在 [Ouranic](https://ouranic.cn/?from=gh-readme-hant) 做的第一個工程。我們希望把古籍、講學與實作連在一起。譬如將來讀到「三方四正」，可以從古籍原文直接找到倪先生講解的那段錄影，再打開一張命盤，自己找出這四個宮位。

**[課堂筆記](https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/)** · [圖集](#gallery) · [下載資料](https://github.com/Renhuai123/ziwei-doushu/releases/tag/final-edition) · [本地運行](#start) · [本輪更新](#latest)

## 二、研究方法與工程實作

<p><img src="./docs/guide/overview-zh-Hant.svg#gh-light-mode-only" alt="17 集課程整理為 26,337 條筆記。排盤引擎根據出生資訊排出十二宮。日期索引指向 518,400 張命盤的解讀。" width="100%"><img src="./docs/guide/overview-zh-Hant-dark.svg#gh-dark-mode-only" alt="17 集課程整理為 26,337 條筆記。排盤引擎根據出生資訊排出十二宮。日期索引指向 518,400 張命盤的解讀。" width="100%"></p>

<p align="center"><a href="#reading-example">課堂校讀</a> · <a href="#chart-example">排盤範例</a> · <a href="#index-example">離線檢索</a> · <a href="#results">看成果</a></p>

<a name="reading-example"></a>

### 1. 「命宮在這裡」，究竟是哪一格？

翻到 [P03 第 14 段](https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-14.html)，先看黑板左上角。第 544 句，倪老師舉例說「你的命宮在這裡」，手還擋著粉筆字。到第 545 句，他把手移開，[黑板上的「命」字](https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P03.html#块14-说法26)就露出來了，正好寫在「巳」的左邊。

<p align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-14.html"><img src="https://renhuai123.github.io/nishi-ziwei-biji/huamian/P03/f0039479.jpg" alt="第 544 句，老師的手擋住巳旁邊的字。" width="49%"></a> <a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P03.html#块14-说法26"><img src="https://renhuai123.github.io/nishi-ziwei-biji/huamian/P03/f0039566.jpg" alt="第 545 句，手移開後能看清命與巳寫在同一格。" width="49%"></a></p>

從巳出發，找到酉、丑，三點連成一個三角形。再從巳看向對面的亥。這就是倪老師講的**三方四正**。對照下面三張圖，試著找出這四個字。

<table>
<tr><th align="center" width="33%">Astra</th><th align="center" width="34%">Kimi</th><th align="center" width="33%">DeepSeek</th></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Astra/%E5%9D%9714-1.svg" alt="三方四正 · P03 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Kimi/%E5%9D%9714-1.svg" alt="三方四正 · P03 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-DeepSeek/%E5%9D%9714-1.svg" alt="三方四正 · P03 · DeepSeek" width="100%"></a></td>
</tr>
</table>

三張圖連的是同一組宮位。至於斜線末端有沒有箭頭，[原畫面還看不清](https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P03.html#块14-说法29)。

**P03 · 20:27–22:43**　[對照畫面和三份筆記](https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-14.html) · [查看校訂結果](https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P03.html#块14-说法26) · [更多圖例](#gallery)

### 2. 從一段錄影到一條可查的筆記

**先按時間對齊。** 17 集錄影分成 613 段，23,282 句字幕各配一幀畫面。Astra、Kimi 和 DeepSeek 分別記下講了什麼、寫了什麼、手指向哪裡。三家各自的歸納另列，保留了 [51 份原稿和 3,121 張重繪圖](./research/nishi-video-reading-sanjia/)。

**再核對分歧。** 把同一處的不同寫法排在一行，隱去模型名再選稿。有爭議的口述要回聽原聲，手勢和粉筆字要連看前後畫面。比如 [GPT-6.3 Astra 複核的 196 處疑問](./research/nishi-video-reading-final/README.md#三怎么做出来的)，當時有 122 處寫入了筆記，另 74 處留到[本輪](#latest)繼續核對。

<p align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P01.html#第17块"><img src="./docs/final-showcase/final-rows.png" alt="P01 第 17 段，三份筆記逐行比較。藍框為選用的原稿，紫框為重新核寫的條目。" width="720"></a></p>

上圖是 [P01 第 17 段](https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P01.html#第17块)的校訂示例。**藍框**是選用的原稿，**紫框**是複核後的新寫法。在 [JSON](./research/nishi-video-reading-final/数据/) 裡，按「集、塊、說法編號」就能查到對應條目。[查看校訂步驟](./research/nishi-video-reading-final/README.md#三怎么做出来的)

同一格局，換了宮位，為什麼判斷會不同？[P11 第 6 段](https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P11.html#块6-说法18)裡，倪先生把命宮和遷移宮對調，重新講了一遍該怎樣看本地與外地。讀這段課時，可以先看前一條記錄裡的手勢，再讀後面的解釋。

<a name="chart-example"></a>

### 3. 同一個出生時刻，為什麼排出兩張盤？

看一個[迴歸測試](./scripts/regression/form-true-solar-day.test.ts)裡的例子。出生時間都填 2000 年 1 月 31 日 23:30，時區都用東八區，只把經度從東經 120° 改成 100°。

經度相差 20°，地方時就差了 80 分鐘。再計入當天約 −13 分鐘的均時差，兩個地點的[真太陽時](./lib/ziwei/true-solar-time.ts)恰好分在 23 點兩側。按預設的晚子時換日規則，一張盤用 2 月 1 日，另一張仍用 1 月 31 日。

<p><img src="./docs/guide/solar-zh-Hant.svg#gh-light-mode-only" alt="東經 100° 為 21:56:56，仍為當日亥時。東經 120° 為 23:16:56，按次日子時排盤。" width="100%"><img src="./docs/guide/solar-zh-Hant-dark.svg#gh-dark-mode-only" alt="東經 100° 為 21:56:56，仍為當日亥時。東經 120° 為 23:16:56，按次日子時排盤。" width="100%"></p>

**再看東經 120° 的這張盤。** [排盤入口](./lib/ziwei/chart-entry.ts)把校正後的日期和時辰交給[排盤引擎](./lib/ziwei/algorithm.ts)。下圖只列十四主星。先看底排綠色的丑宮，命宮主星是天機。沿三角形看過去，巳宮有巨門，酉宮有天同。再看對面的未宮，主星是天梁。

<p><img src="./docs/guide/chart-zh-Hant.svg#gh-light-mode-only" alt="命宮在丑，主星天機。巳為官祿宮，酉為財帛宮，未為遷移宮。" width="100%"><img src="./docs/guide/chart-zh-Hant-dark.svg#gh-dark-mode-only" alt="命宮在丑，主星天機。巳為官祿宮，酉為財帛宮，未為遷移宮。" width="100%"></p>

課堂示例從巳出發，這裡從丑出發。三角形的三個角沒有變，**對宮卻從亥換到了未**。可以回到[剛才的三張圖](#reading-example)對照。

<details>
<summary>開發者可查的兩個排盤入口</summary>

有原始鐘點和經度時，用 [`generateTrueSolarChart`](./lib/ziwei/chart-entry.ts)。它先校正真太陽時，再用同一個時刻定時辰和排盤日期。已有排盤日期和時辰序號時，可直接用 [`generateChart`](./lib/ziwei/algorithm.ts)。其中 `hour` 取 0 至 11，子為 0，亥為 11。[入口一致性測試](./scripts/regression/chart-entry.test.ts)會核對兩種調用的宮位、星曜和四化。

</details>

還可以翻開《紫微斗數全書》的[原文節選](./lib/classics/data/quanshu.ts)，搜索「三方四正」，對照[程式碼中取宮的寫法](./lib/ziwei/patterns.ts)。

<a name="index-example"></a>

### 4. 查一張盤，需要下載哪些檔案？

[資料集最終版](https://github.com/Renhuai123/ziwei-doushu/releases/tag/final-edition)按六十甲子分成 60 個檔案，每個檔案收錄 8,640 張盤。查一張盤時，先用索引找出檔名，再下載對應的那一份。

以 1985 年 7 月 4 日 20:10 在上海出生的男性為例。離線查詢工具把鐘錶時間換成真太陽時，再查到乙丑年五月十七日。加上戌時和性別，就得到命盤編號 `01-05-17-10-male`。

<p><img src="./docs/guide/lookup-zh-Hant.svg#gh-light-mode-only" alt="上海樣例的命盤編號為 01-05-17-10-male，對應檔案 jiazi-01-yichou.jsonl.zst。" width="100%"><img src="./docs/guide/lookup-zh-Hant-dark.svg#gh-dark-mode-only" alt="上海樣例的命盤編號為 01-05-17-10-male，對應檔案 jiazi-01-yichou.jsonl.zst。" width="100%"></p>

編號開頭的 `01` 對應乙丑。這份檔案約 652 MB，加上索引和工具，合計約 **666 MB**。用[下面的查詢命令](#offline)讀取這張盤，可以分別查看本命、十二步大限和 1 至 120 歲的流年解讀。

<a name="results"></a>

## 三、計畫成果

<table>
  <thead>
    <tr><th width="116">公開成果</th><th>可以用來做什麼</th></tr>
  </thead>
  <tbody>
    <tr><td><a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/">課堂筆記</a></td><td>按時間查閱 26,337 條紀錄，對照口述、板書和手勢。</td></tr>
    <tr><td><a href="#engine">排盤引擎</a></td><td>在本機排盤，核對十二宮的星曜分佈和四化。</td></tr>
    <tr><td><a href="#datasets">命盤資料集</a></td><td>從 518,400 張命盤中查本命、大限和流年。</td></tr>
  </tbody>
</table>

<a name="open-data"></a>

### 2.362 TB 的資料裡有什麼？

每張命盤按 13 個主題展開。本命有 13 段解讀，十二步大限有 156 段，120 個流年有 1,560 段，合計 **1,729 段**。

<p><a href="https://github.com/Renhuai123/ziwei-doushu/releases/tag/final-edition#gh-light-mode-only"><img src="./docs/guide/dataset-zh-Hant.svg" alt="紫微斗數資料集，原始 2.362 TB，壓縮後 38.58 GB。518,400 張命盤，每張 1,729 段，共 896,313,600 段解讀。" width="100%"></a><a href="https://github.com/Renhuai123/ziwei-doushu/releases/tag/final-edition#gh-dark-mode-only"><img src="./docs/guide/dataset-zh-Hant-dark.svg" alt="紫微斗數資料集，原始 2.362 TB，壓縮後 38.58 GB。518,400 張命盤，每張 1,729 段，共 896,313,600 段解讀。" width="100%"></a></p>

**[下載最終版](https://github.com/Renhuai123/ziwei-doushu/releases/tag/final-edition)** · [按日期查一張盤](#offline) · [檔案清單](https://github.com/Renhuai123/ziwei-doushu/releases/download/final-edition/MANIFEST.json) · [SHA-256 校驗表](https://github.com/Renhuai123/ziwei-doushu/releases/download/final-edition/SHA256SUMS.txt)

**518,400 張盤從哪裡來？** 六十甲子中，每個年次分 12 個有效農曆月，每月按 30 個日期編號，每天分 12 個時辰，再分男女，得到 `60 × 12 × 30 × 12 × 2` 種組合。每種組合對應一個命盤編號。解讀由 Ouranic v3.2 按規則生成，適合查閱、比較和復算。這裡統計的是程式生成的內容，不能據此衡量現實預測的準確率。

隨附的曆法索引覆蓋公元前 4713 年到公元 2099 年，共 2,488,070 天。另有 241 個國家和地區的 35,050 個地點可查真太陽時，以及 6,220,800 條流月、流日、流時移宮記錄。

<a name="一本輪更新2026-12-15"></a>

<a name="latest"></a>

### 本輪更新（2026-12-15）

<a name="天紀課堂筆記校訂"></a>

**《天紀》課堂筆記校訂**　這次複查了 418 條紀錄，包括上次留下的 74 處疑問和 344 條相關紀錄。其中 272 條改了正文，146 條只補了校記。原有疑問釐清了 29 條，餘下 45 條。另有 3 條從「確定」改為「可能」。

> **確定 26,289 · 可能 47 · 無法確定 1**
>
> 分級只表示我們對原話和畫面有多大把握。筆記由 AI 與程式整理，尚未逐條人工核對。

[48 條待核紀錄](https://renhuai123.github.io/nishi-ziwei-biji/daijie/) · [P15 未辨出的字](https://renhuai123.github.io/nishi-ziwei-biji/daijie/#P15-块16-说法20) · [校訂紀錄](./research/nishi-video-reading-final/更新记录.md)

<details>
<summary>校訂舉例 · P25「速喜」在黑板上怎麼寫？</summary>

[這段課](https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P25.html#块17-说法5)裡，老師口中說的是「速喜」，黑板上重寫的白字卻像「連」。這次把聽見的和看見的分開記，也保留了[當時的畫面](https://renhuai123.github.io/nishi-ziwei-biji/daijie/#P25-块17-说法5)。

</details>

<a name="紫微斗數資料集最終版"></a>

**紫微斗數資料集最終版**　每張盤都有本命、十二步大限和 1 至 120 歲的流年解讀，由 Ouranic v3.2 生成。原始 JSONL 共 2.362 TB，壓縮後約 38.58 GB。只查一張盤，可以先下載索引，再取對應的甲子檔案。

[查一張盤](#offline) · [下載最終版](https://github.com/Renhuai123/ziwei-doushu/releases/tag/final-edition) · [下載輕量版](https://github.com/Renhuai123/ziwei-doushu/releases/tag/v5.0-1950-2050)

<a name="目錄"></a>

---

[圖文示例](#lessons) · [排盤引擎](#engine) · [開源範圍](#scope) · [參與校訂](#contribute) · [使用許可](#license) · [歷次更新](#history)

<a name="lessons"></a>
<a name="上一輪更新2026-12-06"></a>
<a name="這裡有什麼從哪兒看"></a>

### 跟著課堂讀

先看[校訂時的頁面](#walkthrough)，或直接翻到[80 組課堂對照圖](#gallery)和[16 幅早期重繪](#sketches)。

| 想怎麼讀 | 從這裡開始 |
| --- | --- |
| 跟著課堂讀 | [最終版網頁](https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/)按時間排列。藍框標出選用的筆記，紫框標出重新核對的寫法。 |
| 對照原來怎麼記 | [三份獨立筆記](./research/nishi-video-reading-sanjia/)保留了各自的圖和文字，可以從 [80 個對照案例](./research/nishi-video-reading-sanjia/README.md#三80-个案例三家画同一处)讀起。 |
| 下載和檢索 | [文字版](./research/nishi-video-reading-final/最终版/)每集一份。[JSON](./research/nishi-video-reading-final/数据/)可按集、塊和說法編號定位。 |
| 查一句原話 | [原話索引](#quotes)按講次整理，點時間可以回到影片。 |
| 幫忙辨認 | [待核清單](./research/nishi-video-reading-final/待解的疑问.md)列出看不清的字、手勢和聽不清的地方，可逐條補充線索。 |

<details>
<summary>三份筆記怎樣合成一份？各集進度與下載入口</summary>

GPT-6.2 Astra、Kimi K3.1 Pro 和 DeepSeek V4.1 Flash 各自整理了 17 集課。我們按講課順序把它們分成 613 段，逐條對照字幕、錄音和畫面。每段在筆記裡稱為一「塊」。

最終版選用了 Astra 的 18,234 條、Kimi 的 3,827 條、DeepSeek 的 1,406 條，另有 2,870 條按複核結果重新寫過。三份原稿仍可查閱。校訂由 AI 輔助完成，尚未經過人工逐條驗證。

[整理方法](./research/nishi-video-reading-final/README.md#三怎么做出来的) · [各集統計](./research/nishi-video-reading-final/数据/统计.json)

<p align="center">
<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/#gh-light-mode-only"><img src="./docs/final-progress/progress-zh-Hant-light.svg" width="900" alt="17 集各步的完成情況：每集的塊數，① 找不同、③ Kimi 盲看、③ DeepSeek 盲看、④ 比對、⑤ 裁定、⑥ 敲定各做完多少塊，第 ⑤⑥ 步由誰做，全集總結是否已敲定"></a>
<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/#gh-dark-mode-only"><img src="./docs/final-progress/progress-zh-Hant-dark.svg" width="900" alt="17 集各步的完成情況：每集的塊數，① 找不同、③ Kimi 盲看、③ DeepSeek 盲看、④ 比對、⑤ 裁定、⑥ 敲定各做完多少塊，第 ⑤⑥ 步由誰做，全集總結是否已敲定"></a>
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

JSONL 原始大小為 2,362,348,330,494 位元組，約 2.36 TB。處理時建議邊解壓邊讀。例如，安裝 [jq](https://jqlang.org/) 後，可以這樣查看乙丑文件的第一條記錄。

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
| 出生時間 | [真太陽時](./lib/ziwei/true-solar-time.ts)按經度差和均時差校正。出生當天實行[中國大陸夏令時](./lib/ziwei/dst-cn.ts)或[港澳臺夏令時](./lib/ziwei/dst-regions.ts)的，先確認鐘錶讀數，再[換算成標準時間](./lib/ziwei/clock-adjust.ts)。 |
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

《天紀》講陽宅時，也常常要對著圖聽。[這次公開的資料](https://github.com/Renhuai123/ziwei-doushu/releases/tag/final-edition)裡還有一份陽宅六十四卦表，將八種家庭角色和八個方位逐一配對。往後，我們希望讀者從一張方位圖出發，也能找到課堂上對應的卦和講解。

Ouranic 的排盤示例使用 TypeScript、Next.js、Tailwind CSS 和 Framer Motion，排盤與曆法計算用到了 [iztro](https://github.com/SylarLong/iztro) 和 lunar-javascript。依賴版本見 [package.json](./package.json)。

[使用討論](https://github.com/Renhuai123/ziwei-doushu/discussions) · [問題反饋](https://github.com/Renhuai123/ziwei-doushu/issues) · [國內站](https://ouranic.cn/?from=gh-readme-hant) · [國際站](https://ouranic.ai/?from=gh-readme-hant)

在小紅書、抖音、閒魚或 X 搜索「王多魚AI」，也能找到項目近況。

<a name="看圖瞭解這項工程"></a>

<a name="walkthrough"></a>

### 一頁筆記是怎樣校出來的

下面用 P01 的頁面舉例。截圖保留了校訂時的樣子，點圖可查現在的記錄。

**先找原話。** 左邊是問題，中間記原話和時間，右邊是當時的課堂畫面。讀到「這裡」時，順著同一行向右看。

<p align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/biji/P01-Astra.html"><img src="./docs/final-showcase/cornell-notes.png" alt="先找原話。 左邊是問題，中間記原話和時間，右邊是當時的課堂畫面。讀到「這裡」時，順著同一行向右看。" width="680"></a></p>

**再比板書。** 左圖畫成先後相接的方框，中圖和右圖保留了圓圈。對照原課時，留意哪些線畫在黑板上，哪些是整理筆記時補的。

<p align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P01.html#第17块"><img src="./docs/final-showcase/final-drawings.png" alt="再比板書。 左圖畫成先後相接的方框，中圖和右圖保留了圓圈。對照原課時，留意哪些線畫在黑板上，哪些是整理筆記時補的。" width="780"></a></p>

**放大看一筆。** 舊版把「後出」下的箭頭列為疑問。後來核對畫面，才看清箭尖是一道淺弧，和「義」的第一點之間留有空隙。

<p align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/daijie/#P01-块16-说法11"><img src="./docs/final-showcase/open-questions.png" alt="放大看一筆。 舊版把「後出」下的箭頭列為疑問。後來核對畫面，才看清箭尖是一道淺弧，和「義」的第一點之間留有空隙。" width="650"></a></p>

**最後回看整集。** 這張表列出各份筆記覆蓋的時間、引文和條數。可以據此找出哪裡值得再看。條數只說明各家記了多少。

<p align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01.html"><img src="./docs/final-showcase/three-models-glance.png" alt="最後回看整集。 這張表列出各份筆記覆蓋的時間、引文和條數。可以據此找出哪裡值得再看。條數只說明各家記了多少。" width="740"></a></p>

<a name="gallery"></a>

### 三份筆記，80 組對照圖

上文的[三方四正](#reading-example)是第一組。下面再看 11 組，餘下 68 組按集數展開。**同一行的圖都取自同一段課**，點圖能查到當時的字幕、畫面和原稿。重繪圖供對照，細節以錄影為準。

[按集選圖](#all-episodes) · [16 幅早期重繪](#sketches) · [查看筆記頁面示例](#walkthrough) · [回到本輪更新](#latest)

#### 先辨宮位，再看連線

對照前兩組，先找到命宮，再找它的對宮。後兩組換成星曜，留意畫在相鄰兩格和隔宮相會有什麼區別。

<table>
<tr><th align="center" width="33%">Astra</th><th align="center" width="34%">Kimi</th><th align="center" width="33%">DeepSeek</th></tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-09.html"><b>命宮兼看三宮</b></a>　<sub>P03 · 12:52–14:25</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Astra/%E5%9D%9709-1.svg" alt="命宮兼看三宮 · P03 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Kimi/%E5%9D%9709-1.svg" alt="命宮兼看三宮 · P03 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-DeepSeek/%E5%9D%9709-1.svg" alt="命宮兼看三宮 · P03 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-07.html"><b>酉命三方四正</b></a>　<sub>P15 · 10:33–12:56</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-07.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Astra/%E5%9D%9707-1.svg" alt="酉命三方四正 · P15 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-07.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Kimi/%E5%9D%9707-1.svg" alt="酉命三方四正 · P15 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-07.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-DeepSeek/%E5%9D%9707-1.svg" alt="酉命三方四正 · P15 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-12.html"><b>日月夾財</b></a>　<sub>P07 · 17:19–19:21</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-12.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P07-Astra/%E5%9D%9712-1.svg" alt="日月夾財 · P07 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-12.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P07-Kimi/%E5%9D%9712-1.svg" alt="日月夾財 · P07 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-12.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P07-DeepSeek/%E5%9D%9712-1.svg" alt="日月夾財 · P07 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-02.html"><b>巨日會命</b></a>　<sub>P15 · 01:53–03:21</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-02.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Astra/%E5%9D%9702-2.svg" alt="巨日會命 · P15 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-02.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Kimi/%E5%9D%9702-1.svg" alt="巨日會命 · P15 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-02.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-DeepSeek/%E5%9D%9702-1.svg" alt="巨日會命 · P15 · DeepSeek" width="100%"></a></td>
</tr>
</table>

#### 數字、星曜和四化

看「水二局起大限」時，找一找 2 至 11、12 至 21 這兩段年齡。有人把數字寫進宮格，有人把它們畫成時間線。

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
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-08.html"><b>科權祿三會</b></a>　<sub>P25 · 09:45–10:56</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-08.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-Astra/%E5%9D%9708-1.svg" alt="科權祿三會 · P25 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-08.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-Kimi/%E5%9D%9708-1.svg" alt="科權祿三會 · P25 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-08.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-DeepSeek/%E5%9D%9708-1.svg" alt="科權祿三會 · P25 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-01.html"><b>日麗中天</b></a>　<sub>P15 · 00:00–01:53</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-01.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Astra/%E5%9D%9701-1.svg" alt="日麗中天 · P15 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-01.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Kimi/%E5%9D%9701-1.svg" alt="日麗中天 · P15 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-01.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-DeepSeek/%E5%9D%9701-1.svg" alt="日麗中天 · P15 · DeepSeek" width="100%"></a></td>
</tr>
</table>

#### 手勢、方位和課堂比喻

同一隻手，既可以照手指的位置畫，也可以拆成九宮格。看最後一組時，試著沿箭頭找出龍捲風經過三戶人家的順序。

<table>
<tr><th align="center" width="33%">Astra</th><th align="center" width="34%">Kimi</th><th align="center" width="33%">DeepSeek</th></tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-15.html"><b>六壬掐指法</b></a>　<sub>P25 · 19:00–21:03</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-Astra/%E5%9D%9715-1.svg" alt="六壬掐指法 · P25 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-Kimi/%E5%9D%9715-1.svg" alt="六壬掐指法 · P25 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-DeepSeek/%E5%9D%9715-1.svg" alt="六壬掐指法 · P25 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-24.html"><b>掌上後天八卦明堂</b></a>　<sub>P29 · 33:42–35:06</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-24.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-Astra/%E5%9D%9724-1.svg" alt="掌上後天八卦明堂 · P29 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-24.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-Kimi/%E5%9D%9724-1.svg" alt="掌上後天八卦明堂 · P29 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-24.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-DeepSeek/%E5%9D%9724-1.svg" alt="掌上後天八卦明堂 · P29 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-13.html"><b>龍捲風三戶例</b></a>　<sub>P19 · 18:41–20:24</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-13.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-Astra/%E5%9D%9713-1.svg" alt="龍捲風三戶例 · P19 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-13.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-Kimi/%E5%9D%9713-1.svg" alt="龍捲風三戶例 · P19 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-13.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-DeepSeek/%E5%9D%9713-2.svg" alt="龍捲風三戶例 · P19 · DeepSeek" width="100%"></a></td>
</tr>
</table>

<a name="all-episodes"></a>

#### 按集查另外 68 組圖

<details>
<summary>P01 / P03　課堂比喻與十二宮 · 10 組</summary>

<table>
<tr><th align="center" width="33%">Astra</th><th align="center" width="34%">Kimi</th><th align="center" width="33%">DeepSeek</th></tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-08.html"><b>烏龜圖勝過文字</b></a>　<sub>P01 · 07:03–07:51</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-08.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Astra/%E5%9D%9708-1.svg" alt="烏龜圖勝過文字 · P01 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-08.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Kimi/%E5%9D%9708-1.svg" alt="烏龜圖勝過文字 · P01 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-08.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-DeepSeek/%E5%9D%9708-1.svg" alt="烏龜圖勝過文字 · P01 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-11.html"><b>同名同筆畫驗姓名學</b></a>　<sub>P01 · 09:40–10:33</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-11.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Astra/%E5%9D%9711-1.svg" alt="同名同筆畫驗姓名學 · P01 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-11.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Kimi/%E5%9D%9711-1.svg" alt="同名同筆畫驗姓名學 · P01 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-11.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-DeepSeek/%E5%9D%9711-1.svg" alt="同名同筆畫驗姓名學 · P01 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-14.html"><b>盜亦有道</b></a>　<sub>P01 · 12:14–13:30</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Astra/%E5%9D%9714-1.svg" alt="盜亦有道 · P01 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Kimi/%E5%9D%9714-1.svg" alt="盜亦有道 · P01 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-DeepSeek/%E5%9D%9714-1.svg" alt="盜亦有道 · P01 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-23.html"><b>陳平受薦遇讒言</b></a>　<sub>P01 · 22:00–23:01</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Astra/%E5%9D%9723-1.svg" alt="陳平受薦遇讒言 · P01 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Kimi/%E5%9D%9723-1.svg" alt="陳平受薦遇讒言 · P01 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-DeepSeek/%E5%9D%9723-1.svg" alt="陳平受薦遇讒言 · P01 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-33.html"><b>算命歸天文</b></a>　<sub>P01 · 30:48–31:56</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-33.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Astra/%E5%9D%9733-1.svg" alt="算命歸天文 · P01 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-33.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Kimi/%E5%9D%9733-1.svg" alt="算命歸天文 · P01 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-33.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-DeepSeek/%E5%9D%9733-1.svg" alt="算命歸天文 · P01 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-34.html"><b>買魚缸與形神</b></a>　<sub>P01 · 31:56–32:39</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-34.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Astra/%E5%9D%9734-1.svg" alt="買魚缸與形神 · P01 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-34.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Kimi/%E5%9D%9734-1.svg" alt="買魚缸與形神 · P01 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-34.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-DeepSeek/%E5%9D%9734-1.svg" alt="買魚缸與形神 · P01 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-17.html"><b>兄弟宮化忌看眉相</b></a>　<sub>P03 · 26:13–28:06</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Astra/%E5%9D%9717-2.svg" alt="兄弟宮化忌看眉相 · P03 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Kimi/%E5%9D%9717-1.svg" alt="兄弟宮化忌看眉相 · P03 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-DeepSeek/%E5%9D%9717-2.svg" alt="兄弟宮化忌看眉相 · P03 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-32.html"><b>辰宮化忌取胃</b></a>　<sub>P03 · 50:12–51:58</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-32.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Astra/%E5%9D%9732-2.svg" alt="辰宮化忌取胃 · P03 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-32.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Kimi/%E5%9D%9732-1.svg" alt="辰宮化忌取胃 · P03 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-32.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-DeepSeek/%E5%9D%9732-2.svg" alt="辰宮化忌取胃 · P03 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-39.html"><b>言語眼相辨小人</b></a>　<sub>P03 · 62:30–64:31</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-39.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Astra/%E5%9D%9739-1.svg" alt="言語眼相辨小人 · P03 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-39.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Kimi/%E5%9D%9739-1.svg" alt="言語眼相辨小人 · P03 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-39.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-DeepSeek/%E5%9D%9739-1.svg" alt="言語眼相辨小人 · P03 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-41.html"><b>田宅看祖業與置產</b></a>　<sub>P03 · 66:18–67:59</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-41.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Astra/%E5%9D%9741-1.svg" alt="田宅看祖業與置產 · P03 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-41.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Kimi/%E5%9D%9741-1.svg" alt="田宅看祖業與置產 · P03 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-41.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-DeepSeek/%E5%9D%9741-2.svg" alt="田宅看祖業與置產 · P03 · DeepSeek" width="100%"></a></td>
</tr>
</table>

</details>

<details>
<summary>P05 / P07 / P09　紫微、貪狼與日月 · 11 組</summary>

<table>
<tr><th align="center" width="33%">Astra</th><th align="center" width="34%">Kimi</th><th align="center" width="33%">DeepSeek</th></tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-03.html"><b>天柱紋主科</b></a>　<sub>P05 · 02:58–04:41</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P05-Astra/%E5%9D%9703-1.svg" alt="天柱紋主科 · P05 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P05-Kimi/%E5%9D%9703-1.svg" alt="天柱紋主科 · P05 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P05-DeepSeek/%E5%9D%9703-1.svg" alt="天柱紋主科 · P05 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-08.html"><b>獅鼻與懸膽鼻</b></a>　<sub>P05 · 11:12–12:53</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-08.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P05-Astra/%E5%9D%9708-1.svg" alt="獅鼻與懸膽鼻 · P05 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-08.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P05-Kimi/%E5%9D%9708-2.svg" alt="獅鼻與懸膽鼻 · P05 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-08.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P05-DeepSeek/%E5%9D%9708-2.svg" alt="獅鼻與懸膽鼻 · P05 · DeepSeek" width="100%"></a></td>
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
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-09.html"><b>左眉上紋</b></a>　<sub>P07 · 12:24–14:04</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P07-Astra/%E5%9D%9709-1.svg" alt="左眉上紋 · P07 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P07-Kimi/%E5%9D%9709-1.svg" alt="左眉上紋 · P07 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P07-DeepSeek/%E5%9D%9709-1.svg" alt="左眉上紋 · P07 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-02.html"><b>紫微在子貪狼入命</b></a>　<sub>P09 · 01:19–03:00</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-02.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Astra/%E5%9D%9702-1.svg" alt="紫微在子貪狼入命 · P09 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-02.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Kimi/%E5%9D%9702-1.svg" alt="紫微在子貪狼入命 · P09 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-02.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-DeepSeek/%E5%9D%9702-1.svg" alt="紫微在子貪狼入命 · P09 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-16.html"><b>日月反背剋父母</b></a>　<sub>P09 · 21:01–22:20</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-16.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Astra/%E5%9D%9716-1.svg" alt="日月反背剋父母 · P09 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-16.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Kimi/%E5%9D%9716-1.svg" alt="日月反背剋父母 · P09 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-16.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-DeepSeek/%E5%9D%9716-1.svg" alt="日月反背剋父母 · P09 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-22.html"><b>子女宮空斷無子</b></a>　<sub>P09 · 28:29–29:45</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-22.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Astra/%E5%9D%9722-1.svg" alt="子女宮空斷無子 · P09 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-22.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Kimi/%E5%9D%9722-1.svg" alt="子女宮空斷無子 · P09 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-22.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-DeepSeek/%E5%9D%9722-1.svg" alt="子女宮空斷無子 · P09 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-23.html"><b>面相十二宮</b></a>　<sub>P09 · 29:46–31:23</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Astra/%E5%9D%9723-2.svg" alt="面相十二宮 · P09 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Kimi/%E5%9D%9723-2.svg" alt="面相十二宮 · P09 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-DeepSeek/%E5%9D%9723-1.svg" alt="面相十二宮 · P09 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-31.html"><b>眼尾紋看夫妻</b></a>　<sub>P09 · 43:12–44:55</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-31.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Astra/%E5%9D%9731-1.svg" alt="眼尾紋看夫妻 · P09 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-31.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Kimi/%E5%9D%9731-1.svg" alt="眼尾紋看夫妻 · P09 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-31.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-DeepSeek/%E5%9D%9731-1.svg" alt="眼尾紋看夫妻 · P09 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-34.html"><b>廚房方位取象</b></a>　<sub>P09 · 48:09–49:22</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-34.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Astra/%E5%9D%9734-1.svg" alt="廚房方位取象 · P09 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-34.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Kimi/%E5%9D%9734-1.svg" alt="廚房方位取象 · P09 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-34.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-DeepSeek/%E5%9D%9734-1.svg" alt="廚房方位取象 · P09 · DeepSeek" width="100%"></a></td>
</tr>
</table>

</details>

<details>
<summary>P11 / P13　格局與星曜組合 · 12 組</summary>

<table>
<tr><th align="center" width="33%">Astra</th><th align="center" width="34%">Kimi</th><th align="center" width="33%">DeepSeek</th></tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-03.html"><b>半空折翅</b></a>　<sub>P11 · 03:32–05:06</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-Astra/%E5%9D%9703-1.svg" alt="半空折翅 · P11 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-Kimi/%E5%9D%9703-1.svg" alt="半空折翅 · P11 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-DeepSeek/%E5%9D%9703-1.svg" alt="半空折翅 · P11 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-12.html"><b>憂能傷肺，思能傷脾</b></a>　<sub>P11 · 17:12–18:43</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-12.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-Astra/%E5%9D%9712-1.svg" alt="憂能傷肺，思能傷脾 · P11 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-12.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-Kimi/%E5%9D%9712-1.svg" alt="憂能傷肺，思能傷脾 · P11 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-12.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-DeepSeek/%E5%9D%9712-1.svg" alt="憂能傷肺，思能傷脾 · P11 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-14.html"><b>客廳主生離</b></a>　<sub>P11 · 20:24–21:50</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-Astra/%E5%9D%9714-1.svg" alt="客廳主生離 · P11 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-Kimi/%E5%9D%9714-1.svg" alt="客廳主生離 · P11 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-DeepSeek/%E5%9D%9714-1.svg" alt="客廳主生離 · P11 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-18.html"><b>武殺會三條批語</b></a>　<sub>P11 · 25:50–27:38</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-18.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-Astra/%E5%9D%9718-1.svg" alt="武殺會三條批語 · P11 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-18.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-Kimi/%E5%9D%9718-1.svg" alt="武殺會三條批語 · P11 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-18.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-DeepSeek/%E5%9D%9718-1.svg" alt="武殺會三條批語 · P11 · DeepSeek" width="100%"></a></td>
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
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-02.html"><b>天倉地庫</b></a>　<sub>P13 · 01:49–03:19</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-02.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Astra/%E5%9D%9702-2.svg" alt="天倉地庫 · P13 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-02.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Kimi/%E5%9D%9702-2.svg" alt="天倉地庫 · P13 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-02.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-DeepSeek/%E5%9D%9702-2.svg" alt="天倉地庫 · P13 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-15.html"><b>鼻如竈門</b></a>　<sub>P13 · 19:08–20:23</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Astra/%E5%9D%9715-1.svg" alt="鼻如竈門 · P13 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Kimi/%E5%9D%9715-1.svg" alt="鼻如竈門 · P13 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-DeepSeek/%E5%9D%9715-1.svg" alt="鼻如竈門 · P13 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-17.html"><b>雄宿朝元</b></a>　<sub>P13 · 21:26–23:23</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Astra/%E5%9D%9717-1.svg" alt="雄宿朝元 · P13 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Kimi/%E5%9D%9717-1.svg" alt="雄宿朝元 · P13 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-DeepSeek/%E5%9D%9717-1.svg" alt="雄宿朝元 · P13 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-34.html"><b>廉貪同陷亥宮</b></a>　<sub>P13 · 46:44–48:20</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-34.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Astra/%E5%9D%9734-2.svg" alt="廉貪同陷亥宮 · P13 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-34.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Kimi/%E5%9D%9734-2.svg" alt="廉貪同陷亥宮 · P13 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-34.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-DeepSeek/%E5%9D%9734-2.svg" alt="廉貪同陷亥宮 · P13 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-38.html"><b>武曲七殺兵災</b></a>　<sub>P13 · 51:54–53:07</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-38.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Astra/%E5%9D%9738-2.svg" alt="武曲七殺兵災 · P13 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-38.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Kimi/%E5%9D%9738-2.svg" alt="武曲七殺兵災 · P13 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-38.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-DeepSeek/%E5%9D%9738-2.svg" alt="武曲七殺兵災 · P13 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-39.html"><b>英星入廟</b></a>　<sub>P13 · 53:07–54:37</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-39.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Astra/%E5%9D%9739-2.svg" alt="英星入廟 · P13 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-39.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Kimi/%E5%9D%9739-2.svg" alt="英星入廟 · P13 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-39.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-DeepSeek/%E5%9D%9739-1.svg" alt="英星入廟 · P13 · DeepSeek" width="100%"></a></td>
</tr>
</table>

</details>

<details>
<summary>P15 / P17 / P19　宮位、面相與命例 · 10 組</summary>

<table>
<tr><th align="center" width="33%">Astra</th><th align="center" width="34%">Kimi</th><th align="center" width="33%">DeepSeek</th></tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-04.html"><b>地劫獨守</b></a>　<sub>P15 · 05:08–06:36</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-04.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Astra/%E5%9D%9704-1.svg" alt="地劫獨守 · P15 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-04.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Kimi/%E5%9D%9704-1.svg" alt="地劫獨守 · P15 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-04.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-DeepSeek/%E5%9D%9704-1.svg" alt="地劫獨守 · P15 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-32.html"><b>兄弟宮看眉</b></a>　<sub>P15 · 44:28–46:02</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-32.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Astra/%E5%9D%9732-1.svg" alt="兄弟宮看眉 · P15 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-32.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Kimi/%E5%9D%9732-1.svg" alt="兄弟宮看眉 · P15 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-32.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-DeepSeek/%E5%9D%9732-1.svg" alt="兄弟宮看眉 · P15 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-35.html"><b>眼尾紋斷生離死別</b></a>　<sub>P15 · 49:38–50:45</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-35.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Astra/%E5%9D%9735-2.svg" alt="眼尾紋斷生離死別 · P15 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-35.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Kimi/%E5%9D%9735-1.svg" alt="眼尾紋斷生離死別 · P15 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-35.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-DeepSeek/%E5%9D%9735-1.svg" alt="眼尾紋斷生離死別 · P15 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-11.html"><b>紅鸞落宮看初婚</b></a>　<sub>P17 · 14:49–16:09</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-11.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-Astra/%E5%9D%9711-1.svg" alt="紅鸞落宮看初婚 · P17 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-11.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-Kimi/%E5%9D%9711-2.svg" alt="紅鸞落宮看初婚 · P17 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-11.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-DeepSeek/%E5%9D%9711-2.svg" alt="紅鸞落宮看初婚 · P17 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-14.html"><b>生死一線</b></a>　<sub>P17 · 18:48–20:05</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-Astra/%E5%9D%9714-1.svg" alt="生死一線 · P17 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-Kimi/%E5%9D%9714-1.svg" alt="生死一線 · P17 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-DeepSeek/%E5%9D%9714-1.svg" alt="生死一線 · P17 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-23.html"><b>擇年懷孕三盤同格</b></a>　<sub>P17 · 31:48–32:58</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-Astra/%E5%9D%9723-1.svg" alt="擇年懷孕三盤同格 · P17 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-Kimi/%E5%9D%9723-1.svg" alt="擇年懷孕三盤同格 · P17 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-DeepSeek/%E5%9D%9723-1.svg" alt="擇年懷孕三盤同格 · P17 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-24.html"><b>中庭短喪偶相</b></a>　<sub>P17 · 32:58–35:13</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-24.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-Astra/%E5%9D%9724-1.svg" alt="中庭短喪偶相 · P17 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-24.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-Kimi/%E5%9D%9724-1.svg" alt="中庭短喪偶相 · P17 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-24.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-DeepSeek/%E5%9D%9724-1.svg" alt="中庭短喪偶相 · P17 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-05.html"><b>三十三歲奸門黑點</b></a>　<sub>P19 · 07:21–08:34</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-05.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-Astra/%E5%9D%9705-1.svg" alt="三十三歲奸門黑點 · P19 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-05.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-Kimi/%E5%9D%9705-1.svg" alt="三十三歲奸門黑點 · P19 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-05.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-DeepSeek/%E5%9D%9705-1.svg" alt="三十三歲奸門黑點 · P19 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-20.html"><b>全家讀卦次子坎水</b></a>　<sub>P19 · 30:37–32:02</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-20.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-Astra/%E5%9D%9720-2.svg" alt="全家讀卦次子坎水 · P19 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-20.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-Kimi/%E5%9D%9720-2.svg" alt="全家讀卦次子坎水 · P19 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-20.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-DeepSeek/%E5%9D%9720-2.svg" alt="全家讀卦次子坎水 · P19 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-27.html"><b>官相高發際細長眼</b></a>　<sub>P19 · 41:12–42:36</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-27.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-Astra/%E5%9D%9727-2.svg" alt="官相高發際細長眼 · P19 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-27.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-Kimi/%E5%9D%9727-2.svg" alt="官相高發際細長眼 · P19 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-27.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-DeepSeek/%E5%9D%9727-2.svg" alt="官相高發際細長眼 · P19 · DeepSeek" width="100%"></a></td>
</tr>
</table>

</details>

<details>
<summary>P21 / P23 / P25　命盤與住宅圖 · 10 組</summary>

<table>
<tr><th align="center" width="33%">Astra</th><th align="center" width="34%">Kimi</th><th align="center" width="33%">DeepSeek</th></tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-06.html"><b>首限定本地</b></a>　<sub>P21 · 07:19–08:38</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-06.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-Astra/%E5%9D%9706-1.svg" alt="首限定本地 · P21 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-06.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-Kimi/%E5%9D%9706-1.svg" alt="首限定本地 · P21 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-06.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-DeepSeek/%E5%9D%9706-1.svg" alt="首限定本地 · P21 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-09.html"><b>巨日格男女異斷</b></a>　<sub>P21 · 11:39–13:18</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-Astra/%E5%9D%9709-2.svg" alt="巨日格男女異斷 · P21 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-Kimi/%E5%9D%9709-2.svg" alt="巨日格男女異斷 · P21 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-DeepSeek/%E5%9D%9709-2.svg" alt="巨日格男女異斷 · P21 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-13.html"><b>七殺天馬論兒子</b></a>　<sub>P21 · 17:15–18:38</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-13.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-Astra/%E5%9D%9713-1.svg" alt="七殺天馬論兒子 · P21 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-13.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-Kimi/%E5%9D%9713-1.svg" alt="七殺天馬論兒子 · P21 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-13.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-DeepSeek/%E5%9D%9713-1.svg" alt="七殺天馬論兒子 · P21 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-32.html"><b>三停下停太短</b></a>　<sub>P21 · 42:57–44:32</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-32.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-Astra/%E5%9D%9732-1.svg" alt="三停下停太短 · P21 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-32.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-Kimi/%E5%9D%9732-1.svg" alt="三停下停太短 · P21 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-32.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-DeepSeek/%E5%9D%9732-1.svg" alt="三停下停太短 · P21 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-03.html"><b>眉高斷父母先喪</b></a>　<sub>P23 · 02:59–04:22</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-Astra/%E5%9D%9703-1.svg" alt="眉高斷父母先喪 · P23 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-Kimi/%E5%9D%9703-1.svg" alt="眉高斷父母先喪 · P23 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-DeepSeek/%E5%9D%9703-1.svg" alt="眉高斷父母先喪 · P23 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-17.html"><b>死別前後兩張宅圖</b></a>　<sub>P23 · 21:19–22:37</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-Astra/%E5%9D%9717-1.svg" alt="死別前後兩張宅圖 · P23 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-Kimi/%E5%9D%9717-1.svg" alt="死別前後兩張宅圖 · P23 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-DeepSeek/%E5%9D%9717-1.svg" alt="死別前後兩張宅圖 · P23 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-19.html"><b>大小二限逢疾厄</b></a>　<sub>P23 · 23:48–25:32</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-19.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-Astra/%E5%9D%9719-1.svg" alt="大小二限逢疾厄 · P23 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-19.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-Kimi/%E5%9D%9719-1.svg" alt="大小二限逢疾厄 · P23 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-19.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-DeepSeek/%E5%9D%9719-1.svg" alt="大小二限逢疾厄 · P23 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-25.html"><b>鼻孔外露破祖業</b></a>　<sub>P23 · 32:22–33:50</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-Astra/%E5%9D%9725-1.svg" alt="鼻孔外露破祖業 · P23 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-Kimi/%E5%9D%9725-2.svg" alt="鼻孔外露破祖業 · P23 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-DeepSeek/%E5%9D%9725-3.svg" alt="鼻孔外露破祖業 · P23 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-07.html"><b>山林看祖業</b></a>　<sub>P25 · 08:08–09:45</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-07.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-Astra/%E5%9D%9707-1.svg" alt="山林看祖業 · P25 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-07.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-Kimi/%E5%9D%9707-1.svg" alt="山林看祖業 · P25 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-07.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-DeepSeek/%E5%9D%9707-1.svg" alt="山林看祖業 · P25 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-25.html"><b>女強命妻兼夫職</b></a>　<sub>P25 · 33:41–35:01</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-Astra/%E5%9D%9725-1.svg" alt="女強命妻兼夫職 · P25 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-Kimi/%E5%9D%9725-1.svg" alt="女強命妻兼夫職 · P25 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-DeepSeek/%E5%9D%9725-1.svg" alt="女強命妻兼夫職 · P25 · DeepSeek" width="100%"></a></td>
</tr>
</table>

</details>

<details>
<summary>P27 / P29　方位、眉相與鸞喜 · 7 組</summary>

<table>
<tr><th align="center" width="33%">Astra</th><th align="center" width="34%">Kimi</th><th align="center" width="33%">DeepSeek</th></tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-14.html"><b>陽宅起圖定四方</b></a>　<sub>P27 · 17:13–18:28</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-Astra/%E5%9D%9714-2.svg" alt="陽宅起圖定四方 · P27 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-Kimi/%E5%9D%9714-1.svg" alt="陽宅起圖定四方 · P27 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-DeepSeek/%E5%9D%9714-1.svg" alt="陽宅起圖定四方 · P27 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-21.html"><b>眼下左子右女</b></a>　<sub>P27 · 25:46–26:57</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-21.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-Astra/%E5%9D%9721-2.svg" alt="眼下左子右女 · P27 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-21.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-Kimi/%E5%9D%9721-1.svg" alt="眼下左子右女 · P27 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-21.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-DeepSeek/%E5%9D%9721-1.svg" alt="眼下左子右女 · P27 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-23.html"><b>額角天羅紋</b></a>　<sub>P27 · 28:03–29:40</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-Astra/%E5%9D%9723-1.svg" alt="額角天羅紋 · P27 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-Kimi/%E5%9D%9723-1.svg" alt="額角天羅紋 · P27 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-DeepSeek/%E5%9D%9723-1.svg" alt="額角天羅紋 · P27 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-25.html"><b>孤鸞住西北加兇</b></a>　<sub>P27 · 31:12–32:27</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-Astra/%E5%9D%9725-1.svg" alt="孤鸞住西北加兇 · P27 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-Kimi/%E5%9D%9725-1.svg" alt="孤鸞住西北加兇 · P27 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-DeepSeek/%E5%9D%9725-1.svg" alt="孤鸞住西北加兇 · P27 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-05.html"><b>鸞喜逢太陽落陷</b></a>　<sub>P29 · 05:34–06:55</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-05.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-Astra/%E5%9D%9705-2.svg" alt="鸞喜逢太陽落陷 · P29 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-05.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-Kimi/%E5%9D%9705-1.svg" alt="鸞喜逢太陽落陷 · P29 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-05.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-DeepSeek/%E5%9D%9705-1.svg" alt="鸞喜逢太陽落陷 · P29 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-07.html"><b>三十五歲因三十六歲果</b></a>　<sub>P29 · 08:19–09:45</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-07.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-Astra/%E5%9D%9707-1.svg" alt="三十五歲因三十六歲果 · P29 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-07.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-Kimi/%E5%9D%9707-1.svg" alt="三十五歲因三十六歲果 · P29 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-07.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-DeepSeek/%E5%9D%9707-1.svg" alt="三十五歲因三十六歲果 · P29 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-15.html"><b>眉相濃淡</b></a>　<sub>P29 · 20:39–22:12</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-Astra/%E5%9D%9715-1.svg" alt="眉相濃淡 · P29 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-Kimi/%E5%9D%9715-1.svg" alt="眉相濃淡 · P29 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-DeepSeek/%E5%9D%9715-1.svg" alt="眉相濃淡 · P29 · DeepSeek" width="100%"></a></td>
</tr>
</table>

</details>

<details>
<summary>P37 / P48　形勢、卦象與命例 · 8 組</summary>

<table>
<tr><th align="center" width="33%">Astra</th><th align="center" width="34%">Kimi</th><th align="center" width="33%">DeepSeek</th></tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-01.html"><b>人臉六神方位</b></a>　<sub>P37 · 00:00–02:06</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-01.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-Astra/%E5%9D%9701-1.svg" alt="人臉六神方位 · P37 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-01.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-Kimi/%E5%9D%9701-1.svg" alt="人臉六神方位 · P37 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-01.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-DeepSeek/%E5%9D%9701-1.svg" alt="人臉六神方位 · P37 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-03.html"><b>青龍朱雀辨形</b></a>　<sub>P37 · 04:09–05:53</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-Astra/%E5%9D%9703-1.svg" alt="青龍朱雀辨形 · P37 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-Kimi/%E5%9D%9703-1.svg" alt="青龍朱雀辨形 · P37 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-DeepSeek/%E5%9D%9703-1.svg" alt="青龍朱雀辨形 · P37 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-09.html"><b>勾陳斷節之象</b></a>　<sub>P37 · 15:06–16:34</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-Astra/%E5%9D%9709-1.svg" alt="勾陳斷節之象 · P37 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-Kimi/%E5%9D%9709-1.svg" alt="勾陳斷節之象 · P37 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-DeepSeek/%E5%9D%9709-1.svg" alt="勾陳斷節之象 · P37 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-19.html"><b>山龍結穴與朝向</b></a>　<sub>P37 · 32:07–33:58</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-19.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-Astra/%E5%9D%9719-2.svg" alt="山龍結穴與朝向 · P37 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-19.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-Kimi/%E5%9D%9719-2.svg" alt="山龍結穴與朝向 · P37 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-19.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-DeepSeek/%E5%9D%9719-2.svg" alt="山龍結穴與朝向 · P37 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-05.html"><b>風水渙先後天婚斷</b></a>　<sub>P48 · 07:32–09:56</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-05.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-Astra/%E5%9D%9705-1.svg" alt="風水渙先後天婚斷 · P48 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-05.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-Kimi/%E5%9D%9705-1.svg" alt="風水渙先後天婚斷 · P48 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-05.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-DeepSeek/%E5%9D%9705-1.svg" alt="風水渙先後天婚斷 · P48 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-16.html"><b>貪狼在子化祿論賭</b></a>　<sub>P48 · 37:23–39:29</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-16.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-Astra/%E5%9D%9716-1.svg" alt="貪狼在子化祿論賭 · P48 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-16.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-Kimi/%E5%9D%9716-1.svg" alt="貪狼在子化祿論賭 · P48 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-16.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-DeepSeek/%E5%9D%9716-1.svg" alt="貪狼在子化祿論賭 · P48 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-17.html"><b>風字臉與屠夫相</b></a>　<sub>P48 · 39:29–41:29</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-Astra/%E5%9D%9717-1.svg" alt="風字臉與屠夫相 · P48 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-Kimi/%E5%9D%9717-1.svg" alt="風字臉與屠夫相 · P48 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-DeepSeek/%E5%9D%9717-1.svg" alt="風字臉與屠夫相 · P48 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-23.html"><b>科逢忌勸舍科</b></a>　<sub>P48 · 48:55–50:24</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-Astra/%E5%9D%9723-1.svg" alt="科逢忌勸舍科 · P48 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-Kimi/%E5%9D%9723-1.svg" alt="科逢忌勸舍科 · P48 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-DeepSeek/%E5%9D%9723-1.svg" alt="科逢忌勸舍科 · P48 · DeepSeek" width="100%"></a></td>
</tr>
</table>

</details>

<a name="sketches"></a>

### 早期圖文筆記選讀

第一版筆記把課堂上的板書和命盤重畫在問答旁。這裡選了 16 幅，點圖就能讀到那一集的問答全文。想繼續看，可查[逐幀筆記目錄](./research/nishi-video-reading/README.md#四16-个图文案例)。

<table>
<tr>
<td align="center" valign="top" width="50%"><a href="./research/nishi-video-reading/康奈尔笔记/P03/P03-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P03/图/图01.svg" alt="P03 · 渡河之喻" width="100%"></a><br><a href="./research/nishi-video-reading/康奈尔笔记/P03/P03-康奈尔笔记.md"><b>P03</b> · 渡河之喻</a></td>
<td align="center" valign="top" width="50%"><a href="./research/nishi-video-reading/康奈尔笔记/P05/P05-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P05/图/图02.svg" alt="P05 · 顴部" width="100%"></a><br><a href="./research/nishi-video-reading/康奈尔笔记/P05/P05-康奈尔笔记.md"><b>P05</b> · 顴部</a></td>
</tr>
<tr>
<td align="center" valign="top" width="50%"><a href="./research/nishi-video-reading/康奈尔笔记/P07/P07-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P07/图/图03.svg" alt="P07 · 晚子時和早子時" width="100%"></a><br><a href="./research/nishi-video-reading/康奈尔笔记/P07/P07-康奈尔笔记.md"><b>P07</b> · 晚子時和早子時</a></td>
<td align="center" valign="top" width="50%"><a href="./research/nishi-video-reading/康奈尔笔记/P09/P09-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P09/图/图02.svg" alt="P09 · 火貪格與火貴格" width="100%"></a><br><a href="./research/nishi-video-reading/康奈尔笔记/P09/P09-康奈尔笔记.md"><b>P09</b> · 火貪格與火貴格</a></td>
</tr>
<tr>
<td align="center" valign="top" width="50%"><a href="./research/nishi-video-reading/康奈尔笔记/P11/P11-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P11/图/图13.svg" alt="P11 · 武貪入廟" width="100%"></a><br><a href="./research/nishi-video-reading/康奈尔笔记/P11/P11-康奈尔笔记.md"><b>P11</b> · 武貪入廟</a></td>
<td align="center" valign="top" width="50%"><a href="./research/nishi-video-reading/康奈尔笔记/P13/P13-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P13/图/图13.svg" alt="P13 · 明珠出海格" width="100%"></a><br><a href="./research/nishi-video-reading/康奈尔笔记/P13/P13-康奈尔笔记.md"><b>P13</b> · 明珠出海格</a></td>
</tr>
<tr>
<td align="center" valign="top" width="50%"><a href="./research/nishi-video-reading/康奈尔笔记/P15/P15-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P15/图/图01.svg" alt="P15 · 日麗中天與巨日會命" width="100%"></a><br><a href="./research/nishi-video-reading/康奈尔笔记/P15/P15-康奈尔笔记.md"><b>P15</b> · 日麗中天與巨日會命</a></td>
<td align="center" valign="top" width="50%"><a href="./research/nishi-video-reading/康奈尔笔记/P17/P17-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P17/图/图15.svg" alt="P17 · 化權在財帛宮" width="100%"></a><br><a href="./research/nishi-video-reading/康奈尔笔记/P17/P17-康奈尔笔记.md"><b>P17</b> · 化權在財帛宮</a></td>
</tr>
<tr>
<td align="center" valign="top" width="50%"><a href="./research/nishi-video-reading/康奈尔笔记/P19/P19-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P19/图/图01.svg" alt="P19 · 英星入廟與太陰化祿" width="100%"></a><br><a href="./research/nishi-video-reading/康奈尔笔记/P19/P19-康奈尔笔记.md"><b>P19</b> · 英星入廟與太陰化祿</a></td>
<td align="center" valign="top" width="50%"><a href="./research/nishi-video-reading/康奈尔笔记/P21/P21-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P21/图/图04.svg" alt="P21 · 巨門太陽會命" width="100%"></a><br><a href="./research/nishi-video-reading/康奈尔笔记/P21/P21-康奈尔笔记.md"><b>P21</b> · 巨門太陽會命</a></td>
</tr>
<tr>
<td align="center" valign="top" width="50%"><a href="./research/nishi-video-reading/康奈尔笔记/P23/P23-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P23/图/图05.svg" alt="P23 · 科權祿忌" width="100%"></a><br><a href="./research/nishi-video-reading/康奈尔笔记/P23/P23-康奈尔笔记.md"><b>P23</b> · 科權祿忌</a></td>
<td align="center" valign="top" width="50%"><a href="./research/nishi-video-reading/康奈尔笔记/P25/P25-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P25/图/图04.svg" alt="P25 · 科權祿三會" width="100%"></a><br><a href="./research/nishi-video-reading/康奈尔笔记/P25/P25-康奈尔笔记.md"><b>P25</b> · 科權祿三會</a></td>
</tr>
<tr>
<td align="center" valign="top" width="50%"><a href="./research/nishi-video-reading/康奈尔笔记/P27/P27-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P27/图/图06.svg" alt="P27 · 天文地理一起參照" width="100%"></a><br><a href="./research/nishi-video-reading/康奈尔笔记/P27/P27-康奈尔笔记.md"><b>P27</b> · 天文地理一起參照</a></td>
<td align="center" valign="top" width="50%"><a href="./research/nishi-video-reading/康奈尔笔记/P29/P29-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P29/图/图10.svg" alt="P29 · 手相入後天八卦" width="100%"></a><br><a href="./research/nishi-video-reading/康奈尔笔记/P29/P29-康奈尔笔记.md"><b>P29</b> · 手相入後天八卦</a></td>
</tr>
<tr>
<td align="center" valign="top" width="50%"><a href="./research/nishi-video-reading/康奈尔笔记/P37/P37-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P37/图/图05.svg" alt="P37 · 斗君看月令" width="100%"></a><br><a href="./research/nishi-video-reading/康奈尔笔记/P37/P37-康奈尔笔记.md"><b>P37</b> · 斗君看月令</a></td>
<td align="center" valign="top" width="50%"><a href="./research/nishi-video-reading/康奈尔笔记/P48/P48-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P48/图/图01.svg" alt="P48 · 貪狼化祿與風字臉" width="100%"></a><br><a href="./research/nishi-video-reading/康奈尔笔记/P48/P48-康奈尔笔记.md"><b>P48</b> · 貪狼化祿與風字臉</a></td>
</tr>
</table>

[回到圖集](#gallery) · [查一張盤](#datasets) · [本地運行](#start)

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

#### 當時的更新圖

圖中數字屬於各自發布時的版本。最新統計見[本輪更新](#latest)。

<p align="center"><a href="./docs/update-20261113.png"><img src="./docs/update-20261113.png" alt="2026-11-13 · 逐幀精讀" width="635"></a><br><sub>2026-11-13 · 逐幀精讀</sub></p>

<p align="center"><a href="./docs/update-20261015.png"><img src="./docs/update-20261015.png" alt="2026-10-15 · 本命資料" width="635"></a><br><sub>2026-10-15 · 本命資料</sub></p>

<p align="center"><a href="./docs/update-20260921.png"><img src="./docs/update-20260921.png" alt="2026-09-21 · 排盤引擎與界面" width="635"></a><br><sub>2026-09-21 · 排盤引擎與界面</sub></p>

</details>

[回到頁首](#紫微斗數--開源排盤引擎)
