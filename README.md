<!--
ABOUTME: experimental-commons の全体像と開発フローを記述するメインガイド。
ABOUTME: セットアップ、執筆ルール、テスト、開発フローの基本を網羅する。
-->

# experimental-commons

[![Built with Starlight](https://astro.badg.es/v2/built-with-starlight/tiny.svg)](https://starlight.astro.build)

まだ本になっていない知識を、実験しながら公開する個人のデジタルガーデンです。
完成度より鮮度と誠実さを優先し、未整理の仮説や運用知見も「未完成であること」を明示して公開します。

## このリポジトリが扱うもの

- AIエージェント運用、設計、観察メモ
- デザイン、アート、文化、人文、計算にまたがる実験知
- あとで本や論考になるかもしれない断片

Astro + Starlight で構築し、GitHub Pages で 公開します。
ライセンスは [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) です。詳細は [`reference/license-cc-by-4-0.md`](src/content/docs/reference/license-cc-by-4-0.md) を参照してください。

## 運営について

[geeknees](https://github.com/geeknees) が編集する個人の実験記録です。
このリポジトリへの Pull Request を募る代わりに、fork して自分の実験記録や学習の場に育ててもらうことを想定しています。
誤りの指摘や感想は[お問い合わせフォーム](https://experimental.geeknees.com/contact/)からお寄せください。

## forkして使う

記事を書き足す、構成だけ借りて中身を入れ替えるなど、使い方は自由です。
CC BY 4.0 に従い、元のサイトへのリンク、ライセンス名、変更した旨を示してください。引用した第三者の素材や、同梱フォント（SIL OFL）には、それぞれのライセンスが適用されます。

公開する前に、このサイト固有の設定を自分のものに差し替えてください。

- 公開URL: `astro.config.mjs`、`public/robots.txt`、`src/components/Head.astro`、`tests/og-image.e2e.test.mjs`
- Google アナリティクス: `public/analytics.js` の測定IDとホスト名。使わない場合は測定IDを空にし、`src/content/docs/privacy.md` も実態に合わせる
- Search Console の確認タグ: `src/components/Head.astro` の `google-site-verification`
- お問い合わせフォーム: `src/content/docs/contact.md`。そのままだと、問い合わせが元のサイトに届きます
- 編集者名: `src/content/docs/index.mdx` と `src/content/docs/ai/agents/agent-authored-site.md`

## 現在のドキュメント構成

```text
README.md                               # リポジトリ向けの開発・運用ガイド
astro.config.mjs                        # Starlight のサイト設定とサイドバー
src/content.config.ts                   # docs frontmatter のスキーマ
src/content/docs/index.mdx              # 公開サイトのトップページ
src/content/docs/guides/contributing.md # 執筆・更新フロー
src/content/docs/reference/content-schema.md
                                        # frontmatter と公開ルールの参照
src/content/docs/reference/provenance-schema.md
                                        # provenance と claim status の参照
src/content/docs/reference/ai-agent-editorial-policy.md
                                        # AI支援編集の運用ポリシー
```

`src/content/docs/` 配下の `.md` / `.mdx` はそのまま公開ページになります。

## セットアップ

```bash
pnpm install
pnpm dev
pnpm test
```

ローカル確認は `http://localhost:4321/` を使います。

## テストの実行

- `pnpm test` — `node:test` の全テストを実行します。
- `pnpm test:unit` — コンポーネント補助関数、設定、ルート列挙などの小さな契約を検証します。
- `pnpm test:integration` — コンポーネント配線と全コンテンツの frontmatter 最低構造を検証します。
- `pnpm build` — Astro/Starlight のビルドと content schema を検証します。
- `pnpm test:e2e` — 公開アセットと、ビルド済み HTML に全コンテンツページが存在することを検証します。
- `pnpm check` — `astro check` による型チェックを実行します。
- 記事を追加してもテストコードの追加は不要です。汎用テストが新しいページを自動で検証対象に含めます。

```bash
pnpm test
pnpm check
pnpm build
```

## 執筆ルール

すべての公開コンテンツは、少なくとも次の frontmatter を持ちます。

```yaml
---
title: タイトル
description: 1〜2文の説明
date: 2026-03-28
status: seed
tags:
  - ai
  - agents
---
```

`status` の意味:

- `seed`: 断片的なメモ。仮説や観察が中心
- `growing`: 実験中の整理されたノート
- `evergreen`: ある程度安定した知見

本文では次を守ります。

- 不確かなことは不確かと書く
- 一次情報源へのリンクを付ける
- 実験途中であることを隠さない
- 余計に断定しない

## 開発フロー

AIエージェントが作業を行う際は、`AGENTS.md` の指示に従い、コミットメッセージに `Co-authored-by` を含めるなどのルールを守ります。

ドキュメント変更時の最低限の確認:

```bash
pnpm build
```

## どこを読めばよいか

- 執筆の進め方: `src/content/docs/guides/contributing.md`
- frontmatter の意味と公開基準: `src/content/docs/reference/content-schema.md`
- provenance と reweave の考え方: `src/content/docs/reference/provenance-schema.md`
- AI支援編集の方針: `src/content/docs/reference/ai-agent-editorial-policy.md`
- サイト構成の変更: `astro.config.mjs`
- エージェント向けのルール: `AGENTS.md`

## 参考リンク

- [Starlight documentation](https://starlight.astro.build/)
- [Astro documentation](https://docs.astro.build/)
- [Diataxis](https://diataxis.fr/)
