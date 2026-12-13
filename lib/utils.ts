export { cn } from "cn"

export interface FileList {
  name: string;
  isDirectory: boolean;
  files: FileList[];
  fileName: string;
  path: string;
}

const documents = import.meta.glob("/docs/**/*.md", {
  eager: true,
  query: "?raw",
  import: "default",
});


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
export function readFile({path}:{path: string;}) {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  
  const content = documents[normalizedPath];

  if (!content) {
    console.warn(`file not found in glob: ${normalizedPath}`);
    return null;
  }

  return content;

}