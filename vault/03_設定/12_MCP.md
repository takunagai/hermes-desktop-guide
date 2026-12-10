---
title: MCP サーバー
description: 接続ページで MCP サーバーを追加し、ツールのオン・オフ、認証、再接続、無効化を行う方法と、config.yaml の設定キー。
slug: settings/mcp
sidebar:
  order: 12
app_path: ["接続", "アプリ"]
tags:
  - hermes
  - settings
  - mcp
audience:
  - Hermes Desktop利用者
status: needs-review
hermes_version: 1.0.0
hermes_commit: '2e0157dd'
verified: '2026-12-10'
---

MCP（Model Context Protocol）サーバーは、外部のツールを Hermes に公開する仕組みです。自分で用意したサーバーや、サービスの提供元が配っているサーバーを追加すると、エージェントがそのツールを使えるようになります。

MCP サーバーの追加と管理は、レールの「接続」ページの「アプリ」タブで行います。設定画面に MCP のページはありません。アプリの連携（Nous が管理する連携）と同じ一覧に並ぶので、ページの見方は [[15_接続/01_接続の基本|接続の基本]] も参照してください。

## 開き方

- レールの「接続」→「アプリ」タブ。右端の選択欄で、MCP サーバーを追加・変更するエージェントを選びます。
- 旧版の 設定 › MCP（`?tab=mcp`）へのリンクやブックマークは、このページに自動で移ります。

MCP サーバーは**エージェントごと**の設定です。選んだエージェントの `config.yaml` の `mcp_servers` に保存されます。

## MCP サーバーを追加する

![カスタム MCP の追加ダイアログ。コマンドの貼り付け欄、Name、Type、起動コマンド、引数、環境変数、作業ディレクトリの欄](@screenshots/connections-mcp-add.webp)

前提: 対象のエージェントのマシンに接続していること。サーバーの提供元と起動コマンド（または URL）を確認していること。

1. 「接続」ページで、右端の選択欄から追加先のエージェントを選びます。
2. 「MCP サーバーを追加」を押します。「Connect to a custom MCP」のダイアログが開きます（ダイアログ内の項目名は英語表示です）。
3. 「Paste a command or a snippet」欄に、提供元の説明にあるコマンドや設定（JSON）を貼り付けます。下の欄が自動で埋まります。自動で埋まらないときは各欄を手で入力します。
4. 「保存」を押します。
5. 一覧の「接続済み」にサーバーが現れ、状態が「Connecting…」から「On」または「On, unused」に変われば完了です。

ダイアログの項目は次のとおりです。

| 項目（画面の表記） | 内容 | 設定キー |
|---|---|---|
| Paste a command or a snippet | コマンド行や設定を貼ると、下の欄を自動入力します。`npx …`・`docker run …` のコマンド、`claude mcp add …`、`{"mcpServers": {…}}` 形式の設定、リモートサーバーの URL、Cursor の「Add to Cursor」リンクを読み取れます | 表示のみ |
| Name | サーバー名。既にある名前は使えません（「That name is already used.」） | `mcp_servers.<名前>` |
| Type | `STDIO`（このコンピューターでプロセスを起動）または `Streamable HTTP`（URL に接続） | `transport` |
| Command to launch / Arguments / Environment variables / Environment variable passthrough / Working directory | STDIO のときの起動コマンド・引数・環境変数・作業フォルダー | `command` / `args` / `env` ほか |
| URL / Headers / Auth | HTTP のときの接続先・ヘッダー・認証方式（None / OAuth / Bearer token） | `url` / `headers` / `auth` |
| Edit mcp.json | フォームの代わりに JSON で直接書くモードに切り替えます | ─ |

保存するとすぐに接続の確認が始まり、開いているチャットにも自動で反映されます。新しいツールは次のターンから使われます。

うまくいかないときは、状態が「Error」になります。サーバーのシートを開き、起動コマンドや URL、認証の設定を見直してください。

> [!warning] 出所の分からないサーバーを追加しない
> STDIO のサーバーは、このコンピューターで指定のコマンドを実行します。提供元を確認し、渡す環境変数とアクセスできるフォルダーを最小限にしてください。Bearer トークンなどの秘密の値は、設定ファイルに直接書かず、ダイアログの欄や環境変数の参照を使います。

### リンクから追加する（hermes:// リンク）

サービスの提供元のサイトにある「Add to Hermes」型のボタンは、`hermes://mcp/install?name=<名前>&config=<base64>` 形式のリンクでサーバーの設定を渡します。

リンクを開いても、すぐには追加されません。「MCP サーバーを追加しますか？」の画面に、サーバー名と書き込まれる設定の全文が表示され、「サーバーを追加」を押すまで何も変わりません。

- STDIO の設定には「このサーバーは下記のコマンドでローカルプロセスを実行します。提供元を信頼できる場合のみ続行してください。」という注意が出ます。
- 同じ名前のサーバーが既にある場合は上書きされず、名前を変えるまで追加できません。
- 名前は 1〜64 文字の英数字・ドット・ハイフン・アンダースコアです。設定は `url`（`http://` か `https://`）または `command` を持つ JSON で、32KB 以内です。条件に合わないリンクは拒否されます。

## サーバーのシートでできること

一覧でサーバーの「管理」を押すと、右からシートが開きます。

| 項目 | できること |
|---|---|
| このエージェントで利用可能 | オフにすると、このエージェントはサーバーのツールを使えなくなります。インストールと設定は残ります（`enabled: false` を書き込みます。オンに戻すとキーを消します） |
| 状態の表示 | 「Connecting…」「On」「On, unused」（接続済みで未使用）「Needs authentication」（認証が必要）「Error」「Off」（英語表示） |
| 認証のボタン | 「Authenticate」。OAuth が必要なサーバーで、ブラウザーを開いてサインインします |
| ツールの権限 | ツールの件数と「すべて確認」。ツールの一覧ページでオン・オフします |
| 右上の「その他のオプション」 | 「再接続」（認証をやり直せるサーバー）、「ツール一覧を更新」、「削除」 |

「削除」は、このエージェントの `config.yaml` からサーバーの設定を消します。ほかには何も削除しません。プラグインに含まれるサーバーには「削除」が出ません（後述）。

## ツールをオン・オフする

シートの「すべて確認」で、サーバーのツールの一覧ページが開きます。ツールごとのスイッチ、領域ごとの「すべてオン / すべてオフ」、フィルター（権限・領域・ステータス）が使えます。

切り替えは `mcp_servers.<名前>.tools` に保存され、再接続なしで開いているチャットに反映されます。

- `tools.include` がある場合は、その許可リストを書き換えます。
- ない場合は `tools.exclude`（除外リスト）に書き込みます。

## 認証（サインイン・サインアウト）と再接続

- **サインイン**: 状態が「Needs authentication」のときは、シートの「Authenticate」を押します。ブラウザーで OAuth のサインインを終えると、認証済みの通知（サーバー名とツール数）が出て、設定に `auth: "oauth"` が保存されます。
- **再接続**: シートの「その他のオプション」→「再接続」で、認証をやり直します。サーバーが再起動した場合は、Hermes が自動でつなぎ直します。起動できないサーバーには、間隔を空けて再試行します。
- **サインアウト**: 保存した OAuth トークンを消すのは、ターミナルの `hermes mcp logout <名前>`（すべてなら `--all`）か、`/mcp` の画面で行います。設定は残ります。

## プラグインに含まれる MCP サーバー

プラグインをインストールすると、そのプラグインが持つ MCP サーバーも「接続済み」に並びます。シートには「Provided by plugin （プラグイン名）」と表示されます。

- 「このエージェントで利用可能」のスイッチで、ほかのサーバーと同じようにオン・オフできます。ツールの個別のオン・オフもできます。これらは `mcp_servers` ではなく `config.yaml` の `plugins.mcp_tools`（既定 `{}`）に、サーバーごとの上書きとして保存されます。
- 「削除」はありません。サーバーごと取り除くには、プラグインをアンインストールします。「その他のオプション」→「Open the Plugins tab」で Hermes Market の Plugins タブに移れます。詳しくは [[16_Hermes Market/02_プラグイン|プラグイン]]。
- ターミナルでは `hermes mcp enable <名前>` / `hermes mcp disable <名前>` でも切り替えられます。

## MCP サーバーがフォームへの入力を求めたとき

MCP サーバーは、作業の途中でユーザーに入力を求めることがあります（MCP の elicitation という仕組み）。Hermes はこれをチャットの中の質問として表示し、答えをサーバーの指定する形式で確認してから返します。

- 誰も答えられない状況（無人で動くルーティンなど）では、要求を承認するかどうかだけを確認し、入力が必要なものは辞退します。
- ブラウザーでページを開かせる形式（URL 形式）の要求は辞退します。
- 時間内に答えがなければキャンセルとして返します。

チャットでの質問の見え方は [[13_チャット/03_メッセージと承認|メッセージと承認]] を参照してください（MCP 由来の質問の画面は実機未確認、ソースで確認）。

## ターミナルとスラッシュコマンド

| コマンド | 内容 |
|---|---|
| `/reload mcp` | MCP サーバーを読み込み直します。チャットの入力欄で使えます（インターフェースモードが「詳細」のとき） |
| `/mcp` | サーバーを選び、ツールの表示と切り替え、再接続、有効・無効、サインイン・サインアウトを行う対話画面です。CLI・TUI 専用で、Desktop ではターミナルのペインで使います |
| `hermes mcp`（引数なし） | ターミナルで `/mcp` と同じ画面を開きます |
| `hermes mcp add <名前> …` / `remove` / `list` / `get` / `test` | 追加・削除・一覧・詳細表示・接続テスト |
| `hermes mcp configure <名前>` | ツールの選択 |
| `hermes mcp login <名前>` / `logout <名前>` | OAuth のサインイン・トークンの削除 |
| `hermes mcp enable <名前>` / `disable <名前>` | 有効・無効（プラグインのサーバーにも使えます） |

`/reload-mcp` という古い書き方は `/reload mcp` に変わりました。

## config.yaml の設定キー

画面にない細かい設定は、`config.yaml` の `mcp_servers.<名前>` に書きます。

### STDIO の例

```json
{
  "command": "npx",
  "args": ["-y", "@modelcontextprotocol/server-filesystem", "/path/to/allowed"],
  "env": {}
}
```

### HTTP の例

```json
{
  "url": "https://mcp.example.invalid/mcp",
  "auth": "oauth"
}
```

### サーバーごとのキー

| 設定キー | 対象 | 既定 | 内容 |
|---|---|---|---|
| `command` / `args` / `env` | STDIO | 未設定 / `[]` / `{}` | 起動コマンド・引数・子プロセスに渡す環境変数（ホストの環境変数は全部は渡りません） |
| `url` | HTTP | 未設定 | 接続先の URL |
| `transport` | HTTP | 未設定（URL は Streamable HTTP） | `sse` を指定すると SSE で接続します |
| `headers` | HTTP | `{}` | リクエストヘッダー |
| `ssl_verify` | HTTP | `true` | `false` で証明書を検証しません。文字列なら CA バンドルのパス |
| `client_cert` / `client_key` | HTTP | 未設定 | mTLS の証明書と秘密鍵 |
| `skip_preflight` | HTTP | `false` | 事前の確認を省きます |
| `enabled` | 両方 | `true` | `false` で接続・ツールの登録を止めます（画面の「このエージェントで利用可能」） |
| `timeout` | 両方 | `300` 秒 | ツール 1 回の呼び出しの制限時間 |
| `connect_timeout` | 両方 | `60` 秒 | 最初の接続の制限時間 |
| `keepalive_interval` | 両方 | `180` 秒（下限 5 秒） | 生存確認の間隔 |
| `idle_timeout_seconds` / `max_lifetime_seconds` | STDIO | 未設定 | 使われない時間・起動からの時間が超えた子プロセスを再起動します |
| `supports_parallel_tool_calls` | 両方 | `false` | 同じサーバーのツールを並列に呼べると宣言します |
| `tools` | 両方 | `{}` | 公開するツールの範囲（下表） |
| `auth` / `oauth` | HTTP | 未設定 / `{}` | `oauth` で OAuth を使います。`oauth` の中に `client_id`・`scope`・`redirect_port`・`redirect_uri`・`redirect_host` などを書けます |
| `sampling` | 両方 | `{}` | サーバーから Hermes のモデルへの推論の要求を許すかどうか（`enabled`、`max_tokens_cap` など） |
| `tool_costs` / `spend_limit` / `cost_unit` | 両方 | 未設定 / `0` / `credits` | 有料ツールの 1 回の価格と、チャットごとの支出の上限 |

### `tools` のキー

| 設定キー | 既定 | 内容 |
|---|---|---|
| `include` | 未設定（全ツール） | 指定したツールだけを登録します。`exclude` より優先されます |
| `exclude` | 未設定 | 指定したツールを登録しません |
| `resources` | `true` | リソースを読むツールを登録します |
| `prompts` | `true` | プロンプトを取得するツールを登録します |

エージェントに登録されるツール名は `mcp__<サーバー名>__<ツール名>` の形になります。

### 全体のキー

| 設定キー | 既定 | 内容 |
|---|---|---|
| `mcp.auto_reload_on_config_change` | `true` | `config.yaml` の `mcp_servers` が書き換わったとき、自動で読み込み直します。読み込み直すとプロンプトのキャッシュが無効になるため、`false` にして `/reload mcp` で反映する運用もできます |

詳しい仕様は公式の [MCP ガイド](https://hermes-agent.nousresearch.com/docs/user-guide/features/mcp) と [MCP Config Reference](https://hermes-agent.nousresearch.com/docs/reference/mcp-config-reference) を参照してください。

## つまずきやすい点

- **MCP サーバーはエージェントごとです。** 追加したのに別のエージェントで使えないときは、右端の選択欄で追加先を確認します。
- **追加ダイアログの説明は「mcp.json」と書いてありますが、実際の保存先は `config.yaml` の `mcp_servers` です。**
- **開いているチャットと別のエージェントを選んで変更した場合**は、そのエージェントの次のチャットから反映されます。
- **Desktop の画面にサインアウトの項目はありません。** `hermes mcp logout` か `/mcp` を使います。

## クラシック表示では

クラシック表示では、Hermes Market のページの「Connectors」タブで MCP サーバーを管理します。タブの上の「Configuring:」で対象のエージェントを選び、「Add your own」で追加します。

## 関連ページ

- [[15_接続/01_接続の基本|接続の基本（アプリと MCP）]]
- [[16_Hermes Market/02_プラグイン|プラグイン]]
- [[13_チャット/03_メッセージと承認|メッセージと承認]]
