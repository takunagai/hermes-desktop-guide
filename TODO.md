# TODO

## v1.0.0 の残課題（2026-12-11 起票）

v1.0.0（実機コミット `2e0157dd`、確認日 2026-12-10）への全面書き直しで残した項目。実機で確かめたら該当ページを直し、`status` と本文の注記を更新する。

### `status: needs-review` のページ（4 ページ）

一覧は `rg -l 'status: needs-review' vault` で出る。

- [ ] MCP サーバーがフォーム入力を求めたときの画面（`vault/03_設定/12_MCP.md`）
- [ ] 新しいインターフェースで受信トレイと Webhook の画面を開く入口（`vault/17_ライブラリとルーティン/03_受信トレイとWebhook.md`）
- [ ] 停止通知（「バックエンドが停止しました」「keeps crashing」）と `hermes desktop --build-only --force-build` の実機確認（`vault/05_トラブルシューティング/01_問題の切り分け.md`）
- [ ] 「未確認」と書いた欄 約 20 の確認（`vault/06_リファレンス/01_全設定項目索引.md`。`rg -n '未確認' vault/06_リファレンス/01_全設定項目索引.md` で出る）。確認できた項目から埋め、全て埋まったら `status` を `verified` にする

### 撮れていない画面

撮影済みの一覧は `src/assets/screenshots/manifest.md`。次の画面は未撮影で、本文に画像が無い（撮影手順は `/hermes-version-update` の Phase 2）。

- [ ] プラグインの設定
- [ ] エージェントのページの 名前と色、会話スタイル、音声、メモリ、AI プロバイダーとキー、スキル、プラグイン、ウェブサイトのログイン、ワークスペース、実行と制限
- [ ] ルーティンの詳細
- [ ] 受信トレイ
- [ ] Webhook
- [ ] 初回起動
- [ ] Hermes Cloud のマシン一覧
- [ ] Web アクセス
- [ ] ローカルモデル

### 図の描き直し

- [ ] `public/diagrams/` の `architecture.svg`、`layers.svg`、`session-flow.svg`、`session-lifecycle.svg` は旧語（プロファイル、セッション、ゲートウェイなど）を含むため、本文から外した。参照が 0 件であることは `rg 'diagrams/' vault src` で確認済み（残っている参照は `mcp.svg` と `skills-tools.svg` のみ）。必要な図を新しい用語で描き直して本文に戻すか、不要なら `trash` する。描くときは実装の事実どおりにする

### サイト側

- [ ] 検索結果の件数表示が英語のまま
- [ ] 幅 50〜66rem で、ヘッダーのセクションのタブが出ない（`src/components/Header.astro` が 66rem 以上でだけ `.hd-header-tabs` を表示する。この幅ではサイドバー上部の切り替えだけが使える）
- [ ] 入門コースのコードブロックが axe の scrollable-region-focusable に該当する
- [ ] `public/images/hermes-desktop-settings-view.webp` はどこからも参照されていない。使うか `trash` する
- [ ] レールの `[` キーでの開閉が、撮影時に反応しなかった。本文（`vault/12_はじめる/01_画面の見方.md`）は「`[` キーで折りたたむ・広げる」と書いているので、実機で再確認して本文か撮影手順を直す

## Astro 7 へのメジャーアップデート（2026-10-15 起票）

- 現状: `astro@6.4.4` / `@astrojs/starlight@0.39.3`（Starlight 0.39 は `astro ^6.0.0` 限定）
- 移行先: Astro 7.4.0 + `@astrojs/starlight@0.42.6`（peer: `astro ^7.2.10`、`@astrojs/markdown-remark ^7.3.0`）
- 急ぎではない（dev 起動時の「New version available」通知のみ）

### 手順

- [ ] ブランチを切る
- [ ] `npx @astrojs/upgrade` で astro / starlight / @astrojs/check を更新
- [ ] Astro 7 と Starlight 0.40〜0.42 の移行ガイドを確認
- [ ] 影響箇所を確認
  - 上書きコンポーネント 7 つ（`astro.config.mjs` の `components`。`Search` は標準の複製）と、`routeMiddleware`（`src/routeData.ts`）によるサイドバー・ページ送りの差し替え
  - Rust コンパイラによる HTML 厳格化、Markdown 処理系（Sätteri）の変更
  - `astro:config:setup` フックの preprocess、callout→Aside 変換
- [ ] `npm run quality` を通す
- [ ] ブラウザ確認（デスクトップ・モバイル・キーボード操作）
- [ ] main へマージ
