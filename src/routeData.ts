// Starlight の route data ミドルウェア。
// サイドバーと前後のページ送りを、src/data/navigation.ts から作ったものに差し替える。
// docs コレクションのページにも、StarlightPage で包んだ自作ページにも同じように効く。

import { defineRouteMiddleware } from "@astrojs/starlight/route-data";
import {
  buildSidebar,
  findSectionIdForPath,
  getNavigation,
  getPagination,
  normalizePath,
} from "./lib/navigation";

export const onRequest = defineRouteMiddleware(async (context) => {
  const navigation = await getNavigation();
  const currentPath = normalizePath(context.url.pathname);
  const sectionId = findSectionIdForPath(navigation, currentPath);
  const route = context.locals.starlightRoute;

  route.sidebar = buildSidebar(navigation, sectionId, currentPath);
  route.pagination = getPagination(navigation, sectionId, currentPath);

  context.locals.hermesNavigation = { navigation, sectionId, currentPath };
});
