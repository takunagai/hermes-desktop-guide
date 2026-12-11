---
title: Desktop・Webapp・CLI の関係
description: 同じ Hermes を Desktop アプリ、ブラウザーの Webapp、ターミナルの CLI から使い分ける方法と、それぞれの違い、よく使うコマンドをまとめます。
slug: start/desktop-webapp-cli
sidebar:
  order: 3
tags:
  - hermes
  - getting-started
  - webapp
  - cli
audience:
  - Hermes Desktop利用者
platforms:
  - macOS
  - Windows
  - Linux
status: verified
hermes_version: 1.0.0
hermes_commit: '2e0157dd'
verified: '2026-12-10'
---

Hermes は、Desktop アプリ・ブラウザーで開く Webapp・ターミナルの CLI の 3 つの入口から使えます。どの入口から入っても、相手は同じ Hermes です。エージェント、チャット、メモリ、スキル、キーは共有されるので、入口ごとに設定し直す必要はありません。

このページでは、3 つの入口の違いと選び方、Webapp の開き方、よく使う CLI のコマンドを説明します。仕組みをもう一段詳しく知りたいときは、概念解説の「アーキテクチャ」の章を読んでください。

## 3 つの入口

| 入口 | 何か | 向いている使い方 |
|---|---|---|
| Desktop | macOS・Windows・Linux のアプリ | 日常のチャット、ファイルやターミナルを横に開いた作業、設定の変更 |
| Webapp | Desktop と同じ画面を、ブラウザーのタブで開いたもの | Desktop を入れていない端末やスマートフォン、タブレットから使う |
| CLI | ターミナルで動く `hermes` コマンド | ターミナル中心の作業、サーバー上での運用、自動化 |

このほか、Telegram や Slack などのメッセージングからも同じエージェントに話しかけられます（[[08_連携/01_連携の全体像|メッセージング連携の全体像]]）。

どれか 1 つを選ぶ必要はありません。普段は Desktop、外出先では Webapp、サーバーの保守は CLI、のように併用できます。

## Webapp

Webapp は、Hermes が動いているマシンが配信する「ブラウザー版の Desktop」です。中身は Desktop と同じ画面で、レール・チャット・エージェント・設定の構成も同じです。

### 開き方

Webapp を配信するマシンで、次のどちらかを行います。

- **Desktop から**: Web アクセスの設定で配信をオンにします。画面の場所と操作は [[03_設定/21_Webアクセス|Web アクセス]] を参照してください。
- **CLI から**: `hermes webapp` を実行します。

```bash
hermes webapp
```

`hermes webapp` は、必要なら Webapp の配信をオンにし（`webapp.enabled`）、マシンを起動して、**1 回だけ使えるサインイン用のリンク**をブラウザーで開きます。リンクは使い捨てなので、別のタブや端末から開くときは、もう一度 `hermes webapp` を実行してリンクを出し直します。

| オプション | 内容 |
|---|---|
| `--host` | 配信するアドレス（`webapp.host`。既定 `127.0.0.1` で、このマシンからだけ開ける） |
| `--port` | 配信するポート（`webapp.port`。既定 `9120`） |
| `--no-open` | ブラウザーを開かず、リンクを表示するだけにする |
| `--status` | 配信しているかを表示する |
| `--sign-out` | 開いているすべての Webapp のタブをサインアウトさせる |

`hermes webapp password` でユーザー名とパスワードによるサインインを設定できます。

> [!warning] ほかの端末から開くとき
> 既定ではこのマシンの中からしか開けません。LAN や Tailscale から開くために `--host` を変えるときは、サインインを必ず設定してください。サインインした人は、あなたと同じチャット・メモリ・ターミナルを使えます。

### Desktop との違い

画面は同じですが、アプリとブラウザーでできることが少し違います。

**Desktop だけでできること**

| 機能 | 補足 |
|---|---|
| Hermes Cloud へのサインイン（専用の窓） | Webapp では 設定 › プロバイダーとキー からサインインする |
| マシンの接続の管理（切り替え・接続・復旧） | Webapp は、配信しているマシンにつながる |
| リンクをアプリ内のブラウザーで開く | Webapp ではブラウザーの別タブで開く |
| プレビューの表示（アプリ内のブラウザー部品） | Webapp では埋め込み表示（iframe）になる |
| フォルダーを OS のダイアログで選ぶ | |
| このコンピューターのファイルを直接読む | Webapp では、配信しているマシン側のファイルを扱う |
| 別のマシンのエージェントに、このコンピューターでの実行を許す（あなたのコンピューター） | |
| このマシンから Webapp を配信する（Web アクセス） | |
| ウィンドウの半透明などの見た目、マウスの戻る・進むボタン | |

**Webapp だけの動き**

| 動き | 補足 |
|---|---|
| 通知はブラウザーの通知機能を使う | サイトごとに通知の許可が要る |
| タブのタイトルにチャットの状態が出る | |
| URL の `?profile=` で、タブごとに開くエージェントを決められる | |
| 設定の一部（表示の好みなど）は、配信元のアドレスごとに保存される | |
| スマートフォンなどでは、ボタンが指で押しやすい大きさになる | |

## よく使う CLI のコマンド

CLI は Desktop と同じ Hermes を操作します。Desktop の画面と同じことの多くを、コマンドでも行えます。

| コマンド | できること |
|---|---|
| `hermes` | ターミナルでチャットを始める |
| `hermes setup` | 初期設定。最初に「How do you want to power Hermes?」（何で Hermes を動かすか）を 1 問だけ聞く |
| `hermes model` | プロバイダーとモデルを選ぶ |
| `hermes tools` | ツールをオン・オフする |
| `hermes mcp` | MCP サーバーの一覧・追加・オン・オフ・サインイン |
| `hermes desktop` | Desktop アプリを起動する |
| `hermes webapp` | Webapp を開く |
| `hermes update` | Hermes を更新する |
| `hermes gateway install` | ログイン時に Hermes をバックグラウンドで起動するよう登録する |
| `hermes cloud list` / `transfer` / `undo` | Hermes Cloud へ移す |

### hermes setup

初めて実行すると、次の 1 問だけが出ます。残りの設定は推奨の値になり、最後に次にできること（`hermes model` など）が表示されます。

| 選択肢 | 内容 |
|---|---|
| Keep my imported model | 別のエージェントから取り込んだモデルをそのまま使う（取り込んだときだけ出る） |
| Free, start now — no account, no API key | 無料のモデルですぐ始める。アカウントもキーも要らない（使える条件のときだけ出る） |
| Sign in to Nous Portal | Nous Portal にサインインする（300 以上のモデルと、Web・画像・ブラウザーのツール） |
| Use my own API key or a subscription | 自分の API キーや、ChatGPT などのサブスクリプションを使う |

無料の選択肢は、このマシンで Hermes を初めて使い、まだプロバイダーを設定していないときに出ます。`hermes setup` は、頼まない限りバックグラウンドのサービスを登録しません。

### hermes update ─ 作業の終わりを待つ

`hermes update` は、実行中のチャットやルーティンを途中で切りません。Hermes は応答を続け、作業が終わってから再起動します。Desktop から更新したときも同じで、「実行中の作業が完了するのを待っています」と表示され、待っている作業の一覧、「バックグラウンドで続行」、「更新をキャンセル」を選べます。

すぐに更新したいときは、Desktop では「作業を停止して今すぐ更新」、CLI では `--force` を付けます。

```bash
hermes update --force
```

`--force` を付けると、実行中の応答・サブエージェント・バックグラウンドのコマンドを止めてから更新します（macOS・Linux）。止めた作業は戻らないので、急ぐときだけ使ってください。

### hermes gateway install ─ ログイン時の起動

Hermes をログイン時にバックグラウンドで起動しておくと、アプリを開かなくてもルーティンやメッセージングのボット、スマートフォンとの接続が動きます。

| コマンド | 内容 |
|---|---|
| `hermes gateway install` | ログイン時の起動を登録する（macOS は LaunchAgent、Linux は systemd のユーザーサービス、Windows はログイン時の起動） |
| `hermes gateway uninstall` | 登録を外す。`--keep-running` を付けると、今動いている Hermes は止めない |
| `hermes gateway install --decline` | 「使わない」と記録する。何も登録しない |
| `hermes gateway service-status` | 登録の状態を表示する |

Desktop では、設定 › システム の「Startup」にある「Run Hermes in the background at login」（ログイン時に Hermes をバックグラウンドで起動する）で切り替えます（[[03_設定/24_システム|システム]]）。

### hermes cloud ─ Hermes Cloud へ移す

| コマンド | 内容 |
|---|---|
| `hermes cloud list` | アカウントの Hermes Cloud のエージェントを一覧する |
| `hermes cloud transfer --agent <名前か ID>` | このマシンの Hermes で、指定したクラウドのエージェントを置き換える |
| `hermes cloud transfer --new [名前]` | 新しいクラウドのエージェントを作って移す。作る前に料金が表示される |
| `hermes cloud undo --agent <名前か ID> --archive <復元点>` | 移す前の状態に戻す。復元点は `transfer` の最後に表示される |

画面のないサーバーから移すときに使います。Desktop では 設定 › バックアップと移行（設定ホームには並ばないので、`⌘K` で検索して開きます）から同じことができます（[[03_設定/22_バックアップと移行|バックアップと移行]]）。

### hermes dashboard と hermes serve

`hermes dashboard`（ブラウザーの管理画面）と `hermes serve`（画面を持たないサーバー）は、今も動きますが、起動すると非推奨の案内が表示されます。チャットはマシン（`hermes gateway`）の中で動きます。代わりに Webapp と Desktop を使ってください。古い構成から移るときは、移した場合の結果を次のコマンドで確かめられます。

```bash
hermes gateway migrate --backends --apply --dry-run
```

## Hermes Cloud と Hermes Mobile

- **Hermes Cloud**: Nous Research のクラウドで動く Hermes です。自分のコンピューターの電源を切っても動き続けます。Nous アカウントでサインインすると、アカウントのクラウドのマシンが Desktop と Webapp のマシンの一覧に自動で並び、URL やトークンを入力せずに使えます。眠っているマシンは、開くまで眠ったままです。料金は 設定 › アカウントとプラン で確認してください（[[03_設定/16_請求|アカウントとプラン]]、[[03_設定/10_ゲートウェイ|マシン]]）。
- **Hermes Mobile**: スマートフォンのアプリと Hermes をつなぐ公式のプラグインです。どのエージェントにも最初から入っていて、スマートフォンをペアリングするまでは何もしません。ペアリングすると、応答の完了や承認の依頼がプッシュ通知で届き、エージェントがスマートフォンのカレンダー、リマインダー、ヘルスケア、位置情報などを使えるようになります。

## 関連ページ

- [[03_設定/21_Webアクセス|Web アクセス]]
- [[03_設定/10_ゲートウェイ|マシン]]
- [[03_設定/24_システム|システム]]
- [[03_設定/14_情報|情報とアップデート]]
- [[06_リファレンス/07_プロバイダーとAPIキー一覧|プロバイダーと API キーの一覧]]
