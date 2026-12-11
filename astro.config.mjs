// @ts-check
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { unified } from "@astrojs/markdown-remark";
import starlight from "@astrojs/starlight";
import { defineConfig } from "astro/config";
import { pluginFocusableCodeBlock } from "./scripts/expressive-code-focusable-pre.ts";
import rehypeScrollableTable from "./scripts/rehype-scrollable-table.ts";
import remarkFigureCaption from "./scripts/remark-figure-caption.ts";

const editorialAssets = fileURLToPath(new URL("./src/assets/editorial", import.meta.url));
// HERMES_SCREENSHOTS_DIR を指定すると、別の場所の画面写真を使う（HERMES_VAULT_DIR と組で、合流前の確認用）。
const screenshotAssets = process.env.HERMES_SCREENSHOTS_DIR
  ? path.resolve(process.env.HERMES_SCREENSHOTS_DIR)
  : fileURLToPath(new URL("./src/assets/screenshots", import.meta.url));

const isProduction = process.env.NODE_ENV === "production";
// Google Analytics (GA4) 測定ID。HTMLに露出する公開値のため直書きで問題ない。
const GA_MEASUREMENT_ID = "G-2CQLJNTXY0";
// OGP / Twitter カード画像の絶対URL（site と同一ドメイン配下の静的アセット）。
const OG_IMAGE_URL = "https://hermes.ai-deck.app/og-image.jpg";
// 欧文の表示用フォント（サイト名・数字）。全ページのヘッダーで使うので先読みする。
const DISPLAY_FONT_URL = "/fonts/sofia-sans-extra-condensed-latin-subset.woff2";
// ブラウザーの枠の色。ダークの地の色（src/styles/tokens.css の --hd-ink-900）に合わせる。
const THEME_COLOR = "#0a0d17";

// 本番ビルドのみ gtag を出力する。Starlightは View Transitions を使うため
// send_page_view: false にし、astro:page-load で手動 page_view を発火して
// SPA的なページ遷移も計測する。
// @type 注釈で tag をリテラル型に固定する（Starlight head 型と整合させ ts(2322) を防ぐ）。
/**
 * @type {Array<{ tag: "title" | "base" | "link" | "style" | "meta" | "script" | "noscript" | "template", attrs?: Record<string, string | boolean | undefined>, content?: string }>}
 */
const googleAnalyticsHead =
  isProduction && GA_MEASUREMENT_ID
    ? [
        {
          tag: "script",
          attrs: {
            src: `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`,
            async: true,
          },
        },
        {
          tag: "script",
          content: [
            "window.dataLayer = window.dataLayer || [];",
            "function gtag(){dataLayer.push(arguments);}",
            "gtag('js', new Date());",
            `gtag('config', '${GA_MEASUREMENT_ID}', { send_page_view: false });`,
            "document.addEventListener('astro:page-load', function () {",
            "  if (typeof gtag === 'function') {",
            "    gtag('event', 'page_view', {",
            "      page_path: location.pathname,",
            "      page_location: location.href,",
            "      page_title: document.title,",
            "    });",
            "  }",
            "});",
          ].join("\n"),
        },
      ]
    : [];

const preprocessIntegration = () => ({
  name: "preprocess-obsidian",
  hooks: {
    "astro:config:setup": () => {
      console.log("[preprocess-integration] Running preprocess script...");
      execFileSync("npx", ["tsx", "scripts/preprocess.ts"], { stdio: "inherit" });
    },
  },
});

/**
 * vault にある slug を集める（リダイレクトを出してよいかの判定に使う）。
 * frontmatter の slug 行だけを読む。
 * @returns {Set<string>}
 */
function collectVaultSlugs() {
  const vaultDir = path.resolve(process.env.HERMES_VAULT_DIR ?? "vault");
  /** @type {Set<string>} */
  const slugs = new Set();
  if (!fs.existsSync(vaultDir)) return slugs;
  for (const entry of fs.readdirSync(vaultDir, { recursive: true, withFileTypes: true })) {
    if (!entry.isFile() || !entry.name.endsWith(".md")) continue;
    const content = fs.readFileSync(path.join(entry.parentPath, entry.name), "utf-8");
    const match = content.match(/^slug:\s*['"]?([a-z0-9/-]+)['"]?\s*$/m);
    if (match) slugs.add(match[1]);
  }
  return slugs;
}

const legacyRedirects = {
  "/01_設定/01_モデル": "/settings/models/",
  "/01_設定/02_チャット": "/settings/chat/",
  "/01_設定/03_外観": "/settings/appearance/",
  "/01_設定/04_ワークスペース": "/settings/workspace/",
  "/01_設定/05_安全性": "/settings/security/",
  "/01_設定/06_メモリとコンテキスト": "/settings/memory-context/",
  "/01_設定/07_音声": "/settings/voice/",
  "/01_設定/08_詳細": "/settings/advanced/",
  "/01_設定/09_プロバイダー": "/settings/providers/",
  "/01_設定/10_ゲートウェイ": "/settings/gateway/",
  "/01_設定/11_ツールとキー": "/settings/tools-keys/",
  "/01_設定/12_MCP": "/settings/mcp/",
  "/01_設定/13_アーカイブ済みチャット": "/settings/archived-chats/",
  "/01_設定/14_情報": "/settings/about/",
  "/02_ガイド/01_推奨設定プリセット": "/guides/recommended-presets/",
  "/02_ガイド/02_保存・書き出し・読み込み・リセット": "/guides/settings-backup-restore/",
  "/02_ガイド/03_安全に設定するための確認事項": "/guides/safe-configuration/",
  "/03_リファレンス/01_全設定項目索引": "/reference/settings-index/",
  "/03_リファレンス/02_バージョンと調査根拠": "/reference/version-evidence/",
  "/03_リファレンス/03_公式リンク集": "/reference/official-links/",
  // Wave 3: getting-started・basics を /learn/* に統合したリダイレクト
  "/getting-started/overview": "/learn/world/",
  "/getting-started/installation": "/learn/install/",
  "/getting-started/first-setup": "/learn/install/",
  "/basics/first-chat": "/learn/first-chat/",
  "/basics/workspace-files": "/learn/workspace/",
};

// v1.0.0 対応で廃止したページ（旧ダッシュボード）。新しいページへ送る。
// 旧ページが vault に残っている間は同じ URL がぶつかるので、
// 「旧ページが無く、送り先がある」ときだけリダイレクトを出す。
const retiredPageRedirects = {
  "dashboard/profiles": "agents/overview",
  "dashboard/skills-hub": "market/overview",
  "dashboard/artifacts": "library/overview",
  "dashboard/bots": "chat/group-chats",
};

/**
 * 検索（Pagefind）の画面の文言を日本語にする Starlight プラグイン。
 * Starlight 標準の日本語訳には pagefind.* のキーが無く、結果の件数などが英語のまま出るため補う。
 * src/content/i18n/ は preprocess の生成物の隣にあるので使わず、i18n:setup の injectTranslations で渡す。
 * 文言の置き換え記号（[COUNT] など）は Pagefind の仕様どおり。
 * @type {import("@astrojs/starlight/types").StarlightPlugin}
 */
const searchTranslationsJa = {
  name: "hermes-search-translations-ja",
  hooks: {
    "i18n:setup": ({ injectTranslations }) => {
      injectTranslations({
        ja: {
          "pagefind.clear_search": "クリア",
          "pagefind.load_more": "さらに表示",
          "pagefind.search_label": "このサイトを検索",
          "pagefind.filters_label": "絞り込み",
          "pagefind.zero_results": "「[SEARCH_TERM]」に一致する結果はありません",
          "pagefind.many_results": "「[SEARCH_TERM]」の検索結果: [COUNT] 件",
          "pagefind.one_result": "「[SEARCH_TERM]」の検索結果: [COUNT] 件",
          "pagefind.alt_search":
            "「[SEARCH_TERM]」に一致する結果はありません。代わりに「[DIFFERENT_TERM]」の結果を表示しています",
          "pagefind.search_suggestion":
            "「[SEARCH_TERM]」に一致する結果はありません。次の検索を試してください:",
          "pagefind.searching": "「[SEARCH_TERM]」を検索中...",
        },
      });
    },
    "config:setup": () => {},
  },
};

const vaultSlugs = collectVaultSlugs();
const activeRetiredRedirects = Object.fromEntries(
  Object.entries(retiredPageRedirects)
    .filter(
      ([retiredSlug, targetSlug]) => !vaultSlugs.has(retiredSlug) && vaultSlugs.has(targetSlug),
    )
    .map(([retiredSlug, targetSlug]) => [`/${retiredSlug}`, `/${targetSlug}/`]),
);

export default defineConfig({
  site: "https://hermes.ai-deck.app",
  image: {
    layout: "constrained",
    responsiveStyles: true,
    service: {
      entrypoint: "astro/assets/services/sharp",
      config: {
        webp: {
          effort: 6,
          quality: 78,
        },
      },
    },
  },
  markdown: {
    processor: unified({
      remarkPlugins: [remarkFigureCaption],
      // 横にあふれる表を、キーボードでスクロールできる入れ物で包む。
      rehypePlugins: [rehypeScrollableTable],
    }),
  },
  integrations: [
    preprocessIntegration(),
    starlight({
      title: "Hermes Desktop ガイド",
      description:
        "Hermes Desktop の画面ごとの使い方、全設定項目、入門コース、トラブル解決を日本語でまとめた非公式ガイド。",
      favicon: "/favicon.svg",
      locales: {
        root: {
          label: "日本語",
          lang: "ja",
        },
      },
      // ヘッダーのソーシャルリンクはこのガイド自身のリポジトリを指す。
      // 公式リポジトリ（NousResearch/hermes-agent）への導線はリファレンス「公式リンク集」とフッターで確保する。
      social: [
        {
          icon: "github",
          label: "このガイドのGitHubリポジトリ",
          href: "https://github.com/takunagai/hermes-desktop-guide",
        },
      ],
      // 役割で分けた 3 枚: トークン / サイトの枠 / 本文。部品固有の装飾は各コンポーネントの <style> にある。
      plugins: [searchTranslationsJa],
      // 横にスクロールするコードブロックを、キーボードで読めるようにする（書き出し時に tabindex を付ける）。
      expressiveCode: { plugins: [pluginFocusableCodeBlock()] },
      customCss: ["./src/styles/tokens.css", "./src/styles/chrome.css", "./src/styles/prose.css"],
      components: {
        Header: "./src/components/Header.astro",
        SiteTitle: "./src/components/SiteTitle.astro",
        Sidebar: "./src/components/Sidebar.astro",
        PageTitle: "./src/components/PageTitle.astro",
        MarkdownContent: "./src/components/MarkdownContent.astro",
        Footer: "./src/components/Footer.astro",
        Search: "./src/components/Search.astro",
      },
      // サイドバーと前後のページ送りは、src/data/navigation.ts から作る（src/routeData.ts）。
      // ここに sidebar を書かない。
      routeMiddleware: "./src/routeData.ts",
      tableOfContents: {
        minHeadingLevel: 2,
        maxHeadingLevel: 3,
      },
      pagination: true,
      pagefind: true,
      credits: false,
      disable404Route: true,
      head: [
        {
          tag: "meta",
          attrs: {
            name: "theme-color",
            content: THEME_COLOR,
          },
        },
        {
          tag: "link",
          attrs: {
            rel: "preload",
            href: DISPLAY_FONT_URL,
            as: "font",
            type: "font/woff2",
            crossorigin: true,
          },
        },
        // OGP / Twitter カード画像（Starlight は og:image を出さないため補う）。
        {
          tag: "meta",
          attrs: { property: "og:image", content: OG_IMAGE_URL },
        },
        {
          tag: "meta",
          attrs: { property: "og:image:width", content: "1200" },
        },
        {
          tag: "meta",
          attrs: { property: "og:image:height", content: "630" },
        },
        {
          tag: "meta",
          attrs: {
            property: "og:image:alt",
            content:
              "黒地に青いリボンが舞う中、ヘッドホンを着けた少女が手を差し伸べるインク画と「Hermes Desktop ガイド」の題字",
          },
        },
        {
          tag: "meta",
          attrs: { name: "twitter:image", content: OG_IMAGE_URL },
        },
        ...googleAnalyticsHead,
      ],
    }),
  ],
  redirects: { ...legacyRedirects, ...activeRetiredRedirects },
  vite: {
    resolve: {
      alias: {
        "@editorial": editorialAssets,
        "@screenshots": screenshotAssets,
      },
    },
  },
});
