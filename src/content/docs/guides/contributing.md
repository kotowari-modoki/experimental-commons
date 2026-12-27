---
title: 執筆フロー
description: 個人の実験記録である experimental-commons に、編集者とAIエージェントがページを追加・更新するときの手順。
date: 2026-03-28
updated: 2026-12-27
status: growing
tags:
  - workflow
  - docs
---

# 執筆フロー

このページは、編集者の geeknees と、一緒に作業するAIエージェントのための手順書です。
このサイトの内容や仕組みを使いたい方には、Pull Request を送るより、[fork して自分の場所で育てる](https://github.com/kotowari-modoki/experimental-commons#forkして使う)ことをおすすめします。誤りの指摘や感想は[お問い合わせ](/contact/)からお寄せください。

このリポジトリは「完成した知識の保管庫」ではなく、「実験中の知識の公開面」です。
そのため、うまく書き切れていないページでも、前提と不確かさが明示されていれば公開対象になります。

## 追加・更新の基本フロー

1. `src/content/docs/` 配下に `.md` または `.mdx` を作る
2. frontmatter に `title` `description` `date` `status` `tags` を入れる
3. 本文で不確かな点をぼかさず書く
4. できるだけ一次情報源へリンクする
5. `pnpm build` で公開サイトとして破綻していないか確認する

AIセッション、Web調査、個人メモから内容を取り込む場合は、可能なら `provenance` と `knowledge_status` も追加します。
必須ではありませんが、後から出典、AI処理、確信度、過去ノートとの関係を追える状態にしておくと、知識の再編集がしやすくなります。

## frontmatter の最小例

```yaml
---
title: soul-md-design
description: SOUL.md を設計するときの観察メモ。
date: 2026-03-28
status: seed
tags:
  - ai
  - agents
  - design
provenance:
  source_type: ai_session
  source_ref: "Codex session, 2026-05-21"
  captured_at: 2026-05-21
  ai_process:
    - structure
    - rewrite
  confidence: medium
  review_needed: true
knowledge_status:
  claim_status: tentative
  related_notes:
    - /ai/agents/session-to-knowledge-capture/
  contradiction_review: none
---
```

## status の使い分け

- `seed`: 断片メモ。観察や仮説が中心
- `growing`: 複数の観察を整理している途中
- `evergreen`: しばらく参照に耐えると判断したページ

迷ったら `seed` か `growing` に寄せます。完成したふりをしないほうが、このリポジトリの方針に合います。

## 書き方の基準

- 断定しすぎない
- 「要検証」「と思われる」をためらわない
- コードブロック、Mermaid、リンクを使って構造を見せる
- 既存ページと関係があるなら本文中で相互リンクする
- 過去ノートと矛盾しそうな場合は、自動で直さず `contradiction_review: required` などでレビュー候補にする
- 古い仮説を更新するときは、削除ではなく update note、`supersedes`、`superseded_by`、関連リンクで関係を残す

## カテゴリの考え方

このサイトでは、ディレクトリ構成とサイドバー上のカテゴリを完全には一致させていません。
保管場所よりも、読者が何をしに来たかで辿れることを優先しています。

- `Start Here`: このサイトの前提、執筆フロー、お問い合わせ、アクセス解析
- `Publishing`: frontmatter、ライセンス、公開基準
- `Research & Papers`: 論文ごとの開発日誌
- `AI & Agents`: AIエージェントの設計と運用、ローカルLLM
- `Security & Incidents`: 脆弱性やインシデントの調査
- `Science & Systems`: 科学、数学、量子計算
- `web3 & Governance`: 分散プロトコル、報酬設計、決済標準
- `Philosophy & Thought`: 哲学と思想
- `Culture & History`: 歴史、文学、工芸、語学
- `Practical Guides`: ツールや暮らしの実践的な手引き

迷ったときは「読者が最初に知りたいことは何か」で決めます。
たとえば、書籍についてのページでも、使い方の手引きなら `Culture & History` ではなく `Practical Guides` に寄せる余地があります。

## 開発者向けメモ

- サイドバー構成は `astro.config.mjs` で管理する
- frontmatter の型は `src/content.config.ts` で管理する
- 公開トップは `src/content/docs/index.mdx`

## 更新メモ

- 2026-12-27: 題名を「Contributing Guide」から「執筆フロー」に変えました。当初は外部からの参加も想定した書き方でしたが、個人の実験記録としての性格が強くなったため、他の方には fork して活用してもらう形に改めました。あわせて、カテゴリの一覧とビルドのコマンドを現状に揃えました。

## 参考

- [Starlight documentation](https://starlight.astro.build/)
- [Astro documentation](https://docs.astro.build/)
- [The guide section of Diataxis](https://diataxis.fr/how-to-guides/)
