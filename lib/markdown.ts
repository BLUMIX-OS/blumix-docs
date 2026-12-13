import GithubSlugger from "github-slugger";
import remarkParse from "remark-parse";
import { unified } from "unified";

interface MarkdownNode {
  type: string;
  depth?: number;
  value?: string;
  alt?: string | null;
  children?: MarkdownNode[];
}

export interface MarkdownHeading {
  id: string;
  text: string;
  level: number;
}

function getNodeText(node: MarkdownNode): string {
  if (node.value) {
    return node.value;
  }

  if (node.type === "image" && node.alt) {
    return node.alt;
  }

  return node.children?.map(getNodeText).join("") ?? "";
}

export function getMarkdownHeadings(markdown: string): MarkdownHeading[] {
  const tree = unified().use(remarkParse).parse(markdown) as MarkdownNode;
  const slugger = new GithubSlugger();
  const headings: MarkdownHeading[] = [];

  function visit(node: MarkdownNode) {
    if (node.type === "heading") {
      const text = getNodeText(node).trim();
      const id = slugger.slug(text);

      if (node.depth === 2 || node.depth === 3) {
        headings.push({ id, text, level: node.depth });
      }
    }

    node.children?.forEach(visit);
  }

  visit(tree);
  return headings;
}
