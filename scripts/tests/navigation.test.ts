import assert from "node:assert/strict";
import test from "node:test";
import { NAVIGATION, type NavSectionDefinition } from "../../src/data/navigation.ts";
import {
  type NavSidebarEntry,
  type PageInfo,
  buildSidebar,
  findSectionIdForPath,
  getCourseProgress,
  getPagination,
  normalizePath,
  resolveNavigation,
} from "../../src/lib/navigation-model.ts";

function createPages(
  pages: Array<{ slug: string; title?: string; chapter?: number; order?: number }>,
): Map<string, PageInfo> {
  return new Map(
    pages.map((page) => [
      page.slug,
      {
        slug: page.slug,
        href: `/${page.slug}/`,
        title: page.title ?? page.slug,
        description: `${page.slug} の説明`,
        chapter: page.chapter,
        order: page.order,
      },
    ]),
  );
}

const DEFINITIONS: NavSectionDefinition[] = [
  {
    id: "start",
    label: "はじめる",
    icon: "flag",
    description: "",
    landing: "/start/",
    children: [
      { slug: "learn/world", label: "とは", alias: true },
      { slug: "start/tour" },
      { slug: "start/missing" },
    ],
  },
  {
    id: "screens",
    label: "画面別ガイド",
    icon: "app-window",
    description: "",
    landing: "/screens/",
    children: [
      {
        id: "agents",
        label: "エージェント",
        icon: "robot",
        description: "",
        landing: "/agents/",
        children: [
          { slug: "agents/overview" },
          { heading: "動作", pages: [{ slug: "settings/models" }] },
          { heading: "アクセス", pages: [{ slug: "settings/providers", alias: true }] },
        ],
      },
      {
        id: "library",
        label: "ライブラリ",
        icon: "files",
        description: "",
        landing: "/library/",
        children: [{ slug: "library/overview" }],
      },
      {
        id: "settings",
        label: "設定",
        icon: "settings",
        description: "",
        landing: "/settings/",
        children: [{ slug: "settings/providers" }, { slug: "settings/appearance" }],
      },
    ],
  },
  {
    id: "learn",
    label: "学ぶ",
    icon: "book-2",
    description: "",
    landing: "/learn/",
    children: [
      {
        id: "course",
        label: "入門コース",
        icon: "school",
        description: "",
        landing: "/learn/",
        isCourse: true,
        children: [{ auto: "learn/" }],
      },
    ],
  },
  {
    id: "reference",
    label: "リファレンス",
    icon: "list-search",
    description: "",
    landing: "/reference/",
    children: [{ slug: "reference/index-page" }],
  },
];

const PAGES = createPages([
  { slug: "start/tour" },
  { slug: "agents/overview" },
  { slug: "settings/models" },
  { slug: "settings/providers" },
  { slug: "settings/appearance" },
  { slug: "library/overview" },
  { slug: "learn/install", chapter: 2 },
  { slug: "learn/world", chapter: 1 },
  { slug: "reference/index-page" },
]);

function flattenLinks(
  entries: NavSidebarEntry[],
): Array<Extract<NavSidebarEntry, { type: "link" }>> {
  return entries.flatMap((entry) =>
    entry.type === "link" ? [entry] : flattenLinks(entry.entries),
  );
}

test("無い slug は飛ばし、ページが 1 つも無いセクションは出さない", () => {
  const navigation = resolveNavigation(PAGES, DEFINITIONS);
  const start = navigation.sections.find((section) => section.id === "start");
  assert.deepEqual(
    start?.pages.map((page) => page.slug),
    ["learn/world", "start/tour"],
  );

  const emptied = resolveNavigation(createPages([{ slug: "reference/index-page" }]), DEFINITIONS);
  assert.deepEqual(
    emptied.sections.map((section) => section.id),
    ["reference"],
  );
});

test("再掲（alias）は現在地にならず、主な置き場のセクションが選ばれる", () => {
  const navigation = resolveNavigation(PAGES, DEFINITIONS);

  // learn/world は「はじめる」にも載るが、主な置き場は「学ぶ」。
  assert.equal(findSectionIdForPath(navigation, "/learn/world/"), "learn");
  const startSidebar = buildSidebar(navigation, "start", "/learn/world/");
  assert.ok(flattenLinks(startSidebar).every((link) => !link.isCurrent));

  // settings/providers は同じセクションの 2 つのグループに載る。現在地は主な置き場の 1 か所だけ。
  const screensSidebar = buildSidebar(navigation, "screens", "/settings/providers/");
  const currentLinks = flattenLinks(screensSidebar).filter((link) => link.isCurrent);
  assert.equal(currentLinks.length, 1);
});

test("入口ページは、中のページが 2 つ以上あるときだけ作る", () => {
  const navigation = resolveNavigation(PAGES, DEFINITIONS);
  const screens = navigation.sections.find((section) => section.id === "screens");
  const groups = screens?.children.filter((child) => child.kind === "group") ?? [];
  const library = groups.find((group) => group.id === "library");
  const settings = groups.find((group) => group.id === "settings");

  assert.equal(library?.landingPath, undefined);
  assert.equal(library?.href, "/library/overview/");
  assert.equal(settings?.landingPath, "/settings/");
  assert.equal(settings?.href, "/settings/");
  assert.equal(findSectionIdForPath(navigation, "/settings/"), "screens");

  // セクションと同じ URL を指すグループは、セクションの入口を共有する（二重に作らない）。
  const learnLanding = navigation.landings.get("/learn/");
  assert.equal(learnLanding?.group, undefined);
  assert.equal(learnLanding?.section.id, "learn");
});

test("入口ページの URL と同じ slug のページがあれば、入口ページを作らない", () => {
  const pages = createPages([
    { slug: "settings" },
    { slug: "settings/providers" },
    { slug: "settings/appearance" },
    { slug: "reference/index-page" },
  ]);
  const navigation = resolveNavigation(pages, DEFINITIONS);
  assert.equal(navigation.landings.has("/settings/"), false);
});

test("どこにも載っていないページは、リファレンスの「そのほか」に集まる", () => {
  const pages = createPages([{ slug: "reference/index-page" }, { slug: "dashboard/old" }]);
  const originalWarn = console.warn;
  const warnings: string[] = [];
  console.warn = (message: string) => warnings.push(message);
  try {
    const navigation = resolveNavigation(pages, DEFINITIONS);
    assert.equal(findSectionIdForPath(navigation, "/dashboard/old/"), "reference");
    assert.equal(warnings.length, 1);
    assert.match(warnings[0], /dashboard\/old/);
  } finally {
    console.warn = originalWarn;
  }
});

test("入門コースは章の順に並び、章番号はコースの中でだけ出す", () => {
  const navigation = resolveNavigation(PAGES, DEFINITIONS);
  const progress = getCourseProgress(navigation, "learn/install");
  assert.deepEqual(
    progress?.chapters.map((chapter) => chapter.slug),
    ["learn/world", "learn/install"],
  );
  assert.equal(progress?.currentIndex, 1);

  const learnLinks = flattenLinks(buildSidebar(navigation, "learn", "/learn/install/"));
  assert.deepEqual(
    learnLinks.map((link) => link.chapter),
    [1, 2],
  );
  const startLinks = flattenLinks(buildSidebar(navigation, "start", "/start/tour/"));
  assert.ok(startLinks.every((link) => link.chapter === undefined));
});

test("前後のページ送りは、主な置き場の並びに沿う", () => {
  const navigation = resolveNavigation(PAGES, DEFINITIONS);
  const pagination = getPagination(navigation, "screens", "/settings/models/");
  assert.equal(pagination.prev?.href, "/agents/overview/");
  // 次は再掲の settings/providers（エージェント側）ではなく、主な置き場の並びで決まる。
  assert.equal(pagination.next?.href, "/library/overview/");

  const landingPagination = getPagination(navigation, "screens", "/settings/");
  assert.equal(landingPagination.prev, undefined);
  assert.equal(landingPagination.next, undefined);
});

test("トップなど、どのセクションにも属さないページでは全セクションの見出しを出す", () => {
  const navigation = resolveNavigation(PAGES, DEFINITIONS);
  const sidebar = buildSidebar(navigation, undefined, "/");
  assert.deepEqual(
    sidebar.map((entry) => entry.label),
    ["はじめる", "画面別ガイド", "学ぶ", "リファレンス"],
  );
});

test("パスの正規化", () => {
  assert.equal(normalizePath("/"), "/");
  assert.equal(normalizePath("/settings/models"), "/settings/models/");
  assert.equal(normalizePath("/settings/models/index.html"), "/settings/models/");
  assert.equal(normalizePath("/404.html"), "/404/");
});

test("サイトの定義: id が重ならず、入口は 1 階層で、主な置き場は 1 ページに 1 つ", () => {
  const sectionIds = NAVIGATION.map((section) => section.id);
  assert.equal(new Set(sectionIds).size, sectionIds.length);

  const groupIds: string[] = [];
  const ownerCountBySlug = new Map<string, number>();
  const landings: string[] = [];
  const countOwner = (page: { slug: string; alias?: boolean }) => {
    if (!page.alias) ownerCountBySlug.set(page.slug, (ownerCountBySlug.get(page.slug) ?? 0) + 1);
  };

  for (const section of NAVIGATION) {
    landings.push(section.landing);
    for (const child of section.children) {
      if ("children" in child) {
        groupIds.push(child.id);
        if (child.landing) landings.push(child.landing);
        for (const groupChild of child.children) {
          if ("heading" in groupChild) groupChild.pages.forEach(countOwner);
          else if ("slug" in groupChild) countOwner(groupChild);
        }
      } else if ("slug" in child) {
        countOwner(child);
      }
    }
  }

  assert.equal(new Set(groupIds).size, groupIds.length);
  for (const landing of landings) assert.match(landing, /^\/[a-z0-9-]+\/$/);
  const duplicatedOwners = Array.from(ownerCountBySlug).filter(([, count]) => count > 1);
  assert.deepEqual(duplicatedOwners, []);
});
