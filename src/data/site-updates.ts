// サイトの更新の記録（ここ 1 か所）。新しいものを先頭に足す。
// トップページには先頭の 3 件が出る。全件と製品側の変更は「変更履歴」のページにある。

export interface SiteUpdate {
  /** YYYY-MM-DD */
  date: string;
  summary: string;
}

/** トップページに出す件数。 */
export const HOME_UPDATE_LIMIT = 3;

export const SITE_UPDATES: SiteUpdate[] = [
  {
    date: "2026-12-10",
    summary:
      "Hermes Desktop v1.0.0 の新しいインターフェースに合わせて全ページを書き直し、サイトを作り直しました。",
  },
];
