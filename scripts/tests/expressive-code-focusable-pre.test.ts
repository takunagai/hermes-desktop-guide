import assert from "node:assert/strict";
import { test } from "node:test";
import { makeCodeBlocksFocusable } from "../expressive-code-focusable-pre.ts";

test("入れ子の中の pre に tabindex を付ける", () => {
  const preElement = { type: "element", tagName: "pre", properties: { dataLanguage: "bash" } };
  const root = {
    type: "element",
    tagName: "div",
    children: [
      {
        type: "element",
        tagName: "figure",
        children: [{ type: "element", tagName: "figcaption" }, preElement],
      },
    ],
  };

  makeCodeBlocksFocusable(root);

  assert.deepEqual(preElement.properties, {
    dataLanguage: "bash",
    tabIndex: 0,
  });
});

test("pre 以外の要素には触らない", () => {
  const figure = { type: "element", tagName: "figure", properties: { class: "frame" } };
  makeCodeBlocksFocusable({ type: "element", tagName: "div", children: [figure] });
  assert.deepEqual(figure.properties, { class: "frame" });
});
