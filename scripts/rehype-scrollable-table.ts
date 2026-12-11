// 本文の表を、キーボードで横にスクロールできる入れ物で包む rehype プラグイン。
// 狭い画面で横にあふれる表は、フォーカスできないと矢印キーでスクロールできない
// （axe の scrollable-region-focusable）。表そのものに tabindex や role を付けると表の意味が消えるため、
// <div class="hd-table-scroll"> で包み、スクロールとフォーカスは包む側が受け持つ。
// - tabindex="0" は書き出し時に付ける（読み込み直後の空白をなくす）
// - role="region" と名前は、あふれた表にだけ src/components/TableScrollRegions.astro が足す。
//   名前の無い region が並ぶと読み上げで区別できず、同じ名前が並ぶと axe の landmark-unique に該当するので、
//   直前の見出しから「表: 見出し名」を作り、同じ見出しの下に表が複数あれば「（2）」のように番号を付ける。
//   名前は data-label に入れておく。

interface HastNode {
  type: string;
  tagName?: string;
  value?: string;
  properties?: Record<string, unknown>;
  children?: HastNode[];
}

const WRAPPER_CLASS_NAME = "hd-table-scroll";
const HEADING_TAG_NAMES = new Set(["h1", "h2", "h3", "h4", "h5", "h6"]);

/** 要素の中の文字を、順につなげて返す。 */
function collectText(node: HastNode): string {
  if (node.type === "text") return node.value ?? "";
  return (node.children ?? []).map(collectText).join("");
}

/** 木の中の table を、文書の順に wrapper で包む。 */
export function wrapScrollableTables(root: HastNode): void {
  const usedLabelCounts = new Map<string, number>();
  let tableCount = 0;
  let currentHeading = "";

  function createLabel(): string {
    tableCount += 1;
    const baseLabel = currentHeading ? `表: ${currentHeading}` : `表 ${tableCount}`;
    const usedCount = (usedLabelCounts.get(baseLabel) ?? 0) + 1;
    usedLabelCounts.set(baseLabel, usedCount);
    return usedCount === 1 ? baseLabel : `${baseLabel}（${usedCount}）`;
  }

  function visitChildren(parent: HastNode): void {
    const children = parent.children;
    if (!children) return;
    children.forEach((child, index) => {
      if (child.type !== "element") return;
      if (child.tagName && HEADING_TAG_NAMES.has(child.tagName)) {
        currentHeading = collectText(child).trim();
        return;
      }
      if (child.tagName === "table") {
        children[index] = {
          type: "element",
          tagName: "div",
          properties: {
            className: [WRAPPER_CLASS_NAME],
            tabIndex: 0,
            dataLabel: createLabel(),
          },
          children: [child],
        };
        return;
      }
      visitChildren(child);
    });
  }

  visitChildren(root);
}

/** rehype プラグイン本体。 */
export default function rehypeScrollableTable() {
  return (tree: HastNode) => {
    wrapScrollableTables(tree);
  };
}
