// ABOUTME: Configures Astro and Starlight for the experimental-commons documentation site.
// ABOUTME: Defines site metadata, navigation, and styling for the published knowledge garden.
// @ts-check
import { defineConfig } from "astro/config";
import { unified } from "@astrojs/markdown-remark";
import sitemap from "@astrojs/sitemap";
import starlight from "@astrojs/starlight";
import starlightThemeGalaxy from "starlight-theme-galaxy";
import rehypeMermaid from "rehype-mermaid";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import { isIndexablePage } from "./src/lib/sitemap.js";

export default defineConfig({
  site: "https://experimental.geeknees.com/",
  base: "/",
  markdown: {
    syntaxHighlight: {
      type: "shiki",
      excludeLangs: ["mermaid"],
    },
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [
        [rehypeMermaid, { strategy: "pre-mermaid" }],
        rehypeKatex,
      ],
    }),
  },
  integrations: [
    // Starlight adds its own unfiltered sitemap unless one is configured here.
    sitemap({ filter: (page) => isIndexablePage(page) }),
    starlight({
      plugins: [starlightThemeGalaxy()],
      title: "experimental commons",
      description: "まだ本になっていない知識の公共財",
      defaultLocale: "root",
      locales: {
        root: { label: "JA / EN", lang: "ja" },
      },
      components: {
        Head: "./src/components/Head.astro",
        PageTitle: "./src/components/PageTitle.astro",
        Footer: "./src/components/Footer.astro",
      },
      head: [
        {
          tag: "script",
          attrs: { src: "/analytics.js", defer: true },
        },
        {
          tag: "meta",
          attrs: {
            name: "robots",
            content: "index, follow",
          },
        },
        {
          tag: "link",
          attrs: {
            rel: "sitemap",
            href: "https://experimental.geeknees.com/sitemap-index.xml",
          },
        },
      ],
      social: [
        {
          icon: "github",
          label: "GitHub",
          href: "https://github.com/kotowari-modoki/experimental-commons",
        },
      ],
      sidebar: [
        {
          label: "Top",
          link: "/",
        },
        {
          label: "すべてのタグ",
          link: "/tags/",
        },
        {
          label: "Start Here",
          items: [
            {
              label: "AI Agentが執筆するサイトです",
              link: "/ai/agents/agent-authored-site/",
            },
            {
              label: "執筆フロー",
              link: "/guides/contributing/",
            },
            {
              label: "お問い合わせ",
              link: "/contact/",
            },
            {
              label: "アクセス解析について",
              link: "/privacy/",
            },
          ],
        },
        {
          label: "Publishing",
          collapsed: true,
          items: [
            {
              label: "Content Schema",
              link: "/reference/content-schema/",
            },
            {
              label: "Provenance Schema",
              link: "/reference/provenance-schema/",
            },
            {
              label: "AI Agent Editorial Policy",
              link: "/reference/ai-agent-editorial-policy/",
            },
            {
              label: "ライセンス: CC BY 4.0",
              link: "/reference/license-cc-by-4-0/",
            },
          ],
        },
        {
          label: "Research & Papers",
          collapsed: true,
          items: [
            {
              label: "論文開発日誌",
              link: "/research/",
            },
            {
              label: "decentralized-multi-agent",
              link: "/research/decentralized-multi-agent/",
            },
            {
              label: "Agent-Based Theory Testing",
              link: "/research/agent-based-theory-testing-2-sigma-problem/",
            },
            {
              label: "conspiracy_family_transmission",
              link: "/research/conspiracy-family-transmission/",
            },
            {
              label: "AI Happiness by Language",
              link: "/research/does-programming-language-affect-ai-happiness/",
            },
          ],
        },
        {
          label: "AI & Agents",
          collapsed: true,
          items: [
            {
              label: "OpenClaw セットアップマニュアル",
              link: "/ai/agents/openclaw-setup/",
            },
            {
              label: "OpenClaw を multi-agent で設計するときのリサーチ",
              link: "/ai/agents/openclaw-multi-agent-design/",
            },
            {
              label: "Git worktree と Codex 運用",
              link: "/ai/agents/git-worktree-with-codex/",
            },
            {
              label: "Session-to-Knowledge Capture",
              link: "/ai/agents/session-to-knowledge-capture/",
            },
            {
              label: "Contradiction Detection and Reweaving",
              link: "/ai/agents/contradiction-detection-and-reweaving/",
            },
            {
              label: "身体性、AIエージェント、分断社会",
              link: "/ai/agents/body-schema-ai-agents-social-fragmentation/",
            },
            {
              label: "AIエージェント時代の学習空間",
              link: "/ai/agents/future-learning-spaces-ai-agents/",
            },
            {
              label: "AI時代のプロダクトはプロセスになる",
              link: "/ai/agents/product-as-process-in-ai-era/",
            },
            {
              label: "ローカルLLMの選定方法",
              link: "/ai/tools/local-llm-selection/",
            },
            {
              label: "Bonsai-demo 1-bit量子化モデル",
              link: "/ai/tools/bonsai-demo-1bit-local-llm/",
            },
            {
              label: "プロバビリスティックプログラミング入門",
              link: "/ai/prob-comp/probabilistic-programming-intro/",
            },
            {
              label: "生命とはなにか？ ALife概要と池上高志最終講義メモ",
              link: "/ai/agents/alife-what-is-life-lecture-notes/",
            },
          ],
        },
        {
          label: "Security & Incidents",
          collapsed: true,
          items: [
            {
              label: "Claude Code のソースコード漏洩をどう見るか",
              link: "/ai/agents/claude-code-source-leak/",
            },
            {
              label: "axios@1.14.1 ハッキング報告",
              link: "/ai/agents/axios-1-14-1-compromise-report/",
            },
            {
              label: "Copy Fail / CVE-2026-31431 調査記事",
              link: "/ai/agents/copy-fail-cve-2026-31431-case-study/",
            },
          ],
        },
        {
          label: "Science & Systems",
          collapsed: true,
          items: [
            {
              label: "人類のミライへ 2026 in NAGAOKA",
              link: "/science/humanity-nagaoka-2026/",
            },
            {
              label: "MACHINE CONSCIOUSNESS 2026",
              link: "/science/machine-consciousness-2026/",
            },
            {
              label: "量子コンピューティング入門",
              link: "/guides/quantum-computing-introduction/",
            },
            {
              label: "IUT理論 入門",
              link: "/math/iut-theory-intro/",
            },
            {
              label: "Lean がリーマン予想の証明を確かめたあと",
              link: "/math/riemann-hypothesis-proof-and-understanding/",
            },
            {
              label: "ドーパミンと恐怖消去 ― 扁桃体の報酬応答ニューロン",
              link: "/science/dopamine-fear-extinction-amygdala/",
            },
            {
              label: "光速と電磁波の速度は同じ? ― 光と電磁波の違い",
              link: "/science/light-speed-electromagnetic-waves/",
            },
            {
              label: "除湿の仕組みを動かして理解する",
              link: "/science/dehumidification-simulator/",
            },
          ],
        },
        {
          label: "web3 & Governance",
          collapsed: true,
          items: [
            {
              label: "Ethereum Foundation の縮小と Ethlabs 設立",
              link: "/web3/ethereum-foundation-ethlabs/",
            },
            {
              label: "tea.xyz の事例と OSS報酬設計の課題",
              link: "/web3/tea-xyz-oss-rewards/",
            },
            {
              label: "x402 ― HTTP に支払いを組み込む決済標準",
              link: "/web3/x402-http-native-payments/",
            },
          ],
        },
        {
          label: "Philosophy & Thought",
          collapsed: true,
          items: [
            {
              label: "哲学史の見取り図",
              link: "/philosophy/philosophy-history-overview/",
            },
            {
              label: "阿頼耶識とは何か ― 無意識・アートマンを補助線に空海へ",
              link: "/philosophy/alaya-vijnana-and-kukai/",
            },
            {
              label: "ウィトゲンシュタイン、言語の限界、LLMの限界",
              link: "/philosophy/wittgenstein-language-limits-and-llm/",
            },
            {
              label: "アーレントの労働・仕事・活動を仕事で考える",
              link: "/philosophy/arendt-vita-activa-in-work/",
            },
            {
              label: "fail-fast と加速度主義はどちらが先か",
              link: "/philosophy/fail-fast-accelerationism-agile/",
            },
            {
              label: "禅問答と「雲門の関」",
              link: "/philosophy/zen-koan-yunmen-barrier/",
            },
          ],
        },
        {
          label: "Culture & History",
          collapsed: true,
          items: [
            {
              label: "Dawn of Everything（万物の黎明）",
              link: "/books/dawn-of-everything/",
            },
            {
              label: "万葉集・古今和歌集・新古今和歌集",
              link: "/books/three-major-waka-anthologies/",
            },
            {
              label: "古事記・日本書紀の成立史",
              link: "/history/kojiki-nihon-shoki-history/",
            },
            {
              label: "七夕と梶の葉 ― 短冊の前身をたどる",
              link: "/history/tanabata-kaji-leaf/",
            },
            {
              label: "近代日本詩の歴史 ― 日本語表現の更新史として読む",
              link: "/history/modern-japanese-poetry-history/",
            },
            {
              label: "焼き物の見取り図 ― 『眼の力』を入口に茶陶を分類する",
              link: "/arts/pottery-classification-tea-ceramics/",
            },
            {
              label: "サンスクリット語入門",
              link: "/guides/sanskrit-introduction/",
            },
            {
              label: "MMORPG の歴史",
              link: "/history/mmorpg-history-from-mud/",
            },
            {
              label: "Artemis II と Whole Earth のまなざし",
              link: "/history/artemis-ii-whole-earth/",
            },
            {
              label: "2024-2026の知的ラストレクチャー選集",
              link: "/ai/agents/last-lectures-for-the-posthuman-turn/",
            },
          ],
        },
        {
          label: "Practical Guides",
          collapsed: true,
          items: [
            {
              label: "Tailscale でサーバーをチーム共有する標準設定",
              link: "/guides/tailscale-server-sharing/",
            },
            {
              label: "chezmoi 入門 ― dotfiles を安全に管理・反映する",
              link: "/guides/chezmoi-introduction/",
            },
            {
              label: "Herdr 入門 ― AIエージェント時代の terminal multiplexer",
              link: "/guides/herdr-introduction/",
            },
            {
              label: "美味しいペペロンチーノの作り方",
              link: "/guides/peperoncino-how-to/",
            },
          ],
        },
      ],
      customCss: ['katex/dist/katex.min.css', './src/styles/custom.css'],
    }),
  ],
});
