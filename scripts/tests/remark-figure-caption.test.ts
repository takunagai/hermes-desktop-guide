import assert from "node:assert/strict";
import test from "node:test";
import remarkFigureCaption from "../remark-figure-caption.ts";

interface TestNode {
  type: string;
  url?: string;
  alt?: string | null;
  title?: string | null;
  value?: string;
  children?: TestNode[];
  data?: { hName?: string; hProperties?: Record<string, string> };
}

function createImageParagraph(image: Partial<TestNode>): TestNode {
  return {
    type: "paragraph",
    children: [{ type: "image", url: "@screenshots/sample.webp", alt: "", ...image }],
  };
}

function transform(children: TestNode[]): TestNode {
  const tree: TestNode = { type: "root", children };
  remarkFigureCaption()(tree);
  return tree;
}

test("画面写真は figure にし、代替テキストを説明として出す（読み上げは二重にしない）", () => {
  const tree = transform([createImageParagraph({ alt: "設定 › 外観 の画面" })]);
  const figure = tree.children?.[0];

  assert.equal(figure?.data?.hName, "figure");
  assert.equal(figure?.children?.[0].type, "image");
  const caption = figure?.children?.[1];
  assert.equal(caption?.data?.hName, "figcaption");
  assert.equal(caption?.data?.hProperties?.ariaHidden, "true");
  assert.equal(caption?.children?.[0].value, "設定 › 外観 の画面");
});

test("title があればそれを説明にし、画像の title は外す", () => {
  const tree = transform([
    createImageParagraph({
      url: "@editorial/sample.webp",
      alt: "挿絵",
      title: "入門コースの扉絵",
    }),
  ]);
  const figure = tree.children?.[0];
  const caption = figure?.children?.[1];

  assert.equal(figure?.data?.hName, "figure");
  assert.equal(caption?.children?.[0].value, "入門コースの扉絵");
  assert.equal(caption?.data?.hProperties?.ariaHidden, undefined);
  assert.equal(figure?.children?.[0].title, null);
});

test("title の無い挿絵と、文章の中の画像は変えない", () => {
  const editorial = createImageParagraph({ url: "@editorial/sample.webp", alt: "挿絵" });
  const inline: TestNode = {
    type: "paragraph",
    children: [
      { type: "text", value: "次の画面で " },
      { type: "image", url: "@screenshots/sample.webp", alt: "ボタン" },
      { type: "text", value: " を押す。" },
    ],
  };
  const tree = transform([editorial, inline]);

  assert.equal(tree.children?.[0].data, undefined);
  assert.equal(tree.children?.[1].data, undefined);
  assert.equal(tree.children?.[1].children?.length, 3);
});

test("リストの中の画面写真にも説明を付ける", () => {
  const tree = transform([
    {
      type: "list",
      children: [{ type: "listItem", children: [createImageParagraph({ alt: "手順 2 の画面" })] }],
    },
  ]);
  const figure = tree.children?.[0].children?.[0].children?.[0];

  assert.equal(figure?.data?.hName, "figure");
  assert.equal(figure?.children?.[1].children?.[0].value, "手順 2 の画面");
});
