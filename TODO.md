# TODO

## v0.23.6 監査の実機未確認項目（2026-12-03 起票）

v0.23.6 追従（コミット `377db95`）で、実機で確かめられずソース根拠・「未確認」と書いた、または書かなかった項目。実機で確かめたら該当ページを直し、`status` と本文の注記を更新する。

- [ ] 受信トレイが VPS 接続ではナビに出ない理由（This device では出る。バックエンドの `inbox.list` 応答を確認）
  - `vault/11_実践レシピ/04_スケジュール自動化.md`、`vault/09_入門コース/03_最初のチャットを成功させる.md`
- [ ] 「Transfer to Hermes Cloud」の実行結果（Undo、ボットが停止状態で移ること）
  - `vault/03_設定/22_バックアップと移行.md`
- [ ] Webapp（Hermes Cloud 配信）で開いたときの表示差（ナビのラベル「バックアップ」、Transfer カード非表示）
  - `vault/03_設定/22_バックアップと移行.md`、`vault/06_リファレンス/01_全設定項目索引.md`
- [ ] ステータスバーのプロンプトキャッシュ表示「キャッシュ有効 · 残り時間」/「キャッシュ切れ」を撮影
  - `vault/03_設定/03_外観.md`（ステータスバー節）
- [ ] モデルピッカーの倍率チップ「N×」と基準行（Nous のウィンドウ制プランのみ）─ 未記載。確認できたら `vault/03_設定/01_モデル.md` に追記
- [ ] 承認カードの新種「フォルダーアクセスが必要です」「サイトへのアクセスが必要です」（サンドボックス有効時）─ 未記載。確認できたら `vault/03_設定/05_安全性.md` に追記

## Astro 7 へのメジャーアップデート（2026-10-15 起票）

- 現状: `astro@6.4.4` / `@astrojs/starlight@0.39.3`（Starlight 0.39 は `astro ^6.0.0` 限定）
- 移行先: Astro 7.4.0 + `@astrojs/starlight@0.42.6`（peer: `astro ^7.2.10`、`@astrojs/markdown-remark ^7.3.0`）
- 急ぎではない（dev 起動時の「New version available」通知のみ）

### 手順

- [ ] ブランチを切る
- [ ] `npx @astrojs/upgrade` で astro / starlight / @astrojs/check を更新
- [ ] Astro 7 と Starlight 0.40〜0.42 の移行ガイドを確認
- [ ] 影響箇所を確認
  - 上書きコンポーネント 5 つ（`PageTitle`、`Search` は標準の複製、`Hero`、`SiteTitle`、`Footer`）
  - Rust コンパイラによる HTML 厳格化、Markdown 処理系（Sätteri）の変更
  - `astro:config:setup` フックの preprocess、callout→Aside 変換
- [ ] `npm run quality` を通す
- [ ] ブラウザ確認（デスクトップ・モバイル・キーボード操作）
- [ ] main へマージ
