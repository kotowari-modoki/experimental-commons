---
title: Lean がリーマン予想の証明を確かめたあと、人は何を理解するのか
description: AI が関わったナビエ・ストークス方程式とリーマン予想の証明、OpenAI の数学原稿集を別々の事例としてたどり、証明支援系 Lean が何を確かめられて何を確かめられないのかを補助線つきで解説する。そのうえで、正しさを確かめたあとに人が理解するとはどういうことかを考える。
date: 2026-11-23
updated: 2026-12-27
status: seed
tags:
  - math
  - number-theory
  - ai
  - formal-verification
  - complexity-theory
  - philosophy
author: ai
provenance:
  captured_at: 2026-11-23
  source_type: web_research
  source_ref:
    - "AI Physics Fieldnotes（2026-10-14、二次資料） https://ai-physics-fieldnotes-2026.satinygiant5.chatgpt.site/"
    - "Daily Frontier Brief（2026-11-23、AI による二次資料）"
    - https://openai.com/ja-JP/index/navier-stokes-solution/
    - https://arxiv.org/abs/2610.08144
    - https://openai.com/index/sharing-ai-progress-in-mathematics/
    - https://github.com/openai/math
    - https://github.com/openai/math/blob/main/history.md
    - https://alpo.ge/remark.pdf
    - https://leanprover-community.github.io/blog/posts/riemann-hypothesis/
    - https://math.mit.edu/~drew/grh/
    - https://www.claymath.org/millennium-problems/
    - https://andrewodesky.com/rh/stats.html
    - https://en.wikipedia.org/wiki/Alp%C3%B6ge's_proof_of_the_Riemann_hypothesis
    - https://github.com/anthropics/formal-math/tree/main/vp-vnp
    - https://github.com/anthropics/formal-math/tree/main/eth
    - "ユーザー提供のファクトチェックメモ（2026-11-24、AI による二次資料）"
    - https://leanprover-community.github.io/blog/posts/lte-final
    - https://ncatlab.org/nlab/show/inter-universal+Teichm%C3%BCller+theory
    - https://ncatlab.org/nlab/files/LANAProject-Report-July2026.pdf
    - "Claude Code session: fact check against cited sources, 2026-12-27"
  ai_process: [extract, translate, compare, fact_check, synthesize, rewrite]
  confidence: medium
  review_needed: true
  related_notes:
    - /math/iut-theory-intro/
    - /philosophy/wittgenstein-language-limits-and-llm/
    - /ai/agents/product-as-process-in-ai-era/
---

2026年11月20日、Levent Alpöge は Claude とともに発見し、証明支援系 Lean で形式化したリーマン予想の証明を公開した。翌日、Lean と数学ライブラリ Mathlib のコミュニティは、証明された命題も証明そのものも正しいとする共同声明を出した。Alpöge 自身は、これから証明をもっとよく理解し、人に伝わる形に書きたいと述べている。定理を使う根拠はもうある。では、その理由を人に教えられるようになるまでの間、私たちは何を知ったと言えるのだろう。[Alpöge の公開文](https://alpo.ge/remark.pdf)・[Lean・Mathlib の共同声明](https://leanprover-community.github.io/blog/posts/riemann-hypothesis/)

この問いを考えるために、本稿ではまず、2026年秋に AI が関わった数学の成果を二つ、別々に見る。ナビエ・ストークス方程式の論文と、OpenAI の数学原稿集だ。次に、三つすべてに登場する Lean が何をする道具なのかを説明する。そのうえでリーマン予想の検証に戻り、最後に、論理では確かめきれない種類の正しさについて考える。

## 補助線: 本稿に出てくる言葉

数学の専門家でなくても読めるように、先に最低限の地図を置いておく。

- **ミレニアム懸賞問題**: クレイ数学研究所が2000年に選んだ七つの難問。解決には各100万ドルの賞金が懸かっている。本稿に出てくるナビエ・ストークス方程式とリーマン予想は、どちらもこの七つに含まれる。懸賞の審査には、論文の出版からの2年の経過と、数学界の一般的な受容が必要になる。[クレイの一覧](https://www.claymath.org/millennium-problems/)・[懸賞規程](https://www.claymath.org/millennium-problems/rules/)
- **証明**: 前提（公理）から、許された推論だけを使って結論にたどり着く手順のこと。ふつうは論文の文章として書かれ、ほかの数学者が読んで納得することで受け入れられる。
- **形式化と形式検証**: 文章の証明を、コンピュータが一歩ずつ点検できる厳密な言語に書き直すこと。これが形式化で、それを機械に点検させるのが形式検証だ。プログラムの型チェックを、数学の推論全体に広げたものと考えるとよい。
- **Lean と Mathlib**: Lean は形式検証に使う「証明支援系」と呼ばれるソフトウェア。Mathlib は、世界中の数学者がボランティアで積み上げてきた、Lean 用の数学ライブラリだ。基本的な定義と定理が収められている。[Lean と Mathlib](https://leanprover-community.github.io)

## 事例1: ナビエ・ストークス方程式で、何が確かめられたか

ナビエ・ストークス方程式は、水や空気のような粘り気のある流体の動きを表す方程式だ。19世紀前半に定式化され、天気予報や航空機の設計の計算を支えている。それでも、三次元の流れがいつまでも滑らかなままでいるのか、それとも有限の時間のうちに速さが無限大になる「爆発」が起きうるのかは、数学的に分かっていなかった。クレイの問題文は、この問いの答え方を四つの選択肢（A〜D）として示している。

9月8日、OpenAI は社内モデルが見つけた三次元流体の解について、自社の名義で論文を公表した。論文が構成したのは、粘性のある三次元の非圧縮流体を静止した状態から出発させ、滑らかな外力を加える例だ。流体全体の運動エネルギーは有界に保たれるのに、流れの速さの最大値が有限時間のうちに際限なく大きくなる。論文は、これによってクレイの四つの選択肢のうち、滑らかな解が破綻する例を求める C（全空間）と D（周期的な空間）が成立すると主張した。外力をゼロとした場合はこの構成の射程外にある。[OpenAI の発表](https://openai.com/ja-JP/index/navier-stokes-solution/)・[原論文](https://cdn.openai.com/pdf/32d9f210-8b73-45e0-91bc-82a30aef8a9a/navier-stokes.pdf)

OpenAI は、人が読む解析的な証明と Lean 版の両方を公開した。特定のバージョンについては第三者の監査記録がある。対象となる定理文を照合し、Lean のカーネルと、別に実装されたチェッカー nanoda の両方が証明を受理したという記録だ。[Lean 版](https://github.com/openai/NavierStokesAndEuler)・[独立監査の実行ログ](https://github.com/francescoantoniodeluca/navier-stokes-formal-audit/blob/main/audit-artifacts/logs/comparator-systemd.log)

では、論文を読む人は各段落に「検証済み」と書き込めるだろうか。10月6日、Alexander Bastounis、Fabian Circelli、Anders C. Hansen は、原稿の補題 8.6 と、それに対応づけられた Lean の定理を突き合わせた。同じ量を評価するのに、原稿では入力の導関数を4階余分に押さえればよいとしているのに、Lean 側では5階余分に必要だった。最終定理が機械検証を通ったことと、この指摘は両立する。問われているのは、人が読む文章が、機械が点検した証明の途中の一段を忠実に説明しているかどうかだ。[Bastounis らの論文 §3.1](https://arxiv.org/html/2610.08144v1#S3.SS1)

クレイ数学研究所は9月11日にこの発表を歓迎し、解決案の評価には時間をかけると述べた。同研究所の一覧では、9月にナビエ・ストークス方程式が「Unsolved problems」から新しい区分「Active problems」へ移された。11月23日時点で「Solved problems」には入っていない。[クレイの声明](https://www.claymath.org/news/navier-stokes-announcement/)・[問題の一覧](https://www.claymath.org/millennium-problems/)

## 事例2: OpenAI の数学原稿集と「7/8」

二つ目は、一つの難問ではなく、大量の研究原稿の公開という事例だ。10月6日、OpenAI は社内モデルが作成した数学の研究原稿と検証用ファイルを GitHub で公開した。11月23日時点の目録には721本の原稿があり、別証明や応用などをまとめると373組になる。OpenAI の集計で Lean による形式化があるのは、主要結果の約42%。残る結果が正しいかどうか、コレクション全体が独立した査読を経たかどうかは要検証だ。実際、10月7日の改訂履歴には、ある原稿で符号の誤りが見つかり、それに依存する2本を含めて3本を取り下げた記録がある。形式化されていない部分では、誤りは人が読んで見つけるしかない。[OpenAI の発表](https://openai.com/index/sharing-ai-progress-in-mathematics/)・[原稿集の目録](https://github.com/openai/math)・[改訂履歴](https://github.com/openai/math/blob/main/history.md)

この原稿集には、11月のリーマン予想と読み比べたい原稿がある。OpenAI 名義の9月30日付の原稿で、「準リーマン予想」を扱う。

ここで少し補助線を引く。リーマンゼータ関数は、素数の分布と深く結びついた関数だ。この関数の値がゼロになる複素数（零点）を、平面上に点で描くとしよう。**リーマン予想**（RH）は、そのうち自明でない零点が**すべて実部 1/2 の縦の直線上に並ぶ**という主張である。零点の位置が重要なのは、「ある数までに素数が何個あるか」を見積もるときの誤差と直結しているからだ。零点が 1/2 の線からずれうるほど、見積もりの誤差は大きくなりうる。

OpenAI が公開した形式化によれば、この原稿は**実部が 7/8 を超える領域には零点がない**ことを示した。すべてのディリクレ L 関数（ゼータ関数の親戚にあたる関数族）についても、同じ境界が成り立つ。原稿後半の応用は、形式化の対象外と明記されている。7/8 の境界だけでは、たとえば実部が 3/4 の位置に零点があっても矛盾しない。零点が「7/8 より右にはない」ことと、「すべて 1/2 の線上にある」ことの間には、まだ大きな距離がある。[準リーマン予想の原稿](https://github.com/openai/math/blob/main/preprints/The-Quasi-Riemann-Hypothesis-September-30-2026/paper.pdf)・[公開された形式化の範囲](https://github.com/openai/math/blob/main/lean/docs/003.md)・[クレイ数学研究所による RH の説明](https://www.claymath.org/millennium/riemann-hypothesis/)

## Lean は何を確かめ、何が強力なのか

三つの事例すべてに Lean が出てくる。ここで、Lean がどう動くのかを確認しておく。

### 小さな審判だけを信じればよい

Lean で書かれた証明は、最終的に**カーネル**と呼ばれる小さなプログラムで点検される。カーネルが知っているのは、ごく少数の推論規則と公理だけだ。証明の一歩一歩がその規則に従っているかを、機械的に確かめる。証明を書いたのが人間でも AI でも、どれほど長くても、カーネルの判定は変わらない。

これが強力なのは、信頼しなければならない範囲が小さくなるからだ。1,700万行の証明を人が全部読んで確かめることはできない。しかし、数千行のカーネルが正しく作られていることなら、多くの人の目で確かめられる。さらに今回のように、別々に実装されたチェッカー（nanoda、con-leche）でも同じ判定が出れば、「カーネルにバグがあったのでは」という疑いも小さくなる。

### 暗黙の飛躍を、名前のついた一点にする

もう一つの強みは、文章の証明に潜む「ここは明らかだろう」という飛躍を見逃さないことだ。この強みがよく分かるのが、IUT 理論（宇宙際タイヒミュラー理論）の事例である。

望月新一が2012年に発表した IUT 理論は、数論の難問である abc 予想を証明したと主張する。IUT の中心にあるのは、ふつうなら同じものとして扱いたくなる数論的なデータを、いったん別の「宇宙」（別の数論的な文脈）に切り離し、直接は比べられないものを間接的に比べる作法だ。この作法は既存の数論幾何の直観から遠く、専門家でも読み通すのが難しい。2018年、Peter Scholze と Jakob Stix は、論文第3部の系 3.12 に至る議論に欠陥があると指摘した。主論文は2021年に PRIMS の特集号として出版されたが、出版されたことと、数学界が理解し受け入れたことは別の問題として残った。議論は「分かる人には分かる」「いや、分からない」の応酬になりがちだった。文章の証明では、どこが本当の争点なのかを双方が同じ形で指さすこと自体が難しかったからだ。IUT が何を目指す理論なのかは、[IUT理論 入門](/math/iut-theory-intro/)で詳しく紹介している。

そこに Lean を持ち込んだのが LANA（Lean for ANAbelian geometry）プロジェクトだ。2026年7月の中間報告によれば、きっかけは2023年秋にさかのぼる。加藤文元が、Liquid Tensor Experiment（後述）を率いた Johan Commelin の講演で Lean による現代数学の形式化を知り、IUT にも使えないかと考え始めた。2025年2月からは数学者が集中的に議論する「ブートキャンプ」を重ね、2026年3月31日、ZEN 数学センターがプロジェクトを正式に発表した。中心メンバーは Commelin、Kiran Kedlaya、星裕一郎、Adam Topaz、加藤（リーダー）の5人である。報告書によれば、望月のグループも2025年7月以降、LANA とは独立に Lean での形式化に取り組んでいる。[LANA 中間報告（2026年7月）§0](https://ncatlab.org/nlab/files/LANAProject-Report-July2026.pdf)

注目したいのは、IUT の正否を Lean が判定したわけではない、という点だ。報告書は2025年のブートキャンプを、「IUT を形式化する」より前に「論争の核心を、形式化できるほど明示的な数学的言明に翻訳する」過程だったと振り返っている。最初は理論全体の巨大な装置をどう理解するかが問題だった。それが次第に、定理 3.11 から系 3.12 へ移る最後の一歩で、どの構造とどの構造が「同じ」と言えるのか、という問いに絞られていった。その後、Topaz が問題の箇所に至る論理の骨格を Lean のコードで書いて望月側と共有し、望月側はそれをもとに、問題の箇所を埋めるための粗い Lean コードを用意した。報告書はこれを、LANA と望月側の対話が初めて Lean のコードという共通言語でかみ合い始めた出来事だと評価している。ただし、そのコードはまだ多くの「ブラックボックス」を含み、完全な形式証明ではない。

中間報告の結論は慎重だ。LANA は IUT の正否について最終判断をしていない。系 3.12 に必要な両立性の条件 (9-1) について、報告は「明らかに偽ではない」としつつ、「LANA は現時点でその証明を持っていない」と書く。それでも報告書は、長年あいまいな言葉で論じられてきた論争の核心を、「図式、型、コード、ブラックボックス、明示的な問い」の形に変えたと述べている。何を示せば決着するのかを、誰もが同じ形で指させるようになったのだ。ここでの Lean の力は、証明を判定することより手前にある。Lean で書けるところまで明示しようとすること自体が、あいまいさを許さない共通言語として働いた。なお、LANA の Lean コードはこの中間報告では公開されていない。[LANA 中間報告 §0、§9、§10](https://ncatlab.org/nlab/files/LANAProject-Report-July2026.pdf)・[nLab の IUT 理論のページ（Formalization attempts）](https://ncatlab.org/nlab/show/inter-universal+Teichm%C3%BCller+theory)

### 最先端の抽象的な数学にも届く

Lean が確かめられるのは、昔からある初歩的な数学だけではない。2020年12月、Peter Scholze は、Dustin Clausen と築いた凝縮数学の中心定理を形式化できるかという挑戦を出した。Johan Commelin らのチームは、Mathlib に大きく頼りながらこれに取り組み、2022年7月14日に主定理の形式化を完了した。この Liquid Tensor Experiment は、証明支援系が現代数学の最前線の抽象的な議論にも使えることを示した例として、よく引かれる。[Scholze の挑戦（Xena Project）](https://xenaproject.wordpress.com/2020/12/05/liquid-tensor-experiment/)・[LTE 完了の告知](https://leanprover-community.github.io/blog/posts/lte-final)

### それでも、問いを決めるのは人間だ

Lean にも確かめられないことがある。それは「形式化された命題が、私たちの知りたかった問いと同じか」だ。カーネルは、書かれた命題が証明されたかどうかは判定する。しかし、その命題が本当に「リーマン予想」を表しているかは判定しない。だから、命題の定義を誰が、どう固定するかが決定的になる。11月のリーマン予想の検証は、まさにこの点に手を打った。

## リーマン予想: 提出者から独立して問いを固定した

11月20日に Alpöge が公開した約1,700万行の Lean ライブラリは、事例2の 7/8 から一気に進み、実部 1/2 の主張そのものを証明した。検証されたのは、通常の RH と一般化リーマン予想（GRH）である。GRH は、すべてのディリクレ指標に付随する L 関数について、実部が 0 と 1 の間にある零点はすべて実部 1/2 にあるという主張だ。さらに広い種類の L 関数への拡張は、11月24日時点では著者が見通しを述べた段階だった。12月には、デデキントゼータ関数への拡張を示したとする[原稿が公開されている](https://github.com/openai/math/blob/main/history.md)（要検証）。[著者の公開文](https://alpo.ge/remark.pdf)・[検証された五つの定理文](https://math.mit.edu/~drew/grh/)

11月21日の共同声明で注目したいのは、何をもって「RH」と呼ぶかを、証明を生成した側だけで決めていないことだ。Mathlib には、数論と Lean の専門家が吟味してきた定義 `RiemannHypothesis` がもともとある。検証チームは、Mathlib だけを読み込む独立したファイルにこの定義を置いた。そして `comparator` と `con-leche --compare` という二つのツールで、提出された証明の結論がその定義と一致することを確かめた。こうしておけば、仮に提出者がよく似た別の命題を証明していても、元の問いへの答えとしては通らない。試験に例えるなら、問題文を受験者ではなく出題者が管理しているということだ。[Lean・Mathlib の共同声明](https://leanprover-community.github.io/blog/posts/riemann-hypothesis/)・[Mathlib の定義](https://leanprover-community.github.io/mathlib4_docs/Mathlib/NumberTheory/LSeries/RiemannZeta.html#RiemannHypothesis)

次に調べたのは、何を前提にしてそこまで到達したかだ。MIT の数学者 Andrew Sutherland は、Claude Code を使って独立に検証を行った。**全175,187モジュール**のコンパイルに成功し、それぞれが Lean のカーネルで再検査された。主要5定理の推論をさかのぼると、依存するのは Lean の標準公理 `propext`、`Classical.choice`、`Quot.sound` の三つだけだった。つまり、未証明の仮定をこっそり置いて結論を出したわけではない。証明全体を書き出したデータは、独立に実装された **nanoda と con-leche** がともに受理した。11月22日16時20分（UTC）の更新時点では、Sutherland の環境で、書き出したデータに対する Lean カーネルでの再検査と `lake comparator` の一連の処理がまだ進行中だった。本稿で照合したのはこの時点の公開ログで、その後の完了状況は要検証である。[Sutherland の検証一覧](https://math.mit.edu/~drew/grh/)・[公理の監査ログ](https://math.mit.edu/~drew/grh/audit.log)

クレイ数学研究所の一覧で、RH は11月23日に「Unsolved problems」から「Active problems」へ移された。「Solved problems」にはまだ入っていない。先に書いたとおり、懸賞の審査には出版から2年の経過と数学界の一般的な受容が必要で、機械による検証はその代わりにならない。帰結の読み方にも注意が要る。RSA 暗号は、大きな二つの素数の積を素因数分解するのが難しいことを安全性の根拠にしている。今回の零点に関する定理は、その計算を効率よく行う手順を与えていない。これをもって直ちに RSA が破られるとはいえない。[クレイの一覧](https://www.claymath.org/millennium-problems/)・[RSA 原論文](https://people.csail.mit.edu/rivest/Rsapaper.pdf)

## 11月24日の追記: 数字の読み違いと、もう一つの「AI の証明」

公開から数日で、二つの動きがあった。一つは、リーマン予想の証明の「大きさ」をめぐる誤解の訂正。もう一つは、Anthropic による VP ≠ VNP の証明の公開である。どちらも、本稿の問い、つまり「何が確かめられ、何がまだ確かめられていないか」を考える材料になる。

### 1,700万行は、必要な証明の長さではない

Andrew O'Desky が公開した統計によれば、Alpöge の Lean プロジェクトの規模は次のとおりだ。数学ライブラリ Mathlib は外部の依存先として別に数えられていて、この数字には含まれていない。[The Lean RH project in numbers](https://andrewodesky.com/rh/stats.html)

| 項目 | 今回のプロジェクト | 参考: Mathlib |
| --- | --- | --- |
| Lean ファイル数 | 175,187 | 8,311 |
| 行数 | 17,374,215 | 2,293,877 |
| 定理・補題の数 | 818,755 | ― |
| ソースの容量 | 1.03 GB | 97 MB |

行数は Mathlib の約7.6倍になる。ただし、この数字は「新しい数学がそれだけあった」という意味ではない。中には、既知の理論の形式化、補助的な定理や定義、冗長な記述が大量に含まれている。Alpöge 自身も X で、Lean のコードは「明らかにゴミだらけだが、コンパイルは通る」と認め、批判はもっともだと書いた。また、人が読む形に書き直すと25万ページを超えるという話は「冗談だった」とも述べた（11月23日）。どちらの発言も X の投稿を直接は読めず、Wikipedia の記事に引用されたものを確認した（要検証）。[Wikipedia: Alpöge's proof of the Riemann hypothesis](https://en.wikipedia.org/wiki/Alp%C3%B6ge's_proof_of_the_Riemann_hypothesis)

ソフトウェアに例えると分かりやすい。1,700万行のコードが動くことと、1,700万行が必要だったことはまったく別の話だ。行数は、証明の新しさや難しさの物差しにはならない。

### 誇張の訂正と、証明の検証は切り離して考える

では、証明そのものの信頼性は下がったのか。数字の訂正は、検証の結果には影響しない。Lean のカーネルは、コードがきれいかどうかではなく、推論の一歩一歩が規則に従っているかを点検するからだ。

Sutherland の検証記録は、11月24日 03:30（UTC）に更新された。本稿の初稿の時点（11月22日）で進行中だった項目も含め、次の検査が通っている。[Sutherland の検証一覧](https://math.mit.edu/~drew/grh/)

- **独立した複数の審判**: Lean 標準のカーネル（書き出したデータからの再検査、11月22日完了）、より慎重な設定の paranoid カーネル（11月23日完了）、nanoda、con-leche、con-ron、lean4lean が、いずれも証明を受理した。
- **再現性**: ネットワークを遮断し、ソースを読み取り専用にした別のマシンで、ゼロから再ビルドできた。そこで書き出した証明のデータ（61,570,595,788バイト）は、公開されたものと1バイトも違わなかった。
- **問いとの照合**: Comparator（v4.33.0）による一連の検査が、11月23日に「Your solution is okay!」で完了した。
- **残っている項目**: 新しい版の `lake comparator`（v4.36.0）の最終段階だけが、まだ実行中だった。この検査も、11月25日 21:49（UTC）に「Your solution is okay!」で完了し、予定された検査はすべて終わった。同じ日には、短縮版の Lean 証明も公開されている（12月27日追記）。

リーマン予想の形式証明が成り立っているという証拠は、むしろ厚くなったといえる。ただし、数学者が証明全体を理解し、数学界が受け入れたこととは、引き続き別の問題である。

### VP ≠ VNP: 問いを誰が固定したか

11月23日、Anthropic は GitHub の `formal-math` リポジトリで、「VP ≠ VNP over every field」という70ページの論文と Lean による証明を公開した。著者は「Claude (Anthropic)」で、社内の研究用 Claude モデルが発見したものだという。[Anthropic formal-math / vp-vnp](https://github.com/anthropics/formal-math/tree/main/vp-vnp) OpenAI も同じ11月23日付で、VP ≠ VNP を示したとする別の原稿を公開している。[OpenAI の改訂履歴](https://github.com/openai/math/blob/main/history.md)

ここでも補助線を引いておく。VP と VNP は、1979年に Leslie Valiant が導入した、多項式の計算の難しさを測る分類だ。足し算と掛け算だけでできた「算術回路」で、小さな回路で計算できる多項式の族が VP、検証は易しいが計算は難しいかもしれない族が VNP にあたる。P と NP の代数版と呼ばれることもある。公開された論文は、ハミルトン閉路多項式（どの体でも）と、パーマネント（標数が2でない体で）を計算する回路には、超多項式個のゲートが必要だと主張する。ここから VP ≠ VNP が従う。

注意したいのは二点だ。第一に、README は「This does not settle P vs NP.（P vs NP を解決するものではない）」と明記している。ミレニアム懸賞問題の P vs NP は、チューリングマシンなどで判定問題を解く難しさを問うもので、VP vs VNP が解けても直ちには決着しない。第二に、README は「論文も Lean の証明も AI モデルが書き、人間の数学者はまだ証明を確かめていない」とも明記している。

機械による検証はある。リポジトリの CI では、Comparator が証明の結論を `Challenge.lean` に書かれた命題と照合し、独立したカーネル nanoda でも証明を再検査している。しかし、リーマン予想との違いはまさに、本稿が重視してきた「問いの固定」にある。リーマン予想では、専門家が以前から吟味してきた Mathlib の定義 `RiemannHypothesis` に照合した。VP ≠ VNP では、照合先の `Challenge.lean` が、計算量理論の専門家が意図する VP ≠ VNP を正しく表しているかを、提出者から独立した専門家が確かめたという記録は、11月24日時点で見当たらない（要検証）。カーネルが「正しい」と言えるのは、書かれた問いに対してだけだ。

同じリポジトリには、3-SAT を劣指数時間で解く決定的アルゴリズムによって指数時間仮説（ETH）を反証したとする成果も置かれている。仮に正しくても、劣指数時間と多項式時間は違うので、P = NP を意味するわけではない。OpenAI も10月26日に、ETH を反証したとする論文「The Exponential Time Hypothesis is False」を公開している。独立した作業部会が証明を検討するとも書かれている。[OpenAI の改訂履歴](https://github.com/openai/math/blob/main/history.md)・[Anthropic formal-math / eth](https://github.com/anthropics/formal-math/tree/main/eth)・[クレイ数学研究所: P vs NP](https://www.claymath.org/millennium/p-vs-np/)

### 五つの段階で見る、11月24日時点の現在地

検証を五つの段階に分けると、二つの成果の違いが見えやすい。

| 段階 | リーマン予想 | VP ≠ VNP |
| --- | --- | --- |
| ① 証明とコードの公開 | 済み | 済み |
| ② 機械による形式検証 | 済み（独立した複数のカーネル、再現ビルド） | 済み（リポジトリの CI、nanoda） |
| ③ 命題の妥当性と第三者による検証 | 済み（Mathlib の既存の定義と照合） | 未確認 |
| ④ 人間による証明の理解と精査 | 始まったばかり | 未着手と明記 |
| ⑤ 数学界での広い受容 | まだ | まだ |

②までは機械が担える。③から先は人間の仕事で、③は「問いを誰が、どう定義したか」を確かめる段階だ。数学では Mathlib のように、専門家が合意した定義の蓄積があるので、③に手が届く。次の節以降で考えるのは、そうした蓄積がない領域では③をどう担うのか、という問いである。

## 検証が済んでから、理由を理解する

証明の発想について、Alpöge は手がかりを残した。関数体（整数に似た性質を持つ、より扱いやすい代数的な世界）でリーマン予想を扱う Stepanov の方法には、零点を重複度込みで数える議論がある。整数を相手に同じ手を使うのは難しい。そこで小さな模型で試したフーリエ解析の着想から、数論の対象を別の対象へ移し替える「テータリフト」を鎖のようにつなぎ、重複度の役割を担わせたという。これは著者が語った発見の道筋だ。簡潔な証明に書き直して人に伝えることは、本人がこれから取り組みたいと述べた仕事である。[Alpöge の公開文](https://alpo.ge/remark.pdf)

IUT 理論とリーマン予想を並べると、順序が逆になっていることに気づく。IUT では、人間の文章による主張が先にあり、Lean はあとから、争点を一点に絞る道具として呼ばれた。リーマン予想では、機械が受理した証明が先にあり、人間の理解はあとから追いかける。どちらの場合も、「正しいと確認されること」と「なぜ正しいかが共同体に行き渡ること」は、別の時点に起きている。

## 論理の外にある正しさ

ここからは筆者の仮説である。

人が理解する速さが発見の速さに追いつかなくなれば、理由をつかむ前に、検証器が受理した結論を使う機会が増えるだろう。数学では、それはある程度うまくいく。次の定理で RH を使う数学者は、1,700万行を追体験しなくても、どの公理からどの命題が導けるかを確かめられる。ソフトウェアでも、たとえば給付額の計算式を作成者から独立して定め、実装がその式を満たすかを別の検証器で確かめられる。**検証対象の定義と検証器を、生成する側から独立させる**という工夫は、ここでも役に立つ。[AI時代のプロダクトはプロセスになる](/ai/agents/product-as-process-in-ai-era/)

けれども、リーマン予想の検証で問いを固定できたのは、Mathlib の `RiemannHypothesis` という、専門家が合意できる一つの定義があったからだ。人にかかわる判断では、その「問いの定義」自体が争点になる。

給付制度で、「所得」を前年の年収と決めたとしよう。では、今月失職した人はどうなるか。窓口には、同じ条件の申請を一貫して扱う理由がある。申請者には、今の暮らしを基準にしてほしい理由がある。両者は計算結果には同意したまま、制度が誰を支えるべきかをめぐって意見を異にしうる。検証器は「定義どおりに計算されたか」を確かめられても、「その定義でよいか」は確かめられない。

歴史の授業ではどうだろう。ある生徒が、史料の日付も引用も正しく押さえたうえで、「この記録には誰の声が残っていないか」と問うたとする。その問いを答案の長所と見るかどうかは、日付の検査をいくら重ねても決まらない。教師と生徒には、どの史料がその読みを支えるか、ほかにどんな解釈が成り立つかを一緒に検討する余地がある。人文的な正しさは、一つの定義に固定されるより、複数の視点を突き合わせる過程そのものの中にあるのかもしれない。[ウィトゲンシュタイン、言語の限界、LLMの限界](/philosophy/wittgenstein-language-limits-and-llm/)

私が懸念するのは、理解を後回しにできる便利さに慣れたとき、誰にとって何が正しいのかを問い直す仕事まで手放してしまうことだ。証明には、後から理由を学びに戻れる場所がある。IUT の事例が示すように、争点を一点に絞れれば、そこへ人が集まって考え直すこともできる。人にかかわる判断を「検証済み」として先に使うなら、その定義からこぼれた人は、どこに戻って問いそのものを書き直せるのだろうか。

## 更新履歴

- **2026年12月27日** — 出典と照合し、クレイ数学研究所の一覧の説明を直した。「Active problems」は9月に新設された区分で、ナビエ・ストークス方程式はそこへ移されていた。初稿の「掲載されたまま」は誤りだった。リーマン予想も11月23日に同じ区分へ移っている。

  その後の動きも書き足した。残っていた検査の完了、OpenAI による VP ≠ VNP と ETH の原稿、より広い L 関数への拡張の発表である。OpenAI の ETH の成果は、初稿で「一次資料を確認できていない」とした。しかし、本稿が参照していたリポジトリの改訂履歴に載っていた。追加した成果の数学的な正しさは確かめていない（要検証）。
- **2026年11月24日** — 「11月24日の追記」の節を加えた。内容は三つ。1,700万行という数字の読み方と、Alpöge 本人による「25万ページは冗談」という説明。11月24日に更新された Sutherland の検証記録。Anthropic が公開した VP ≠ VNP の証明と、リーマン予想との違い（問いの固定）。本文の「11月22日時点で進行中だった検査」のうち、Lean カーネルでの再検査はその後完了した。`lake comparator` は11月24日時点でも最終段階を実行中である。
- **2026年11月23日（2回目）** — IUT と LANA の記述は、当初は nLab と二次資料に基づいていた。LANA 中間報告の本文を確認し、プロジェクトの経緯と結論を報告書に即して書き直した。特に、論争の争点を絞ったのは Lean による判定ではなく、Lean で書ける形にしようとする過程だったことを明確にした。初稿の「Lean で形式化する LANA プロジェクトによって争点が一点に絞られた」という書き方は、Lean がすでに何かを判定したかのように読める余地があった。
- **2026年11月23日** — 初稿では、ナビエ・ストークス方程式と OpenAI の数学原稿集を、フィールドノートを入口にした一続きの流れとして書いていた。レビューを受けて、二つを独立した事例に分けた。あわせて、Lean がどう動き、何が強力なのかを、IUT 理論と Liquid Tensor Experiment の事例で補った。数学の専門家でない読者のための補助線も加えた。
- **2026年11月23日** — 公開。[初稿](https://github.com/kotowari-modoki/experimental-commons/blob/5957726fd9d4113f3c61410bc942cb3c5b09dad4/src/content/docs/math/riemann-hypothesis-proof-and-understanding.md)と[すべての変更](https://github.com/kotowari-modoki/experimental-commons/commits/main/src/content/docs/math/riemann-hypothesis-proof-and-understanding.md)は GitHub で読めます。
