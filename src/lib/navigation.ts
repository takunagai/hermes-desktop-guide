// src/data/navigation.ts の定義を、実際に存在するページと突き合わせて解決する。
// 無い slug は飛ばし、載せ忘れたページは「そのほか」に集める。
// サイドバー（Starlight の route data の形）と前後のページ送りもここで組み立てる。

import { getCollection } from "astro:content";
import type { IconName } from "../data/icons";
import {
  FALLBACK_SECTION_ID,
  NAVIGATION,
  type NavGroupChild,
  type NavGroupDefinition,
  type NavPageDefinition,
  type NavSectionChild,
} from "../data/navigation";

/** コレクションから読んだページ 1 件の要約。 */
export interface PageInfo {
  slug: string;
  href: string;
  title: string;
  description: string;
  chapter?: number;
  order?: number;
  hermesVersion?: string;
  verified?: string;
}

export interface ResolvedPage {
  kind: "page";
  slug: string;
  href: string;
  label: string;
  title: string;
  description: string;
  isAlias: boolean;
  /** この掲載が、そのページの主な置き場か。 */
  isOwner: boolean;
  highlight?: string;
  chapter?: number;
}

export interface ResolvedHeading {
  kind: "heading";
  label: string;
  pages: ResolvedPage[];
}

export interface ResolvedGroup {
  kind: "group";
  id: string;
  label: string;
  icon: IconName;
  description: string;
  href: string;
  /** 入口ページを持つときだけ、その URL。 */
  landingPath?: string;
  isCourse: boolean;
  children: Array<ResolvedPage | ResolvedHeading>;
  pages: ResolvedPage[];
}

export interface ResolvedSection {
  id: string;
  label: string;
  icon: IconName;
  description: string;
  href: string;
  landingPath?: string;
  children: Array<ResolvedPage | ResolvedGroup>;
  pages: ResolvedPage[];
}

export interface Landing {
  path: string;
  section: ResolvedSection;
  group?: ResolvedGroup;
}

export interface ResolvedNavigation {
  sections: ResolvedSection[];
  landings: Map<string, Landing>;
  pageBySlug: Map<string, PageInfo>;
  ownerSectionIdBySlug: Map<string, string>;
}

/** サイドバーのリンク。Starlight の SidebarLink と同じ形に、表示用の項目を足したもの。 */
export interface NavSidebarLink {
  type: "link";
  label: string;
  href: string;
  isCurrent: boolean;
  badge: undefined;
  attrs: Record<string, never>;
  icon?: IconName;
  chapter?: number;
  highlight?: string;
}

/** サイドバーのグループ。variant が heading のものは、開閉しない小見出しとして描く。 */
export interface NavSidebarGroup {
  type: "group";
  label: string;
  entries: NavSidebarEntry[];
  collapsed: boolean;
  badge: undefined;
  icon?: IconName;
  variant: "group" | "heading";
}

export type NavSidebarEntry = NavSidebarLink | NavSidebarGroup;

/** これより多いページを持つセクションでは、サイドバーのグループを既定で畳む。 */
const COLLAPSE_GROUPS_OVER_PAGE_COUNT = 24;
const UNLISTED_GROUP_ID = "unlisted";

/** URL のパスを「先頭と末尾にスラッシュ」の形へ揃える。 */
export function normalizePath(pathname: string): string {
  const withoutIndex = pathname.replace(/index\.html$/, "").replace(/\.html$/, "/");
  const trimmed = withoutIndex.replace(/^\/+|\/+$/g, "");
  return trimmed === "" ? "/" : `/${trimmed}/`;
}

export function hrefForSlug(slug: string): string {
  return `/${slug}/`;
}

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

function comparePagesForAutoListing(first: PageInfo, second: PageInfo): number {
  const firstRank = first.chapter ?? first.order ?? Number.POSITIVE_INFINITY;
  const secondRank = second.chapter ?? second.order ?? Number.POSITIVE_INFINITY;
  if (firstRank !== secondRank) return firstRank - secondRank;
  return first.title.localeCompare(second.title, "ja");
}

function resolvePage(
  definition: NavPageDefinition,
  pageBySlug: Map<string, PageInfo>,
): ResolvedPage | undefined {
  const page = pageBySlug.get(definition.slug);
  if (!page) return undefined;
  return {
    kind: "page",
    slug: page.slug,
    href: page.href,
    label: definition.label ?? page.title,
    title: page.title,
    description: page.description,
    isAlias: definition.alias === true,
    isOwner: false,
    highlight: definition.highlight,
    chapter: page.chapter,
  };
}

function resolveAutoPages(prefix: string, pageBySlug: Map<string, PageInfo>): ResolvedPage[] {
  return Array.from(pageBySlug.values())
    .filter((page) => page.slug.startsWith(prefix))
    .sort(comparePagesForAutoListing)
    .map((page) => ({
      kind: "page" as const,
      slug: page.slug,
      href: page.href,
      label: page.title,
      title: page.title,
      description: page.description,
      isAlias: false,
      isOwner: false,
      chapter: page.chapter,
    }));
}

function resolveGroupChildren(
  children: NavGroupChild[],
  pageBySlug: Map<string, PageInfo>,
): Array<ResolvedPage | ResolvedHeading> {
  const resolved: Array<ResolvedPage | ResolvedHeading> = [];
  for (const child of children) {
    if ("auto" in child) {
      resolved.push(...resolveAutoPages(child.auto, pageBySlug));
    } else if ("heading" in child) {
      const pages = child.pages
        .map((page) => resolvePage(page, pageBySlug))
        .filter((page): page is ResolvedPage => page !== undefined);
      if (pages.length > 0) resolved.push({ kind: "heading", label: child.heading, pages });
    } else {
      const page = resolvePage(child, pageBySlug);
      if (page) resolved.push(page);
    }
  }
  return resolved;
}

function flattenGroupPages(children: Array<ResolvedPage | ResolvedHeading>): ResolvedPage[] {
  return children.flatMap((child) => (child.kind === "heading" ? child.pages : [child]));
}

function resolveGroup(
  definition: NavGroupDefinition,
  pageBySlug: Map<string, PageInfo>,
): ResolvedGroup | undefined {
  const children = resolveGroupChildren(definition.children, pageBySlug);
  const pages = flattenGroupPages(children);
  if (pages.length === 0) return undefined;
  return {
    kind: "group",
    id: definition.id,
    label: definition.label,
    icon: definition.icon,
    description: definition.description,
    href: pages[0].href,
    isCourse: definition.isCourse === true,
    children,
    pages,
  };
}

function isGroupDefinition(child: NavSectionChild): child is NavGroupDefinition {
  return "children" in child;
}

function flattenSectionPages(children: Array<ResolvedPage | ResolvedGroup>): ResolvedPage[] {
  return children.flatMap((child) => (child.kind === "group" ? child.pages : [child]));
}

/** 入口ページを持てるか: 中のページが 2 つ以上あり、同じ URL のページが無いこと。 */
function canHaveLanding(
  landing: string | undefined,
  pageCount: number,
  pageBySlug: Map<string, PageInfo>,
): landing is string {
  if (!landing || pageCount < 2) return false;
  const landingSlug = landing.replace(/^\/+|\/+$/g, "");
  return !pageBySlug.has(landingSlug);
}

function markOwners(sections: ResolvedSection[]): Map<string, string> {
  const ownerSectionIdBySlug = new Map<string, string>();
  const ownerPageBySlug = new Map<string, ResolvedPage>();

  // 1 回目は alias でない掲載、2 回目は alias しか無いページの最初の掲載を主な置き場にする。
  for (const shouldAcceptAlias of [false, true]) {
    for (const section of sections) {
      for (const page of section.pages) {
        if (ownerPageBySlug.has(page.slug)) continue;
        if (page.isAlias && !shouldAcceptAlias) continue;
        ownerPageBySlug.set(page.slug, page);
        ownerSectionIdBySlug.set(page.slug, section.id);
      }
    }
  }

  for (const page of ownerPageBySlug.values()) page.isOwner = true;
  return ownerSectionIdBySlug;
}

async function resolveNavigation(): Promise<ResolvedNavigation> {
  const pageBySlug = await loadPageIndex();
  const sections: ResolvedSection[] = [];
  const definitionBySectionId = new Map(NAVIGATION.map((section) => [section.id, section]));
  const groupDefinitionById = new Map<string, NavGroupDefinition>();

  for (const definition of NAVIGATION) {
    const children: Array<ResolvedPage | ResolvedGroup> = [];
    for (const child of definition.children) {
      if (isGroupDefinition(child)) {
        groupDefinitionById.set(child.id, child);
        const group = resolveGroup(child, pageBySlug);
        if (group) children.push(group);
      } else if ("auto" in child) {
        children.push(...resolveAutoPages(child.auto, pageBySlug));
      } else {
        const page = resolvePage(child, pageBySlug);
        if (page) children.push(page);
      }
    }
    const pages = flattenSectionPages(children);
    if (pages.length === 0 && definition.id !== FALLBACK_SECTION_ID) continue;
    sections.push({
      id: definition.id,
      label: definition.label,
      icon: definition.icon,
      description: definition.description,
      href: pages[0]?.href ?? "/",
      children,
      pages,
    });
  }

  // どこにも載っていないページを「そのほか」に集める。
  const listedSlugs = new Set(
    sections.flatMap((section) => section.pages.map((page) => page.slug)),
  );
  const unlistedPages = Array.from(pageBySlug.values())
    .filter((page) => !listedSlugs.has(page.slug))
    .sort(comparePagesForAutoListing);
  if (unlistedPages.length > 0) {
    const fallbackSection = sections.find((section) => section.id === FALLBACK_SECTION_ID);
    if (fallbackSection) {
      const pages: ResolvedPage[] = unlistedPages.map((page) => ({
        kind: "page",
        slug: page.slug,
        href: page.href,
        label: page.title,
        title: page.title,
        description: page.description,
        isAlias: false,
        isOwner: false,
      }));
      fallbackSection.children.push({
        kind: "group",
        id: UNLISTED_GROUP_ID,
        label: "そのほか",
        icon: "files",
        description: "ナビゲーションの定義にまだ載っていないページです。",
        href: pages[0].href,
        isCourse: false,
        children: pages,
        pages,
      });
      fallbackSection.pages.push(...pages);
    }
    console.warn(
      `[navigation] src/data/navigation.ts に載っていないページが ${unlistedPages.length} 件あります（リファレンスの「そのほか」に出します）: ${unlistedPages
        .map((page) => page.slug)
        .join(", ")}`,
    );
  }

  const ownerSectionIdBySlug = markOwners(sections);

  // 入口ページを決める。セクションを先に登録し、同じ URL を指すグループはセクションの入口を共有する。
  const landings = new Map<string, Landing>();
  for (const section of sections) {
    const landingPath = definitionBySectionId.get(section.id)?.landing;
    if (canHaveLanding(landingPath, section.pages.length, pageBySlug)) {
      section.landingPath = landingPath;
      section.href = landingPath;
      landings.set(landingPath, { path: landingPath, section });
    }
  }
  for (const section of sections) {
    for (const child of section.children) {
      if (child.kind !== "group") continue;
      const landingPath = groupDefinitionById.get(child.id)?.landing;
      if (!canHaveLanding(landingPath, child.pages.length, pageBySlug)) continue;
      child.href = landingPath;
      if (landings.has(landingPath)) continue;
      child.landingPath = landingPath;
      landings.set(landingPath, { path: landingPath, section, group: child });
    }
  }

  return { sections, landings, pageBySlug, ownerSectionIdBySlug };
}

let cachedNavigation: Promise<ResolvedNavigation> | undefined;

/** 解決済みのナビゲーション。本番ビルドでは 1 回だけ解決し、開発中は毎回作り直す。 */
export function getNavigation(): Promise<ResolvedNavigation> {
  if (import.meta.env.DEV) return resolveNavigation();
  cachedNavigation ??= resolveNavigation();
  return cachedNavigation;
}

/** そのパスが属するセクションの id。トップや 404 など、どこにも属さないときは undefined。 */
export function findSectionIdForPath(
  navigation: ResolvedNavigation,
  currentPath: string,
): string | undefined {
  const landing = navigation.landings.get(currentPath);
  if (landing) return landing.section.id;
  const slug = currentPath.replace(/^\/+|\/+$/g, "");
  return navigation.ownerSectionIdBySlug.get(slug);
}

/** slug の候補を順に見て、最初に存在したページを返す。 */
export function findFirstExistingPage(
  navigation: ResolvedNavigation,
  slugs: readonly string[],
): PageInfo | undefined {
  for (const slug of slugs) {
    const page = navigation.pageBySlug.get(slug);
    if (page) return page;
  }
  return undefined;
}

export function findGroup(
  navigation: ResolvedNavigation,
  groupId: string,
): ResolvedGroup | undefined {
  for (const section of navigation.sections) {
    for (const child of section.children) {
      if (child.kind === "group" && child.id === groupId) return child;
    }
  }
  return undefined;
}

function createLink(
  label: string,
  href: string,
  currentPath: string,
  extras: Pick<NavSidebarLink, "icon" | "chapter" | "highlight"> = {},
  isCurrentCandidate = true,
): NavSidebarLink {
  return {
    type: "link",
    label,
    href,
    isCurrent: isCurrentCandidate && href === currentPath,
    badge: undefined,
    attrs: {},
    ...extras,
  };
}

function createPageLink(page: ResolvedPage, currentPath: string): NavSidebarLink {
  return createLink(
    page.label,
    page.href,
    currentPath,
    { chapter: page.chapter, highlight: page.highlight },
    page.isOwner,
  );
}

function createGroupEntry(
  group: ResolvedGroup,
  currentPath: string,
  isCollapsed: boolean,
): NavSidebarGroup {
  const entries: NavSidebarEntry[] = [];
  if (group.landingPath) {
    entries.push(createLink(`${group.label}の一覧`, group.landingPath, currentPath));
  }
  for (const child of group.children) {
    if (child.kind === "heading") {
      entries.push({
        type: "group",
        label: child.label,
        entries: child.pages.map((page) => createPageLink(page, currentPath)),
        collapsed: false,
        badge: undefined,
        variant: "heading",
      });
    } else {
      entries.push(createPageLink(child, currentPath));
    }
  }
  return {
    type: "group",
    label: group.label,
    entries,
    collapsed: isCollapsed,
    badge: undefined,
    icon: group.icon,
    variant: "group",
  };
}

/**
 * サイドバーを組み立てる。
 * セクションに属するページでは、そのセクションの木だけを出す。
 * トップや 404 では、全セクションの見出しと直下の項目を並べる（モバイルのメニュー用）。
 */
export function buildSidebar(
  navigation: ResolvedNavigation,
  sectionId: string | undefined,
  currentPath: string,
): NavSidebarEntry[] {
  const section = navigation.sections.find((candidate) => candidate.id === sectionId);

  if (!section) {
    return navigation.sections.map((candidate) => ({
      type: "group" as const,
      label: candidate.label,
      icon: candidate.icon,
      collapsed: false,
      badge: undefined,
      variant: "group" as const,
      entries: candidate.children.map((child) =>
        child.kind === "group"
          ? createLink(child.label, child.href, currentPath, { icon: child.icon })
          : createPageLink(child, currentPath),
      ),
    }));
  }

  const shouldCollapseGroups = section.pages.length > COLLAPSE_GROUPS_OVER_PAGE_COUNT;
  return section.children.map((child) =>
    child.kind === "group"
      ? createGroupEntry(child, currentPath, shouldCollapseGroups)
      : createPageLink(child, currentPath),
  );
}

/** そのセクションが主な置き場になっているページを、並び順のまま返す。 */
function listOwnedPages(navigation: ResolvedNavigation, section: ResolvedSection): ResolvedPage[] {
  return section.pages.filter(
    (page) => page.isOwner && navigation.ownerSectionIdBySlug.get(page.slug) === section.id,
  );
}

/** 前後のページ送り。セクションの中で、主な置き場の並びに沿って進む。 */
export function getPagination(
  navigation: ResolvedNavigation,
  sectionId: string | undefined,
  currentPath: string,
): { prev: NavSidebarLink | undefined; next: NavSidebarLink | undefined } {
  const section = navigation.sections.find((candidate) => candidate.id === sectionId);
  if (!section) return { prev: undefined, next: undefined };

  const ownedPages = listOwnedPages(navigation, section);
  const currentIndex = ownedPages.findIndex((page) => page.href === currentPath);
  if (currentIndex === -1) return { prev: undefined, next: undefined };

  const toLink = (page: ResolvedPage | undefined) =>
    page ? createLink(page.title, page.href, currentPath, {}, false) : undefined;
  return {
    prev: toLink(ownedPages[currentIndex - 1]),
    next: toLink(ownedPages[currentIndex + 1]),
  };
}

/** 入門コースの章の並びと、いまの章の位置。 */
export function getCourseProgress(
  navigation: ResolvedNavigation,
  slug: string,
): { chapters: ResolvedPage[]; currentIndex: number } | undefined {
  for (const section of navigation.sections) {
    for (const child of section.children) {
      if (child.kind !== "group" || !child.isCourse) continue;
      const currentIndex = child.pages.findIndex((page) => page.slug === slug);
      if (currentIndex !== -1) return { chapters: child.pages, currentIndex };
    }
  }
  return undefined;
}
