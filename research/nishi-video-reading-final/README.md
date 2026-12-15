# 倪海厦·天纪紫微斗数 · 三家笔记合并最终版

**2026-12-15 校订**　[在线读笔记](https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/) · [更新记录](更新记录.md) · [48 条待核记录](待解的疑问.md)

倪海厦《天纪》里讲紫微斗数的 17 集课，按讲课顺序分为 613 块，共 26,337 条记录。GPT-6.2 Astra、Kimi K3.1 Pro 和 DeepSeek V4.1 Flash 各自记了一份笔记。网页把同一处的三份写法排在一起，方便对照字幕、板书和手势。最初由 Astra（10 集）和 Gemini 4 Neon（7 集）在隐去作者的情况下逐条选择，全集总结由 Astra 选定。

这次复查了 74 条疑问和 344 条相关记录，改写了 272 条正文，另给 146 条补了校记。现在有 **26,289 条确定、47 条可能、1 条无法确定**。这里的分级只说明课堂内容辨认到什么程度。

想看最早的逐帧精读和重画的命盘，可读[第一版](../nishi-video-reading/)。想看同一段课三家各自怎么写、没被采用的读法是什么，可读[三家独立学习笔记](../nishi-video-reading-sanjia/)。本目录收录最终采用的说法、领悟、图和全集总结。

## 一、从这里开始读

每集有三种格式，侧重不同：

- **最终版网页**（[网站上的目录](https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/index.html)）：一行一件事，三家的写法并排，蓝框是最后采用的那一家，紫框是三家都不用、改用重新核对出来的写法。适合从头读。
- **文字版**（[最终版/](最终版/) 里每集一份 Markdown）：每条一行，写明最后的写法、采用了谁、定档和补看备注，带句子编号（第几句）和时间；每块表后附采用的领悟和示意图（注明出自哪家），最后是全集总结。文件较大，GitHub 网页上可能只显示源码，适合下载、复制。
- **数据**（[数据/](数据/) 里每集一份 JSON）：每条说法一条记录，字段见第四节末段。适合写程序、做研究。

文字版和数据只收最后采用的写法和采用的领悟、图；三家各自的原文和没被采用的读法，看网页或[三家独立学习笔记](../nishi-video-reading-sanjia/)。

核到最后仍拿不准的说法，列在[待解的疑问](待解的疑问.md)。各集各步的完成情况见第三节。

想知道这份最终版是怎么做出来的、几个模型实测差多少、换一位老师哪些能直接搬、变成算法要注意什么，读[方法提炼](方法提炼.md)。

## 二、怎么读

- **第几句和时间**指向本集字幕（数据里的字段名叫「句号」，就是字幕的句子编号）。说法涉及几段时，保留原来的几段编号，时间从最早一句的开头写到最晚一句的结尾。
- **采用**写明最后用谁的文字。三家都没选时，列为「重新核对」，读这一栏就能看到回查后还能确认什么。有几家写得同样好时，程序按 Astra、Kimi、DeepSeek 的顺序取一家。
- **定档**是这份笔记对课堂记录的把握。「确定」表示现有字幕或画面足以支持这条记录。「可能」表示有依据，仍有字词或细节不能定。「无法确定」表示眼下的材料不足以区分几种读法。表后带作者名的领悟和推演，是各家自己的理解。
- **补看备注**保留网页上写明的旧写法、引文或旧档位。复核后采用不变、某半句仍有出入，也会照实注明。空白表示本行没有已刊出的补看注。全集总结里的「和前面各集核对」单独说明能否对上，必要时附改法。

## 三、怎么做出来的

先把文字对齐。口述查字幕，板书、命盘和老师指的位置回画面核实。取得证据以后，再决定每条用谁的写法。

| 步骤 | 做什么 |
|---|---|
| 1　找不同 | DeepSeek 把同一件事归到一行，标出各家漏记或有分歧的地方。 |
| 2　对字幕 | 程序逐字找引用的原话，把没找到的地方留下来核。 |
| 3　回画面盲看 | Kimi 和 DeepSeek 分开看同一处，只给问题和画面，各自写下读到的内容。 |
| 4　比对答案 | DeepSeek 对照两份读法，把不一致和看不清的地方挑出来。 |
| 5　裁定 | Astra 或 Gemini 再独立看一遍，结合几份读法和凭据定档。 |
| 6　敲定 | 隐去三家的名字，逐条选用说法，再分别选领悟、图和全集总结里的条目。 |
| 7　把关 | 程序查编号、覆盖和采用项，Claude 按集抽查，与盲看所见核对。 |
| 补看 | 对不稳的地方再翻录像、核画面字幕，找漏掉的分歧和前后矛盾，复查分组与跨集呼应，把结论加回原条目。 |
| 看原录像复核 | 2026-12-14，GPT-6.3 Astra 直接看原录像的连续画面、听原声，逐条复核「待解的疑问」。它判为定了、把握高的才写进来，其余 74 条留待下一轮核对。 |
| 对照校订 | 2026-12-15，复核上次的 74 条疑问并核对 344 条相关记录。涉及口述和板书的地方，分别记录听到的话和看见的字。 |

以上各步都由 AI 模型和程序完成，没有人工逐条核对。各集各步的完成情况：

<!-- 进度图：由 进度图.py 生成，勿手改 -->
<details><summary><b>各步完成情况（17 集都已做完，点开看）</b></summary>

<p>分数表示已做块数和本集总块数。第 ② 步核字幕，与第 ④ 步一起完成。第 ⑤ 步裁定、第 ⑥ 步敲定用谁的写法，由「⑤⑥ 由谁做」一栏的模型完成：Astra 做了 10 集，Gemini 4 Neon 做了 7 集。每一步具体做什么，见最终版目录说明的第三节「怎么做出来的」。</p>

<p align="center">
<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/"><picture>
<source media="(prefers-color-scheme: dark)" srcset="../../docs/final-progress/progress-zh-dark.svg">
<img src="../../docs/final-progress/progress-zh-light.svg" width="900" alt="17 集各步的完成情况：每集的块数，① 找不同、③ Kimi 盲看、③ DeepSeek 盲看、④ 比对、⑤ 裁定、⑥ 敲定各做完多少块，第 ⑤⑥ 步由谁做，全集总结是否已敲定">
</picture></a>
</p>
<p align="center"><sub>点表格进入网站上的最终版目录</sub></p>
<p align="center"><sub>
<b>最终版网页</b>&nbsp;&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P01.html">P01</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P03.html">P03</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P05.html">P05</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P07.html">P07</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P09.html">P09</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P11.html">P11</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P13.html">P13</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P15.html">P15</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P17.html">P17</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P19.html">P19</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P21.html">P21</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P23.html">P23</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P25.html">P25</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P27.html">P27</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P29.html">P29</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P37.html">P37</a>&nbsp;·&nbsp;<a href="https://renhuai123.github.io/nishi-ziwei-biji/zuizhong/P48.html">P48</a><br>
<b>文字版</b>&nbsp;&nbsp;<a href="./最终版/P01.md">P01</a>&nbsp;·&nbsp;<a href="./最终版/P03.md">P03</a>&nbsp;·&nbsp;<a href="./最终版/P05.md">P05</a>&nbsp;·&nbsp;<a href="./最终版/P07.md">P07</a>&nbsp;·&nbsp;<a href="./最终版/P09.md">P09</a>&nbsp;·&nbsp;<a href="./最终版/P11.md">P11</a>&nbsp;·&nbsp;<a href="./最终版/P13.md">P13</a>&nbsp;·&nbsp;<a href="./最终版/P15.md">P15</a>&nbsp;·&nbsp;<a href="./最终版/P17.md">P17</a>&nbsp;·&nbsp;<a href="./最终版/P19.md">P19</a>&nbsp;·&nbsp;<a href="./最终版/P21.md">P21</a>&nbsp;·&nbsp;<a href="./最终版/P23.md">P23</a>&nbsp;·&nbsp;<a href="./最终版/P25.md">P25</a>&nbsp;·&nbsp;<a href="./最终版/P27.md">P27</a>&nbsp;·&nbsp;<a href="./最终版/P29.md">P29</a>&nbsp;·&nbsp;<a href="./最终版/P37.md">P37</a>&nbsp;·&nbsp;<a href="./最终版/P48.md">P48</a><br>
<b>数据 JSON</b>&nbsp;&nbsp;<a href="./数据/P01.json">P01</a>&nbsp;·&nbsp;<a href="./数据/P03.json">P03</a>&nbsp;·&nbsp;<a href="./数据/P05.json">P05</a>&nbsp;·&nbsp;<a href="./数据/P07.json">P07</a>&nbsp;·&nbsp;<a href="./数据/P09.json">P09</a>&nbsp;·&nbsp;<a href="./数据/P11.json">P11</a>&nbsp;·&nbsp;<a href="./数据/P13.json">P13</a>&nbsp;·&nbsp;<a href="./数据/P15.json">P15</a>&nbsp;·&nbsp;<a href="./数据/P17.json">P17</a>&nbsp;·&nbsp;<a href="./数据/P19.json">P19</a>&nbsp;·&nbsp;<a href="./数据/P21.json">P21</a>&nbsp;·&nbsp;<a href="./数据/P23.json">P23</a>&nbsp;·&nbsp;<a href="./数据/P25.json">P25</a>&nbsp;·&nbsp;<a href="./数据/P27.json">P27</a>&nbsp;·&nbsp;<a href="./数据/P29.json">P29</a>&nbsp;·&nbsp;<a href="./数据/P37.json">P37</a>&nbsp;·&nbsp;<a href="./数据/P48.json">P48</a>
</sub></p>

</details>
<!-- /进度图 -->

## 四、数字总览

| 定档 | 说法条数 | 采用 | 说法条数 |
|---|---:|---|---:|
| 确定 | 26,289 | Astra | 18,234 |
| 可能 | 47 | Kimi | 3,827 |
| 无法确定 | 1 | DeepSeek | 1,406 |
|  |  | 重新核对 | 2,870 |

截至 2026-12-14，补看在已出网页上改了 **4,322 处**，其中采用或最终写法 1,815 处、定档 2,487 处、引文 20 处。一条可以改几项，按说法去重共 **3,616 条**。只加说明、复核未改、总结里的跨集核对另记。这些数里包括 2026-12-14 看原录像复核后定下的 122 条。

12 月 15 日的校订单独统计。这次复查了 74 条疑问和 344 条相关记录，改写了 272 条正文，另给 146 条补了校记。JSON 保留原来的「改动项目」和补看统计，本次校记在「补看改了什么」中以日期开头。每集及全套的新增计数见「本轮校订」。内容指纹按文件名顺序，将每集 JSON 的文件名、零字节、原文件内容和零字节依次输入 SHA-256。

另收录 7,220 条分块领悟、1,463 张分块示意图和 110 张总结图。各集分项见[统计数据](数据/统计.json)。

每集 JSON 的「集、块、说法编号」合起来能定位一行。每块的「代号对照」说明这一块理由里的 A、B、C 各指哪家（每块重新打乱），全集总结的那一套在每集顶层的「全集总结代号对照」。理由里的「A2」指那一家在本块自己记的第 2 条笔记；甲、乙、丙……是补看时几份独立读法的代号，每题重新打乱，和「复看1」「翻录像者」「挑刺人」等一样，都指参与核对的 AI 模型；「点2」是那一题里要看的第 2 处，「第3张」是本块第 3 句配的画面，「序号321」是本集字幕第 321 句，「采纳读法」是回画面时定下的读法。「敲定所选」「同样好」「采用理由」都取最后一次决定（敲定，或补看时重选）；补看前原来采用的是谁，写在「补看改了什么」里。「采用」是按平手规则落到网页上的一家。「三家各自有没有记这条」只表示有没有写到。图的「文件」相对于本目录，条目的起止时间采用分:秒。

## 待解的疑问

上次留下的 74 条疑问中，29 条已经核清，44 条能辨认出一部分，1 条仍无法确定。对照前后文时，另有 3 条原标「确定」的记录改为「可能」。[查看待核清单](待解的疑问.md) · [看课堂截图](https://renhuai123.github.io/nishi-ziwei-biji/daijie/)

## 五、已知的局限

补看和最后的收尾把关已在 2026-12-06 做完。收尾时，仍没定的说法和第三轮改过的说法都由 Claude 重新看画面；和原来读法有分歧的，再请两位新的盲看者和一位逐秒翻录像的挑刺人复核，最后由 Claude 看帧拍板。以后若再核出问题，本目录会随最终版网页更新。合并时对 17 集抽查了 408 条看画面的说法，其中写错或不准 6 条、存疑 2 条、小出入 4 条。这些数记录的是补看前的抽查，不能用来估算现在全套笔记的错误率。

2026-12-14 另做了一轮看原录像复核：以前各步看的是按句截出的静止画面和机器听写的字幕，这一轮让 GPT-6.3 Astra 直接看原录像的连续画面、听原声，把当时「待解的疑问」里的 196 条逐条看了一遍。它判为「定了」且把握高的 122 条写进了当时的版本：定档改为「确定」，要改写法的换成它的写法，网页上留一行灰底小字写明原来是什么，理由以「2026-12-14 由 GPT-6.3 Astra」开头。其余 74 条当时列在[待解的疑问](待解的疑问.md)，附上它看到的新线索。这一轮的「定了」和把握都是模型自己给的。程序查过它引用的每个录像时间点都落在它实际看过的片段里；写进来的 122 条中，Claude 另从原录像截图抽查了 13 条，都对得上，其余 109 条没有逐条核过。

有些粉笔字被手挡住，口述的机认字幕也会缺字。即使写了「确定」，仍可能读错。图是 AI 自己根据笔记画的，星曜落在哪一格、老师指到哪里，都值得对着句号再查。引文和图里辨认的字形照录。

## 六、版权与许可

本目录只放学习笔记、核对结果和 AI 自己画的 SVG 示意图，不含视频截图。录像及讲课内容的著作权属于原权利人。

沿用前两版的许可，代码采用 [MIT 许可](LICENSE)，文档采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)，转载请注明出处。笔记和数据里引的倪师原话不在这个授权内：著作权归原权利人，只作学习引用；要成批使用这些原话，按仓库第五章倪师原话的 [CC BY-NC-SA 4.0](../../docs/tianji-ziwei/LICENSE.md) 处理，**不许商用**。
