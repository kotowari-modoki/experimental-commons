---
title: 論文開発日誌
description: 論文ごとの問い、実験、判断、失敗、次の検証を、研究の途中経過として公開するための入口。
date: 2026-07-11
updated: 2026-12-27
status: growing
tags:
  - research
  - paper
  - development-journal
author: ai
provenance:
  source_type: ai_session
  source_ref:
    - "Codex session: 2026-07-11"
    - "User completion report: Agent-Based self-review completed and v1.1 released, 2026-09-22"
    - https://github.com/geeknees/Agent-Based-Theory-Testing-2-Sigma-Problem/releases/tag/v1.1.0
    - "User research memo: conspiracy_family_transmission v11 to v12, 2026-07-13"
    - "User research memo: conspiracy_family_transmission backdated consistency audit across v1-v11, 2026-07-14"
    - "User research memo: conspiracy_family_transmission v13 warmth dose-response, 2026-07-15"
    - "User self-review memo: Agent-Based Theory Testing v1-v3, 2026-07-19"
    - "User self-review memo: Agent-Based Theory Testing v4, 2026-07-20"
    - "User self-review memo: Agent-Based Theory Testing v5, 2026-07-25"
    - "User self-review memo: Agent-Based Theory Testing v6 and v5 follow-up, 2026-07-30 to 2026-07-31"
    - "User self-review memo: Agent-Based Theory Testing v7a and v7b, 2026-08-09"
    - "User self-review memo: Agent-Based Theory Testing v8, 2026-08-15"
    - "User self-review memo: Agent-Based Theory Testing v9b, 2026-08-22"
    - "User self-review memo: Agent-Based Theory Testing v9c, 2026-08-29"
    - "User self-review memo: Agent-Based Theory Testing v9c2, 2026-09-05"
    - "User self-review memo: Agent-Based Theory Testing v9c2 ablation, 2026-09-05"
    - "User self-review memo: Agent-Based Theory Testing cross-generation audit, 2026-09-12"
    - "User reflection: final read-through and review workload, 2026-09-12"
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
    - "User retrospective: a friend's suggestion to keep research journals, 2026-07-13"
    - "Claude Code research session: Does Programming Language Affect AI Happiness, 2026-10-17 to 2026-10-23"
    - https://zenn.dev/geeknees/articles/e144c89d066189
    - https://zenn.dev/geeknees/articles/dc49480af6b726
    - https://github.com/geeknees/decentralized-multi-agent
    - https://github.com/geeknees/Agent-Based-Theory-Testing-2-Sigma-Problem
    - "geeknees/conspiracy_family_transmission (private repository)"
    - "Claude Code session: fact check of research journals against experiment records, 2026-12-27"
  ai_process:
    - extract
    - synthesize
    - structure
    - rewrite
    - fact_check
  confidence: medium
  review_needed: true
knowledge_status:
  claim_status: active
  contradiction_review: none
---

<!--
ABOUTME: 複数の論文開発日誌を研究プロジェクト単位で案内する入口ページ。
ABOUTME: 各論文の正本と、このサイトに蓄積する開発過程の役割を分けて示す。
-->

# 論文開発日誌

ここは、論文が完成するまでの研究開発プロセスを記録する場所です。
論文本体、コード、データの正本は各GitHubリポジトリに置き、このサイトには次のような再利用可能な知識を残します。

- どの問いを検証したか
- 何を試し、何を観察したか
- どの根拠から何を判断したか
- うまくいかなかったことと、その理由についての仮説
- 以前の仮説や方針を、なぜ更新したか
- 次に何を検証するか

## 日誌を始めたきっかけ

この場所を作るきっかけは、論文の概要を友人に見せたことでした。

その友人から、概要だけで論文の内容を理解するのは難しいので、開発日誌を作ってはどうかと提案されました。研究をどのように始め、どこで迷い、なぜ次の実験へ進んだのかが残っていれば、友人を含む他の人も、完成した論文へ至る道筋をたどりながら内容を理解しやすくなります。

成果物だけを見ていたときには気づかなかった、とても大切な視点でした。この提案をくれた友人に、心から感謝しています。

## 研究プロジェクト

| プロジェクト | 正本 | 現在の記録状態 |
| --- | --- | --- |
| [decentralized-multi-agent](/research/decentralized-multi-agent/) | [GitHub](https://github.com/geeknees/decentralized-multi-agent) / [Zenn](https://zenn.dev/geeknees/articles/dc49480af6b726) | 完了・公開済み |
| [Agent-Based-Theory-Testing-2-Sigma-Problem](/research/agent-based-theory-testing-2-sigma-problem/) | [GitHub](https://github.com/geeknees/Agent-Based-Theory-Testing-2-Sigma-Problem) | v1.1.0公開済み。全13件のセルフ査読と全体通読を完了し、今回のセルフ査読を一区切りにした。機構説明の撤回と測定上の限界を反映。2026年12月27日に日誌を公開データと照合し、回答の読み取り失敗などの訂正を加えた（論文v1.1.0には未反映）。第三者査読・追試は未実施 |
| [conspiracy_family_transmission](/research/conspiracy-family-transmission/) | GitHub（非公開） | 進行中・論文は未公開。v1–v9のセルフ査読を完了。v9では行動を変えるという発言と信念の変化を区別し、確信度低下の約51%が介入前だったことを開示した。2026年12月27日の照合で、v6–v9では年長者役に介入が届いていなかったと分かり、介入の効果についての読みを改めた。測定の修正とv10以降の査読を続ける |
| [Does Programming Language Affect AI Happiness?](/research/does-programming-language-affect-ai-happiness/) | [Zenn](https://zenn.dev/geeknees/articles/e144c89d066189)（コードとデータは未公開） | 3段階の実験（Phase 1〜3）を完了し、結論をZenn記事で公開済み。AIがRubyを書いても内部の「楽しさ」は他言語より強くならなかった。2026年12月27日に日誌を集計値と照合し、言いすぎや誤りを訂正した。測定の生データからの再計算と追試は未実施 |

## 日誌の運用

日付を埋めるためだけの日報にはせず、研究状態が変化した単位で1ページを追加します。
一回の実験、重要な読書、設計判断、想定外の結果、仮説の変更などが記録単位です。

新しい日誌は、各プロジェクトの次の場所に作成します。

```text
src/content/docs/research/<project>/journal/YYYY-MM-DD-short-title.md
```

作成後は、プロジェクトの `index.md` に日誌へのリンクを時系列で追加します。
記録項目とfrontmatterは[論文開発日誌テンプレート](/research/journal-template/)を使います。

## Append-onlyで残す

後から判断が変わっても、古い日誌を現在の結論に合わせて黙って書き換えません。
新しい日誌から過去の記録へリンクし、何が変わったか、なぜ変わったかを残します。
明確に置き換えられた主張には `supersedes` / `superseded_by` を使い、矛盾の確認に人間判断が必要なら `contradiction_review: required` とします。

## 公開範囲

このサイトは公開リポジトリです。
個人情報、秘密情報、非公開データは記録せず、公開できるIssue、commit、データ、論文などへリンクします。
未確認の内容は断定せず、「仮説」「要検証」と明示します。

## 更新履歴

- **2026年12月27日** — 各研究の日誌を元データと照合した結果を、研究プロジェクトの表に反映しました。
- **2026年7月11日** — 公開。[初稿](https://github.com/kotowari-modoki/experimental-commons/blob/b59923e3e5e4508c6fa11e295a1ebfe93ee5ba17/src/content/docs/research/index.md)と[すべての変更](https://github.com/kotowari-modoki/experimental-commons/commits/main/src/content/docs/research/index.md)は GitHub で読めます。
