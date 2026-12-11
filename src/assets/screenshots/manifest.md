# スクリーンショット一覧（Hermes Desktop v1.0.0 / Retina 2x）

撮影条件: Hermes Desktop v1.0.0、新しいインターフェース、ダーク外観、日本語表示、ウィンドウ 1420x900（Retina 2 倍で原寸 2840x1800）、リモートのマシンに接続した状態。撮影・加工日 2026-12-10。

ただし元の画像名が `y_` で始まる 7 枚（表の末尾）は、This device（このコンピューター）に接続した状態で撮ったもの（2026-12-11 加工）。ステータスバーのチップの並びが他の画像と違う（作業フォルダー、RAM、承認モード、プラグインのチップ 2 つ、版数）。塗った箇所は同じ方針で、作業フォルダー名とプラグインのチップ 2 つ、レールのプラグインの項目 3 つ。

原寸の画面キャプチャ（3600x2338）からウィンドウ全体（原寸 `[80, 88, 2920, 1888]`）か、メニュー・ダイアログを主役にした範囲を切り出した。個人のデータ（エージェント名、チャット名、グループ名、マシン名、プロジェクト名・フォルダー名、ルーティン名、ファイル名・パス・URL、メールアドレス、残高・使用量の数字、モデルの選択値、ユーザーが入れたプラグインの項目、ログの本文）は、周囲の地の色の矩形で塗った。WebP は `cwebp -q 82`。幅は 2x のまま（表示時は CSS で縮める前提）。

ウィンドウ全体の画像は、共通で次の 2 か所も塗っている（表では「共通」と書く）。

- レールのユーザーが入れたプラグインの項目 3 つ（Office・Office・カンバン）
- ステータスバーの作業フォルダー名と、ユーザーが入れたプラグインのチップ 2 つ

加工の作業ファイル（座標の定義）はリポジトリ外に置いた。v0.23.6 以前の画像（`settings-models.webp` など、下の表にないもの）は旧 UI のもので、本文からの参照は外れている。

| 出力名 | 元の画像名 | 画面 | 切り出し | マスクした箇所 | alt の文言 |
|---|---|---|---|---|---|
| chat-new.webp | m_chat_0 | 新しいチャット（レール・チャットのサイドバー・入力欄・ステータスバー） | ウィンドウ全体 | 共通、サイドバーのエージェント選択・ピン留めのチャット・マシン名・エージェントカードの名前と説明・チャット名、入力欄のエージェント名とモデル名 | 新しいチャットを開いた Hermes Desktop のウィンドウ全体 |
| chat-composer.webp | m_chat_0 | 入力欄（+・文章欄・モデル・努力度・マイク・送信） | 入力欄のみ | エージェント名、モデル名 | チャットの入力欄 |
| chat-composer-attach.webp | m_chat_plus | 入力欄の + で開いた添付メニュー | メニューと入力欄 | 入力欄のエージェント名とモデル名 | 入力欄の添付メニュー |
| chat-model-picker.webp | m_chat_model | モデルピッカー（検索・フィルター・プロバイダー・モデル一覧） | 入力欄とピッカー | 入力欄のエージェント名と選択中のモデル、下端に入るステータスバーのチップ | 入力欄から開いたモデルの一覧 |
| chat-effort.webp | m_chat_effort | 努力度メニュー（思考・高速・努力度の段階） | メニューと入力欄 | メニュー見出しのモデル名、入力欄のエージェント名とモデル名 | 入力欄の努力度メニュー |
| chat-voice-menu.webp | m_chat_mic | 音声メニュー（ウェイクワード・返信を読み上げる・音声設定） | 入力欄とメニュー | 入力欄のエージェント名とモデル名 | 入力欄の音声メニュー |
| chat-side-panel-overview.webp | m_chat_pane1 | サイドパネルの Overview（エージェント・Routines・アイテム） | 会話欄とサイドパネル（サイドバーを除く） | 入力欄のエージェント名とモデル名、パネルのエージェント名、ルーティン名 5 件 | サイドパネルの Overview |
| chat-sidebar-filter.webp | m_chat_filter | サイドバーの並び替え・ステータス・アーカイブのメニュー | メニューのみ | なし | チャットのサイドバーのフィルターメニュー |
| statusbar.webp | m_chat_0 | ステータスバー全体 | ステータスバーのみ | 作業フォルダー名、プラグインのチップ 2 つ | 画面下部のステータスバー |
| statusbar-folder-menu.webp | m_status_1 | ステータスバーの作業フォルダーのメニュー | メニューとステータスバー | フォルダー名 8 件、ステータスバーの共通箇所 | ステータスバーの作業フォルダーのメニュー |
| statusbar-system-resources.webp | m_status_2 | ステータスバーのシステムリソース | ポップオーバーとステータスバー | ステータスバーの共通箇所 | ステータスバーのシステムリソース表示 |
| statusbar-approval-mode.webp | m_status_3 | ステータスバーの承認モード（手動・スマート・オフ） | メニューとステータスバー | ステータスバーの共通箇所 | ステータスバーの承認モードのメニュー |
| command-palette.webp | m_railsearch | コマンドパレット（検索欄と「移動」の一覧） | パレットのみ | なし | コマンドパレット |
| agents-list.webp | m_agents_0 | エージェントの一覧（2 列のカード） | ウィンドウ全体 | 共通、エージェント名とマシン名 26 件 | エージェントの一覧 |
| agent-page-top.webp | m_agenthub_0 | エージェントのページ上部（基本情報・思考の仕組み） | ウィンドウ全体 | 共通、パンくず・見出しのエージェント名、マシンのバッジ、名前の値、AI モデルの値、使用量の値 | エージェントのページの上部 |
| agent-page-bottom.webp | m_agenthub_1 | エージェントのページ下部（利用できるもの・自動での動作・スクリーン・詳細） | ウィンドウ全体 | 共通、ワークスペースのパス | エージェントのページの下部 |
| agent-approval-sheet.webp | m_agentset_approve | 行動前に確認のシート（手動・スマート・オフ） | 右側のシートのみ | なし | 行動前に確認のシート |
| agent-safety.webp | m_agentset_safety_1 | 安全性と承認（承認モード・プライバシーとネットワーク・詳細 5 件） | ウィンドウ全体 | 共通、パンくずのエージェント名 | エージェントの安全性と承認 |
| agent-model-sheet.webp | m_agentset_model | AI モデルのシート（モデル一覧） | 右側のシートのみ | なし（選択中の印は写っていない） | エージェントの AI モデルのシート |
| agent-actions.webp | m_agentset_actions | アクション（ツールの一覧とスイッチ） | ウィンドウ全体 | 共通、パンくずのエージェント名 | エージェントのアクション一覧 |
| agent-chat-apps.webp | m_agentset_chatapps | チャットアプリ（チャネル） | ウィンドウ全体 | 共通、パンくずのエージェント名 | エージェントのチャットアプリ |
| agent-new-dialog.webp | m_agentnew_1 | 新しいエージェント（アイコン・名前） | ダイアログのみ | なし（名前は入力例のまま） | 新しいエージェントのダイアログ |
| agent-new-dialog-details.webp | m_agentnew_8 | 新しいエージェント（名前・作成先・表示名・説明・詳細設定の機能タブ） | ダイアログのみ | 作成先のマシン名 | 新しいエージェントのダイアログの作成先と詳細設定 |
| connections-apps.webp | m_conn_0 | 接続「アプリ」タブ | ウィンドウ全体 | 共通、対象の選択欄、接続済みアプリの名前 | 接続のアプリタブ |
| connections-messaging.webp | m_conn_msg | 接続「メッセージング」タブ | ウィンドウ全体 | 共通、対象の選択欄、Buzz の行の説明の末尾 | 接続のメッセージングタブ |
| connections-mcp-add.webp | m_conn_mcpadd | Connect to a custom MCP ダイアログ | ダイアログのみ | なし | カスタム MCP の追加ダイアログ |
| market-plugins.webp | m_market_0 | Hermes Market「Plugins」タブ | ウィンドウ全体 | 共通、対象の選択欄 | Hermes Market のプラグインタブ |
| market-skills.webp | m_market_skills | Hermes Market「スキル」タブ | ウィンドウ全体 | 共通、対象の選択欄 | Hermes Market のスキルタブ |
| market-plugin-detail.webp | m_market_plugindetail | プラグインの詳細（hermes-memory-wiki） | ダイアログのみ | なし（公開カタログの情報のみ） | プラグインの詳細 |
| routines-list.webp | m_routines_0 | ルーティンの一覧（スケジュール済み・一時停止中） | ウィンドウ全体 | 共通、ルーティン名 6 件、担当エージェント名 6 件 | ルーティンの一覧 |
| routines-new.webp | m_routines_new_1 | 新しいルーティンを作成（白紙を選んだ後） | 右側のシートのみ | エージェントの選択値 | 新しいルーティンの作成シート |
| notifications-panel.webp | m_notify | 通知とアップデート | パネルのみ | なし（アプリの更新案内のみ） | 通知とアップデートのパネル |
| library.webp | nav_library | ライブラリ「すべて」タブ | ウィンドウ全体 | 共通、ファイル名・パス・チャット名 6 行、リンク名・URL・チャット名 2 行 | ライブラリ |
| settings-home.webp | s_home_0 | 設定ホームの先頭 | ウィンドウ全体 | 共通 | 設定のホーム |
| settings-account.webp | s_account | アカウントとプラン | ウィンドウ全体 | 共通、プランと更新日、残高、支払い方法のメールアドレス、Plan limits のプラン名・リセットまでの時間・使用率 3 件 | 設定のアカウントとプラン |
| settings-usage.webp | s_usage | 使用状況（30 日） | ウィンドウ全体 | 共通、チャット・API コール・トークンの数値、日別トークンのグラフ、よく使うモデルとスキルの一覧 | 設定の使用状況 |
| settings-history.webp | s_history | チャットと履歴 | ウィンドウ全体 | 共通、デフォルトのプロジェクトディレクトリ | 設定のチャットと履歴 |
| settings-appearance.webp | s_appear_0 | 外観の概要（テーマ・文字と表示） | ウィンドウ全体 | 共通 | 設定の外観 |
| settings-appearance-advanced.webp | s_appear_adv_2 | 外観の詳細（テーマとターミナルフォント） | ウィンドウ全体 | 共通 | 設定の外観の詳細 |
| settings-appearance-advanced-bottom.webp | s_appear_adv_1 | 外観の詳細の末尾（ファイルブラウザ〜ペット） | ウィンドウ全体 | 共通 | 設定の外観の詳細の後半 |
| settings-notifications.webp | s_notif | 通知 | ウィンドウ全体 | 共通 | 設定の通知 |
| settings-keybinds-all.webp | s_keys_all | すべてのショートカットを開いた状態 | ウィンドウ全体 | 共通 | すべてのショートカットの一覧 |
| settings-machines.webp | s_mach_0 | マシン（接続方法のカード・リモート URL・認証） | ウィンドウ全体 | 共通、リモート URL、下端に入る保存済み接続の行 | 設定のマシン |
| settings-machines-your-computer.webp | s_mach_1 | マシン（保存済みの接続・あなたのコンピューター） | ウィンドウ全体 | 共通、保存済み接続のマシン名とアドレス | 設定のマシンの保存済み接続とあなたのコンピューター |
| settings-machines-advanced.webp | s_mach_2 | マシン（詳細を開いた状態） | ウィンドウ全体 | 共通、保存済み接続のマシン名とアドレス | 設定のマシンの詳細 |
| settings-system.webp | s_system | システム（ステータス・メッセージングプラットフォーム・最近のアクティビティ） | ウィンドウ全体 | 共通、このデバイスのマシン名、最近のアクティビティのログ本文 | 設定のシステム |
| settings-system-2.webp | s_system_1 | システム（トラブルシューティング・SKILL CURATOR・MEMORY DATA） | ウィンドウ全体 | 共通 | 設定のシステムの後半 |
| settings-about.webp | s_about | 情報とアップデート | ウィンドウ全体 | 共通 | 設定の情報とアップデート |
| settings-advanced-desktop.webp | s_adv_0 | 詳細「デスクトップと起動」 | ウィンドウ全体 | 共通、適用対象のエージェントのチップ一式 | 設定の詳細のデスクトップと起動 |
| settings-advanced-agent-limits.webp | s_adv_1 | 詳細「エージェントの制限」 | ウィンドウ全体 | 共通、適用対象のチップ一式 | 設定の詳細のエージェントの制限 |
| settings-advanced-terminal-backend.webp | s_adv_3 | 詳細「ターミナルのバックエンド」 | ウィンドウ全体 | 共通、適用対象のチップ一式 | 設定の詳細のターミナルのバックエンド |
| settings-backup.webp | s_backup | バックアップと移行 | ウィンドウ全体 | 共通 | 設定のバックアップと移行 |
| agent-name-color.webp | x_agent_name | エージェントの「名前と色」のシート | 右側のシートのみ | エージェント名（名前と表示名の 2 行） | エージェントの名前と色のシート |
| agent-conversation-style.webp | x_agent_style | エージェントの「会話スタイル」のシート | 右側のシートのみ | なし | エージェントの会話スタイルのシート |
| agent-voice.webp | x_agent_voice | エージェントの音声（会話・聞き取り・読み上げ・詳細） | ウィンドウ全体 | 共通、パンくずのエージェント名 | エージェントの音声 |
| agent-memory.webp | x_agent_memory | エージェントのメモリ（メモリ・USER.md） | ウィンドウ全体 | 共通、パンくずのエージェント名 | エージェントのメモリ |
| agent-providers-keys.webp | x_agent_providers | エージェントのプロバイダーとキー（アカウント） | ウィンドウの上から「API キー」の見出しまで（キーの行は切り落とし、念のため塗りも重ねた） | 共通（レール）、パンくずのエージェント名、API キーの行すべて | エージェントのプロバイダーとキー |
| agent-plugins.webp | x_agent_plugins | エージェントのプラグイン（オン・アプリで動作） | ウィンドウ全体 | 共通、パンくずのエージェント名、ユーザーが入れたプラグイン 2 行（Office・Office 3D） | エージェントのプラグイン |
| agent-more-menu.webp | x_agent_more | エージェントのページの ••• メニュー | 見出しとメニューの範囲 | パンくずと見出しのエージェント名、マシンのバッジ | エージェントのページの ••• メニュー |
| agent-workspace.webp | x_agent_workspace | エージェントのワークスペース（プロジェクト・詳細） | ウィンドウ全体 | 共通、パンくずのエージェント名、作業ディレクトリ | エージェントのワークスペース |
| routines-detail.webp | x_routine_detail | ルーティンの詳細（指示・頻度・実行履歴） | ウィンドウ全体 | 共通、パンくずと見出しのルーティン名、指示の本文（パスを含む） | ルーティンの詳細 |
| settings-advanced-model.webp | x_settings_model | 設定 › 詳細 › モデル › メインモデル | ウィンドウ全体 | 共通、適用対象のチップ一式、プロバイダーとモデルの選択値 | 設定の詳細のメインモデル |
| settings-advanced-safety.webp | x_settings_safety | 設定 › 詳細 › 安全性 | ウィンドウ全体 | 共通、適用対象のチップ一式 | 設定の詳細の安全性 |
| settings-machines-web-access-row.webp | y_mach_1 | 設定 › マシン（保存済みの接続・詳細・Web アクセスの行・あなたのコンピューター） | ウィンドウ全体 | 共通、保存済み接続のリモートのマシン名とアドレス | 設定のマシンの Web アクセスの行 |
| settings-system-startup.webp | y_sys_2 | 設定 › システム（Startup とトラブルシューティングの先頭） | ウィンドウ全体 | 共通 | 設定のシステムの Startup |
| webhooks.webp | y_webhooks | Webhook の画面（receiver が無効・購読なし） | ウィンドウ全体 | 共通 | Webhook の画面 |
| settings-providers-local-models.webp | y_localmodel | 設定 › プロバイダー › ローカルモデル | ウィンドウ全体 | 共通 | 設定のプロバイダーのローカルモデル |
| agent-website-logins.webp | y_agent_weblogin | エージェントのウェブサイトのログイン | ウィンドウ全体 | 共通、パンくずのエージェント名 | エージェントのウェブサイトのログイン |
| routines-templates.webp | y_routine_template | 新しいルーティンの作成シート（テンプレート） | 右側のシートのみ | なし | ルーティンのテンプレートの一覧 |
| routines-empty.webp | y_routines | ルーティンがまだ無いときの画面 | ウィンドウ全体 | 共通 | ルーティンが無いときの画面 |
| agent-runtime-limits.webp | z_agent_exec | エージェントの実行環境と制限（実行・閉じた詳細） | ウィンドウ全体 | 共通、パンくずのエージェント名 | エージェントの実行環境と制限 |
| agent-runtime-limits-details.webp | z_agent_exec_detail | エージェントの実行環境と制限（詳細を開いた状態） | ウィンドウ全体 | 共通、パンくずのエージェント名（値はすべて既定値のため残した） | エージェントの実行環境と制限の詳細 |
| settings-appearance-advanced-window.webp | z_appear_mid_2 | 外観の詳細の中ほど（ターミナルフォント・トレイに最小化・ウィンドウの透過） | ウィンドウ全体 | 共通 | 設定の外観のウィンドウの透過 |
| rail-collapsed.webp | z_rail_1 | レールを折りたたんだ状態（背景はライブラリ） | ウィンドウ左上（レールと見出しの範囲） | ファイル名 3 行、レールのユーザーが入れたプラグインのアイコン | 折りたたんだレール |
