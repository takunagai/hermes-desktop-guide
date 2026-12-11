import assert from "node:assert/strict";
import { test } from "node:test";
import { wrapScrollableTables } from "../rehype-scrollable-table.ts";

interface TestNode {
  type: string;
  tagName?: string;
  value?: string;
  properties?: Record<string, unknown>;
  children?: TestNode[];
}

function heading(tagName: string, text: string): TestNode {
  return { type: "element", tagName, children: [{ type: "text", value: text }] };
}

function table(): TestNode {
  return { type: "element", tagName: "table", children: [] };
}

function root(children: TestNode[]): TestNode {
  return { type: "root", children };
}

/** 包まれた div の名前（data-label）を、文書の順に返す。 */
function labelsOf(node: TestNode): unknown[] {
  return (node.children ?? [])
    .filter((child) => child.tagName === "div")
    .map((child) => child.properties?.dataLabel);
}

test("表を tabindex つきの div で包み、直前の見出しを名前にする", () => {
  const tableNode = table();
  const tree = root([heading("h2", "設定項目"), tableNode]);

  wrapScrollableTables(tree);

  const wrapper = tree.children?.[1];
  assert.equal(wrapper?.tagName, "div");
  assert.deepEqual(wrapper?.properties, {
    className: ["hd-table-scroll"],
    tabIndex: 0,
    dataLabel: "表: 設定項目",
  });
  assert.equal(wrapper?.children?.[0], tableNode);
});

test("同じ見出しの下の表には番号を付け、名前を重ねない", () => {
  const tree = root([heading("h2", "一覧"), table(), table(), table()]);

  wrapScrollableTables(tree);

  assert.deepEqual(labelsOf(tree), ["表: 一覧", "表: 一覧（2）", "表: 一覧（3）"]);
});

test("見出しの前の表は通し番号で名付ける", () => {
  const tree = root([table(), heading("h2", "後の見出し"), table()]);

  wrapScrollableTables(tree);

  assert.deepEqual(labelsOf(tree), ["表 1", "表: 後の見出し"]);
});

test("入れ子の中の表も包む", () => {
  const aside: TestNode = { type: "element", tagName: "aside", children: [table()] };
  const tree = root([heading("h3", "注意"), aside]);

  wrapScrollableTables(tree);

  assert.equal(aside.children?.[0]?.tagName, "div");
});
