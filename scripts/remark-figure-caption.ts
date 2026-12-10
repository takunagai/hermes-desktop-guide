// 画面写真に説明（キャプション）を付ける remark プラグイン。
// 段落の中身が画像 1 枚だけのとき、その段落を <figure> にし、説明を <figcaption> として足す。
// - 画像に title があれば（![代替テキスト](画像 "説明")）、それを説明にする
// - title が無い画面写真（@screenshots/…）は、代替テキストを説明として見せる。
//   読み上げが二重にならないよう、その場合の figcaption は aria-hidden にする
// - 挿絵（@editorial/…）など、title の無いほかの画像には何もしない
// 画像のノード自体は変えないので、Astro の画像最適化はそのまま効く。

interface MarkdownNode {
  type: string;
  url?: string;
  alt?: string | null;
  title?: string | null;
  value?: string;
  children?: MarkdownNode[];
  data?: {
    hName?: string;
    hProperties?: Record<string, string>;
  };
}

/** 代替テキストを説明として見せる画像の、パスの接頭辞。 */
const SCREENSHOT_URL_PREFIX = "@screenshots/";
const FIGURE_CLASS_NAME = "hd-figure";

function isWhitespaceText(node: MarkdownNode): boolean {
  return node.type === "text" && (node.value ?? "").trim() === "";
}

/** 段落が画像 1 枚だけでできていれば、その画像を返す。 */
function findOnlyImage(paragraph: MarkdownNode): MarkdownNode | undefined {
  const meaningfulChildren = (paragraph.children ?? []).filter((child) => !isWhitespaceText(child));
  if (meaningfulChildren.length !== 1) return undefined;
  const [onlyChild] = meaningfulChildren;
  return onlyChild.type === "image" ? onlyChild : undefined;
}

function transformParagraph(paragraph: MarkdownNode): void {
  const image = findOnlyImage(paragraph);
  if (!image) return;

  const title = image.title?.trim();
  const alt = image.alt?.trim();
  const isScreenshot = (image.url ?? "").startsWith(SCREENSHOT_URL_PREFIX);
  const caption = title || (isScreenshot ? alt : undefined);
  if (!caption) return;

  const isCaptionFromAlt = !title;
  // title は説明として本文に出すので、画像のツールチップには残さない。
  image.title = null;

  paragraph.data = {
    ...paragraph.data,
    hName: "figure",
    hProperties: { className: FIGURE_CLASS_NAME },
  };
  paragraph.children = [
    image,
    {
      type: "paragraph",
      data: {
        hName: "figcaption",
        hProperties: isCaptionFromAlt ? { ariaHidden: "true" } : {},
      },
      children: [{ type: "text", value: caption }],
    },
  ];
}

function visit(node: MarkdownNode): void {
  // 先に子をたどる（自分を figure に変えたあと、足した figcaption を再びたどらないため）。
  for (const child of node.children ?? []) visit(child);
  if (node.type === "paragraph" && node.data?.hName === undefined) transformParagraph(node);
}

export default function remarkFigureCaption() {
  // mdast の型（外部の型定義）に結び付けず、このプラグインが触る項目だけを見る。
  return (tree: unknown): void => {
    visit(tree as MarkdownNode);
  };
}
