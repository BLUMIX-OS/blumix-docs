export { cn } from "cn"

export interface FileList {
  name: string;
  isDirectory: boolean;
  files: FileList[];
  fileName: string;
  path: string;
}

export interface DocumentationDocument {
  title: string;
  description: string;
  slug: string[];
  path: string;
  content: string;
}

const documents = import.meta.glob("/docs/**/*.md", {
  eager: true,
  query: "?raw",
  import: "default",
});

export function getAllDocuments(): DocumentationDocument[] {
  return Object.entries(documents)
    .map(([filePath, content]) => {
      const path = filePath.replace(/^\/docs\//, "");
      const slug = path.replace(/\.md$/, "").split("/");
      const markdown = String(content);
      const title =
        markdown.match(/^#\s+(.+)$/m)?.[1]?.trim() ??
        slug.at(-1)?.replaceAll("-", " ") ??
        "Documentation";
      const description =
        markdown
          .replace(/^#.*\n?/, "")
          .split(/\n\s*\n/)
          .filter((paragraph) => !paragraph.trim().startsWith("#"))
          .map((paragraph) =>
            paragraph
              .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
              .replace(/[*_`>#]/g, "")
              .trim(),
          )
          .find(Boolean)
          ?.slice(0, 160) ?? `Learn about ${title} in the BLUMIX documentation.`;

      return { title, description, slug, path: `docs/${path}`, content: markdown };
    })
    .sort((a, b) => a.path.localeCompare(b.path));
}

export async function getAllFiles(): Promise<FileList[]> {
    const files: FileList[] = [];

    for (const filePath of Object.keys(documents)) {
        const segments = filePath.replace(/^\/docs\//, "").split("/");
        let current = files;
        let currentPath = "";

        segments.forEach((name, index) => {
            const isDirectory = index < segments.length - 1;

            currentPath = currentPath ? `${currentPath}/${name}` : `docs/${name}`;

            let item = current.find((entry) => entry.name === name);

            if (!item) {
                item = {
                    name: name.replaceAll("-", " ").replace(".md", ""),
                    isDirectory,
                    files: [],
                    fileName: name,
                    path: currentPath,
                };

                current.push(item);
            }

            current = item.files;
        });
    }

    return files;
}