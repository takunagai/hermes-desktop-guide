// サイトの情報設計の正本（ここ 1 か所）。
// ヘッダーのセクション切り替え、サイドバー、トップページ、各セクションの入口ページ、フッターが
// すべてこのデータから作られる。セクションやページを増減するときは、このファイルだけを書き換える。
//
// 決まり:
// - ページは frontmatter の slug で指す。まだ無い slug は黙って飛ばされる（ビルドは止まらない）。
// - 同じページを 2 か所に載せるときは、主な置き場でない方に alias: true を付ける。
//   サイドバーの現在地表示と前後のページ送りは、alias でない方（主な置き場）で決まる。
// - label を省くと、ページの title がそのまま出る。
// - auto を使うと、slug がその接頭辞で始まるページを自動で並べる
//   （入門コースは chapter、それ以外は sidebar.order、最後に title の順）。
// - landing は入口ページの URL（1 階層だけ。例 "/settings/"）。中のページが 2 つ以上あるときだけ
//   入口ページが作られ、1 つならそのページへ直接リンクする。
// - どこにも載せていないページは、リファレンスの末尾の「そのほか」に自動で集まり、ビルド時に警告が出る。

import type { IconName } from "./icons";

/** ページ 1 件。 */
export interface NavPageDefinition {
  slug: string;
  /** サイドバーと一覧での表示名。省くとページの title。 */
  label?: string;
  /** 主な置き場が別にあるページの再掲。 */
  alias?: boolean;
  /** からし色の印を付けて目立たせる（「新しい」「変わった」の合図だけに使う）。 */
  highlight?: string;
}

/** グループの中の小見出し（アプリの設定画面の区切りと同じ名前にする）。 */
export interface NavHeadingDefinition {
  heading: string;
  pages: NavPageDefinition[];
}

/** slug の接頭辞でページを自動で集める指定。 */
export interface NavAutoDefinition {
  auto: string;
}

export type NavGroupChild = NavPageDefinition | NavHeadingDefinition | NavAutoDefinition;

/** セクションの中のまとまり（画面別ガイドではアプリのレールの 1 項目）。 */
export interface NavGroupDefinition {
  id: string;
  label: string;
  icon: IconName;
  description: string;
  landing?: string;
  /** 一本道で読む並び（入門コース）。番号と進み具合を出す。 */
  isCourse?: boolean;
  children: NavGroupChild[];
}

export type NavSectionChild = NavPageDefinition | NavAutoDefinition | NavGroupDefinition;

export interface NavSectionDefinition {
  id: string;
  label: string;
  icon: IconName;
  description: string;
  landing: string;
  children: NavSectionChild[];
}

/** どこにも載っていないページを集めるセクションの id。 */
export const FALLBACK_SECTION_ID = "reference";

/** アプリのレールと同じ並び・同じ名前のグループ（画面別ガイド）の id。トップの図が参照する。 */
export const RAIL_GROUP_IDS = [
  "chat",
  "agents",
  "connections",
  "market",
  "library",
  "routines",
  "settings",
] as const;

export const NAVIGATION: NavSectionDefinition[] = [
  {
    id: "start",
    label: "はじめる",
    icon: "flag",
    description:
      "Hermes Desktop がどんなアプリか、どう入れるか、画面のどこに何があるかを最初に押さえます。",
    landing: "/start/",
    children: [
      { slug: "learn/world", label: "Hermes Desktop とは", alias: true },
      { slug: "learn/install", label: "インストール", alias: true },
      { slug: "start/screen-tour" },
      { slug: "start/interface-modes" },
      { slug: "start/desktop-webapp-cli" },
      {
        slug: "reference/ui-migration",
        label: "v1.0 で変わったこと",
        highlight: "旧版から",
      },
    ],
  },
  {
    id: "screens",
    label: "画面別ガイド",
    icon: "app-window",
    description:
      "アプリの左のレールと同じ並びです。いま開いている画面の名前から、そのまま該当するページへ進めます。",
    landing: "/screens/",
    children: [
      {
        id: "chat",
        label: "チャット",
        icon: "message",
        description:
          "エージェントと会話する画面。入力欄、メッセージ、サイドパネル、ステータスバー。",
        landing: "/chat/",
        children: [
          { slug: "chat/basics" },
          { slug: "chat/composer" },
          { slug: "chat/messages" },
          { slug: "chat/side-panel" },
          { slug: "chat/status-bar" },
          { slug: "basics/projects" },
          { slug: "chat/group-chats" },
          { slug: "chat/command-palette" },
        ],
      },
      {
        id: "agents",
        label: "エージェント",
        icon: "robot",
        description:
          "エージェントの作成と切り替え、エージェントごとの設定（モデル、ツール、安全性、実行環境）。",
        landing: "/agents/",
        children: [
          { slug: "agents/overview" },
          { slug: "agents/settings" },
          // 小見出しは、実機のエージェントのページのセクション名（基本情報 / 思考の仕組み /
          // 利用できるもの / 自動での動作 / 詳細）に合わせる。内部のグループ名（動作・機能・
          // アクセス・実行環境）は画面に出ないので使わない。
          {
            heading: "基本情報",
            pages: [
              { slug: "agents/general" },
              { slug: "settings/chat" },
              { slug: "settings/voice" },
            ],
          },
          {
            heading: "思考の仕組み",
            pages: [
              { slug: "settings/models" },
              { slug: "settings/memory-context" },
              { slug: "settings/providers", alias: true },
            ],
          },
          {
            heading: "利用できるもの",
            pages: [
              { slug: "settings/tools-keys" },
              { slug: "market/skills", alias: true },
              { slug: "market/plugins", alias: true },
              { slug: "settings/browser" },
              { slug: "settings/passwords" },
            ],
          },
          {
            heading: "自動での動作",
            pages: [
              { slug: "channels/overview", label: "チャットアプリ", alias: true },
              { slug: "routines/overview", label: "ルーティン", alias: true },
              { slug: "settings/security" },
            ],
          },
          {
            heading: "詳細",
            pages: [{ slug: "settings/workspace" }, { slug: "settings/advanced", alias: true }],
          },
        ],
      },
      {
        id: "connections",
        label: "接続",
        icon: "circles-relation",
        description: "外のアプリ、MCP サーバー、メッセージングサービスと Hermes をつなぎます。",
        landing: "/connections/",
        children: [
          { slug: "connections/overview" },
          { slug: "settings/mcp" },
          { slug: "channels/overview" },
          { slug: "channels/messaging" },
          { slug: "channels/imessage" },
        ],
      },
      {
        id: "market",
        label: "Hermes Market",
        icon: "plug",
        description: "スキルとプラグインを探して入れる場所。入れたあとのオン・オフと設定。",
        landing: "/market/",
        children: [
          { slug: "market/overview" },
          { slug: "market/plugins" },
          { slug: "market/skills" },
          { slug: "settings/plugins" },
        ],
      },
      {
        id: "library",
        label: "ライブラリ",
        icon: "files",
        description: "エージェントが作成・保存した画像、ファイル、リンクをまとめて見返します。",
        landing: "/library/",
        children: [{ slug: "library/overview" }],
      },
      {
        id: "routines",
        label: "ルーティン",
        icon: "clock",
        description: "決まった時刻や外部からの合図で、エージェントに仕事を始めさせます。",
        landing: "/routines/",
        children: [{ slug: "routines/overview" }, { slug: "routines/inbox-webhooks" }],
      },
      {
        id: "settings",
        label: "設定",
        icon: "settings",
        description:
          "すべてのエージェントに共通する設定。アカウント、プロバイダーとキー、外観、マシン、詳細設定。",
        landing: "/settings/",
        children: [
          {
            heading: "アカウントとデータ",
            pages: [
              { slug: "settings/billing" },
              { slug: "settings/usage" },
              { slug: "settings/archived-chats" },
            ],
          },
          {
            heading: "AI モデル",
            pages: [{ slug: "settings/providers" }],
          },
          {
            heading: "外観と通知",
            pages: [
              { slug: "settings/appearance" },
              { slug: "settings/notifications" },
              { slug: "settings/keybinds" },
            ],
          },
          {
            heading: "コンピューター",
            pages: [
              { slug: "settings/gateway" },
              { slug: "settings/system" },
              { slug: "settings/web-access" },
            ],
          },
          {
            heading: "ヘルプと詳細設定",
            pages: [
              { slug: "settings/about" },
              { slug: "settings/advanced" },
              { slug: "settings/backup" },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "learn",
    label: "学ぶ",
    icon: "book-2",
    description:
      "順番に読んで身に付ける入門コースと、仕組みの解説、目的別のレシピ、運用のガイドです。",
    landing: "/learn/",
    children: [
      {
        id: "course",
        label: "入門コース",
        icon: "school",
        description: "インストールから日々の運用まで、順番に進めれば迷わない一本道です。",
        landing: "/learn/",
        isCourse: true,
        children: [{ auto: "learn/" }],
      },
      {
        id: "concepts",
        label: "概念解説",
        icon: "bulb",
        description: "Hermes がどう動いているのかを、図と言葉で理解します。",
        landing: "/concepts/",
        children: [{ auto: "concepts/" }],
      },
      {
        id: "recipes",
        label: "実践レシピ",
        icon: "tools-kitchen-2",
        description: "やりたいことが決まっているときの、目的別の手順です。",
        landing: "/recipes/",
        children: [{ auto: "recipes/" }],
      },
      {
        id: "guides",
        label: "ガイド",
        icon: "compass",
        description: "設定の選び方、控えの取り方、安全に使うための確認事項です。",
        landing: "/guides/",
        children: [{ auto: "guides/" }],
      },
    ],
  },
  {
    id: "troubleshooting",
    label: "困ったとき",
    icon: "lifebuoy",
    description: "うまく動かないときに、原因を順番に切り分けます。",
    landing: "/troubleshooting/",
    children: [{ auto: "troubleshooting/" }],
  },
  {
    id: "reference",
    label: "リファレンス",
    icon: "list-search",
    description:
      "設定項目の索引、ショートカット、コマンド、旧版との対応表、変更の記録。調べものの入口です。",
    landing: "/reference/",
    children: [
      { slug: "reference/settings-index" },
      { slug: "reference/providers-keys" },
      { slug: "basics/keyboard-shortcuts" },
      { slug: "reference/slash-commands" },
      { slug: "reference/ui-migration", alias: true },
      { slug: "reference/changelog" },
      { slug: "reference/version-evidence" },
      { slug: "reference/official-links" },
    ],
  },
];
