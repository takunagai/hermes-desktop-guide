# 執筆エージェント共通前提（{{VERSION}} 反映）

> 雛形。Phase 0〜3 の確定値で書き換え、scratchpad にコピーして各 writer に渡す。前回（v0.23.6、2026-12-03）の値を例として残してある。SP の絶対パスはセッションごとに変わる。

SP = {{SCRATCHPAD}}
リポジトリ = このガイドのリポジトリルート（正本は vault/）

## 確定事実
- 実機: Hermes Desktop / Hermes Agent **v0.23.6**（パッチリリース。タグ v0.23.6、GitHub リリース 2026-12-02、ノートの日付は 2026-12-01）。実機コミット `a6d60eda`（完全 `a6d60eda2aa6d0bf59189a79647ca8e35600a141`）= タグ v0.23.6 と同一。`_config_version` 52→56。前回監査は v0.23.0 / `2bd378ed`（2026-11-08）。監査日 2026-12-03。中間リリース v0.23.1〜v0.23.5 を含む。v0.23.6 のリリースノートは要約のみで、詳細ノートは v0.24.0 で出ると明記（SP/audit/release-v0.23.6.md）。
- 設定サイドバーは **21 画面**（新設「バックアップと移行」）。実機で確認済み（撮影は Hetzner VPS 接続＝リモート。Web アクセスだけ This device 接続で撮影）。順:
  1 モデル（メインモデル / 代替モデル / 補助モデル / サブエージェント / エージェントの協調）
  2 チャット（動作 / 添付ファイル）
  3 外観（一般 / テーマ / フォントと表示倍率 / ウィンドウとレイアウト / チャット表示 / ペット）
  4 ワークスペース（プロジェクトと検出 / シェル環境 / ファイルと実行）
  5 安全性（承認 / プライバシーとネットワーク / チェックポイント）
  6 Browser ※英語表記（ブラウザープロファイル / ローカル・プライベート URL）
  7 パスワードとログイン（保存済みの認証情報 / パスワードマネージャー）
  8 メモリとコンテキスト（永続メモリ / コンテキストと圧縮）
  9 音声（音声会話 / 音声認識 / 音声合成）
  10 詳細（デスクトップと起動 / エージェントの制限 / ツールへのアクセス / ターミナルのバックエンド / 出力の制限）
  11 通知（デスクトップ通知 / サウンド）
  12 請求（概要 / プラン）
  ─ 区切り ─
  13 プロバイダー（アカウント / API キー / カスタムエンドポイント / ローカルモデル）
  14 ゲートウェイ（プライマリゲートウェイ / 保存済みの接続 / リモート更新）
  15 Web アクセス（子項目なし。ネイティブアプリでこのマシンのゲートウェイに接続中だけ表示。リモート接続中は出ない ─ 今回も実機で確認）
  16 キーボードショートカット（キー割り当て / HUDジェスチャー / 画面キャプチャ）
  17 ツールとキー（ツール / 設定）
  18 セッション（アーカイブと保持 / 既定のプロジェクトフォルダー）
  19 **バックアップと移行【新設・子項目なし】**
  ─ 区切り ─
  20 プラグイン（設定を持つプラグインの子項目）
  ─ 区切り ─
  21 情報（バージョンと更新 / アンインストール）
  ※リモート接続中の実機サイドバーは Web アクセスを除く 20 行。
- **バックアップと移行**（実機確認。ナビのラベルだけ日本語、本文は日本語リソース未整備のため英語表示）: 冒頭「Save this agent to a file, or carry it over to a Hermes Cloud agent.」。カード 1「Back up this agent」─ プロファイル・設定・メモリ・スキル・スケジュール・チャット履歴・キーまで全部を 1 ファイルに保存（「Keep it private.」と注意書き）、ボタン「Back up」（内部は `hermes backup` 相当、HERMES_HOME 全体）。カード 2「Transfer to Hermes Cloud」─ 「Replace a Hermes Cloud agent with this one. Nothing on this computer changes.」、未サインイン時は「Sign in to Hermes Cloud」「Use the Nous account your cloud agents belong to.」とボタン「Sign in」。転送は先にクラウド側のバックアップを取るので Undo でき、ボットは停止状態で移る（ソース根拠、report-A/B）。Hermes Cloud が配信する Webapp で開くと、ナビのラベルは「バックアップ」になり Transfer カードは出ない（ソース根拠 hermes-cloud-agents.ts:36）。⌘K パレットにも英語の 2 行が出る。アイコンは Tabler `cloud-upload`。
- 主な変更点（詳細と根拠は各レポート。実機の表記は report-G が正本）:
  - 通知 > デスクトップ通知: 種別トグルに「スケジュール済みジョブの結果」（既定オン。バックグラウンドタスク完了の次、クレジット通知の前）が加わり 8 件に。読み取り専用の行「スマートフォン通知でのこのコンピューター」（在席情報の表示）も追加。実機確認。
  - 音声: 3 サブページすべての先頭にトグル「このアプリで応答を読み上げる」（Desktop 全体の設定で、入力欄の読み上げボタンと同じ）。既存の「応答を読み上げる」(`voice.auto_tts`) はメッセージングと CLI 用。config に `voice.auto_tts_mode`（既定 "all"、voice_only も可）が追加。実機確認。
  - 外観 > 一般: イントロ表示の説明が「ワードマーク」→「ロゴ」（実機の文言は report-G）。空チャットのロゴは翼のイラストに変わった。
  - Browser: 実プロファイルのパネルに「ログイン情報を再インポート」ボタンが加わったが、**設定 > Browser には出ない**。出るのはスキルとツール > ツールセット > ブラウザーの詳細（toolset-detail.tsx:79、report-G 裁定）。
  - モデル > メインモデル: 「適用」後の大型モデル案内は廃止（ソース根拠）。モデルピッカーの「大」タグと脚注も廃止され、「N×」の倍率チップと「1× = {model} の料金」の基準行に（report-E）。
  - プロバイダー: アカウント行のメール表示は**実機では確認できなかった**（書かない）。Qwen Code（qwen-oauth）のログインは提供終了扱い、案内は `hermes model` で API キー型（alibaba-token-plan / alibaba-coding-plan / alibaba）へ。gemini はバンドルプラグイン `google` に移ったが表示名「Google AI Studio」とキーは不変。ローカルモデルに同じタグのまま再取得する更新文言（実機未撮影）。
  - ツールとキー: BRV（ByteRover）・RETAINDB 2 件・QQ / QQBOT 系 8 件の行が消えた（OPTIONAL_ENV_VARS 149→138、追加 0）。実機で BRV / RETAINDB の消滅を確認。
  - メモリ: ByteRover / RetainDB はコアから外れ Hermes Labs プラグイン（カタログ上 community）へ。既存利用者には自動インストールされ、サポート対象外の通知が 1 回出る。新規環境ではメモリプロバイダーの選択肢は「組み込み」のみ（プラグインを入れると増える）。
  - メッセージング（メイン画面）: Feishu/Lark・QQ Bot・DingTalk・Weixin・WeCom・Yuanbao がコア同梱から外れた。プラットフォーム一覧の末尾に「インストール可能」欄が新設され、実機では feishu・homeassistant・qqbot・weixin・xchat（「公式」バッジ）、Stream（「検証済み」バッジ）が並ぶ（カタログ由来で変わりうる）。リリースノートの「Feishu は既定でインストール」は実機（VPS）では未インストール表示だった ─ 書かない。実機のコア一覧には A2A・Buzz もある（同梱か導入済みかは未確認）。
  - **受信トレイ（メイン画面の新ナビ）**: ナビ順は 新しいセッション / スキルとツール / メッセージング / **受信トレイ** / アーティファクト / スケジュール済みジョブ /（カンバン等）。未読数バッジ（99+）。Desktop・Web のチャットから作った cron ジョブ（deliver 省略または origin。Bot Chat 発を除く）の結果が届く。行にジョブ名・「実行中」バッジ・相対時刻・最終応答のプレビュー、右上に更新ボタン。開くと既読。完了済みの項目は返信すると続けて対話でき、実行中は閲覧のみ。新着はトースト、背面時はネイティブ通知、クリックで受信トレイが開く。空表示は「まだ結果はありません」「スケジュール済みジョブが完了すると、その結果がここに届きます。」。**バックエンドが inbox.list に応答しないとナビに出ない**: 実機では This device 接続で表示、VPS 接続では非表示だった（理由未確認）。
  - ステータスバー: プロンプトキャッシュの表示「キャッシュ有効 · 残り時間」/「キャッシュ切れ」（既定表示、キャッシュヒット率の直後。ソース根拠、実機未撮影）。config `prompt_caching.cache_ttl` 既定 "5m"→"auto"。
  - 承認: `approvals.approvers`（["*"]）/ `approvals.approvers_only`（false）追加。承認カードに「フォルダーアクセスが必要です」「サイトへのアクセスが必要です」。`agent.clarify_timeout` 3600→90 秒（UI 無し）。
  - プラグイン導入: 「既に存在」で失敗すると Force スイッチが出る。カタログのデスクトッププラグインは導入後に自動で有効化。
  - Webapp のゲートウェイ画面: 「保存済み接続」セクションと OAuth 貼り付け欄が追加（21_Webアクセス.md:98 の「保存済み接続の管理は Desktop アプリで行う」は古い）。
  - スラッシュコマンド（105→90）: 旧名 21 個は廃止扱いで、打つと実行されず後継の案内だけが返る。`/set-home`→`/sethome`、`/platform`・`/gateway`→`/platforms`、`/snapshot`・`/snap`・`/export`・`/import`→`/backup …`、`/sessions`・`/session`・`/switch`→`/resume`、`/reload-mcp`・`/reload-skills`→`/reload mcp`・`/reload skills`、`/focus`→`/verbose focus`、`/battery`・`/indicator`→`/statusbar …`、`/egress`→`/status`、`/codex-runtime`→`/model --runtime`、`/hatch`・`/generate-pet`→`/pet hatch`、`/subgoal`→`/goal add`、`/commands`→`/help`、`/topup`→`/billing topup`、`/subscription`・`/upgrade`→`/billing upgrade`、`/heartbeat`・`/hb`→`/loop --later --forever`、`/proactive`→`/loop`。新設 `/backup`（スナップショットと共有用プロファイルアーカイブ: snapshot / export / import）、`/billing`（残高とプラン。topup / upgrade）、`/mute`（メッセージング専用。Desktop では使えない）。説明変更 `/stop`（実行中のターンを中断し、このセッションのバックグラウンドのサブエージェントとプロセスを止める）、`/debug`（ログ本文を含まない診断レポート。共有は `/debug upload`）、`/loop`（`--forever`・`--later`・`--until`・`--times`）、`/resume`（過去のセッションを一覧して再開）、`/platforms`（失敗中のプラットフォームの再接続を一時停止・再開）、`/reload`（.env / mcp / skills）。全量は SP/audit/diff-commands.txt と report-C §。
  - 既定値（UI 無し）: 削除 `display.copy_shortcut`、`sessions.cjk_fts`（キー自体が廃止。13_アーカイブ済みチャット.md:104 の記述を消す）、`display.platforms.wecom.streaming`。追加 `agent.codex_request_compression`、`delegation.auto_resume*`、`display.program_resume`/`program_status`、`gateway.sessiondb_loop_guard`、`security.redact_phone_numbers`（true）、`skills.index_desc_limit`（60）、`telegram.extra.plain_drafts`。`voice.*` の削除 17 件は機械比較の偽陽性（定数化しただけで値は不変）。全量 SP/audit/diff-defaults.txt。
- 以前からの誤り（今回の照合で判明、直す）: 05_安全性.md:26,135-136 の「利用統計を収集する」行は実機にもソースにも無い（画面のトグルは「利用統計を Nous と共有する」1 つ）。16_請求.md:115 プランカードに月あたりのクレジット量は出ず価格だけ。補助タスクは実機で 11 件（09_入門コース/05 の「12 件」は誤り）。
- レポート（すべて SP 配下）: report-A.md（ナビ・モデル・プロバイダー・ツールとキー・カタログ）/ report-B.md（外観・音声・Browser・メモリ・既定値）/ report-C.md（ゲートウェイ・通知・プラグイン・メッセージング・スラッシュコマンドとガイド影響箇所 §7）/ report-E.md（受信トレイ・ステータスバー・モデルピッカー・承認カード等）/ report-F.md（vault 各ページの陳腐化候補。最初に自分の担当分を読む）/ report-G-shots-verified.md（実機書き起こしと照合。ガイドとの食い違い一覧あり。実機の表記はここが正本）/ audit/diff-defaults.txt / audit/defaults-new.json / audit/diff-commands.txt / audit/release-v0.23.6.md。
- 食い違いの裁定（report-G 優先）: 再インポートはツールセット側。アカウント行のメール表示は書かない。受信トレイは接続先によって出ないことがある。
- ソース確認が要るなら ~/.hermes/hermes-agent を**読み取りのみ**（`export GIT_NO_LAZY_FETCH=1` を付ける。fetch / checkout / 変更は厳禁）。

## 編集ルール
- 正本は `vault/`。`src/content/docs/` は触らない。既存ページは Edit（部分置換）。Write は新規ページのみ。
- 触ったページの frontmatter を `hermes_version: 0.23.6` / `hermes_commit: 'a6d60eda'`（引用符必須・8 桁）/ `verified: '2026-12-03'` に更新。`status` は実機またはソースで確認できたら `verified`。
- **各ページ本文に版数（v0.23.6 等）を書かない**。「新しく追加された」等の時期表現も避け、現在の仕様として書く。変更の記録は `06_リファレンス/04_変更履歴.md` に集約（担当 W4）。
- 設定ページは「子項目ごとに H2」の構成を維持。サブページ名は実機の日本語表記どおり。
- 表記: ダッシュは `─`（U+2500）1 個、丸数字禁止、em ダッシュ禁止（UI 文言の引用に含まれる場合のみ可）。日本語 UI でも英語のままの項目は英語表記のまま書き「日本語リソース未整備のため英語表示」と注記。
- config キーと既定値は defaults-new.json / diff-defaults.txt で裏取りしてから書く。
- ユーザー固有の値（IP・URL・残高・セッション名・cron 名・パス・ボット名・プロファイル名・認証情報・メール）は書かない。
- WikiLink はパス付き。新規ページ: `vault/03_設定/22_バックアップと移行.md`（title `バックアップと移行`、slug `settings/backup`、sidebar.order 19、W1 が作成）。WikiLink は `[[03_設定/22_バックアップと移行|バックアップと移行]]`。
- 既存ページのファイル名・slug は変えない。sidebar.order は親が再採番済み（プラグイン 20 / 情報 21。触らない）。
- 未確認内容は書かないか「実機未確認」と明記して status: needs-review。
- スクリーンショット: `src/assets/screenshots/` に加工済み WebP を配置（別エージェントが加工中。名前は下の表で確定）。参照記法 `![設定 > モデル 画面](@screenshots/settings-models.webp)`。下の名前表以外は参照しない。alt は画面名で。

### 画像名の表
設定（v0.23.6 で撮り直し、名前は前回と同じ）: settings-models / settings-models-auxiliary / settings-models-subagents / settings-chat / settings-appearance / settings-appearance-theme / settings-appearance-window / settings-workspace / settings-security / settings-browser / settings-passwords / settings-passwords-managers / settings-memory-context / settings-voice / settings-advanced / settings-notifications / settings-billing / settings-providers / settings-providers-apikeys / settings-providers-local / settings-gateway / settings-gateway-registered / settings-web-access / settings-keybinds / settings-keybinds-hud / settings-keybinds-capture / settings-tools-keys / settings-tools-settings / settings-plugins / settings-archived-chats / settings-about / settings-about-uninstall
新規: **settings-backup**（設定 > バックアップと移行）/ **inbox**（受信トレイの空表示）/ **messaging-installable**（メッセージングのプラットフォーム一覧末尾と「インストール可能」欄）
メイン（main-sidebar は撮り直し: This device 接続で受信トレイ入りのナビ）: main-sidebar / bots-tab / bots-menu / cron-jobs / cron-new-job / kanban / skills-tools / skills-toolset / skills-connectors / skills-plugins / messaging / plugin-install-review（main-sidebar 以外は前回撮影のまま）

## 公開基準
手順には前提・操作・期待結果・失敗時の確認先。ページ本文に H1 を書かない。

## 返答様式（40 行以内）
編集したファイル一覧 / 各ファイルの変更要点 1〜3 行 / 追加・変更した画像参照 / 申し送り（索引・変更履歴に反映すべき事項）/ 未確認・判断保留
