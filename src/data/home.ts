// トップページの中身のうち、文言と行き先を決めるデータ（ここ 1 か所）。
// 行き先は slug の候補を順に並べ、最初に存在するページへつなぐ。どれも無い項目は出さない
// （「アプリの画面から探す」の図の領域は、リンクにせず名前だけを出す）。

/** 全設定項目索引の数字。確定した値が届くまでは undefined のままにし、文言に数字を出さない。 */
export const SETTINGS_INDEX_FACTS: {
  screenCount: number | undefined;
  itemCount: number | undefined;
} = {
  // エージェント設定 16 セクション + 全体の設定 14 画面（2026-12-10、v1.0.0 の索引から）。
  screenCount: 30,
  itemCount: 370,
};

/**
 * ヒーローのすぐ下に出す、旧版から来た人への案内。
 * 行き先のページ（slugs の先頭から順に、存在するもの）が無い間は、帯ごと出さない。
 */
export const MIGRATION_NOTICE = {
  mark: "v1.0",
  text: "アプリの画面が新しくなりました。前の版の設定や画面がどこへ移ったかは、対応表で確かめられます。",
  linkLabel: "移行ガイドを開く",
  slugs: ["reference/ui-migration"],
} as const;

/** 全設定項目索引のページ。 */
export const SETTINGS_INDEX_SLUG = "reference/settings-index";
/** 変更履歴のページ（「最近の更新」の続き）。 */
export const CHANGELOG_SLUG = "reference/changelog";
/** 確認方法を説明するページ。 */
export const VERSION_EVIDENCE_SLUG = "reference/version-evidence";
/** 公式リンク集のページ。 */
export const OFFICIAL_LINKS_SLUG = "reference/official-links";

export interface HomeTask {
  label: string;
  description: string;
  /** 行き先の候補（先頭から順に、存在するページを使う）。 */
  slugs: string[];
  /** からし色の印（「新しい・変わった」の合図だけに使う）。 */
  highlight?: string;
}

/** やりたいことから探す。 */
export const HOME_TASKS: HomeTask[] = [
  {
    label: "はじめて使う",
    description: "インストールから最初のチャットまで、入門コースを順に進めます。",
    slugs: ["learn/world", "learn/install"],
  },
  {
    label: "旧版から上がってきた",
    description: "あの設定や画面がどこへ移ったかを、対応表で確かめます。",
    slugs: ["reference/ui-migration", "reference/changelog"],
    highlight: "v1.0",
  },
  {
    label: "モデルと API キーを設定する",
    description: "プロバイダーにサインインし、使うモデルを選びます。",
    slugs: ["settings/providers", "settings/models"],
  },
  {
    label: "安全に使う",
    description: "承認の求め方、実行してよい範囲、守るべきファイルを決めます。",
    slugs: ["settings/security", "guides/safe-configuration"],
  },
  {
    label: "エージェントを使い分ける",
    description: "役割ごとにエージェントを作り、設定を別々に持たせます。",
    slugs: ["agents/overview", "agents/settings"],
  },
  {
    label: "外のアプリやチャットとつなぐ",
    description: "MCP サーバーやメッセージングサービスを接続します。",
    slugs: ["connections/overview", "channels/overview", "settings/mcp"],
  },
  {
    label: "定期実行で自動化する",
    description: "決まった時刻に、エージェントへ仕事を始めさせます。",
    slugs: ["routines/overview", "recipes/schedule-automation"],
  },
  {
    label: "うまく動かない",
    description: "症状から原因を順番に切り分けます。",
    slugs: ["troubleshooting/first-response"],
  },
];

export interface AppMapRegion {
  id: "chat-list" | "conversation" | "composer" | "side-panel" | "status-bar";
  label: string;
  hint: string;
  slugs: string[];
}

/** 「アプリの画面から探す」の図のうち、チャット画面の 5 つの領域。 */
export const APP_MAP_REGIONS: AppMapRegion[] = [
  {
    id: "chat-list",
    label: "チャットの一覧",
    hint: "ピン留め、グループチャット、エージェントごとのチャット",
    slugs: ["chat/basics"],
  },
  {
    id: "conversation",
    label: "会話",
    hint: "メッセージの見方と、実行前の承認",
    slugs: ["chat/messages"],
  },
  {
    id: "composer",
    label: "入力欄",
    hint: "モデルの選択、添付、音声入力",
    slugs: ["chat/composer"],
  },
  {
    id: "side-panel",
    label: "サイドパネル",
    hint: "ファイル、レビュー、ターミナル、ブラウザー",
    slugs: ["chat/side-panel"],
  },
  {
    id: "status-bar",
    label: "ステータスバー",
    hint: "作業フォルダ、承認モード、バージョン",
    slugs: ["chat/status-bar"],
  },
];

/** 図のレール下部と検索。レールの主な項目は src/data/navigation.ts の RAIL_GROUP_IDS から出す。 */
export const APP_MAP_EXTRAS = {
  search: {
    label: "検索",
    hint: "コマンドパレットとクイック入力",
    slugs: ["chat/command-palette"],
  },
  notifications: {
    label: "通知",
    hint: "通知の出し方と、受け取る内容",
    slugs: ["settings/notifications"],
  },
} as const;

/** レールの上段（アプリと同じ並び）と下段（設定）の分け方。 */
export const APP_MAP_RAIL_BOTTOM_GROUP_ID = "settings";
