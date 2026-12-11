// コードブロック（Expressive Code の <pre>）をキーボードで読めるようにするプラグイン。
// 横にスクロールするコードブロックは、フォーカスできないと矢印キーでスクロールできない
// （axe の scrollable-region-focusable）。Expressive Code 標準の仕組みは、ページを開いた後に
// 実行する JavaScript で tabindex を足すため、読み込み直後は未設定の間がある。
// ここでは書き出す HTML の時点で tabindex を付け、その間をなくす。
// 横に収まるブロックの tabindex は、標準の仕組みが読み込み後に外す。
// role="region" と名前は付けない。名前の無い region が並ぶと axe の landmark-unique に該当するため、
// 横にスクロールするブロックにだけ、番号つきの名前と role を src/components/CodeBlockNames.astro が足す。

interface HastNode {
  type: string;
  tagName?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
}

/** 要素の子孫にある <pre> を、見つけた順にすべて返す。 */
function collectPreElements(node: HastNode): HastNode[] {
  const preElements: HastNode[] = [];
  if (node.type === "element" && node.tagName === "pre") preElements.push(node);
  for (const child of node.children ?? []) {
    preElements.push(...collectPreElements(child));
  }
  return preElements;
}

/** 木の中の <pre> に、tabindex を付ける。 */
export function makeCodeBlocksFocusable(root: HastNode): void {
  for (const preElement of collectPreElements(root)) {
    preElement.properties = {
      ...preElement.properties,
      tabIndex: 0,
    };
  }
}

/** Expressive Code のプラグイン（definePlugin は渡した値をそのまま返すだけなので、素のオブジェクトで書く）。 */
export function pluginFocusableCodeBlock() {
  return {
    name: "Focusable code block",
    hooks: {
      postprocessRenderedBlock: ({ renderData }: { renderData: { blockAst: HastNode } }) => {
        makeCodeBlocksFocusable(renderData.blockAst);
      },
    },
  };
}
