# CLAUDE.md

This file provides guidance to Claude Code when working with code in this repository.

## 応答

日本語で応答する。

## プロジェクト概要

Obsidian VaultのMarkdownをAstro Starlightでドキュメントサイト化し、「Hermes Desktop ガイド」として公開するプロジェクト。Hermes Desktop v1.0.0の新しいインターフェースを基準に、アプリの左のレール（チャット / エージェント / 接続 / Hermes Market / ライブラリ / ルーティン / 設定）と同じ並びの画面別ガイド、入門コース、概念解説、実践レシピ、全設定項目索引を載せる。Cloudflare Workers（Static Assets）へWorkers Builds（GitHub連携）でデプロイする。`main`へpushすると自動でビルド・デプロイされる。

**コンテンツの正本は`vault/`**。`src/content/docs/`と`src/content/tutorials/`は`scripts/preprocess.ts`が毎回再生成するgitignore対象の中間生成物なので直接編集しない。

## コマンド

```bash
npm run dev
npm run build
npm run preview
npm run preprocess
npm run validate:content
npm run lint
npm run format
npm run check
npm test
npm run check:links
npm run quality
npm run deploy
npm run cf:preview
```

`npm run migrate:vault`（`scripts/migrate-vault-ia.ts`）はVault構成の一括再編用で、通常運用では使わない。

## コンテンツパイプライン

```text
vault/ (Obsidian Vault、正本)
    ↓ scripts/preprocess.ts
├─ src/content/docs/ (生成物)
│      ↓ Starlight docsLoader / docsSchema
│  Starlight routes
└─ src/content/tutorials/ (生成物。09_入門コース / 10_概念解説 / 11_実践レシピ)
       ↓ glob ローダー
   src/pages/learn|concepts|recipes/[...slug].astro (TutorialPage でラップ)

サイドバー・ヘッダーのタブ・ページ送り・入口ページ: src/data/navigation.ts から作る
    ↓
Pagefind
    ↓
dist/
```

`astro.config.mjs`の`astro:config:setup`フックでpreprocessを実行する。preprocessが失敗した場合はビルドやdevを停止する。

環境変数による差し替え口（合流前の確認用）:

- `HERMES_VAULT_DIR`: 別の場所のVaultから生成する。`preprocess.ts`のCLI実行と、`astro.config.mjs`のリダイレクト判定（Vaultのslug収集）が読む。出力先は変わらない。
- `HERMES_SCREENSHOTS_DIR`: `@screenshots`エイリアスの実体を別の場所の画面写真に替える。

## preprocess.ts

次を検証・変換する。

1. Markdownを再帰収集する。
2. `title`、`description`、`slug`を検証する（それ以外のfrontmatterは`src/content.config.ts`のスキーマがビルド時に検証する）。
3. basenameとslugの重複を検出する。
4. WikiLinkをfrontmatter `slug`に基づくURLへ変換する。
5. ObsidianコールアウトをStarlight Aside記法へ変換する。
6. コードフェンス内は変換しない。
7. 全検証成功後に`src/content/docs/`と`src/content/tutorials/`を再生成する。チュートリアル3フォルダ（番号プレフィックスを除いた名前が「入門コース」「概念解説」「実践レシピ」のフォルダ）は後者へ振り分ける。
8. `slug: index`のノートはWikiLinkの解決先（`/`）にはなるが、出力しない。トップページは`src/pages/index.astro`が描く。`vault/00_ホーム.md`と`vault/07_ダッシュボード/`は廃止済みで、vaultに無い。

未解決WikiLinkを警告で済ませず、`ContentValidationError`で停止する。

## URL設計

公開URLはファイルパスではなくfrontmatter `slug`から生成する。

```text
03_設定/12_MCP.md → slug: settings/mcp → /settings/mcp/
```

- `slug`はASCII小文字、数字、ハイフン、`/`だけを使う。
- フォルダ再採番やファイル移動でslugを変更しない。画面の名前が変わってもslugは据え置く（例: `settings/gateway`は画面名「マシン」、`settings/archived-chats`は「チャットと履歴」、`settings/billing`は「アカウントとプラン」、`settings/tools-keys`は「ツール」）。
- slugを変更・廃止する場合は`astro.config.mjs`へリダイレクトを追加する。
- リダイレクトは`astro.config.mjs`の2か所で管理する。
  - `legacyRedirects`: 旧番号付きURL（`/01_設定/…`、`/02_ガイド/…`、`/03_リファレンス/…`）と、統合済みの旧`getting-started/*`・`basics/*`（5本）。
  - `retiredPageRedirects`: v1.0.0対応で廃止した旧ダッシュボード4ページ（`dashboard/profiles`→`agents/overview`、`dashboard/skills-hub`→`market/overview`、`dashboard/artifacts`→`library/overview`、`dashboard/bots`→`chat/group-chats`）。旧slugがvaultに無く、送り先slugがvaultにあるときだけ出す。
- 入口ページ（`/start/`、`/screens/`、`/chat/`、`/agents/`、`/connections/`、`/market/`、`/library/`、`/routines/`、`/settings/`、`/learn/`、`/concepts/`、`/recipes/`、`/guides/`、`/troubleshooting/`、`/reference/`）と同じslugのページを作ると、その入口ページは作られない。

## WikiLink

パス付き形式を基本とする。

```md
[[03_設定/12_MCP|MCP]]
[[03_設定/08_詳細#ターミナルのバックエンド|ターミナルのバックエンド]]
```

basenameだけのリンクも一意なら解決できるが、basename重複はビルドエラーになる。新規リンクではパスを明示する。フォルダ名に空白を含むもの（`16_Hermes Market`）もパスのまま書く。

## Vault構成

```text
vault/
├── 02_基本操作/            ショートカット一覧、プロジェクト
├── 03_設定/                設定ページ（エージェント設定と全体の設定が混在。接頭辞は画面の並びと無関係）
├── 04_ガイド/
├── 05_トラブルシューティング/
├── 06_リファレンス/        全設定項目索引、調査根拠、公式リンク、変更履歴、移行ガイドなど
├── 08_連携/                メッセージング連携
├── 09_入門コース/          ─ tutorials コレクション
├── 10_概念解説/            ─ tutorials コレクション
├── 11_実践レシピ/          ─ tutorials コレクション
├── 12_はじめる/
├── 13_チャット/
├── 14_エージェント/
├── 15_接続/
├── 16_Hermes Market/
└── 17_ライブラリとルーティン/
```

数字プレフィックスはObsidian内の整理用。公開URLやサイト上の並びには使わない。サイト上の並びとセクションへの振り分けは`src/data/navigation.ts`が決める。`03_設定`の接頭辞と画面の対応は`KNOWN_ISSUES.md`にある。

## Content Collection

`src/content.config.ts`は2つのコレクションを定義する。`docs`はStarlightの`docsLoader()`と`docsSchema()`を使う。`tutorials`は`glob`ローダーで`src/content/tutorials/`を読み、動的ルート側で`StarlightPage`にラップする。

追加フィールド（両コレクション共通）:

| フィールド | 用途 |
|---|---|
| `slug` | 恒久URL |
| `aliases` | Obsidian aliases |
| `app_path` | アプリでの場所（例: `["設定", "外観"]`）。PageTitleがパンくずとして出す |
| `tags` | 検索・分類 |
| `audience` | 想定読者 |
| `platforms` | 対象OS |
| `status` | `verified` / `needs-review` |
| `hermes_version` | 対象バージョン |
| `hermes_commit` | 対象コミット（引用符付きの8桁） |
| `verified` | 実機・内容確認日 |

`verified`はYAML Dateを`YYYY-MM-DD`文字列へ正規化する。

`sidebar.order`は、`navigation.ts`の`auto`で集めるグループ（概念解説・実践レシピ・ガイド・困ったとき）の並びにだけ使われる。入門コースは`chapter`で並ぶ。

`tutorials`固有のフィールド:

| フィールド | 用途 |
|---|---|
| `goal` | その章で達成すること |
| `prerequisite` | 前提となる章・ページ |
| `chapter` | 入門コースの章番号 |

## ナビゲーション（src/data/navigation.ts）

サイドバー、ヘッダーのセクションのタブ、トップ、入口ページ、前後のページ送り、フッターは、すべて`src/data/navigation.ts`の`NAVIGATION`から作る。`astro.config.mjs`に`sidebar`は書かない。

- 構成は「セクション > グループ > （小見出し） > ページ」。セクションは はじめる / 画面別ガイド / 学ぶ / 困ったとき / リファレンス の5つ。画面別ガイドの中に、アプリのレールと同じ並びのグループ（チャット / エージェント / 接続 / Hermes Market / ライブラリ / ルーティン / 設定）がある。学ぶの中は 入門コース / 概念解説 / 実践レシピ / ガイド。
- ページは`slug`で指す。存在しないslugは黙って飛ばされる（ビルドは止まらない）。slugの誤字は検出されない。
- 同じページを2か所に載せるときは、主な置き場でない方に`alias: true`を付ける。現在地の表示と前後のページ送りは、`alias`でない方で決まる。
- `label`を省くとページのtitleが出る。`highlight`は「新しい・変わった」の合図（からし色の印）だけに使う。
- `auto: "接頭辞/"`は、slugがその接頭辞で始まるページを自動で並べる（`chapter`、`sidebar.order`、titleの順）。
- `landing`は入口ページのURL（1階層だけ）。中のページが2つ以上あり、同じslugのページが無いときだけ入口ページが作られる。1ページだけのグループはそのページへ直接リンクする。
- どこにも載せていないページは、リファレンス末尾の「そのほか」に集まり、ビルド時に警告が出る。
- 解決処理は`src/lib/navigation-model.ts`（Astroに依存しない。`scripts/tests/navigation.test.ts`が検証する）、コレクションの読み込みは`src/lib/navigation.ts`。

## ページやセクションを増減するとき

| やること | 直す場所 |
|---|---|
| ページを足す | `vault/`にMarkdownを置く（title・description・一意のslug）。`src/data/navigation.ts`の該当グループにslugを足す。`auto`のグループ（`learn/`・`concepts/`・`recipes/`・`guides/`・`troubleshooting/`）はslugの接頭辞が合えば自動で載る |
| ページを別の場所にも出す | 2か所目に`alias: true`で足す |
| ページを廃止する | vaultのファイルを消す。`navigation.ts`から外す。WikiLinkと`src/data/home.ts`の`slugs`候補を直す。`astro.config.mjs`の`legacyRedirects`か`retiredPageRedirects`に送り先を足す |
| slugを変える | 原則変えない。変えるなら`astro.config.mjs`にリダイレクトを足す |
| グループを足す | `navigation.ts`の`NAVIGATION`にグループを足す。アイコンは`src/data/icons.ts`の`ICONS`にあるものから選ぶ（無ければ足す）。`landing`を付けると入口ページが自動で作られる |
| セクションを足す | `NAVIGATION`にセクション（`landing`は必須）を足す。ヘッダーのタブは`NAVIGATION`の並びのまま出る |
| レールの項目が変わった | `navigation.ts`の`RAIL_GROUP_IDS`（トップの図の項目）と、画面別ガイドのグループを揃える |
| チャット画面の図の領域が変わった | `src/data/home.ts`の`APP_MAP_REGIONS` |
| トップの「やりたいことから探す」を変える | `src/data/home.ts`の`HOME_TASKS`（`slugs`は候補を順に並べ、最初に存在するページへつなぐ） |
| サイトの更新を記録する | `src/data/site-updates.ts`の先頭に足す（トップには先頭3件が出る）。製品側の変更は`vault/06_リファレンス/04_変更履歴.md` |
| 設定画面の数・項目数が変わった | `src/data/home.ts`の`SETTINGS_INDEX_FACTS` |
| 対応バージョンを上げる | `vault/06_リファレンス/02_バージョンと調査根拠.md`のfrontmatter（ヘッダーの対応バージョンはここから取る）。ほかのページは「バージョン追従」の手順で一括更新する |
| 入門コース・概念解説・実践レシピと同じ扱いのフォルダを足す | `scripts/preprocess.ts`の`TUTORIAL_FOLDER_LABELS`、`src/pages/<名前>/[...slug].astro`、`navigation.ts`の`auto` |

## Starlight

Starlight標準機能を使う:

- Pagefind全文検索
- サイドバー（中身は`routeData.ts`で差し替え。開閉状態の保存は標準のSidebarPersister）
- デスクトップ・モバイル目次
- 前後ナビゲーション（中身は同じく差し替え）
- ダークモード
- 404ページ（独自`src/pages/404.astro`。`disable404Route: true`でStarlight標準404ルートは無効化）
- Skip LinkとアクセシブルなモバイルUI
- `draft`の本番除外

独自JavaScriptで検索、テーマ、サイドバー、TOCを再実装しない。

上書きコンポーネントは`astro.config.mjs`の`components`にある7つ。

| コンポーネント | 役割 |
|---|---|
| `Header.astro` | サイト名、セクションのタブ（`SectionTabs.astro`。50rem以上で出る。50〜66remは余白を詰め、サイト名の「ガイド」・検索の文字・GitHubリンクを畳む。50rem未満はメニュー内で切り替える）、検索、GitHubリンク、テーマ切り替え |
| `SiteTitle.astro` | サイト名と対応バージョン（`src/lib/site-version.ts`が`reference/version-evidence`のfrontmatterから取る） |
| `Sidebar.astro` | いまのセクションの木だけを出す。上にセクション名と切り替え。木の描画は`NavSublist.astro` |
| `PageTitle.astro` | タイトル、`app_path`、確認情報（status・確認日・対象バージョン）、入門コースの章の進み具合 |
| `MarkdownContent.astro` | 標準の入れ物に、画像の拡大表示（`ImageZoom.astro`、`<dialog>`）と、コードブロック・表の名前づけ（`CodeBlockNames.astro`、`TableScrollRegions.astro`）を足す |
| `Footer.astro` | 対象コミットとタグ、前後のページ送り、サイト共通のフッター |
| `Search.astro` | Starlight標準Searchの複製に`kbd`の`aria-hidden`（WCAG 2.5.3対応）を足したもの。検索機能そのものは標準のPagefind |

サイドバーと前後のページ送りは`routeMiddleware`（`src/routeData.ts`）が`starlightRoute.sidebar`・`pagination`を`navigation.ts`の定義で差し替える。同じ場所で`Astro.locals.hermesNavigation`（解決済みのナビゲーションと現在地）を入れる。自作ページは描画前に`Astro.locals.hermesPage`（`home` / `landing` / `chapter` / `not-found`）を入れ、PageTitleとFooterが読む。型は`src/env.d.ts`。

自作ページ:

- `src/pages/index.astro`: トップ。文言と行き先は`src/data/home.ts`と`src/data/site-updates.ts`。「アプリの画面から探す」の図は`src/components/home/AppMap.astro`。
- `src/pages/[landing].astro`: セクションとグループの入口ページ（`/settings/`、`/agents/`、`/learn/`など）を、`navigation.ts`と実在するページから自動で作る。ページを足しても直さない。`/screens/`にはAppMapを出す。部品は`PageRows.astro`。
- `src/pages/learn|concepts|recipes/[...slug].astro`: tutorialsコレクションの描画。共通部品は`src/components/tutorial/TutorialPage.astro`と`ChapterProgress.astro`。
- `src/pages/404.astro`: 旧版から来た人向けの案内を含む。
- 検索の大きな入口は`SearchTrigger.astro`（トップと404）。押すと標準の検索を開くだけで、検索は作り直さない。

検索・コードブロック・表のアクセシビリティ対応（いずれも`astro.config.mjs`から読み込む）:

- 検索文言の日本語化: Starlight標準の日本語訳に`pagefind.*`のキーが無いため、プラグイン`searchTranslationsJa`が`i18n:setup`の`injectTranslations`で件数表示などを渡す。置き換え記号（`[COUNT]`など）はPagefindの仕様どおり。
- コードブロック: `scripts/expressive-code-focusable-pre.ts`（Expressive Codeプラグイン）が書き出し時に`<pre>`へ`tabindex="0"`を付け、`src/components/CodeBlockNames.astro`が横にあふれるブロックにだけ`role="region"`と「コードブロック N」の名前を足す（あふれなければ外す）。キーボードで横スクロールできるようにする（axeの`scrollable-region-focusable`）のと、名前の無いregionが並ぶのを避ける（`landmark-unique`）ため。
- 表: `scripts/rehype-scrollable-table.ts`（rehypeプラグイン）が本文の`table`を`div.hd-table-scroll`（`tabindex="0"`、名前は`data-label`）で包み、`src/components/TableScrollRegions.astro`があふれた表にだけ`role="region"`と「表: 直前の見出し」の名前を足す（同名は「（2）」と番号）。表そのものに`tabindex`や`role`を付けると表の意味が消えるため、包む側が受け持つ。

ヘッダーのソーシャルリンク（`astro.config.mjs`の`social`）はこのガイド自身のリポジトリ`https://github.com/takunagai/hermes-desktop-guide`を指す。公式リポジトリ`NousResearch/hermes-agent`への導線はリファレンス「公式リンク集」（`vault/06_リファレンス/03_公式リンク集.md`）とフッターで確保し、ヘッダーには公式リンクを置かない。

## CSS・アイコン

`src/styles/`は役割で3枚に分ける。`astro.config.mjs`の`customCss`がこの順で読む。

| ファイル | 役割 |
|---|---|
| `tokens.css`（約200行） | デザイントークン（`--hd-*`）と、Starlightの`--sl-*`への流し込み。欧文表示フォント（Sofia Sans Extra Condensed、`public/fonts/`）の`@font-face` |
| `chrome.css`（約300行） | サイトの枠（ヘッダー・サイドバー・目次・ページ送り・検索）の色と罫 |
| `prose.css`（約300行） | 本文のMarkdown要素の見た目。`.not-content`の中（自作の部品）には効かせない |

配色は墨・紙・コバルトの3色に、差し色のからし1色（「新しい・変わった」の合図だけ）。Starlightの層（`@layer starlight.*`）より後に効かせるため、`tokens.css`は層に入れずに書く。

部品固有の装飾は各`.astro`の`<style>`に置く。新規の装飾は原則コンポーネントスコープで書き、3つのCSSを増やさない。Starlight標準のアクセシビリティ（フォーカス、`prefers-reduced-motion`など）を壊す上書きを避ける。

アイコンは`src/data/icons.ts`の`ICONS`（Tabler Icons 3.44.0のoutline、`<svg>`の内側だけを1行で持つ。足し方はファイル先頭のコメント）を、`src/components/Icon.astro`がインライン`<svg>`で描く。線は`currentColor`、`aria-hidden`の飾りとして使い、意味は隣の文字で伝える。`navigation.ts`のセクション・グループの`icon`は`IconName`型で縛られる。

## 画像

画像は`src/assets/`に置き、viteエイリアス経由で参照する。Astroが最適化してWebPで配信する（sharp、quality 78 / effort 6）。

| エイリアス | 実体 | 用途 |
|---|---|---|
| `@editorial` | `src/assets/editorial/` | 挿絵・イメージ画像 |
| `@screenshots` | `src/assets/screenshots/`（`HERMES_SCREENSHOTS_DIR`で差し替え可） | 実機スクリーンショット |

```md
![](@editorial/editorial-05-girl-subagents.webp)
![設定 > 外観 の画面](@screenshots/settings-appearance.webp)
```

Vaultからの相対パス参照は使わない。スクリーンショットの一覧・撮影条件・マスク方針は`src/assets/screenshots/manifest.md`が正本。

挿絵`editorial-01`〜`20`は、`src/components/EditorialPlate.astro`（額装した小さめのプレート。ダークでは明るさを落とし縁を墨へなじませる。値は`tokens.css`の`--hd-plate-*`）で、入口ページ（`[landing].astro`）と入門コースの章扉（`PageTitle.astro`）にだけ置く。どの入口・章にどの絵を出すかの正本は`src/data/illustrations.ts`（入口はlandingのURL、章はslugで指す。載っていなければ出さない）。設定・索引などの参照ページには置かない。`editorial-21`・`22`はトップと404で直接使う。

- 画面写真（`@screenshots/…`）は、altが本文にキャプションとして出る（`scripts/remark-figure-caption.ts`。`astro.config.mjs`の`markdown.processor`で有効化）。画面を説明する文にする。挿絵（`@editorial/…`）には出ない。
- 図のSVGは`public/diagrams/`に置き、`/diagrams/xxx.svg`の絶対パスで参照する（`prose.css`に専用のスタイルがある）。本文から参照しているのは`mcp.svg`と`skills-tools.svg`だけ。ほかの4つは旧語を含むため外してある（`TODO.md`）。

## バージョン追従

Hermes Desktopの新バージョンへ追従する手順の正本は`/hermes-version-update`スキル（`.claude/skills/hermes-version-update/`）。実機チェックアウト`~/.hermes/hermes-agent`を読み取り専用で参照し、`scripts/hermes-audit/`のスクリプト（`preflight.sh`、`bump_frontmatter.sh`、`check_refs.sh`、差分抽出の`diff_json.py`・`extract_*.py`、スクリーンショット撮影・加工用の`capture/`とPython群）で差分抽出から整合チェックまでを行う。v1.0.0以降の読み替えはSKILL.mdの「v1.0.0 以降（新しいインターフェース）での読み替え」の節、ガイドの構成・各ページの担当・用語・frontmatterの決まりは`templates/writer-common-v1.md`が正本。

追従時は`KNOWN_ISSUES.md`、READMEのfrontmatter例、`docs/`の版数記述、`src/data/home.ts`の`SETTINGS_INDEX_FACTS`、`src/data/site-updates.ts`も併せて見直す。

## コンテンツ公開基準

- `title`、`description`、`slug`がある。
- 本文だけで閲覧者の目的を少なくとも1つ達成できる。
- 内容のない「準備中」ページを公開しない。
- 手順には前提、操作、期待結果、失敗時の確認先を含める。
- 文体は「です・ます調」（表のセルと箇条書きは体言止めでよい）。
- 用語は新しいインターフェースの表記に揃える: エージェント（旧プロファイル）、チャット（旧セッション）、マシン（旧ゲートウェイ）、ルーティン（旧スケジュール・Cronジョブ）、ライブラリ（旧アーティファクト）。CLIのコマンド名・設定キー（`hermes gateway`、`gateway.*`など）は元の語のまま。
- 本文に版数（v1.0.0など）や「新しく追加された」のような時期の表現を書かない。いまの仕様として書く。例外は`reference/ui-migration`と`06_リファレンス`の履歴系ページ。
- 画面を解説するページには`app_path`（アプリでの場所）を付ける。
- 設定への経路は実機のパンくずで書く。全体の設定のうち設定ホームに行として並ばないページ（モデル、チャット、ワークスペース、安全性、ブラウザー、パスワードとログイン、メモリとコンテキスト、音声、プロバイダー、ツールとキー、バックアップと移行、プラグイン）は「設定 › ◯◯（⌘Kで開く）」と書く。「設定 › 詳細 › ◯◯」と書いてよいのは詳細の5つのタブだけ。
- エージェント側の経路は、エージェントのページのセクション名と行の名前で書く（`app_path`も同じ。例: `["エージェント", "思考の仕組み", "AI モデル"]`）。
- ユーザー固有の値（エージェント名、チャット名、マシン名、URL、メール、パス、残高など）は書かない。
- 日本語UIでも英語表示の箇所は、画面どおり英語で書き、日本語の説明を添える。
- 実機で確認できなかった内容は`status: needs-review`とし、本文に「実機未確認」と明記する。設定項目の既定値や設定キーが裏取りできない欄は、空けずに「未確認」と書く。
- ページ本文にH1を書かない。H1はStarlight PageTitleが生成する。

## 品質ゲート

実装後は`npm run quality`（lint → 型 → テスト → ビルド → リンク検査）を実行する。個別には次を確認する。

1. Biome
2. Astro型チェック
3. テスト（preprocess、ナビゲーション、画像キャプション）
4. 本番ビルド
5. 内部リンクとアンカー
6. Pagefindインデックス
7. ブラウザでデスクトップ・モバイル・キーボード操作

## デプロイ

Cloudflare Workers（Static Assets）にWorkers Builds（GitHub連携）でデプロイする。SSRアダプタは使わない（純静的サイト）。

- 設定ファイルは`wrangler.jsonc`。`assets.directory`は`./dist`、`not_found_handling`は`404-page`（`src/pages/404.astro`を配信）。
- ビルドコマンド`npm run build`、デプロイコマンド`npx wrangler deploy`をWorkers Builds側で実行する。
- `main`へpushすると本番デプロイ、非本番ブランチは`npx wrangler versions upload`でプレビューが作られる。
- ビルド環境のNodeは`.nvmrc`（22）で固定する。
- 公開URLはカスタムドメイン`https://hermes.ai-deck.app`。`wrangler.jsonc`の`routes`で`custom_domain`紐付け済み。workers.dev URLは`workers_dev: false`で無効化済み（公開はカスタムドメインに一本化）。
- `astro.config.mjs`の`site`は`https://hermes.ai-deck.app`。canonical・OGP絶対URL・sitemap（`/sitemap-index.xml`）が有効。`public/robots.txt`がsitemapを参照する。
- `public/.assetsignore`は`.DS_Store`を配信物から外す（`dist`にコピーされたmacOSのメタファイルを公開しない）。
- ローカルから手動デプロイする場合は`npm run deploy`（`astro build && wrangler deploy`）。
- 非本番ブランチのプレビューは`wrangler.jsonc`の`preview_urls: true`で有効。workers.dev を再び有効化する場合は`workers_dev`を`true`に戻す。

## 重要な注意事項

- Vaultはリポジトリ内の`vault/`にあり、これが正本。Obsidianで`vault/`をVaultとして開いて編集する。
- `src/content/docs/`と`src/content/tutorials/`を直接編集しない。
- 本番URLは`https://hermes.ai-deck.app`で確定（`site`・canonical・sitemap設定済み）。
- `vault/`全体（`.obsidian/`含む）はBiome対象外（`biome.json`の`files.ignore`に`vault`）。
- ナビゲーションの定義（`src/data/navigation.ts`）は、存在しないslugを黙って飛ばす。ページを足す・消す・slugを変えるときは、ビルドの警告（「そのほか」に集まったページ）と、ビルド後のサイドバー・入口ページで確認する。`npm test`のナビゲーションのテストは定義の整合（idの重複、入口が1階層、主な置き場が1つ）を見るだけで、slugがvaultに実在するかは見ない。
