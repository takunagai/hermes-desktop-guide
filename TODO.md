# TODO

## v1.0.0 の残課題（2026-12-11 起票）

v1.0.0（実機コミット `2e0157dd`、確認日 2026-12-10）への全面書き直しで残した項目。実機で確かめたら該当ページを直し、`status` と本文の注記を更新する。

`status: needs-review` のページは 0 件（確認は `rg -l 'status: needs-review' vault`）。

### 未確認

- [ ] 新しいインターフェースの受信トレイの入口。レール・サイドバー・⌘K のどこにも見つからなかった（このコンピューターに接続した状態でも同じ）。通知から開く動きはソースだけの確認（`vault/17_ライブラリとルーティン/03_受信トレイとWebhook.md`）
- [ ] レールの `[` キーでの開閉。撮影では反応を確かめられなかった（送ったキーの配列の違いの可能性）。JIS 配列でのキーの位置を含めて再確認し、本文（`vault/12_はじめる/01_画面の見方.md` ほか）の「ソースで確認」の注記を直す
- [ ] 全設定項目索引の「Refill when low」「クレジットで続行」の既定。Nous アカウント側の値で、実機から確かめられていない（`vault/06_リファレンス/01_全設定項目索引.md`）
- [ ] 停止通知（「バックエンドが停止しました」「keeps crashing」）と `hermes desktop --build-only --force-build` の実機確認（`vault/05_トラブルシューティング/01_問題の切り分け.md`）

### 撮れていない画面

撮影済みの一覧は `src/assets/screenshots/manifest.md`。次の画面は未撮影で、本文に画像が無い（撮影手順は `/hermes-version-update` の Phase 2）。

- [ ] Web アクセスを開いた画面（確認用の画像に URL が写り、中身を確かめられなかった）
- [ ] エージェントのページの「実行と制限」
- [ ] 外観の「詳細」の中ほど（トレイに最小化・ウィンドウの透過）
- [ ] 初回起動
- [ ] Hermes Cloud のマシン一覧
- [ ] スキルの一覧（個人のスキルだけが写るため掲載していない）

### サイト側

- [ ] `public/images/hermes-desktop-settings-view.webp` はどこからも参照されていない。使うか `trash` する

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
