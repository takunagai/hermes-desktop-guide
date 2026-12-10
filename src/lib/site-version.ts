// サイトが対応している Hermes Desktop のバージョンと確認日。
// 「バージョンと調査根拠」ページ（reference/version-evidence）の frontmatter を正本にする。

import { getEntry } from "astro:content";

/** バージョンの正本にするページの slug。 */
const VERSION_SOURCE_SLUG = "reference/version-evidence";

export interface SiteVersionInfo {
  version: string;
  verified?: string;
  href: string;
}

export async function getSiteVersionInfo(): Promise<SiteVersionInfo | undefined> {
  const entry = await getEntry("docs", VERSION_SOURCE_SLUG);
  const version = entry?.data.hermes_version;
  if (!version) return undefined;
  return {
    version,
    verified: entry.data.verified,
    href: `/${VERSION_SOURCE_SLUG}/`,
  };
}
