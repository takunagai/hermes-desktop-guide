# Hermes Desktop ガイド

<p align="center">
  <a href="https://hermes.ai-deck.app">
    <img src="./public/og-image.jpg" alt="Hermes Desktop ガイド" width="720">
  </a>
</p>

公開サイト: **https://hermes.ai-deck.app**

[Hermes Desktop](https://github.com/NousResearch/hermes-agent)（v1.0.0 の新しいインターフェース）の導入、画面ごとの使い方、設定、安全な運用、問題解決を日本語でまとめた非公式ドキュメントサイト。Obsidian Vaultを正本に、Astro Starlightで静的サイト化する。全76ページ。

## 特徴

- アプリの左のレール（チャット / エージェント / 接続 / Hermes Market / ライブラリ / ルーティン / 設定）と同じ並びの画面別ガイド
- 全設定項目索引（エージェント設定16セクションと全体の設定14画面）
- Pagefindによる本文・見出し・タグの全文検索
- モバイル対応のサイドバー、目次、ダークモード
- Starlight標準の検索・目次・ページ送りを土台に、ヘッダー・サイドバー・トップを作り直した独自の見た目
- frontmatter `slug`によるフォルダ構成と独立した恒久URL
- Obsidian WikiLinkとコールアウトの自動変換
- frontmatter必須項目・slug形式・basename/slug重複・未解決WikiLinkをビルド前に検出
- 「アプリでの場所」「実機・内容確認日」「対応バージョン／コミット」の表示

## 技術スタック

- Astro 6
- Astro Starlight
- Pagefind
- TypeScript
- Biome
- Cloudflare Workers（Static Assets / Workers Builds）

本番サイトは`https://hermes.ai-deck.app`で公開中。`main`へpushするとWorkers Builds（GitHub連携）が自動でビルド・デプロイする。

## 必要要件

- Node.js >= 22.12.0

## セットアップ

```bash
npm install
```

記事の正本はリポジトリ内の`vault/`にある。ObsidianでこのフォルダをVaultとして開けば、サイトと同じリポジトリでコンテンツを編集できる。

## コマンド

| コマンド | 内容 |
|---|---|
| `npm run dev` | 開発サーバーを起動 |
| `npm run build` | 本番ビルドとPagefindインデックス生成 |
| `npm run preview` | ビルド結果をローカルプレビュー |
| `npm run preprocess` | Vaultを検証して`src/content/docs/`・`src/content/tutorials/`へ変換 |
| `npm run validate:content` | コンテンツ変換と前処理テスト |
| `npm run lint` | Biomeチェック |
| `npm run format` | Biomeで整形 |
| `npm run check` | Astro型チェック |
| `npm test` | 前処理・ナビゲーション・画像キャプションの自動テスト |
| `npm run check:links` | ビルド済み内部リンク・アンカーを検査 |
| `npm run quality` | Lint、型、テスト、ビルド、リンク検査を一括実行 |
| `npm run deploy` | ビルドしてCloudflare Workersへ手動デプロイ |
| `npm run cf:preview` | ビルドして`wrangler dev`でローカル確認 |

## コンテンツパイプライン

```text
vault/                      Obsidian Vault、コンテンツの正本
    ↓ npm run preprocess
scripts/preprocess.ts       frontmatter・slug・WikiLink・コールアウトを検証変換
    ↓
src/content/docs/           生成物、gitignore対象。Starlightが直接ルーティング
src/content/tutorials/      生成物。09_入門コース・10_概念解説・11_実践レシピの出力先で、
                            src/pages/learn|concepts|recipes/[...slug].astro が描画する
    ↓
Astro Starlight             ルーティング、目次、検索、SEO
src/data/navigation.ts      サイドバー、ヘッダーのタブ、入口ページ、ページ送りの定義
    ↓
dist/                       静的サイトとPagefindインデックス
```

どちらの出力先も毎回全削除して再生成するため、直接編集しない。トップページ（`src/pages/index.astro`）は`vault/`のノートではなく、`src/data/home.ts`と`src/data/navigation.ts`から作る。

`HERMES_VAULT_DIR`で別の場所のVaultを、`HERMES_SCREENSHOTS_DIR`で別の場所の画面写真を指せる（合流前の確認用）。

## Vault構成

```text
02_基本操作/
03_設定/
04_ガイド/
05_トラブルシューティング/
06_リファレンス/
08_連携/
09_入門コース/
10_概念解説/
11_実践レシピ/
12_はじめる/
13_チャット/
14_エージェント/
15_接続/
16_Hermes Market/
17_ライブラリとルーティン/
```

フォルダとファイルの数字はObsidian内の整理用で、サイト上の並びとは対応しない。サイト上の並びは`src/data/navigation.ts`が決める。公開URLはfrontmatter `slug`から生成する。

```text
03_設定/12_MCP.md → /settings/mcp/
04_ガイド/01_推奨設定プリセット.md → /guides/recommended-presets/
09_入門コース/01_Hermes Desktopの世界.md → /learn/world/
```

## frontmatter

```yaml
---
title: 外観
description: 色・明るさ・文字サイズ・背景アートワークから、テーマ、フォント、ウィンドウの透過、ペットまで、Hermes Desktop の見た目を整える設定です。
slug: settings/appearance
sidebar:
  order: 3
app_path: ["設定", "外観"]
tags: [hermes, settings, appearance]
audience: [Hermes Desktop利用者]
status: verified
hermes_version: 1.0.0
hermes_commit: '2e0157dd'
verified: '2026-12-10'
---
```

- `title`、`description`、`slug`は必須
- `slug`はASCII小文字、数字、ハイフン、`/`だけを使う
- `app_path`はアプリでの場所（画面を解説するページだけ）。ページの題字の下にパンくずとして出る
- `sidebar.order`は、`src/data/navigation.ts`の`auto`で集めるグループ（概念解説・実践レシピ・ガイドなど）の並び順にだけ使う。ほかのページの並びは`navigation.ts`が決める。ファイル名の数字接頭辞とも独立している
- `hermes_commit`は引用符付きの8桁で書く。引用符なしや7桁だとYAMLが数値・指数表記として解釈しうる
- `draft: true`のページは本番ビルドから除外される
- `status`は`verified`または`needs-review`
- 内容のない準備中ページは公開しない

## 画像

画像は`src/assets/`に置き、viteエイリアス経由で参照する。Astroが最適化してWebPで配信する。

```md
![](@editorial/editorial-05-girl-subagents.webp)
![設定 > 外観 の画面](@screenshots/settings-appearance.webp)
```

`@editorial`は`src/assets/editorial/`（挿絵）、`@screenshots`は`src/assets/screenshots/`（実機スクリーンショット。`HERMES_SCREENSHOTS_DIR`で差し替え可）を指す。画面写真のaltはキャプションとして本文に表示される。スクリーンショットの一覧と撮影条件は`src/assets/screenshots/manifest.md`にまとめている。

## バージョン追従

Hermes Desktopの新バージョンへの追従は`.claude/skills/hermes-version-update/`の手順を正本とし、`scripts/hermes-audit/`のスクリプト群（差分抽出、frontmatterの一括更新、画像参照とピンの整合チェック、実機スクリーンショットの撮影・加工）で行う。

## WikiLink

パス付きWikiLinkを基本とする。

```md
[[03_設定/12_MCP|MCP]]
[[03_設定/08_詳細#ターミナルのバックエンド|ターミナルのバックエンド]]
```

basenameだけのリンクはVault全体でファイル名が一意な場合のみ解決できる。basename重複、slug重複、未解決リンクは前処理を失敗させる。

## コールアウト

Obsidian記法をStarlight Asideへ変換する。

```md
> [!warning] 注意
> 実行内容を確認してください。
```

対応type:

- `note` / `info` / `important`
- `warning` / `caution`
- `danger` / `error`
- `tip`

## URLとSEO

旧番号付きURLと、v1.0.0対応で廃止した旧ダッシュボードの4ページ（`/dashboard/*`）は`astro.config.mjs`で新しいURLへリダイレクトする。本番ドメイン`https://hermes.ai-deck.app`を`site`に設定済みで、canonical、OGP絶対URL、sitemap（`/sitemap-index.xml`）が有効。`public/robots.txt`がsitemapを参照する。

## デプロイ

Cloudflare Workers（Static Assets）にWorkers Builds（GitHub連携）でデプロイする。`main`へpushすると本番デプロイ、非本番ブランチは`npx wrangler versions upload`でプレビューが作られる。公開URLはカスタムドメイン`https://hermes.ai-deck.app`。ローカルから手動デプロイする場合は`npm run deploy`（`astro build && wrangler deploy`）。

## 貢献

誤りの指摘・修正を歓迎する。

- 気軽な報告: [Issue](https://github.com/takunagai/hermes-desktop-guide/issues) または X（[@nagataku_ai](https://x.com/nagataku_ai)）
- 直接修正: Pull Request。**編集対象は`vault/`配下のみ**（`src/content/docs/`は自動生成の中間生成物のため編集しない）
- 設定値・既定値の変更報告には、確認したアプリのバージョン（設定 > 情報）を添えてもらえると検証が速い
- PR前に`npm run quality`を実行すると、リンク切れやfrontmatter不備を事前に検出できる

## ライセンス

このリポジトリは内容の種類ごとに異なる扱いを併用する。適用範囲と除外の正本は[LICENSING.md](./LICENSING.md)。

- **技術ドキュメント**（`vault/`配下の解説本文と図版）: [CC BY 4.0](./LICENSE)（クリエイティブ・コモンズ 表示 4.0 国際）
- **ソースコード**（`scripts/`、`src/`、設定ファイル）: [MIT License](./LICENSE-CODE)
- **著者・ブランド・集客に関する素材**（著者/サービス紹介、ロゴ・サイト名等のブランド要素、広告・アフィリエイト関連の記述）: 権利留保（All Rights Reserved。CC BY 4.0 の対象外）

「権利留保」は3つ目のライセンスではなく、ライセンスを付与しない既定の状態を指す。詳細は[LICENSING.md](./LICENSING.md)を参照。

© 2026 Taku Nagai（ながたく）

Hermes Desktopは[Nous Research](https://github.com/NousResearch/hermes-agent)の製品であり、本リポジトリはコミュニティによる非公式の日本語ガイドである。最新かつ正確な情報は公式ドキュメントを参照すること。
