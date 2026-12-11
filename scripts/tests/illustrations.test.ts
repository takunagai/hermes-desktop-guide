import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import {
  CHAPTER_ILLUSTRATIONS,
  LANDING_ILLUSTRATIONS,
  getChapterIllustration,
  getLandingIllustration,
} from "../../src/data/illustrations.ts";
import { NAVIGATION, type NavSectionChild } from "../../src/data/navigation.ts";

const EDITORIAL_DIRECTORY = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../../src/assets/editorial",
);

function collectLandingPaths(): Set<string> {
  const landingPaths = new Set<string>();
  for (const section of NAVIGATION) {
    landingPaths.add(section.landing);
    for (const child of section.children as NavSectionChild[]) {
      if ("id" in child && child.landing) {
        landingPaths.add(child.landing);
      }
    }
  }
  return landingPaths;
}

test("対応表の絵はすべて src/assets/editorial/ にある", () => {
  const allIllustrations = [
    ...Object.values(LANDING_ILLUSTRATIONS),
    ...Object.values(CHAPTER_ILLUSTRATIONS),
  ];
  for (const illustration of allIllustrations) {
    assert.ok(
      existsSync(path.join(EDITORIAL_DIRECTORY, illustration.file)),
      `見つからない: ${illustration.file}`,
    );
  }
});

test("入口ページどうしで同じ絵を使わない", () => {
  const files = Object.values(LANDING_ILLUSTRATIONS).map((illustration) => illustration.file);
  assert.equal(new Set(files).size, files.length);
});

test("挿絵を当てた入口は、ナビゲーションに実在する入口だけ", () => {
  const landingPaths = collectLandingPaths();
  for (const landingPath of Object.keys(LANDING_ILLUSTRATIONS)) {
    assert.ok(landingPaths.has(landingPath), `ナビゲーションに無い入口: ${landingPath}`);
  }
});

test("指定の無い入口・章では undefined を返す", () => {
  assert.equal(getLandingIllustration("/no-such-landing/"), undefined);
  assert.equal(getChapterIllustration("learn/no-such-chapter"), undefined);
  assert.ok(getLandingIllustration("/settings/"));
  assert.ok(getChapterIllustration("learn/world"));
});
