---
title: iMessage
description: iMessage から Hermes のエージェントと話す 2 つの方法、Photon と BlueBubbles の準備、設定シートの項目、許可ユーザーの設定をまとめます。
slug: channels/imessage
sidebar:
  order: 2
app_path: ["接続", "メッセージング"]
tags:
  - hermes
  - channels
  - imessage
audience:
  - Hermes Desktop利用者
platforms:
  - macOS
status: verified
hermes_version: 1.0.0
hermes_commit: '2e0157dd'
verified: '2026-12-10'
---

iPhone や Mac の「メッセージ」アプリから、Hermes のエージェントに話しかけられます。方法は 2 つあります。中継のサーバーを自分で用意せずに始めるなら **Photon**、すでに BlueBubbles サーバーを動かしているなら **BlueBubbles** を使います。

どちらも、レールの **接続** › **メッセージング** の一覧に並んでいます（「iMessage via Photon」と「BlueBubbles (iMessage)」）。開き方と共通の流れは[[08_連携/01_連携の全体像|メッセージング連携の全体像]]を参照してください。設定シートの項目は日本語 UI でも英語のまま表示されます。

> [!note] 確認状況
> 設定項目と既定値、コマンドはソースで確認しています。実際に iMessage でやり取りできるかは、外部のサービス（Photon Spectrum、BlueBubbles サーバー）に左右されるため、実機では試していません。

## どちらを使うか

| | Photon | BlueBubbles |
|---|---|---|
| 向いている人 | これから iMessage 連携を始める人 | すでに BlueBubbles サーバーを動かしている人 |
| 準備 | ターミナルで `hermes photon setup` を 1 回実行 | macOS で BlueBubbles サーバーを動かし、API を公開 |
| 中継 | Photon のサービス（Spectrum）を経由 | 自分の Mac の BlueBubbles サーバー |

## Photon

Photon は、iMessage を Hermes につなぐ外部のサービス（Spectrum）です。準備はターミナルのコマンドで行い、設定シートでは動き方を調整します。

### 準備

1. Hermes が動いているマシンのターミナルで、次を実行します。

   ```bash
   hermes photon setup
   ```

   デバイスコードでの認証、プロジェクトの作成、電話番号の登録、補助プログラム（Node のサイドカー）の導入が、順に進みます。プロジェクト ID とシークレットは自動で発行され、マシンの `~/.hermes/.env` に保存されます。認証はこのコマンドの中で済むので、別のログインのコマンドはありません。

2. 状態を確かめるときは次を実行します。

   ```bash
   hermes photon status
   ```

   認証、プロジェクト、サイドカーの準備ができているかが表示されます。サイドカーだけを入れ直すときは `hermes photon install-sidecar` を使います。

3. **接続** › **メッセージング** で「iMessage via Photon」を選び、許可ユーザーに自分の電話番号を入れて保存し、スイッチをオンにします。

設定シートの **必須** には「Photon Spectrum project id」と「Photon project secret」が並びますが、手で入れる必要はありません。`hermes photon setup` を実行すると埋まった状態になります。

### 設定項目

| 項目（画面の表記） | できること | 既定 |
|---|---|---|
| Allowed users (comma-separated) | 話しかけてよい電話番号（E.164 形式、カンマ区切り） | 空欄 |
| Allow all users? (true/false) | 許可リストを使わない。開発用 | 未設定 |
| Photon Spectrum project id / Photon project secret | `hermes photon setup` が設定するプロジェクトの ID とシークレット | setup で設定 |
| Home Photon target | ルーティンの結果などの送り先（Spectrum のスペース ID、DM の GUID、電話番号のいずれか） | 空欄 |
| Render replies as markdown? (true/false) | 返事を Markdown で送る。iMessage ではそのまま表示され、ほかのサービスではプレーンな文字になる | `true` |
| Require a mention in group chats? | グループでは呼びかけの言葉（ウェイクワード）があるときだけ応答する | `false` |
| Group mention patterns | グループでの呼びかけの言葉（正規表現） | Hermes の既定の言葉 |
| Enable reaction tapbacks? (true/false) | 処理の状況をタップバックで示す | `false` |
| Send read receipts? (true/false) | Hermes に渡したメッセージを既読にする | `true` |
| Auto-start the sidecar? | 接続するときにサイドカーを起動する | `true` |
| Sidecar control port | サイドカーとのやり取りに使うポート（このマシンの中だけ） | `8789` |
| Dashboard host | Photon のダッシュボードの URL | `https://app.photon.codes` |

## BlueBubbles

BlueBubbles は、Mac で動かす iMessage の中継サーバーです。その API を Hermes から使います。

### 準備

1. iMessage にサインインした Mac で BlueBubbles サーバーを動かし、API を有効にします。
2. BlueBubbles Server の Settings › API で、サーバーの URL とパスワードを確認します。
3. **接続** › **メッセージング** で「BlueBubbles (iMessage)」を選び、下の必須の 2 項目と許可ユーザーを入れて保存し、スイッチをオンにします。

### 設定項目

| 項目（画面の表記） | 区分 | できること | 既定 |
|---|---|---|---|
| BlueBubbles server URL | 必須 | サーバーの URL（例 `http://192.168.1.10:1234`） | 空欄 |
| BlueBubbles server password | 必須 | BlueBubbles Server › Settings › API のパスワード | 空欄 |
| Allowed iMessage addresses (comma-separated) | 推奨 | 話しかけてよいメールアドレス・電話番号（カンマ区切り） | 空欄 |
| すべての iMessage ユーザーを許可 | 詳細 | 許可リストを使わない。開発用 | 未設定 |
| Home channel address / Home channel name | 詳細 | ルーティンの結果などの送り先（アドレスまたはチャットの GUID）と表示名 | 空欄 |
| Webhook host / Webhook port / Webhook path | 詳細 | BlueBubbles からの通知を受ける場所 | `127.0.0.1` / `8645` / `/bluebubbles-webhook` |
| Send read receipts? (true/false) | 詳細 | 受け取ったメッセージを既読にする（BlueBubbles の Private API が必要） | `true` |
| Require mention in groups? (true/false) | 詳細 | グループでは呼びかけの言葉（Mention patterns）があるときだけ応答する | `false` |

## うまくいかないとき

- **返事が来ない**: 設定シートの状態を確認します。「設定が必要」なら必須の欄が足りません。Photon では `hermes photon status` で認証とサイドカーの状態を確かめます。
- **知らない人に反応してしまう**: 許可ユーザーが空です。電話番号やアドレスを入れて保存します。
- **メッセージングが止まっている**: マシンの Hermes が動いているか確かめます（[[03_設定/10_ゲートウェイ|マシン]]）。
- **BlueBubbles で既読にならない**: BlueBubbles の Private API の補助機能が入っているか確認します。

## 関連ページ

- [[08_連携/01_連携の全体像|メッセージング連携の全体像]]
- [[08_連携/03_メッセージング各種|メッセージング各種]]
- [[17_ライブラリとルーティン/02_ルーティン|ルーティン]]
