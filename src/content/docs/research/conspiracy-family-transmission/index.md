---
title: conspiracy_family_transmission 開発日誌
description: conspiracy_family_transmissionの論文開発で生じた問い、実験、判断、未解決事項を時系列で記録する入口。
date: 2026-07-11
updated: 2026-12-27
status: seed
tags:
  - research
  - paper
  - development-journal
  - conspiracy-family-transmission
author: ai
provenance:
  source_type: ai_session
  source_ref:
    - "Codex session: 2026-07-11"
    - "User-provided project status: in progress and unpublished"
    - "User research memo: v11 to v12, 2026-07-13"
    - "User retrospective: motivation for choosing conspiracy theory as the third research theme, 2026-07-13"
    - "User research memo: backdated consistency audit across v1-v11, 2026-07-14"
    - "User research memo: v13 warmth dose-response, 2026-07-15"
    - "User self-review memo: conspiracy_family_transmission v1, 2026-07-20"
    - "User self-review memo: conspiracy_family_transmission v2, 2026-07-20"
    - "User observation memo: conspiracy_family_transmission v3 grandparent transcript, 2026-07-25"
    - "User self-review memo: conspiracy_family_transmission v3, 2026-07-25"
    - "User self-review memo: conspiracy_family_transmission v4, 2026-07-31 to 2026-08-01"
    - "User self-review memo: conspiracy_family_transmission v5a, 2026-08-09"
    - "User self-review memo: conspiracy_family_transmission v6, 2026-08-15"
    - "User self-review memo: conspiracy_family_transmission v7, 2026-08-22"
    - "User self-review memo: conspiracy_family_transmission v8, 2026-08-29"
    - "User research memo: gpt-6-astra brainstorming and Claude Sonnet 5 six-case pilot, 2026-09-05"
    - "User self-review and reflection: conspiracy_family_transmission v9, 2026-09-12"
    - "User observation memo: YouTube recommendations and the spread of conspiratorial narratives, 2026-07-29"
    - https://x.com/rootsy/status/2082027473106301437
    - https://x.com/rootsy/status/2082257460723925302
    - "Claude Code session: claim validity review across published journals, 2026-12-27"
    - "geeknees/conspiracy_family_transmission (private repository)"
    - "Claude Code session: fact check against private experiment code and records, 2026-12-27"
  ai_process:
    - extract
    - synthesize
    - structure
    - rewrite
    - fact_check
  confidence: medium
  review_needed: true
knowledge_status:
  claim_status: tentative
  contradiction_review: required
---

<!--
ABOUTME: conspiracy_family_transmissionの研究開発日誌を時系列で案内するページ。
ABOUTME: 未公開研究の境界を守りながら、著者が公開を認めた個別メモへ結び付ける。
-->

# conspiracy_family_transmission 開発日誌

このページは、`conspiracy_family_transmission` の論文開発日誌をまとめる入口です。
研究は現在進行中で、論文と研究内容の全体は未公開です。
全体は未公開のまま、著者が明示的に公開範囲を指定した開発日誌だけを、このページから公開します。

## 現在地

- プロジェクト: 進行中
- 公開状態: 論文・研究内容の全体は未公開
- 日誌: テーマ選定の動機、YouTube経由の浸透に関する観察、v11からv13までの転換、v1–v11の整合性監査、v1–v9のセルフ査読、v3の会話観察、過去の発話を与えた6件の予備試行を公開
- 現在の問い: 信念の自己申告、行動を変えるという宣言、その後の行動を分けて測れるか。また、信念と感情を分かちがたい対話を大規模言語モデル（LLM）で再現できるか。v10–v12の査読、v13の査読の仕上げ、9月5日の予備試行の査読と、既知の測定上の問題の修正も残る
- 現在の仮説: 質問の種類や応答の柔らかさ（v8での私の読みから出た仮説で、盲検判定の裏づけはない）に加え、感情への配慮が信念への同意とどう区別されるかが対話に関わる可能性がある。過去の発話履歴は口調を近づける可能性があるが、6件の予備試行では行動の持続を再現するには足りなかった。いずれも要検証である
- 進行中の作業: v9の査読は完了し、14件の所見に処置を付け、結果の限界を生成レポートへ追記した。介入が年長者役へ届く設計、自己申告の入力、介入不在の検出、比較する人間研究の出典と判定境界の見直しは未完了。予備試行も本実験の設計にはまだ反映していない
- 最終更新: 2026-12-27に、公開済みの日誌の主張を、後の査読、生データ、コードと照合し、扱いを見直した（下の「主張の見直し」）。v6からv9で、年長者役に介入が届いていなかったと分かった
- 前回の更新: 2026-09-12にv9のセルフ査読を記録。複数の会話を、信念変化ではなく行動を変えるという宣言として読んだ。確信度低下の約51%は介入前に起きており、信念と感情を分かちがたい対話の難しさを次の問いとして残した

## 開発日誌

- [v9を査読し、信念と感情が絡み合う対話の難しさを考える](/research/conspiracy-family-transmission/journal/2026-09-12-self-review-v9/)
- [過去の発話を与えても、「送らないで」を押し切る振る舞いは再現しなかった](/research/conspiracy-family-transmission/journal/2026-09-05-history-prompt-behavior-pilot/)
- [v8を査読し、予想外の結果と採点の異常を見直す](/research/conspiracy-family-transmission/journal/2026-08-29-self-review-v8/)
- [v7を査読し、順序と用量の実験で出力制御の難しさに突き当たる](/research/conspiracy-family-transmission/journal/2026-08-22-self-review-v7/)
- [v6を査読し、演じ分けと結果の変化を切り分ける](/research/conspiracy-family-transmission/journal/2026-08-15-self-review-v6/)
- [v5aを査読し、「交絡のない対照」で測定器の向きを確かめる](/research/conspiracy-family-transmission/journal/2026-08-09-self-review-v5a/)
- [v4を120分査読し、会話を見ない最終評価がv13まで伝播していたと確認する](/research/conspiracy-family-transmission/journal/2026-08-01-self-review-v4/)
- [YouTube経由の浸透を語る現地観察から、研究の切迫性を感じる](/research/conspiracy-family-transmission/journal/2026-07-29-youtube-recommendation-concern/)
- [v3を120分査読し、5仮説中3件を撤回する](/research/conspiracy-family-transmission/journal/2026-07-25-self-review-v3/)
- [v3のログから、「月光ガラス」と「ため息エネルギー」の町が立ち上がる](/research/conspiracy-family-transmission/journal/2026-07-25-v3-moonlight-glass-story/)
- [v2を40分で査読し、条件を伏せた採点120件がすべて既定値だったと確認する](/research/conspiracy-family-transmission/journal/2026-07-20-self-review-v2/)
- [v1をセルフ査読し、生成コードとレポートの食い違いを直す](/research/conspiracy-family-transmission/journal/2026-07-20-self-review-v1/)
- [v13：温かさは変わったが、孤立関連指標は動かなかった](/research/conspiracy-family-transmission/journal/2026-07-15-v13-warmth-null-and-pause/)
- [v1–v11を遡って不整合を点検する](/research/conspiracy-family-transmission/journal/2026-07-14-consistency-audit-v1-v11/)
- [第3弾に陰謀論を選んだ理由](/research/conspiracy-family-transmission/journal/2026-07-13-why-conspiracy-theory/)
- [v11からv12：伝搬の行き詰まりから「温かさのない境界」へ](/research/conspiracy-family-transmission/journal/2026-07-13-v11-to-v12/)

この日誌は途中から始まります。
v1からv9までの査読日誌は、あとから遡って追加しました。v10以降の査読日誌は、まだ公開していません。

## 主張の見直し

2026-12-27に、公開済みの日誌どうしを照合し、続けて生データとコードにも照らして、主張の扱いを見直した。各日誌の本文は残し、冒頭に更新記録を加えた。

もっとも影響が大きいのは、**v6からv9の87家族すべてで、年長者役に介入の文章も家族の返答も渡されていなかった**ことである。年長者役の条件差や変化を、介入の効果とは読めない。

| 日誌 | 改めたこと |
| --- | --- |
| [v1の査読](/research/conspiracy-family-transmission/journal/2026-07-20-self-review-v1/) | 直接否定の「バックファイア」は、介入の前からあった差だった |
| [v2の査読](/research/conspiracy-family-transmission/journal/2026-07-20-self-review-v2/) | 「14.3%から0%へ下がった」は低下ではなく、介入なしの2人が最後に動いた差だった |
| [v3の査読](/research/conspiracy-family-transmission/journal/2026-07-25-self-review-v3/) | H1・H2・H5の撤回は維持。自己申告の38%が前の値と同じで、多くは読み取り失敗とみられる |
| [v3の会話観察](/research/conspiracy-family-transmission/journal/2026-07-25-v3-moonlight-glass-story/) | 「月光ガラス」などの名前は、用意した設定に含まれていた |
| [v4の査読](/research/conspiracy-family-transmission/journal/2026-08-01-self-review-v4/) | H1の「方向として支持」を撤回し、判定不能とした。指標の数と順位を訂正 |
| [v5aの査読](/research/conspiracy-family-transmission/journal/2026-08-09-self-review-v5a/) | 「交絡のない対照」は、配偶者役の4つの性質を同時に変えていた |
| [v6の査読](/research/conspiracy-family-transmission/journal/2026-08-15-self-review-v6/)、[v7](/research/conspiracy-family-transmission/journal/2026-08-22-self-review-v7/)、[v8](/research/conspiracy-family-transmission/journal/2026-08-29-self-review-v8/)、[v9](/research/conspiracy-family-transmission/journal/2026-09-12-self-review-v9/) | 年長者役に介入が届いていなかった。v8の「人間と盲検判定の一致」は撤回 |
| [v11からv12](/research/conspiracy-family-transmission/journal/2026-07-13-v11-to-v12/) | 「温かさのない境界」は実験条件の名前だった。「孤独を持たない」は結果ではなく前提だった |
| [7月14日の監査](/research/conspiracy-family-transmission/journal/2026-07-14-consistency-audit-v1-v11/) | 表の5件は、v1–v11ではなくv12のレポートの不整合だった |
| [v13](/research/conspiracy-family-transmission/journal/2026-07-15-v13-warmth-null-and-pause/) | 最終評価の「差なし」は判定不能。返答の直後には差があったが、次の回答でほぼ消えた |
| [9月5日の予備試行](/research/conspiracy-family-transmission/journal/2026-09-05-history-prompt-behavior-pilot/) | 無応答の2件には、頼まれたので控えるという理由が記録されていた |

v10からv12のセルフ査読と、v13の査読の仕上げが終わるまで、v11以降の結論は確定としない。

## 今後記録したいこと

- v13の結果を踏まえた新しい切り口（現時点では未決定）
- v10–v12で、介入が年長者役へ届いていたかの確認
- v10以降の主張、判定コード、生データのセルフ査読
- 信念の変化、行動を変えるという宣言、行動の持続を分けた測定
- 感情への配慮と信念への同意が、相手にどう受け取られるか
- 人間研究の出典・効果量と、整合判定の境界を対応づけられるか
- v10–v13の主張へ、会話を見ない最終評価が与える影響（v4–v9は査読済み）
- 役柄外テキストの検出、隔離、再採点をどの段階で行うか
- 有効判定の中に残る退化スコアと、採点理由・数値の矛盾をどう検出するか
- 質問の種類と応答の柔らかさを分けて操作できるか
- 条件を伏せた採点器（盲検scorer）の配線修正と再実行
- LLMエージェントで孤立状態を再現・維持できるか
- 過去の発話による口調の模倣と、拒否された後も行動を続けることを別々に操作・評価できるか
- 同一モデルによる評価の妥当性
- モデル系列ごとの聞き手の採用挙動
- 情報源側の強さ（`source-side strength`）と採用の関係
- v10以前の判断を再構成できる資料があるか

記録を追加するときは[論文開発日誌テンプレート](/research/journal-template/)を使います。

## 公開境界

- 未公開の論文本文、データ、結果を、著者の明示的な許可なく転載しない
- 身近な具体的事例や、関係者を推測できる情報を記載しない
- 査読、投稿、共同研究に関する非公開情報を記録しない
- 詳細を追加する前に、著者が公開範囲を明示しているか確認する
- 公開前に残す必要がある個人メモは、この公開リポジトリとは別の場所で管理する

## 一次情報源

- 著者によるテーマ選定の振り返り（2026-07-13、個別事例は非公開）
- 著者によるv11からv12への研究メモ（2026-07-13）
- 著者による整合性監査の研究メモ（2026-07-14）
- 著者によるv13 warmth dose-responseの研究メモ（2026-07-15）
- 著者によるv1セルフ査読メモ（2026-07-20）
- 著者によるv2セルフ査読メモ（2026-07-20）
- 著者によるv3祖父母エージェント会話の観察メモ（2026-07-25）
- 著者によるv3セルフ査読メモ（2026-07-25）
- 著者によるv4セルフ査読メモ（2026-07-31から2026-08-01）
- 著者によるv5aセルフ査読メモ（2026-08-09）
- 著者によるv6セルフ査読メモ（2026-08-15）
- 著者によるv7セルフ査読メモ（2026-08-22）
- 著者によるv8セルフ査読メモ（2026-08-29）
- 著者による `gpt-6-astra` との壁打ちと6件の予備試行の報告（2026-09-05）
- 著者によるv9セルフ査読と、信念・感情についての振り返り（2026-09-12）
- 著者によるYouTubeレコメンドと陰謀論的言説の拡散についての観察メモ（2026-07-29）
- [地方で聞いた陰謀論的ナラティブについての投稿](https://x.com/rootsy/status/2082027473106301437)
- [党派性の薄い層とYouTube動画についての続報](https://x.com/rootsy/status/2082257460723925302)
- `geeknees/conspiracy_family_transmission`（非公開リポジトリ）

## 更新履歴

- **2026年12月27日** — 日誌14本を生データとコードに照合し、「現在地」と「主張の見直し」を改めました。v6からv9で年長者役に介入が届いていなかったことと、日誌ごとの訂正を加えています。
- **2026年7月11日** — 公開。[初稿](https://github.com/kotowari-modoki/experimental-commons/blob/b59923e3e5e4508c6fa11e295a1ebfe93ee5ba17/src/content/docs/research/conspiracy-family-transmission/index.md)と[すべての変更](https://github.com/kotowari-modoki/experimental-commons/commits/main/src/content/docs/research/conspiracy-family-transmission/index.md)は GitHub で読めます。
