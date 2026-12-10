/// <reference path="../.astro/types.d.ts" />

declare namespace App {
  interface Locals {
    /** src/routeData.ts が入れる、解決済みのナビゲーションと現在地。 */
    hermesNavigation?: {
      navigation: import("./lib/navigation").ResolvedNavigation;
      sectionId: string | undefined;
      currentPath: string;
    };
    /**
     * 自作ページが StarlightPage を描く前に入れる、ページの種類。
     * PageTitle と Footer の上書きコンポーネントが読む。
     * - home / landing: 標準のタイトル帯を出さない（ページ側で見出しを描く）
     * - chapter: 入門コースの章。章の扉を PageTitle の位置に描く
     */
    hermesPage?: {
      kind: "home" | "landing" | "chapter" | "not-found";
      /** 入門コースの章のねらい（kind が chapter のとき）。 */
      goal?: string;
      /** 入門コースの章の前提（kind が chapter のとき）。 */
      prerequisite?: string[];
    };
  }
}
