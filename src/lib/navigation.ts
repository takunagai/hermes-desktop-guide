// 解決済みのナビゲーションを、コンテンツコレクションから作って返す。
// 解決の中身（定義との突き合わせ、サイドバー、ページ送り）は src/lib/navigation-model.ts にある。

import { getCollection } from "astro:content";
import {
  type PageInfo,
  type ResolvedNavigation,
  hrefForSlug,
  resolveNavigation,
} from "./navigation-model";

export * from "./navigation-model";

async function loadPageIndex(): Promise<Map<string, PageInfo>> {
  const [docs, tutorials] = await Promise.all([getCollection("docs"), getCollection("tutorials")]);
  const pageBySlug = new Map<string, PageInfo>();

  for (const entry of docs) {
    // 下書きは本番ビルドに含まれないので、ナビにも出さない。
    if (import.meta.env.PROD && entry.data.draft) continue;
    const slug = entry.data.slug;
    if (slug === "index") continue;
    pageBySlug.set(slug, {
      slug,
      href: hrefForSlug(slug),
      title: entry.data.sidebar?.label ?? entry.data.title,
      description: entry.data.description ?? "",
      order: entry.data.sidebar?.order,
      hermesVersion: entry.data.hermes_version,
      verified: entry.data.verified,
    });
  }

  for (const entry of tutorials) {
    const slug = entry.data.slug;
    pageBySlug.set(slug, {
      slug,
      href: hrefForSlug(slug),
      title: entry.data.title,
      description: entry.data.description,
      chapter: entry.data.chapter,
      hermesVersion: entry.data.hermes_version,
      verified: entry.data.verified,
    });
  }

  return pageBySlug;
}

let cachedNavigation: Promise<ResolvedNavigation> | undefined;

async function loadAndResolveNavigation(): Promise<ResolvedNavigation> {
  return resolveNavigation(await loadPageIndex());
}

/** 解決済みのナビゲーション。本番ビルドでは 1 回だけ解決し、開発中は毎回作り直す。 */
export function getNavigation(): Promise<ResolvedNavigation> {
  if (import.meta.env.DEV) return loadAndResolveNavigation();
  cachedNavigation ??= loadAndResolveNavigation();
  return cachedNavigation;
}
