// 額装した挿絵（src/components/EditorialPlate.astro）を、どの入口ページ・どの章に当てるかの対応表（ここ 1 か所）。
// 絵を差し替えるときは、このファイルのファイル名だけを書き換える。絵は src/assets/editorial/ に置く。
//
// 決まり:
// - 入口ページは landing の URL（src/data/navigation.ts の landing）で、章は frontmatter の slug で指す。
// - 載っていない入口・章では、プレートを出さない（崩れない）。
// - 入口どうしで同じ絵を使わない（scripts/tests/illustrations.test.ts が確かめる）。
// - 設定・索引などの参照ページには置かない。置くのは入口ページと入門コースの章扉だけ。

/** プレート 1 枚分の指定。 */
export interface PlateIllustration {
  /** src/assets/editorial/ の中のファイル名。 */
  file: string;
  /** 狭い幅で横長に切り抜くときに残す位置（CSS の object-position）。省くと中央やや上。 */
  focus?: string;
}

/** 入口ページ（landing の URL）ごとの挿絵。 */
export const LANDING_ILLUSTRATIONS: Readonly<Record<string, PlateIllustration>> = {
  "/start/": { file: "editorial-12-hermes-sandals.webp" },
  "/screens/": { file: "editorial-10-girl-hero-face.webp", focus: "60% 30%" },
  "/chat/": { file: "editorial-17-hermes-winged-messenger.webp" },
  "/agents/": { file: "editorial-05-girl-subagents.webp", focus: "60% 30%" },
  "/connections/": { file: "editorial-08-girl-messages.webp" },
  "/market/": { file: "editorial-19-combo-girl-radiant.webp", focus: "50% 30%" },
  "/library/": { file: "editorial-20-combo-girl-globe-hands.webp" },
  "/routines/": { file: "editorial-07-girl-moon.webp" },
  "/settings/": { file: "editorial-11-hermes-emblem.webp" },
  "/learn/": { file: "editorial-15-hermes-stairs-cosmos.webp" },
  "/concepts/": { file: "editorial-13-hermes-bust.webp", focus: "50% 30%" },
  "/recipes/": { file: "editorial-01-girl-workspace.webp" },
  "/guides/": { file: "editorial-04-girl-caduceus.webp", focus: "50% 30%" },
  "/troubleshooting/": { file: "editorial-16-hermes-hands-orb.webp" },
  "/reference/": { file: "editorial-14-hermes-radiant-emblem.webp" },
};

/** 入門コースの章（frontmatter の slug）ごとの挿絵。 */
export const CHAPTER_ILLUSTRATIONS: Readonly<Record<string, PlateIllustration>> = {
  "learn/world": { file: "editorial-02-girl-globe.webp", focus: "50% 30%" },
  "learn/install": { file: "editorial-03-girl-winged-helmet.webp", focus: "50% 25%" },
  "learn/first-chat": { file: "editorial-18-combo-girl-bust.webp", focus: "50% 30%" },
  "learn/workspace": { file: "editorial-06-girl-datastream.webp" },
  // 第 5・7・8 章は、入口ページと重なる絵から内容に合うものを選ぶ（20 枚では足りないため）。
  "learn/models": { file: "editorial-19-combo-girl-radiant.webp", focus: "50% 30%" },
  "learn/safety": { file: "editorial-09-girl-sandbox.webp" },
  "learn/mcp": { file: "editorial-20-combo-girl-globe-hands.webp" },
  "learn/skills": { file: "editorial-05-girl-subagents.webp", focus: "60% 30%" },
};

/** 入口ページの挿絵。無ければ undefined。 */
export function getLandingIllustration(landingPath: string): PlateIllustration | undefined {
  return LANDING_ILLUSTRATIONS[landingPath];
}

/** 章の挿絵。無ければ undefined。 */
export function getChapterIllustration(slug: string): PlateIllustration | undefined {
  return CHAPTER_ILLUSTRATIONS[slug];
}
