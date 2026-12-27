<div align="center">

# 紫微斗数 · オープンソース命盤作成エンジン

### アルゴリズムは公に共有された伝統の知恵であり、壁の中に閉じ込めるべきではありません。

[![CI](https://github.com/Renhuai123/ziwei-doushu/actions/workflows/ci.yml/badge.svg)](https://github.com/Renhuai123/ziwei-doushu/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/code-MIT-blue.svg)](./LICENSE)
[![Dataset: CC BY 4.0](https://img.shields.io/badge/dataset-CC%20BY%204.0-green.svg)](./DATASET-LICENSE)

[简体中文](./README.md) · [繁體中文](./README.zh-Hant.md) · [English](./README.en.md) · **日本語**

**製品サイト** · 海外 [ouranic.ai](https://ouranic.ai/?from=gh-readme-ja) · 中国国内 [ouranic.cn](https://ouranic.cn/?from=gh-readme-ja)

</div>

**講義の校訂** · GPT-6.2 Astra · Kimi K3.1 Pro · DeepSeek V4.1 Flash

<table>
<thead>
<tr>
<th width="174" nowrap>講義映像</th>
<th width="174" nowrap>フレーム数</th>
<th width="174" nowrap>字幕の文数</th>
<th width="174" nowrap>独立した記録</th>
<th width="174" nowrap>ノートを照合</th>
<th width="174" nowrap>校訂ノート</th>
</tr>
</thead>
<tbody>
<tr>
<td align="center" nowrap>17&nbsp;回</td>
<td align="center" nowrap>1,604,675</td>
<td align="center" nowrap>23,282</td>
<td align="center" nowrap>51&nbsp;冊</td>
<td align="center" nowrap>613&nbsp;区間</td>
<td align="center" nowrap><a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/"><b>26,337&nbsp;件</b></a></td>
</tr>
</tbody>
</table>

**命盤データセット** · 896,313,600 解説の総数 · 圧縮前 **2.362&nbsp;TB**

<table>
<thead>
<tr>
<th width="140" align="left" nowrap>バージョン</th>
<th width="110" align="left" nowrap>公開</th>
<th width="170" align="left" nowrap>収録範囲</th>
<th width="110" align="right" nowrap>命盤</th>
<th width="90" align="center" nowrap>本命</th>
<th width="100" align="center" nowrap>大限</th>
<th width="90" align="center" nowrap>流年</th>
<th width="140" align="right" nowrap>圧縮前</th>
<th width="140" align="right" nowrap>圧縮後</th>
</tr>
</thead>
<tbody>
<tr>
<td nowrap><a href="https://github.com/Renhuai123/ziwei-doushu/releases/tag/v3.0-samples">v3.0</a></td>
<td nowrap>2026-05</td>
<td nowrap>1924–1983年</td>
<td align="right" nowrap>518,400</td>
<td colspan="3" align="center" nowrap>サンプル</td>
<td align="right" nowrap>—</td>
<td align="right" nowrap>5.5&nbsp;GB</td>
</tr>
<tr>
<td nowrap><a href="https://github.com/Renhuai123/ziwei-doushu/releases/tag/v4.0-13d">v4.0</a></td>
<td nowrap>2026-10</td>
<td nowrap>1950–2026年</td>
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
<td nowrap>1950–2050年</td>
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
<td nowrap>1900–2099年</td>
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
<td nowrap><b>六十干支</b></td>
<td align="right" nowrap><b>518,400</b></td>
<td align="center">●</td>
<td align="center">●</td>
<td align="center">●</td>
<td align="right" nowrap><b>2.362&nbsp;TB</b></td>
<td align="right" nowrap><b>38.58&nbsp;GB</b></td>
</tr>
</tbody>
</table>

## 1. プロジェクトの背景と目的

倪海厦先生の『天紀』は、中国の伝統的な命理学がどのように教えられたかを伝える貴重な映像記録です。紫微斗数の古典に数語で記された教えを、先生は何枚もの命盤を並べて解き明かしました。同じ格局でも、宮が変わると判断が変わる。その理由を実例からたどれます。**古典を読み、推論の道筋を自分でたどり、先人の研究をさらに発展させられるように、私たちはこのプロジェクトを公開しました。**

[全17回、1,604,675フレーム](./research/nishi-video-reading/README.md#五数字总览)の映像を整理しました。GPT-6.2 Astra、Kimi K3.1 Pro、DeepSeek V4.1 Flash がそれぞれ独立して作成したノートを照合し、映像に戻って確かめながら、[時刻から検索できる26,337件の記録](https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/)にまとめました。

命盤を作るコードと [**圧縮前2.362 TBのデータ**](#open-data)も公開しています。**518,400通りの命盤**について、v3.2 が生成した本命、12期の大限、1歳から120歳までの流年の解説を計 **896,313,600件**収録しました。全体を圧縮すると約38.58 GBになり、必要なファイルだけを入手できます。

紫微斗数は [Ouranic](https://ouranic.ai/?from=gh-readme-ja) で取り組む最初のプロジェクトです。古典と講義、そして実践をつなぐことを目指しています。例えば「三方四正」を古典で読んだら、先生が黒板に線を引く場面を開き、別の命盤でも四つの宮を探せるようにしたいと考えています。

[講義ノート](https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/) · [図集](#gallery) · [データの入手](https://github.com/Renhuai123/ziwei-doushu/releases/tag/final-edition) · [ローカルで実行](#start) · [今回の更新](#latest)

## 2. 研究方法と実装

<p><img src="./docs/guide/overview-ja.svg#gh-light-mode-only" alt="全17回の講義から26,337件の記録を作成。出生情報から十二宮を計算し、日付索引で518,400通りの命盤の解説を検索。" width="100%"><img src="./docs/guide/overview-ja-dark.svg#gh-dark-mode-only" alt="全17回の講義から26,337件の記録を作成。出生情報から十二宮を計算し、日付索引で518,400通りの命盤の解説を検索。" width="100%"></p>

<p align="center"><a href="#reading-example">講義の校訂</a> · <a href="#chart-example">命盤の例</a> · <a href="#index-example">検索例</a> · <a href="#results">成果へ</a></p>

<a name="reading-example"></a>

### 1. 「命宮はここ」の「ここ」はどこか

[P03 の第14区間](https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-14.html)で黒板の左上に注目してください。第544文では、手が文字を隠しています。次の第545文で手が離れると、[巳の左に書いた「命」](https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P03.html#块14-说法26)が見えます。

<p align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-14.html"><img src="https://renhuai123.github.io/nishi-ziwei-biji/huamian/P03/f0039479.jpg" alt="第544文。巳の隣が手で隠れている。" width="49%"></a> <a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P03.html#块14-说法26"><img src="https://renhuai123.github.io/nishi-ziwei-biji/huamian/P03/f0039566.jpg" alt="第545文。巳の左に命の文字が見える。" width="49%"></a></p>

巳、酉、丑を結ぶと三角形になります。さらに巳から向かいの亥へ線を引きます。下の3枚は同じ場面の描き起こしです。線の色や種類が違っても、結んでいる場所を比べられます。

<table>
<tr><th align="center" width="33%">Astra</th><th align="center" width="34%">Kimi</th><th align="center" width="33%">DeepSeek</th></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Astra/%E5%9D%9714-1.svg" alt="三方四正 · P03 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Kimi/%E5%9D%9714-1.svg" alt="三方四正 · P03 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-DeepSeek/%E5%9D%9714-1.svg" alt="三方四正 · P03 · DeepSeek" width="100%"></a></td>
</tr>
</table>

3枚の図が結ぶ宮は同じです。斜線の先が矢印だったかは[映像だけでは確定できません](https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P03.html#块14-说法29)。

**P03 · 20:27–22:43**　[映像と3冊のノート](https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-14.html) · [校訂した記録](https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P03.html#块14-说法26) · [図集へ](#gallery)

### 2. 映像から検索できる記録を作る

**時間をそろえる。** 全17回を613区間に分け、字幕23,282文にそれぞれ画像を1枚ずつ対応させました。Astra、Kimi、DeepSeek が別々に発言、板書、指先の動きを記録し、各モデルの解釈は別の欄に残しました。[ノート51冊と描き起こし3,121枚](./research/nishi-video-reading-sanjia/)を参照できます。

**読みの違いを確かめる。** 同じ場面の記述を横に並べ、発言は音声で、板書や身振りは前後の映像で確認します。作成者名を伏せて記述を選び、どの案も合わなければ書き直しました。判断できない箇所には候補と理由を残しました。

<p align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P01.html#第17块"><img src="./docs/final-showcase/final-rows.png" alt="P01の比較表。青枠が採用した記述、紫枠が書き直した箇所。" width="720"></a></p>

[P01 の第17区間](https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P01.html#第17块)の例です。**青枠**は採用した記述、**紫枠**は再確認後に書き直した記述です。回、区間、項目の番号で [JSON](./research/nishi-video-reading-final/数据/) も検索できます。[校訂の手順](./research/nishi-video-reading-final/README.md#三怎么做出来的)

同じ格局なのに、宮が入れ替わると読み方が変わるのはなぜでしょうか。[P11の第6区間](https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P11.html#块6-说法18)では、命宮と遷移宮を入れ替え、地元と他郷の見方を説明します。直前の記録から指先の動きも追えます。

<a name="chart-example"></a>

### 3. 同じ時刻なのに命盤が変わるのはなぜか

[回帰テスト](./scripts/regression/form-true-solar-day.test.ts)の例で、2000年1月31日23時30分、標準時は UTC+8 に固定し、経度だけを東経120度から100度に変えます。

経度20度の差は80分に相当します。この日の均時差は約マイナス13分です。補正した[真太陽時](./lib/ziwei/true-solar-time.ts)は、一方が23時を過ぎ、もう一方はまだ23時前です。標準設定では晩子時を翌日とするため、命盤の日付は2月1日と1月31日に分かれます。

<p><img src="./docs/guide/solar-ja.svg#gh-light-mode-only" alt="東経100度では21:56:56で当日の亥の刻、120度では23:16:56で翌日の子の刻。" width="100%"><img src="./docs/guide/solar-ja-dark.svg#gh-dark-mode-only" alt="東経100度では21:56:56で当日の亥の刻、120度では23:16:56で翌日の子の刻。" width="100%"></p>

**東経120度の命盤をたどります。** [入力処理](./lib/ziwei/chart-entry.ts)で補正した日付と時支を[命盤の計算部分](./lib/ziwei/algorithm.ts)に渡します。図には十四主星だけを載せました。下の緑色が命宮の丑で、天機が入ります。次に巳の巨門、酉の天同、最後に向かいの未の天梁を確認します。

<p><img src="./docs/guide/chart-ja.svg#gh-light-mode-only" alt="命宮は丑で主星は天機。官禄宮は巳、財帛宮は酉、遷移宮は未。" width="100%"><img src="./docs/guide/chart-ja-dark.svg#gh-dark-mode-only" alt="命宮は丑で主星は天機。官禄宮は巳、財帛宮は酉、遷移宮は未。" width="100%"></p>

講義の例は巳から、こちらは丑から出発します。三角形の頂点は同じですが、**対宮は亥から未に変わります**。[講義の図と見比べる](#reading-example)

<details>
<summary>開発者向けの2つの入口</summary>

出生時刻と経度がある場合は [`generateTrueSolarChart`](./lib/ziwei/chart-entry.ts) を使います。補正した同じ真太陽時から日付と時支を決めます。日付と時支が確定している場合は [`generateChart`](./lib/ziwei/algorithm.ts) に渡します。`hour` は子が0、亥が11です。[テスト](./scripts/regression/chart-entry.test.ts)で宮、星、四化の一致を確認します。

</details>

『紫微斗数全書』の[原文抜粋](./lib/classics/data/quanshu.ts)で「三方四正」を検索し、[コードでの宮の選び方](./lib/ziwei/patterns.ts)と比較することもできます。

<a name="index-example"></a>

### 4. どのファイルをダウンロードすればよいか

[最終版のデータセット](https://github.com/Renhuai123/ziwei-doushu/releases/tag/final-edition)は六十干支ごとに60ファイルに分かれ、各ファイルには8,640通りの命盤が入っています。索引でファイル名を調べてから、その1本をダウンロードします。

1985年7月4日20時10分、上海生まれの男性を例にします。検索ツールで真太陽時に直し、暦の索引を引くと乙丑年の旧暦5月17日です。戌の刻と性別を加えると、命盤番号は `01-05-17-10-male` になります。

<p><img src="./docs/guide/lookup-ja.svg#gh-light-mode-only" alt="命盤番号 01-05-17-10-male に対応するファイルは jiazi-01-yichou.jsonl.zst。" width="100%"><img src="./docs/guide/lookup-ja-dark.svg#gh-dark-mode-only" alt="命盤番号 01-05-17-10-male に対応するファイルは jiazi-01-yichou.jsonl.zst。" width="100%"></p>

先頭の `01` が乙丑に対応します。索引とツールを含むこの例のダウンロード量は約 **666 MB** です。[検索コマンド](#datasets)を使うと、本命、12期の大限、1歳から120歳までの流年の解説を確認できます。

<a name="results"></a>

## 3. 公開した成果

<table>
  <thead>
    <tr><th width="116">資料</th><th>できること</th></tr>
  </thead>
  <tbody>
    <tr><td><a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/">講義ノート</a></td><td>発言、板書、手の動きなど 26,337 件を講義の順に読めます。</td></tr>
    <tr><td><a href="./lib/ziwei/">エンジン</a></td><td>手元で命盤を作り、星の配置や四化の計算をたどれます。</td></tr>
    <tr><td><a href="#datasets">データ</a></td><td>518,400 枚の命盤から、本命・大限・流年の解釈を検索できます。</td></tr>
  </tbody>
</table>

<a name="open-data"></a>

### 2.362 TB のデータの内訳

各命盤には13項目の解説があります。本命1回、12期の大限、1歳から120歳までの流年を合わせて、**命盤1枚につき1,729件**です。

<p><a href="https://github.com/Renhuai123/ziwei-doushu/releases/tag/final-edition#gh-light-mode-only"><img src="./docs/guide/dataset-ja.svg" alt="圧縮前2.362 TB、圧縮後38.58 GB。518,400通りの命盤に各1,729件、合計896,313,600件の解説。" width="100%"></a><a href="https://github.com/Renhuai123/ziwei-doushu/releases/tag/final-edition#gh-dark-mode-only"><img src="./docs/guide/dataset-ja-dark.svg" alt="圧縮前2.362 TB、圧縮後38.58 GB。518,400通りの命盤に各1,729件、合計896,313,600件の解説。" width="100%"></a></p>

**[最終版をダウンロード](https://github.com/Renhuai123/ziwei-doushu/releases/tag/final-edition)** · [命盤の検索](#datasets) · [ファイル一覧](https://github.com/Renhuai123/ziwei-doushu/releases/download/final-edition/MANIFEST.json) · [SHA-256 照合表](https://github.com/Renhuai123/ziwei-doushu/releases/download/final-edition/SHA256SUMS.txt)

**518,400通りの数え方**　六十干支、旧暦の月12通り、日30通り、時辰12通り、性別2通りを組み合わせます。`60 × 12 × 30 × 12 × 2` の組み合わせごとに番号を割り当てました。解説は Ouranic v3.2 が生成しました。収録件数から予測の精度は判断できません。

暦の索引は紀元前4713年から西暦2099年までの2,488,070日分です。241の国と地域の35,050地点に対応する真太陽時の資料と、流月・流日・流時の移宮記録6,220,800件も収録しています。

<a name="latest"></a>

### 最新の更新（2026-12-15）

<a name="天紀の講義ノートを校訂しました"></a>

**『天紀』の講義ノート**　前回保留した 74 件と関連する 344 件を見直し、272 件の本文を直し、146 件に注記を加えました。保留分のうち 29 件が確定し、別の 3 件を再び保留にしました。

> **確定 26,289 件 · 可能性あり 47 件 · 判定不能 1 件**
>
> この区分は、講義の言葉や板書をどの程度読み取れたかを示します。整理と校訂には AI とプログラムを用いており、人の手による全件の照合は済んでいません。

[未確定の 48 件](https://renhuai123.github.io/nishi-ziwei-biji/daijie/) · [P25 の発言と板書](https://renhuai123.github.io/nishi-ziwei-biji/daijie/#P25-块17-说法5) · [中国語のノート](./research/nishi-video-reading-final/最终版/) · [JSON](./research/nishi-video-reading-final/数据/)

<a name="データセット最終版"></a>

**データセット最終版**　[最終版](https://github.com/Renhuai123/ziwei-doushu/releases/tag/final-edition)には本命、大限 12 期、1 歳から 120 歳までの流年の解釈を収録しました。圧縮前は 2.362 TB、圧縮後は約 38.58 GB です。[日付を指定して必要なファイルだけを取得](#datasets)できます。

[画面の見方](#walkthrough) · [80組の比較図](#gallery) · [初期の図16枚](#sketches) · [命盤の計算](#engine)

<details>
<summary>講義ノートの作成方法と各回へのリンク</summary>

Astra、Kimi、DeepSeek が作成した 3 組のノートを、全 613 区間に分けて照合しました。Astra の記述を 18,234 件、Kimi を 3,827 件、DeepSeek を 1,406 件採用し、2,870 件は照合後に書き直しました。記録は中国語です。

<p align="center">
<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/#gh-light-mode-only"><img src="./docs/final-progress/progress-ja-light.svg" width="900" alt="全 17 回の進捗：各回のブロック数、① 差分・③ Kimi 初見・③ DeepSeek 初見・④ 照合・⑤ 判定・⑥ 確定の完了ブロック数、⑤⑥ の担当モデル、まとめの確定状況"></a>
<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/#gh-dark-mode-only"><img src="./docs/final-progress/progress-ja-dark.svg" width="900" alt="全 17 回の進捗：各回のブロック数、① 差分・③ Kimi 初見・③ DeepSeek 初見・④ 照合・⑤ 判定・⑥ 確定の完了ブロック数、⑤⑥ の担当モデル、まとめの確定状況"></a>
</p>
<p align="center"><sub>表をクリックするとサイト上の最終版目次が開きます</sub></p>
<p align="center"><sub>
<b>ウェブ版</b>&nbsp;&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P01.html">P01</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P03.html">P03</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P05.html">P05</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P07.html">P07</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P09.html">P09</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P11.html">P11</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P13.html">P13</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P15.html">P15</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P17.html">P17</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P19.html">P19</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P21.html">P21</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P23.html">P23</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P25.html">P25</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P27.html">P27</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P29.html">P29</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P37.html">P37</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P48.html">P48</a><br>
<b>テキスト版</b>&nbsp;&nbsp;<a href="./research/nishi-video-reading-final/最终版/P01.md">P01</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/最终版/P03.md">P03</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/最终版/P05.md">P05</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/最终版/P07.md">P07</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/最终版/P09.md">P09</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/最终版/P11.md">P11</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/最终版/P13.md">P13</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/最终版/P15.md">P15</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/最终版/P17.md">P17</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/最终版/P19.md">P19</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/最终版/P21.md">P21</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/最终版/P23.md">P23</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/最终版/P25.md">P25</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/最终版/P27.md">P27</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/最终版/P29.md">P29</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/最终版/P37.md">P37</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/最终版/P48.md">P48</a><br>
<b>データ</b>&nbsp;&nbsp;<a href="./research/nishi-video-reading-final/数据/P01.json">P01</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/数据/P03.json">P03</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/数据/P05.json">P05</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/数据/P07.json">P07</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/数据/P09.json">P09</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/数据/P11.json">P11</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/数据/P13.json">P13</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/数据/P15.json">P15</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/数据/P17.json">P17</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/数据/P19.json">P19</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/数据/P21.json">P21</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/数据/P23.json">P23</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/数据/P25.json">P25</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/数据/P27.json">P27</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/数据/P29.json">P29</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/数据/P37.json">P37</a>&nbsp;·&nbsp;<a href="./research/nishi-video-reading-final/数据/P48.json">P48</a>
</sub></p>

</details>

<a name="start"></a>

## クイックスタート

```bash
git clone https://github.com/Renhuai123/ziwei-doushu.git
cd ziwei-doushu
npm ci
npm run dev
```

動作確認は、別のターミナルで同じディレクトリを開いて実行します。

```bash
npm run typecheck
npm test
```

命盤の作成に API キーは不要です。ブラウザーで [localhost:3000/chart](http://localhost:3000/chart) を開いてください。オンライン版の解釈データベース、AI 用の指示、サーバー側の API、ユーザー管理と決済機能は含まれません。

<a name="engine"></a>

## エンジンが扱う内容

| 機能 | 説明 |
|---|---|
| 真太陽時 | 経度による時差と均時差を補正するため、時辰の境目付近の出生でも時辰が 1 つずれることはありません |
| 夏時間 | 中国大陸の 1986–1991 年（[dst-cn.ts](./lib/ziwei/dst-cn.ts)）と、香港・マカオ・台湾の夏時間（[dst-regions.ts](./lib/ziwei/dst-regions.ts)）の期間を検出します（自動では差し引きません。ユーザーが確認したら `clock-adjust.ts` で時計の時刻を変換してください） |
| 閏月 | 設定可能な 4 つの方式（前月 / 翌月 / 日で分割 / 同じ月） |
| 晩子時 | 23:00–23:59 は翌日、00:00–00:59 は同じ日として命盤を作成します。出生地を指定した場合、境目には（時支と同じく）真太陽時を使います。切り替え可能です |
| 星の明るさ | 7 段階（庙 旺 得 利 平 不 陷）。流派ごとに異なる明るさの表を切り替えられ、ハードコードはしていません |
| 四化 | 生年、大限（大限）、流年（流年）の四化と、飛星の自化 |
| 十二神 | 生年の層は年支で、流年の層は流年の支で配置します |
| 格局 | 1,100 行以上の格局ルール（紫府同宫、日月并明、七杀朝斗、…） |

エンジンのコードは `lib/ziwei/` にあります（エントリーポイント：`algorithm.ts` の `generateChart()`）。入力は**グレゴリオ暦**の日付と**時支のインデックス 0–11**（子 = 0 … 亥 = 11）で、時計の時刻ではありません。

<a name="datasets"></a>

## 日付から命盤を調べる

[公開ファイル](https://github.com/Renhuai123/ziwei-doushu/releases/tag/final-edition)は甲子ごとに分かれています。Node.js 18 以降、GitHub CLI、zstd を用意し、空のフォルダーで次のコマンドを実行してください。

```bash
gh release download final-edition --repo Renhuai123/ziwei-doushu \
  -p "solar-to-universal-bc4713-ad2099.jsonl.zst" \
  -p "global-true-solar-time.jsonl.zst" -p "yangzhai-64-tianji.json.zst" \
  -p "query-offline.mjs" -p "MANIFEST.json" -p "SHA256SUMS.txt"
shasum -a 256 -c SHA256SUMS.txt --ignore-missing
node query-offline.mjs --date 1985-07-04 --time 20:10 --gender male --city 上海 --dir .
```

出力の `datasetPointer.shardFile` を確認してください。この例では乙丑のファイルです。別の日付を調べる場合は、出力に合わせてファイル名と検索条件を変更してください。

```bash
gh release download final-edition --repo Renhuai123/ziwei-doushu -p "jiazi-01-yichou.jsonl.zst"
shasum -a 256 -c SHA256SUMS.txt --ignore-missing
node query-offline.mjs --date 1985-07-04 --time 20:10 --gender male --city 上海 --dir . --extract
```

Ouranic v3.2 で作成した 896,313,600 件の解釈と 6,220,800 件の移宮データを収録しています。暦の索引は紀元前 4713 年から西暦 2099 年までです。圧縮前の容量は約 2.36 TB です。[ファイル一覧と利用条件](https://github.com/Renhuai123/ziwei-doushu/releases/download/final-edition/MANIFEST.json)

<details>
<summary>本命のみの軽量版と旧版</summary>

[v5.0](https://github.com/Renhuai123/ziwei-doushu/releases/tag/v5.0-1950-2050) は 1950 年から 2050 年までの 885,360 枚を年別に収録しています。全年分で約 332 MB です。ほかに [v6.0](https://github.com/Renhuai123/ziwei-doushu/releases/tag/v6.0-all-humanity) と [v4.0](https://github.com/Renhuai123/ziwei-doushu/releases/tag/v4.0-13d) を公開しています。

- **1950 年から 2050 年まで（101 年間）**のすべての日付（実在する日付のみ）× 12 の時辰 × 男女で、1 行に 1 件の命盤が入っています（JSON Lines、`v4.0-13d` と完全互換）。
- フィールド：`k` キー、`y`/`m`/`d` 太陽暦の日付、`h` 時辰のインデックス 0–11（時計の時刻ではありません）、`g` 性別、`ms` 命宮の最初の主星（空の場合は `null`）、`t` 文字数、`c` Markdown 形式の 13 テーマの解釈。

```bash
gh release download v5.0-1950-2050 --repo Renhuai123/ziwei-doushu \
  -p "year-1990.jsonl.zst" -p "SHA256SUMS.txt"
shasum -a 256 -c SHA256SUMS.txt --ignore-missing
zstd -d --long=27 year-1990.jsonl.zst
```

## サンプルデータセット（518,400 件の命盤）

[Releases](https://github.com/Renhuai123/ziwei-doushu/releases/tag/v3.0-samples) からダウンロードできます（3 分割、合計 5.5 GB）。各サンプルは `birthInfo` から生成されています：

- `year` / `month` / `day`：**グレゴリオ暦**の日付。1924–1983 年（60 年の 1 周期分）、各月の 1–30 日
- `hour`：**時支のインデックス 0–11**（子 = 0 … 亥 = 11）で、時計の時刻*ではありません*。各ファイル名の `hHH` の部分も同じインデックスです
- `gender`：`male` / `female`。`longitude` は 120 に固定されています（地方の真太陽時の補正はありません）

**既知の問題：** 約 2,520 件のサンプル（0.49%）に、実在しない日付（2 月 30 日、および閏年でない年の 2 月 29 日）が含まれています。エンジンがそれらを黙って 3 月 1–2 日に繰り越していたため、その内容は 3 月 1–2 日のサンプルと重複しています。`month = 2 && day = 30` と、閏年でない年の `month = 2 && day = 29` を除外してください。2026-10-03 以降、エンジンは実在しない日付を拒否するようになっています。

</details>

## 講義資料と更新履歴

今後は『天紀』の陽宅も整理したいと考えています。[今回の公開資料](https://github.com/Renhuai123/ziwei-doushu/releases/tag/final-edition)の `yangzhai-64-tianji.json.zst` には、家族の8つの役割と8方位を組み合わせた64通りを収録しました。間取り図から該当する講義の場面を探せるようにするのが目標です。

[講義の引用集](./docs/tianji-ziwei/)には 1,848 件の短い引用があり、時間をクリックすると該当箇所を再生できます。先生が家族についての判断の限界を説明する箇所は[第 2 講の前半](https://www.bilibili.com/video/BV1KJsLekEfA?p=3&t=1527)です。

[図解ノート](./research/nishi-video-reading/康奈尔笔记/) · [各回の要点](./research/nishi-video-reading/summaries/) · [3 組のノートと 80 の比較例](./research/nishi-video-reading-sanjia/) · [以前の更新履歴](https://github.com/Renhuai123/ziwei-doushu/blob/220fc4dc57aa91bc37e9b7cb3e12a8f7bd051740/README.ja.md)

<a name="walkthrough"></a>

### 講義ノートの読み方

P01 を例に、校訂中の画面を紹介します。画像を選ぶと現在の記録（中国語）を確認できます。

**発言を探す。** 左は問い、中央は発言と時刻、右はその時の映像です。「ここ」とあれば、同じ行を右にたどります。

<p align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/biji/P01-Astra.html"><img src="./docs/final-showcase/cornell-notes.png" alt="発言を探す。 左は問い、中央は発言と時刻、右はその時の映像です。「ここ」とあれば、同じ行を右にたどります。" width="680"></a></p>

**板書を比べる。** 左は四角でつなぎ、中央と右は円を残しています。黒板にある線と、整理のために補った線を映像で確かめます。

<p align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P01.html#第17块"><img src="./docs/final-showcase/final-drawings.png" alt="板書を比べる。 左は四角でつなぎ、中央と右は円を残しています。黒板にある線と、整理のために補った線を映像で確かめます。" width="780"></a></p>

**矢印の先を確かめる。** 旧版で保留した「後出」の下の矢印です。先は浅く曲がり、「義」の最初の点との間にわずかな隙間があります。

<p align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/daijie/#P01-块16-说法11"><img src="./docs/final-showcase/open-questions.png" alt="矢印の先を確かめる。 旧版で保留した「後出」の下の矢印です。先は浅く曲がり、「義」の最初の点との間にわずかな隙間があります。" width="650"></a></p>

**最後に1回分を見渡す。** 時間、引用、件数を比べて見落としを探します。件数だけで正確さは判断できません。

<p align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01.html"><img src="./docs/final-showcase/three-models-glance.png" alt="最後に1回分を見渡す。 時間、引用、件数を比べて見落としを探します。件数だけで正確さは判断できません。" width="740"></a></p>

<a name="gallery"></a>

### 同じ場面を描いた3枚の図

最初の[三方四正](#reading-example)を含めて全80組です。ここではさらに11組を紹介します。残りの68組は講義ごとに開けます。**横に並ぶ3枚は同じ場面**です。図を選ぶと映像、字幕、ノート（中国語）に移ります。描き起こしには誤りが含まれることがあります。

[回別に探す](#all-episodes) · [初期の図16枚](#sketches) · [画面の見方](#walkthrough) · [今回の更新](#latest)

#### 宮の位置と線を追う

最初の2組では命宮と対宮を探します。次の2組では、両隣の星と離れた宮で会う星を見比べます。

<table>
<tr><th align="center" width="33%">Astra</th><th align="center" width="34%">Kimi</th><th align="center" width="33%">DeepSeek</th></tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-09.html"><b>命宮と併せて見る三宮</b></a>　<sub>P03 · 12:52–14:25</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Astra/%E5%9D%9709-1.svg" alt="命宮と併せて見る三宮 · P03 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Kimi/%E5%9D%9709-1.svg" alt="命宮と併せて見る三宮 · P03 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-DeepSeek/%E5%9D%9709-1.svg" alt="命宮と併せて見る三宮 · P03 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-07.html"><b>命宮が酉の三方四正</b></a>　<sub>P15 · 10:33–12:56</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-07.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Astra/%E5%9D%9707-1.svg" alt="命宮が酉の三方四正 · P15 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-07.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Kimi/%E5%9D%9707-1.svg" alt="命宮が酉の三方四正 · P15 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-07.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-DeepSeek/%E5%9D%9707-1.svg" alt="命宮が酉の三方四正 · P15 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-12.html"><b>日月が財を挟む</b></a>　<sub>P07 · 17:19–19:21</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-12.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P07-Astra/%E5%9D%9712-1.svg" alt="日月が財を挟む · P07 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-12.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P07-Kimi/%E5%9D%9712-1.svg" alt="日月が財を挟む · P07 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-12.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P07-DeepSeek/%E5%9D%9712-1.svg" alt="日月が財を挟む · P07 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-02.html"><b>巨門・太陽が命宮に会す</b></a>　<sub>P15 · 01:53–03:21</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-02.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Astra/%E5%9D%9702-2.svg" alt="巨門・太陽が命宮に会す · P15 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-02.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Kimi/%E5%9D%9702-1.svg" alt="巨門・太陽が命宮に会す · P15 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-02.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-DeepSeek/%E5%9D%9702-1.svg" alt="巨門・太陽が命宮に会す · P15 · DeepSeek" width="100%"></a></td>
</tr>
</table>

#### 年齢、星、四化

水二局の例では、2歳から11歳、12歳から21歳の区間を探します。宮の中に書く方法と時間軸に並べる方法があります。

<table>
<tr><th align="center" width="33%">Astra</th><th align="center" width="34%">Kimi</th><th align="center" width="33%">DeepSeek</th></tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-24.html"><b>水二局での大限の始まり</b></a>　<sub>P07 · 36:41–37:50</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-24.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P07-Astra/%E5%9D%9724-1.svg" alt="水二局での大限の始まり · P07 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-24.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P07-Kimi/%E5%9D%9724-1.svg" alt="水二局での大限の始まり · P07 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-24.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P07-DeepSeek/%E5%9D%9724-1.svg" alt="水二局での大限の始まり · P07 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-15.html"><b>文昌と化忌</b></a>　<sub>P07 · 22:05–23:32</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P07-Astra/%E5%9D%9715-1.svg" alt="文昌と化忌 · P07 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P07-Kimi/%E5%9D%9715-1.svg" alt="文昌と化忌 · P07 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P07-DeepSeek/%E5%9D%9715-1.svg" alt="文昌と化忌 · P07 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-08.html"><b>科・権・禄の三会</b></a>　<sub>P25 · 09:45–10:56</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-08.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-Astra/%E5%9D%9708-1.svg" alt="科・権・禄の三会 · P25 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-08.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-Kimi/%E5%9D%9708-1.svg" alt="科・権・禄の三会 · P25 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-08.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-DeepSeek/%E5%9D%9708-1.svg" alt="科・権・禄の三会 · P25 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-01.html"><b>日麗中天</b></a>　<sub>P15 · 00:00–01:53</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-01.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Astra/%E5%9D%9701-1.svg" alt="日麗中天 · P15 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-01.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Kimi/%E5%9D%9701-1.svg" alt="日麗中天 · P15 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-01.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-DeepSeek/%E5%9D%9701-1.svg" alt="日麗中天 · P15 · DeepSeek" width="100%"></a></td>
</tr>
</table>

#### 身振り、方位、たとえ話

手のひらと九宮の図で位置を比べてみてください。最後の例では、竜巻が3軒の家を通る方向を映像で確認できます。

<table>
<tr><th align="center" width="33%">Astra</th><th align="center" width="34%">Kimi</th><th align="center" width="33%">DeepSeek</th></tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-15.html"><b>六壬の指占い</b></a>　<sub>P25 · 19:00–21:03</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-Astra/%E5%9D%9715-1.svg" alt="六壬の指占い · P25 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-Kimi/%E5%9D%9715-1.svg" alt="六壬の指占い · P25 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-DeepSeek/%E5%9D%9715-1.svg" alt="六壬の指占い · P25 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-24.html"><b>手のひらの後天八卦</b></a>　<sub>P29 · 33:42–35:06</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-24.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-Astra/%E5%9D%9724-1.svg" alt="手のひらの後天八卦 · P29 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-24.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-Kimi/%E5%9D%9724-1.svg" alt="手のひらの後天八卦 · P29 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-24.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-DeepSeek/%E5%9D%9724-1.svg" alt="手のひらの後天八卦 · P29 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-13.html"><b>竜巻と三軒の家</b></a>　<sub>P19 · 18:41–20:24</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-13.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-Astra/%E5%9D%9713-1.svg" alt="竜巻と三軒の家 · P19 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-13.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-Kimi/%E5%9D%9713-1.svg" alt="竜巻と三軒の家 · P19 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-13.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-DeepSeek/%E5%9D%9713-2.svg" alt="竜巻と三軒の家 · P19 · DeepSeek" width="100%"></a></td>
</tr>
</table>

<a name="all-episodes"></a>

#### 残り68組を回別に見る

<details>
<summary>P01 / P03　たとえ話と十二宮 · 10組</summary>

<table>
<tr><th align="center" width="33%">Astra</th><th align="center" width="34%">Kimi</th><th align="center" width="33%">DeepSeek</th></tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-08.html"><b>亀を言葉と絵で伝える</b></a>　<sub>P01 · 07:03–07:51</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-08.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Astra/%E5%9D%9708-1.svg" alt="亀を言葉と絵で伝える · P01 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-08.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Kimi/%E5%9D%9708-1.svg" alt="亀を言葉と絵で伝える · P01 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-08.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-DeepSeek/%E5%9D%9708-1.svg" alt="亀を言葉と絵で伝える · P01 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-11.html"><b>同名・同画数での姓名判断</b></a>　<sub>P01 · 09:40–10:33</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-11.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Astra/%E5%9D%9711-1.svg" alt="同名・同画数での姓名判断 · P01 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-11.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Kimi/%E5%9D%9711-1.svg" alt="同名・同画数での姓名判断 · P01 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-11.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-DeepSeek/%E5%9D%9711-1.svg" alt="同名・同画数での姓名判断 · P01 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-14.html"><b>盗にも道あり</b></a>　<sub>P01 · 12:14–13:30</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Astra/%E5%9D%9714-1.svg" alt="盗にも道あり · P01 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Kimi/%E5%9D%9714-1.svg" alt="盗にも道あり · P01 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-DeepSeek/%E5%9D%9714-1.svg" alt="盗にも道あり · P01 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-23.html"><b>陳平の推薦と讒言</b></a>　<sub>P01 · 22:00–23:01</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Astra/%E5%9D%9723-1.svg" alt="陳平の推薦と讒言 · P01 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Kimi/%E5%9D%9723-1.svg" alt="陳平の推薦と讒言 · P01 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-DeepSeek/%E5%9D%9723-1.svg" alt="陳平の推薦と讒言 · P01 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-33.html"><b>占いと天文</b></a>　<sub>P01 · 30:48–31:56</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-33.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Astra/%E5%9D%9733-1.svg" alt="占いと天文 · P01 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-33.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Kimi/%E5%9D%9733-1.svg" alt="占いと天文 · P01 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-33.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-DeepSeek/%E5%9D%9733-1.svg" alt="占いと天文 · P01 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-34.html"><b>水槽を例にした形と神</b></a>　<sub>P01 · 31:56–32:39</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-34.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Astra/%E5%9D%9734-1.svg" alt="水槽を例にした形と神 · P01 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-34.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-Kimi/%E5%9D%9734-1.svg" alt="水槽を例にした形と神 · P01 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P01-34.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P01-DeepSeek/%E5%9D%9734-1.svg" alt="水槽を例にした形と神 · P01 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-17.html"><b>兄弟宮の化忌と眉</b></a>　<sub>P03 · 26:13–28:06</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Astra/%E5%9D%9717-2.svg" alt="兄弟宮の化忌と眉 · P03 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Kimi/%E5%9D%9717-1.svg" alt="兄弟宮の化忌と眉 · P03 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-DeepSeek/%E5%9D%9717-2.svg" alt="兄弟宮の化忌と眉 · P03 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-32.html"><b>辰宮の化忌と胃</b></a>　<sub>P03 · 50:12–51:58</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-32.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Astra/%E5%9D%9732-2.svg" alt="辰宮の化忌と胃 · P03 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-32.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Kimi/%E5%9D%9732-1.svg" alt="辰宮の化忌と胃 · P03 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-32.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-DeepSeek/%E5%9D%9732-2.svg" alt="辰宮の化忌と胃 · P03 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-39.html"><b>言葉と目の様子</b></a>　<sub>P03 · 62:30–64:31</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-39.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Astra/%E5%9D%9739-1.svg" alt="言葉と目の様子 · P03 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-39.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Kimi/%E5%9D%9739-1.svg" alt="言葉と目の様子 · P03 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-39.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-DeepSeek/%E5%9D%9739-1.svg" alt="言葉と目の様子 · P03 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-41.html"><b>田宅宮と相続</b></a>　<sub>P03 · 66:18–67:59</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-41.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Astra/%E5%9D%9741-1.svg" alt="田宅宮と相続 · P03 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-41.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-Kimi/%E5%9D%9741-1.svg" alt="田宅宮と相続 · P03 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-41.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P03-DeepSeek/%E5%9D%9741-2.svg" alt="田宅宮と相続 · P03 · DeepSeek" width="100%"></a></td>
</tr>
</table>

</details>

<details>
<summary>P05 / P07 / P09　紫微、貪狼、日月 · 11組</summary>

<table>
<tr><th align="center" width="33%">Astra</th><th align="center" width="34%">Kimi</th><th align="center" width="33%">DeepSeek</th></tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-03.html"><b>天柱紋と化科</b></a>　<sub>P05 · 02:58–04:41</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P05-Astra/%E5%9D%9703-1.svg" alt="天柱紋と化科 · P05 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P05-Kimi/%E5%9D%9703-1.svg" alt="天柱紋と化科 · P05 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P05-DeepSeek/%E5%9D%9703-1.svg" alt="天柱紋と化科 · P05 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-08.html"><b>獅鼻と懸胆鼻</b></a>　<sub>P05 · 11:12–12:53</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-08.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P05-Astra/%E5%9D%9708-1.svg" alt="獅鼻と懸胆鼻 · P05 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-08.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P05-Kimi/%E5%9D%9708-2.svg" alt="獅鼻と懸胆鼻 · P05 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-08.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P05-DeepSeek/%E5%9D%9708-2.svg" alt="獅鼻と懸胆鼻 · P05 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-19.html"><b>紫微の孤帝</b></a>　<sub>P05 · 29:08–30:37</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-19.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P05-Astra/%E5%9D%9719-1.svg" alt="紫微の孤帝 · P05 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-19.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P05-Kimi/%E5%9D%9719-1.svg" alt="紫微の孤帝 · P05 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-19.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P05-DeepSeek/%E5%9D%9719-1.svg" alt="紫微の孤帝 · P05 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-21.html"><b>本命と大限</b></a>　<sub>P05 · 32:08–33:49</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-21.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P05-Astra/%E5%9D%9721-1.svg" alt="本命と大限 · P05 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-21.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P05-Kimi/%E5%9D%9721-2.svg" alt="本命と大限 · P05 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P05-21.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P05-DeepSeek/%E5%9D%9721-1.svg" alt="本命と大限 · P05 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-09.html"><b>左眉の上の線</b></a>　<sub>P07 · 12:24–14:04</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P07-Astra/%E5%9D%9709-1.svg" alt="左眉の上の線 · P07 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P07-Kimi/%E5%9D%9709-1.svg" alt="左眉の上の線 · P07 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P07-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P07-DeepSeek/%E5%9D%9709-1.svg" alt="左眉の上の線 · P07 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-02.html"><b>子の紫微と命宮の貪狼</b></a>　<sub>P09 · 01:19–03:00</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-02.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Astra/%E5%9D%9702-1.svg" alt="子の紫微と命宮の貪狼 · P09 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-02.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Kimi/%E5%9D%9702-1.svg" alt="子の紫微と命宮の貪狼 · P09 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-02.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-DeepSeek/%E5%9D%9702-1.svg" alt="子の紫微と命宮の貪狼 · P09 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-16.html"><b>日月反背</b></a>　<sub>P09 · 21:01–22:20</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-16.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Astra/%E5%9D%9716-1.svg" alt="日月反背 · P09 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-16.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Kimi/%E5%9D%9716-1.svg" alt="日月反背 · P09 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-16.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-DeepSeek/%E5%9D%9716-1.svg" alt="日月反背 · P09 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-22.html"><b>子女宮が空の例</b></a>　<sub>P09 · 28:29–29:45</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-22.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Astra/%E5%9D%9722-1.svg" alt="子女宮が空の例 · P09 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-22.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Kimi/%E5%9D%9722-1.svg" alt="子女宮が空の例 · P09 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-22.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-DeepSeek/%E5%9D%9722-1.svg" alt="子女宮が空の例 · P09 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-23.html"><b>顔の十二宮</b></a>　<sub>P09 · 29:46–31:23</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Astra/%E5%9D%9723-2.svg" alt="顔の十二宮 · P09 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Kimi/%E5%9D%9723-2.svg" alt="顔の十二宮 · P09 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-DeepSeek/%E5%9D%9723-1.svg" alt="顔の十二宮 · P09 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-31.html"><b>目尻の線と夫婦</b></a>　<sub>P09 · 43:12–44:55</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-31.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Astra/%E5%9D%9731-1.svg" alt="目尻の線と夫婦 · P09 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-31.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Kimi/%E5%9D%9731-1.svg" alt="目尻の線と夫婦 · P09 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-31.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-DeepSeek/%E5%9D%9731-1.svg" alt="目尻の線と夫婦 · P09 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-34.html"><b>台所の方位</b></a>　<sub>P09 · 48:09–49:22</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-34.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Astra/%E5%9D%9734-1.svg" alt="台所の方位 · P09 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-34.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-Kimi/%E5%9D%9734-1.svg" alt="台所の方位 · P09 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P09-34.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P09-DeepSeek/%E5%9D%9734-1.svg" alt="台所の方位 · P09 · DeepSeek" width="100%"></a></td>
</tr>
</table>

</details>

<details>
<summary>P11 / P13　格局と星の組み合わせ · 12組</summary>

<table>
<tr><th align="center" width="33%">Astra</th><th align="center" width="34%">Kimi</th><th align="center" width="33%">DeepSeek</th></tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-03.html"><b>半空折翅</b></a>　<sub>P11 · 03:32–05:06</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-Astra/%E5%9D%9703-1.svg" alt="半空折翅 · P11 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-Kimi/%E5%9D%9703-1.svg" alt="半空折翅 · P11 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-DeepSeek/%E5%9D%9703-1.svg" alt="半空折翅 · P11 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-12.html"><b>憂いと思いのたとえ</b></a>　<sub>P11 · 17:12–18:43</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-12.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-Astra/%E5%9D%9712-1.svg" alt="憂いと思いのたとえ · P11 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-12.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-Kimi/%E5%9D%9712-1.svg" alt="憂いと思いのたとえ · P11 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-12.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-DeepSeek/%E5%9D%9712-1.svg" alt="憂いと思いのたとえ · P11 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-14.html"><b>客間の位置と生き別れ</b></a>　<sub>P11 · 20:24–21:50</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-Astra/%E5%9D%9714-1.svg" alt="客間の位置と生き別れ · P11 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-Kimi/%E5%9D%9714-1.svg" alt="客間の位置と生き別れ · P11 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-DeepSeek/%E5%9D%9714-1.svg" alt="客間の位置と生き別れ · P11 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-18.html"><b>武曲・七殺の三つの解釈</b></a>　<sub>P11 · 25:50–27:38</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-18.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-Astra/%E5%9D%9718-1.svg" alt="武曲・七殺の三つの解釈 · P11 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-18.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-Kimi/%E5%9D%9718-1.svg" alt="武曲・七殺の三つの解釈 · P11 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-18.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-DeepSeek/%E5%9D%9718-1.svg" alt="武曲・七殺の三つの解釈 · P11 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-25.html"><b>二つの命盤の比較</b></a>　<sub>P11 · 35:55–37:14</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-Astra/%E5%9D%9725-2.svg" alt="二つの命盤の比較 · P11 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-Kimi/%E5%9D%9725-1.svg" alt="二つの命盤の比較 · P11 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-DeepSeek/%E5%9D%9725-1.svg" alt="二つの命盤の比較 · P11 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-26.html"><b>母子の組み合わせ</b></a>　<sub>P11 · 37:14–38:31</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-26.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-Astra/%E5%9D%9726-2.svg" alt="母子の組み合わせ · P11 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-26.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-Kimi/%E5%9D%9726-2.svg" alt="母子の組み合わせ · P11 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P11-26.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P11-DeepSeek/%E5%9D%9726-1.svg" alt="母子の組み合わせ · P11 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-02.html"><b>天倉と地庫</b></a>　<sub>P13 · 01:49–03:19</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-02.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Astra/%E5%9D%9702-2.svg" alt="天倉と地庫 · P13 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-02.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Kimi/%E5%9D%9702-2.svg" alt="天倉と地庫 · P13 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-02.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-DeepSeek/%E5%9D%9702-2.svg" alt="天倉と地庫 · P13 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-15.html"><b>鼻と竈のたとえ</b></a>　<sub>P13 · 19:08–20:23</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Astra/%E5%9D%9715-1.svg" alt="鼻と竈のたとえ · P13 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Kimi/%E5%9D%9715-1.svg" alt="鼻と竈のたとえ · P13 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-DeepSeek/%E5%9D%9715-1.svg" alt="鼻と竈のたとえ · P13 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-17.html"><b>雄宿朝元</b></a>　<sub>P13 · 21:26–23:23</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Astra/%E5%9D%9717-1.svg" alt="雄宿朝元 · P13 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Kimi/%E5%9D%9717-1.svg" alt="雄宿朝元 · P13 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-DeepSeek/%E5%9D%9717-1.svg" alt="雄宿朝元 · P13 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-34.html"><b>亥の廉貞と貪狼</b></a>　<sub>P13 · 46:44–48:20</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-34.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Astra/%E5%9D%9734-2.svg" alt="亥の廉貞と貪狼 · P13 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-34.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Kimi/%E5%9D%9734-2.svg" alt="亥の廉貞と貪狼 · P13 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-34.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-DeepSeek/%E5%9D%9734-2.svg" alt="亥の廉貞と貪狼 · P13 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-38.html"><b>武曲と七殺</b></a>　<sub>P13 · 51:54–53:07</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-38.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Astra/%E5%9D%9738-2.svg" alt="武曲と七殺 · P13 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-38.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-Kimi/%E5%9D%9738-2.svg" alt="武曲と七殺 · P13 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P13-38.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P13-DeepSeek/%E5%9D%9738-2.svg" alt="武曲と七殺 · P13 · DeepSeek" width="100%"></a></td>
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
<summary>P15 / P17 / P19　宮位、顔相、命例 · 10組</summary>

<table>
<tr><th align="center" width="33%">Astra</th><th align="center" width="34%">Kimi</th><th align="center" width="33%">DeepSeek</th></tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-04.html"><b>地劫の独守</b></a>　<sub>P15 · 05:08–06:36</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-04.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Astra/%E5%9D%9704-1.svg" alt="地劫の独守 · P15 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-04.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Kimi/%E5%9D%9704-1.svg" alt="地劫の独守 · P15 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-04.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-DeepSeek/%E5%9D%9704-1.svg" alt="地劫の独守 · P15 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-32.html"><b>兄弟宮と眉</b></a>　<sub>P15 · 44:28–46:02</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-32.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Astra/%E5%9D%9732-1.svg" alt="兄弟宮と眉 · P15 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-32.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Kimi/%E5%9D%9732-1.svg" alt="兄弟宮と眉 · P15 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-32.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-DeepSeek/%E5%9D%9732-1.svg" alt="兄弟宮と眉 · P15 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-35.html"><b>目尻の線と別れ</b></a>　<sub>P15 · 49:38–50:45</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-35.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Astra/%E5%9D%9735-2.svg" alt="目尻の線と別れ · P15 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-35.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-Kimi/%E5%9D%9735-1.svg" alt="目尻の線と別れ · P15 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P15-35.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P15-DeepSeek/%E5%9D%9735-1.svg" alt="目尻の線と別れ · P15 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-11.html"><b>紅鸞の位置と初婚</b></a>　<sub>P17 · 14:49–16:09</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-11.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-Astra/%E5%9D%9711-1.svg" alt="紅鸞の位置と初婚 · P17 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-11.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-Kimi/%E5%9D%9711-2.svg" alt="紅鸞の位置と初婚 · P17 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-11.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-DeepSeek/%E5%9D%9711-2.svg" alt="紅鸞の位置と初婚 · P17 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-14.html"><b>生死の境</b></a>　<sub>P17 · 18:48–20:05</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-Astra/%E5%9D%9714-1.svg" alt="生死の境 · P17 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-Kimi/%E5%9D%9714-1.svg" alt="生死の境 · P17 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-DeepSeek/%E5%9D%9714-1.svg" alt="生死の境 · P17 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-23.html"><b>同じ格局の三つの命盤</b></a>　<sub>P17 · 31:48–32:58</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-Astra/%E5%9D%9723-1.svg" alt="同じ格局の三つの命盤 · P17 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-Kimi/%E5%9D%9723-1.svg" alt="同じ格局の三つの命盤 · P17 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-DeepSeek/%E5%9D%9723-1.svg" alt="同じ格局の三つの命盤 · P17 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-24.html"><b>中停が短い相</b></a>　<sub>P17 · 32:58–35:13</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-24.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-Astra/%E5%9D%9724-1.svg" alt="中停が短い相 · P17 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-24.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-Kimi/%E5%9D%9724-1.svg" alt="中停が短い相 · P17 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P17-24.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P17-DeepSeek/%E5%9D%9724-1.svg" alt="中停が短い相 · P17 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-05.html"><b>33歳の目尻のほくろ</b></a>　<sub>P19 · 07:21–08:34</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-05.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-Astra/%E5%9D%9705-1.svg" alt="33歳の目尻のほくろ · P19 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-05.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-Kimi/%E5%9D%9705-1.svg" alt="33歳の目尻のほくろ · P19 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-05.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-DeepSeek/%E5%9D%9705-1.svg" alt="33歳の目尻のほくろ · P19 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-20.html"><b>次男と坎水</b></a>　<sub>P19 · 30:37–32:02</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-20.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-Astra/%E5%9D%9720-2.svg" alt="次男と坎水 · P19 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-20.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-Kimi/%E5%9D%9720-2.svg" alt="次男と坎水 · P19 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-20.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-DeepSeek/%E5%9D%9720-2.svg" alt="次男と坎水 · P19 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-27.html"><b>髪の生え際と目の形</b></a>　<sub>P19 · 41:12–42:36</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-27.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-Astra/%E5%9D%9727-2.svg" alt="髪の生え際と目の形 · P19 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-27.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-Kimi/%E5%9D%9727-2.svg" alt="髪の生え際と目の形 · P19 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P19-27.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P19-DeepSeek/%E5%9D%9727-2.svg" alt="髪の生え際と目の形 · P19 · DeepSeek" width="100%"></a></td>
</tr>
</table>

</details>

<details>
<summary>P21 / P23 / P25　命盤と間取り · 10組</summary>

<table>
<tr><th align="center" width="33%">Astra</th><th align="center" width="34%">Kimi</th><th align="center" width="33%">DeepSeek</th></tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-06.html"><b>「本地」の決め方</b></a>　<sub>P21 · 07:19–08:38</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-06.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-Astra/%E5%9D%9706-1.svg" alt="「本地」の決め方 · P21 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-06.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-Kimi/%E5%9D%9706-1.svg" alt="「本地」の決め方 · P21 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-06.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-DeepSeek/%E5%9D%9706-1.svg" alt="「本地」の決め方 · P21 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-09.html"><b>巨日格の二つの例</b></a>　<sub>P21 · 11:39–13:18</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-Astra/%E5%9D%9709-2.svg" alt="巨日格の二つの例 · P21 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-Kimi/%E5%9D%9709-2.svg" alt="巨日格の二つの例 · P21 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-DeepSeek/%E5%9D%9709-2.svg" alt="巨日格の二つの例 · P21 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-13.html"><b>七殺・天馬と息子</b></a>　<sub>P21 · 17:15–18:38</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-13.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-Astra/%E5%9D%9713-1.svg" alt="七殺・天馬と息子 · P21 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-13.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-Kimi/%E5%9D%9713-1.svg" alt="七殺・天馬と息子 · P21 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-13.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-DeepSeek/%E5%9D%9713-1.svg" alt="七殺・天馬と息子 · P21 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-32.html"><b>下停が短い相</b></a>　<sub>P21 · 42:57–44:32</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-32.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-Astra/%E5%9D%9732-1.svg" alt="下停が短い相 · P21 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-32.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-Kimi/%E5%9D%9732-1.svg" alt="下停が短い相 · P21 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P21-32.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P21-DeepSeek/%E5%9D%9732-1.svg" alt="下停が短い相 · P21 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-03.html"><b>眉の高さと両親</b></a>　<sub>P23 · 02:59–04:22</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-Astra/%E5%9D%9703-1.svg" alt="眉の高さと両親 · P23 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-Kimi/%E5%9D%9703-1.svg" alt="眉の高さと両親 · P23 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-DeepSeek/%E5%9D%9703-1.svg" alt="眉の高さと両親 · P23 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-17.html"><b>死別の前後の二つの間取り</b></a>　<sub>P23 · 21:19–22:37</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-Astra/%E5%9D%9717-1.svg" alt="死別の前後の二つの間取り · P23 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-Kimi/%E5%9D%9717-1.svg" alt="死別の前後の二つの間取り · P23 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-DeepSeek/%E5%9D%9717-1.svg" alt="死別の前後の二つの間取り · P23 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-19.html"><b>大小二限と疾厄宮</b></a>　<sub>P23 · 23:48–25:32</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-19.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-Astra/%E5%9D%9719-1.svg" alt="大小二限と疾厄宮 · P23 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-19.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-Kimi/%E5%9D%9719-1.svg" alt="大小二限と疾厄宮 · P23 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-19.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-DeepSeek/%E5%9D%9719-1.svg" alt="大小二限と疾厄宮 · P23 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-25.html"><b>鼻の形と相続</b></a>　<sub>P23 · 32:22–33:50</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-Astra/%E5%9D%9725-1.svg" alt="鼻の形と相続 · P23 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-Kimi/%E5%9D%9725-2.svg" alt="鼻の形と相続 · P23 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P23-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P23-DeepSeek/%E5%9D%9725-3.svg" alt="鼻の形と相続 · P23 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-07.html"><b>山林と家産</b></a>　<sub>P25 · 08:08–09:45</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-07.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-Astra/%E5%9D%9707-1.svg" alt="山林と家産 · P25 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-07.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-Kimi/%E5%9D%9707-1.svg" alt="山林と家産 · P25 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-07.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-DeepSeek/%E5%9D%9707-1.svg" alt="山林と家産 · P25 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-25.html"><b>事例に見る夫婦の役割</b></a>　<sub>P25 · 33:41–35:01</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-Astra/%E5%9D%9725-1.svg" alt="事例に見る夫婦の役割 · P25 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-Kimi/%E5%9D%9725-1.svg" alt="事例に見る夫婦の役割 · P25 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P25-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P25-DeepSeek/%E5%9D%9725-1.svg" alt="事例に見る夫婦の役割 · P25 · DeepSeek" width="100%"></a></td>
</tr>
</table>

</details>

<details>
<summary>P27 / P29　方位、眉、紅鸞と天喜 · 7組</summary>

<table>
<tr><th align="center" width="33%">Astra</th><th align="center" width="34%">Kimi</th><th align="center" width="33%">DeepSeek</th></tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-14.html"><b>陽宅の方位を決める</b></a>　<sub>P27 · 17:13–18:28</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-Astra/%E5%9D%9714-2.svg" alt="陽宅の方位を決める · P27 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-Kimi/%E5%9D%9714-1.svg" alt="陽宅の方位を決める · P27 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-14.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-DeepSeek/%E5%9D%9714-1.svg" alt="陽宅の方位を決める · P27 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-21.html"><b>左右の目の下</b></a>　<sub>P27 · 25:46–26:57</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-21.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-Astra/%E5%9D%9721-2.svg" alt="左右の目の下 · P27 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-21.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-Kimi/%E5%9D%9721-1.svg" alt="左右の目の下 · P27 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-21.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-DeepSeek/%E5%9D%9721-1.svg" alt="左右の目の下 · P27 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-23.html"><b>額の天羅紋</b></a>　<sub>P27 · 28:03–29:40</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-Astra/%E5%9D%9723-1.svg" alt="額の天羅紋 · P27 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-Kimi/%E5%9D%9723-1.svg" alt="額の天羅紋 · P27 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-DeepSeek/%E5%9D%9723-1.svg" alt="額の天羅紋 · P27 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-25.html"><b>孤鸞と北西の部屋</b></a>　<sub>P27 · 31:12–32:27</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-Astra/%E5%9D%9725-1.svg" alt="孤鸞と北西の部屋 · P27 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-Kimi/%E5%9D%9725-1.svg" alt="孤鸞と北西の部屋 · P27 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P27-25.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P27-DeepSeek/%E5%9D%9725-1.svg" alt="孤鸞と北西の部屋 · P27 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-05.html"><b>紅鸞・天喜と太陽</b></a>　<sub>P29 · 05:34–06:55</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-05.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-Astra/%E5%9D%9705-2.svg" alt="紅鸞・天喜と太陽 · P29 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-05.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-Kimi/%E5%9D%9705-1.svg" alt="紅鸞・天喜と太陽 · P29 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-05.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-DeepSeek/%E5%9D%9705-1.svg" alt="紅鸞・天喜と太陽 · P29 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-07.html"><b>35 歳の因、36 歳の果</b></a>　<sub>P29 · 08:19–09:45</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-07.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-Astra/%E5%9D%9707-1.svg" alt="35 歳の因、36 歳の果 · P29 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-07.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-Kimi/%E5%9D%9707-1.svg" alt="35 歳の因、36 歳の果 · P29 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-07.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-DeepSeek/%E5%9D%9707-1.svg" alt="35 歳の因、36 歳の果 · P29 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-15.html"><b>眉の濃淡</b></a>　<sub>P29 · 20:39–22:12</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-Astra/%E5%9D%9715-1.svg" alt="眉の濃淡 · P29 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-Kimi/%E5%9D%9715-1.svg" alt="眉の濃淡 · P29 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P29-15.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P29-DeepSeek/%E5%9D%9715-1.svg" alt="眉の濃淡 · P29 · DeepSeek" width="100%"></a></td>
</tr>
</table>

</details>

<details>
<summary>P37 / P48　地形、卦、命例 · 8組</summary>

<table>
<tr><th align="center" width="33%">Astra</th><th align="center" width="34%">Kimi</th><th align="center" width="33%">DeepSeek</th></tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-01.html"><b>顔の六神の方位</b></a>　<sub>P37 · 00:00–02:06</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-01.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-Astra/%E5%9D%9701-1.svg" alt="顔の六神の方位 · P37 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-01.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-Kimi/%E5%9D%9701-1.svg" alt="顔の六神の方位 · P37 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-01.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-DeepSeek/%E5%9D%9701-1.svg" alt="顔の六神の方位 · P37 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-03.html"><b>青龍と朱雀の形</b></a>　<sub>P37 · 04:09–05:53</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-Astra/%E5%9D%9703-1.svg" alt="青龍と朱雀の形 · P37 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-Kimi/%E5%9D%9703-1.svg" alt="青龍と朱雀の形 · P37 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-03.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-DeepSeek/%E5%9D%9703-1.svg" alt="青龍と朱雀の形 · P37 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-09.html"><b>勾陳と断節</b></a>　<sub>P37 · 15:06–16:34</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-Astra/%E5%9D%9709-1.svg" alt="勾陳と断節 · P37 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-Kimi/%E5%9D%9709-1.svg" alt="勾陳と断節 · P37 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-09.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-DeepSeek/%E5%9D%9709-1.svg" alt="勾陳と断節 · P37 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-19.html"><b>山の稜線と方位</b></a>　<sub>P37 · 32:07–33:58</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-19.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-Astra/%E5%9D%9719-2.svg" alt="山の稜線と方位 · P37 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-19.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-Kimi/%E5%9D%9719-2.svg" alt="山の稜線と方位 · P37 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P37-19.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P37-DeepSeek/%E5%9D%9719-2.svg" alt="山の稜線と方位 · P37 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-05.html"><b>風水渙と結婚</b></a>　<sub>P48 · 07:32–09:56</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-05.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-Astra/%E5%9D%9705-1.svg" alt="風水渙と結婚 · P48 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-05.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-Kimi/%E5%9D%9705-1.svg" alt="風水渙と結婚 · P48 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-05.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-DeepSeek/%E5%9D%9705-1.svg" alt="風水渙と結婚 · P48 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-16.html"><b>子の貪狼と化禄</b></a>　<sub>P48 · 37:23–39:29</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-16.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-Astra/%E5%9D%9716-1.svg" alt="子の貪狼と化禄 · P48 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-16.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-Kimi/%E5%9D%9716-1.svg" alt="子の貪狼と化禄 · P48 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-16.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-DeepSeek/%E5%9D%9716-1.svg" alt="子の貪狼と化禄 · P48 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-17.html"><b>風字型の顔</b></a>　<sub>P48 · 39:29–41:29</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-Astra/%E5%9D%9717-1.svg" alt="風字型の顔 · P48 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-Kimi/%E5%9D%9717-1.svg" alt="風字型の顔 · P48 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-17.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-DeepSeek/%E5%9D%9717-1.svg" alt="風字型の顔 · P48 · DeepSeek" width="100%"></a></td>
</tr>
<tr><td colspan="3"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-23.html"><b>化科と化忌</b></a>　<sub>P48 · 48:55–50:24</sub></td></tr>
<tr>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-Astra/%E5%9D%9723-1.svg" alt="化科と化忌 · P48 · Astra" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-Kimi/%E5%9D%9723-1.svg" alt="化科と化忌 · P48 · Kimi" width="100%"></a></td>
<td align="center"><a href="https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P48-23.html"><img src="./research/nishi-video-reading-sanjia/%E5%BA%B7%E5%A5%88%E5%B0%94%E7%AC%94%E8%AE%B0/%E5%9B%BE/P48-DeepSeek/%E5%9D%9723-1.svg" alt="化科と化忌 · P48 · DeepSeek" width="100%"></a></td>
</tr>
</table>

</details>

<a name="sketches"></a>

### 初期のノートから16枚

初版では板書と命盤を描き直して問答の横に置きました。16枚の図から各回の全文（中国語）を開けます。[初版の目次](./research/nishi-video-reading/README.md#四16-个图文案例)

<table>
<tr>
<td align="center" valign="top" width="50%"><a href="./research/nishi-video-reading/康奈尔笔记/P03/P03-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P03/图/图01.svg" alt="P03 · 渡河のたとえ" width="100%"></a><br><a href="./research/nishi-video-reading/康奈尔笔记/P03/P03-康奈尔笔记.md"><b>P03</b> · 渡河のたとえ</a></td>
<td align="center" valign="top" width="50%"><a href="./research/nishi-video-reading/康奈尔笔记/P05/P05-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P05/图/图02.svg" alt="P05 · 頬骨（顴部）と権" width="100%"></a><br><a href="./research/nishi-video-reading/康奈尔笔记/P05/P05-康奈尔笔记.md"><b>P05</b> · 頬骨（顴部）と権</a></td>
</tr>
<tr>
<td align="center" valign="top" width="50%"><a href="./research/nishi-video-reading/康奈尔笔记/P07/P07-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P07/图/图03.svg" alt="P07 · 晩子時と早子時" width="100%"></a><br><a href="./research/nishi-video-reading/康奈尔笔记/P07/P07-康奈尔笔记.md"><b>P07</b> · 晩子時と早子時</a></td>
<td align="center" valign="top" width="50%"><a href="./research/nishi-video-reading/康奈尔笔记/P09/P09-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P09/图/图02.svg" alt="P09 · 火貪格と火貴格" width="100%"></a><br><a href="./research/nishi-video-reading/康奈尔笔记/P09/P09-康奈尔笔记.md"><b>P09</b> · 火貪格と火貴格</a></td>
</tr>
<tr>
<td align="center" valign="top" width="50%"><a href="./research/nishi-video-reading/康奈尔笔记/P11/P11-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P11/图/图13.svg" alt="P11 · 武曲・貪狼の入廟" width="100%"></a><br><a href="./research/nishi-video-reading/康奈尔笔记/P11/P11-康奈尔笔记.md"><b>P11</b> · 武曲・貪狼の入廟</a></td>
<td align="center" valign="top" width="50%"><a href="./research/nishi-video-reading/康奈尔笔记/P13/P13-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P13/图/图13.svg" alt="P13 · 明珠出海格" width="100%"></a><br><a href="./research/nishi-video-reading/康奈尔笔记/P13/P13-康奈尔笔记.md"><b>P13</b> · 明珠出海格</a></td>
</tr>
<tr>
<td align="center" valign="top" width="50%"><a href="./research/nishi-video-reading/康奈尔笔记/P15/P15-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P15/图/图01.svg" alt="P15 · 日麗中天" width="100%"></a><br><a href="./research/nishi-video-reading/康奈尔笔记/P15/P15-康奈尔笔记.md"><b>P15</b> · 日麗中天</a></td>
<td align="center" valign="top" width="50%"><a href="./research/nishi-video-reading/康奈尔笔记/P17/P17-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P17/图/图15.svg" alt="P17 · 財帛宮の化権" width="100%"></a><br><a href="./research/nishi-video-reading/康奈尔笔记/P17/P17-康奈尔笔记.md"><b>P17</b> · 財帛宮の化権</a></td>
</tr>
<tr>
<td align="center" valign="top" width="50%"><a href="./research/nishi-video-reading/康奈尔笔记/P19/P19-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P19/图/图01.svg" alt="P19 · 英星入廟" width="100%"></a><br><a href="./research/nishi-video-reading/康奈尔笔记/P19/P19-康奈尔笔记.md"><b>P19</b> · 英星入廟</a></td>
<td align="center" valign="top" width="50%"><a href="./research/nishi-video-reading/康奈尔笔记/P21/P21-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P21/图/图04.svg" alt="P21 · 巨門・太陽会命" width="100%"></a><br><a href="./research/nishi-video-reading/康奈尔笔记/P21/P21-康奈尔笔记.md"><b>P21</b> · 巨門・太陽会命</a></td>
</tr>
<tr>
<td align="center" valign="top" width="50%"><a href="./research/nishi-video-reading/康奈尔笔记/P23/P23-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P23/图/图05.svg" alt="P23 · まず科権禄忌を丸で囲む" width="100%"></a><br><a href="./research/nishi-video-reading/康奈尔笔记/P23/P23-康奈尔笔记.md"><b>P23</b> · まず科権禄忌を丸で囲む</a></td>
<td align="center" valign="top" width="50%"><a href="./research/nishi-video-reading/康奈尔笔记/P25/P25-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P25/图/图04.svg" alt="P25 · 科権禄三会" width="100%"></a><br><a href="./research/nishi-video-reading/康奈尔笔记/P25/P25-康奈尔笔记.md"><b>P25</b> · 科権禄三会</a></td>
</tr>
<tr>
<td align="center" valign="top" width="50%"><a href="./research/nishi-video-reading/康奈尔笔记/P27/P27-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P27/图/图06.svg" alt="P27 · 天文と地理を合わせて見る" width="100%"></a><br><a href="./research/nishi-video-reading/康奈尔笔记/P27/P27-康奈尔笔记.md"><b>P27</b> · 天文と地理を合わせて見る</a></td>
<td align="center" valign="top" width="50%"><a href="./research/nishi-video-reading/康奈尔笔记/P29/P29-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P29/图/图10.svg" alt="P29 · 手相と後天八卦" width="100%"></a><br><a href="./research/nishi-video-reading/康奈尔笔记/P29/P29-康奈尔笔记.md"><b>P29</b> · 手相と後天八卦</a></td>
</tr>
<tr>
<td align="center" valign="top" width="50%"><a href="./research/nishi-video-reading/康奈尔笔记/P37/P37-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P37/图/图05.svg" alt="P37 · 斗君で月を見る" width="100%"></a><br><a href="./research/nishi-video-reading/康奈尔笔记/P37/P37-康奈尔笔记.md"><b>P37</b> · 斗君で月を見る</a></td>
<td align="center" valign="top" width="50%"><a href="./research/nishi-video-reading/康奈尔笔记/P48/P48-康奈尔笔记.md"><img src="./research/nishi-video-reading/康奈尔笔记/P48/图/图01.svg" alt="P48 · 貪狼化禄と「風」字の顔" width="100%"></a><br><a href="./research/nishi-video-reading/康奈尔笔记/P48/P48-康奈尔笔记.md"><b>P48</b> · 貪狼化禄と「風」字の顔</a></td>
</tr>
</table>

[図集に戻る](#gallery) · [命盤の検索](#datasets) · [ローカルで実行](#start)

<details>
<summary>講義の一覧と更新履歴（中国語）</summary>

<p align="center"><a href="./docs/tianji-ziwei/"><img src="./docs/tianji-ziwei/overview.png" alt="天紀の講義項目" width="540"></a></p>

#### 過去の更新図

各図の数値は掲載当時のものです。現在の数字は[今回の更新](#latest)を参照してください。

<p align="center"><a href="./docs/update-20261113.png"><img src="./docs/update-20261113.png" alt="2026-11-13 · 映像のコマごとの確認" width="635"></a><br><sub>2026-11-13 · 映像のコマごとの確認</sub></p>

<p align="center"><a href="./docs/update-20261015.png"><img src="./docs/update-20261015.png" alt="2026-10-15 · 本命データ" width="635"></a><br><sub>2026-10-15 · 本命データ</sub></p>

<p align="center"><a href="./docs/update-20260921.png"><img src="./docs/update-20260921.png" alt="2026-09-21 · 命盤の計算と画面" width="635"></a><br><sub>2026-09-21 · 命盤の計算と画面</sub></p>

</details>

## ライセンス

| 対象 | ライセンス |
|---|---|
| コード（`lib/`、`app/`、`components/`） | [MIT](./LICENSE) |
| 最終版のデータ | [公開時の利用条件](https://github.com/Renhuai123/ziwei-doushu/releases/download/final-edition/MANIFEST.json)に従ってください。引用と地名データには個別の条件があります。 |
| データセット（Releases：518,400 件サンプル v3.0、13 テーマ解釈 v4.0、軽量本命版 v5.0、全人類フルライフサイクル版 v6.0） | [CC BY 4.0](./DATASET-LICENSE)：Ouranic（[ouranic.cn](https://ouranic.cn) / [ouranic.ai](https://ouranic.ai)）への出典表記で研究・AI 学習・商用利用可 |
| 古典の原文 | パブリックドメイン |
| 倪海厦の言葉（`docs/tianji-ziwei/`） | [CC BY-NC-SA 4.0](./docs/tianji-ziwei/LICENSE.md)：**非商用のみ** |
| 研究ディレクトリ（`research/nishi-video-reading/` 160 万フレーム精読、[`-sanjia/`](./research/nishi-video-reading-sanjia/) 三者の独立学習ノート、[`-final/`](./research/nishi-video-reading-final/) 統合最終版） | コードは [MIT](./research/nishi-video-reading/LICENSE)、ドキュメントは CC BY 4.0（元のリポジトリと同じ）。その中に含まれる倪海厦の短い引用は**対象外**です：著作権は権利者に帰属し、学習目的でのみ引用しています。これらを大量に再利用する場合は、上記の引用と同じく [CC BY-NC-SA 4.0](./docs/tianji-ziwei/LICENSE.md) の条件が適用されます |

コントリビュートを歓迎します。[CONTRIBUTING.md](./CONTRIBUTING.md) をお読みください。質問は [Discussions](https://github.com/Renhuai123/ziwei-doushu/discussions) へどうぞ。
