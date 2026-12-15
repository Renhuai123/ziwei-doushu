<div align="center">

# 紫微斗数 · オープンソース命盤作成エンジン

### アルゴリズムは公に共有された伝統の知恵であり、壁の中に閉じ込めるべきではありません。

[![CI](https://github.com/Renhuai123/ziwei-doushu/actions/workflows/ci.yml/badge.svg)](https://github.com/Renhuai123/ziwei-doushu/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/code-MIT-blue.svg)](./LICENSE)
[![Dataset: CC BY 4.0](https://img.shields.io/badge/dataset-CC%20BY%204.0-green.svg)](./DATASET-LICENSE)

[简体中文](./README.md) · [繁體中文](./README.zh-Hant.md) · [English](./README.en.md) · **日本語**

</div>

## 1. プロジェクトの背景と目的

紫微斗数では、生年月日と生まれた時刻をもとに十二宮に星を配置します。このプロジェクトでは、倪海厦先生の『天紀』の講義ノートと、命盤を作るためのソースコードを公開しています。

『天紀』で倪海厦先生が三方四正を説明するとき、「命宮はここ」と言って黒板に字を書きます。[P03 の板書](https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P03.html#块14-说法26)を見ると、先生が手を離したところで初めて、「巳」の隣に「命」と書いたことが分かります。字幕だけでは「ここ」がどの宮か分かりません。

命盤を作るときも、真太陽時に補正するか、子の刻に日付をどう扱うかで結果が変わります。講義の言葉を映像で確かめ、計算の違いを自分でたどれるようにするのが私たちの目的です。

[講義ノート](https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/) · [オンラインで試す](https://ouranic.ai/?from=gh-readme-ja) · [データの入手](#datasets) · [ローカルで実行](#start)

## 2. 研究方法と実装

1. **講義の整理。** 全 17 回を 613 区間に分け、Astra、Kimi、DeepSeek がそれぞれ作成した[同じ場面のノート](https://renhuai123.github.io/nishi-ziwei-biji/duizhao/P03-14.html)を並べました。
2. **映像との照合。** 発言は字幕と音声で、板書と指先の位置は前後の映像で確認しました。[採用する記述を選ぶ際](./research/nishi-video-reading-final/README.md#三怎么做出来的)には作成者名を伏せ、判断がつかない箇所には複数の読み方を残しました。
3. **計算の検証。** 暦の変換、時辰の境目、星の配置を[テスト](./scripts/regression/)で確かめます。例えば [2000 年 1 月 31 日の 23 時 30 分](./scripts/regression/form-true-solar-day.test.ts)を真太陽時に直すと、標準設定では東経 120 度で翌日の子の刻、東経 100 度で当日の亥の刻になります。
4. **索引の作成。** Ouranic v3.2 で解釈を生成し、日付と命盤の番号を対応させる[索引](#datasets)を作りました。日付から必要なファイルが分かります。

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

<a name="latest"></a>

### 最新の更新（2026-12-15）

<a name="天紀の講義ノートを校訂しました"></a>

**『天紀』の講義ノート**　前回保留した 74 件と関連する 344 件を見直し、272 件の本文を直し、146 件に注記を加えました。保留分のうち 29 件が確定し、別の 3 件を再び保留にしました。

> **確定 26,289 件 · 可能性あり 47 件 · 判定不能 1 件**
>
> この区分は、講義の言葉や板書をどの程度読み取れたかを示します。整理と校訂には AI とプログラムを用いており、人の手による全件の照合は済んでいません。

[未確定の 48 件](https://renhuai123.github.io/nishi-ziwei-biji/daijie/) · [P25 の発言と板書](https://renhuai123.github.io/nishi-ziwei-biji/daijie/#P25-块17-说法5) · [中国語のノート](./research/nishi-video-reading-final/最终版/) · [JSON](./research/nishi-video-reading-final/数据/)

<a name="データセット最終版"></a>

**データセット最終版**　[最終版](https://github.com/Renhuai123/ziwei-doushu/releases/tag/final-edition)には本命、大限 12 期、1 歳から 120 歳までの流年の解釈を収録しました。圧縮後の合計は約 38.58 GB です。[日付を指定して必要なファイルだけを取得](#datasets)できます。

<details>
<summary>講義ノートの作成方法と各回へのリンク</summary>

Astra、Kimi、DeepSeek が作成した 3 組のノートを、全 613 区間に分けて照合しました。Astra の記述を 18,234 件、Kimi を 3,827 件、DeepSeek を 1,406 件採用し、2,870 件は照合後に書き直しました。記録は中国語です。

<p align="center">
<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/"><picture>
<source media="(prefers-color-scheme: dark)" srcset="./docs/final-progress/progress-ja-dark.svg">
<img src="./docs/final-progress/progress-ja-light.svg" width="900" alt="全 17 回の進捗：各回のブロック数、① 差分・③ Kimi 初見・③ DeepSeek 初見・④ 照合・⑤ 判定・⑥ 確定の完了ブロック数、⑤⑥ の担当モデル、まとめの確定状況">
</picture></a>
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

## エンジンが扱う内容

| 機能 | 説明 |
|---|---|
| 真太陽時 | 経度による時差と均時差を補正するため、時辰の境目付近の出生でも時辰が 1 つずれることはありません |
| 中国の夏時間 | 1986–1991 年の夏時間の期間を検出します（自動では差し引きません。ユーザーが確認したら `clock-adjust.ts` で時計の時刻を変換してください） |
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

[講義の引用集](./docs/tianji-ziwei/)には 1,848 件の短い引用があり、時間をクリックすると該当箇所を再生できます。先生が家族についての判断の限界を説明する箇所は[第 2 講の前半](https://www.bilibili.com/video/BV1KJsLekEfA?p=3&t=1527)です。

[図解ノート](./research/nishi-video-reading/康奈尔笔记/) · [各回の要点](./research/nishi-video-reading/summaries/) · [3 組のノートと 80 の比較例](./research/nishi-video-reading-sanjia/) · [以前の更新履歴](https://github.com/Renhuai123/ziwei-doushu/blob/220fc4dc57aa91bc37e9b7cb3e12a8f7bd051740/README.ja.md)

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
