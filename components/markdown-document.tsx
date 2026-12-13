"use client";

import { isValidElement, useEffect, useId, useMemo, useState } from "react";
import ReactMarkdown from "react-markdown";
import { Pencil } from "lucide-react";
import mermaid from "mermaid";
import rehypeHighlight from "rehype-highlight";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";
import { getMarkdownHeadings } from "@/lib/markdown";
import type { ReactNode } from "react";

function MermaidDiagram({ chart }: { chart: string }) {
  const id = useId().replaceAll(":", "");
  const [svg, setSvg] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    setSvg("");
    setError("");

    mermaid.initialize({
      startOnLoad: false,
      securityLevel: "strict",
      theme: document.documentElement.classList.contains("dark")
        ? "dark"
        : "default",
    });

    void mermaid
      .render(`markdown-diagram-${id}`, chart)
      .then(({ svg: renderedSvg }) => {
        if (!cancelled) {
          setSvg(renderedSvg);
        }
      })
      .catch((renderError: unknown) => {
        if (!cancelled) {
          setError(
            renderError instanceof Error
              ? renderError.message
              : "Unknown Mermaid rendering error",
          );
        }
      });

    return () => {
      cancelled = true;
    };
  }, [chart, id]);

  if (error) {
    return (
      <div role="alert" className="my-5 rounded-lg border border-destructive/50 p-4">
        <p className="font-medium text-destructive">
          Não foi possível renderizar este diagrama Mermaid.
        </p>
        <pre className="mt-2 overflow-x-auto text-sm">{error}</pre>
      </div>
    );
  }

  return (
    <div
      aria-label="Diagrama Mermaid"
      className="markdown-diagram my-6 flex min-h-64 items-center justify-center overflow-x-auto rounded-lg border bg-card p-4"
    >
      {svg ? (
        <div dangerouslySetInnerHTML={{ __html: svg }} />
      ) : (
        <p role="status" className="text-sm text-muted-foreground">
          Renderizando diagrama...
        </p>
      )}
    </div>
  );
}

export function MarkdownDocument({
  markdown,
  editUrl,
}: {
  markdown: string;
  editUrl: string;
}) {
  const headings = useMemo(() => getMarkdownHeadings(markdown), [markdown]);
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    if (headings.length === 0) {
      setActiveId("");
      return;
    }

    const updateActiveHeading = () => {
      const currentHeading = [...headings]
        .reverse()
        .find(({ id }) => {
          const heading = document.getElementById(id);
          return heading && heading.getBoundingClientRect().top <= 160;
        });

      setActiveId((currentHeading ?? headings[0]).id);
    };

    updateActiveHeading();
    window.addEventListener("scroll", updateActiveHeading, { passive: true });
    window.addEventListener("resize", updateActiveHeading);

    return () => {
      window.removeEventListener("scroll", updateActiveHeading);
      window.removeEventListener("resize", updateActiveHeading);
    };
  }, [headings]);

  return (
    <div
      className={
        headings.length > 0
          ? "grid gap-10 py-8 lg:grid-cols-[minmax(0,1fr)_15rem] xl:gap-12"
          : "py-8"
      }
    >
      <article className="min-w-0">
        <div className="mb-6 flex justify-end">
          <a
            href={editUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-md border px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:border-primary hover:text-primary"
          >
            <Pencil aria-hidden="true" className="size-4" />
            Edit this page
          </a>
        </div>
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          rehypePlugins={[rehypeSlug, rehypeHighlight]}
          components={{
            h1: ({ children }) => (
              <h1 className="mb-6 scroll-mt-24 text-3xl font-semibold tracking-tight">
                {children}
              </h1>
            ),
            h2: ({ children, id }) => (
              <h2
                id={id}
                className="mt-10 scroll-mt-24 border-b pb-2 text-2xl font-semibold tracking-tight first:mt-0"
              >
                {children}
              </h2>
            ),
            h3: ({ children, id }) => (
              <h3
                id={id}
                className="mt-8 scroll-mt-24 text-xl font-semibold tracking-tight"
              >
                {children}
              </h3>
            ),
            h4: ({ children, id }) => (
              <h4 id={id} className="mt-6 scroll-mt-24 text-lg font-semibold">
                {children}
              </h4>
            ),
            p: ({ children }) => (
              <p className="mt-5 leading-7 text-muted-foreground">{children}</p>
            ),
            a: ({ children, href }) => (
              <a
                href={href}
                className="text-primary underline underline-offset-4"
              >
                {children}
              </a>
            ),
            ul: ({ children }) => (
              <ul className="mt-5 list-disc space-y-2 pl-6 text-muted-foreground">
                {children}
              </ul>
            ),
            ol: ({ children }) => (
              <ol className="mt-5 list-decimal space-y-2 pl-6 text-muted-foreground">
                {children}
              </ol>
            ),
            blockquote: ({ children }) => (
              <blockquote className="mt-5 border-l-2 border-primary pl-4 text-muted-foreground">
                {children}
              </blockquote>
            ),
            pre: ({ children }) => {
              if (
                isValidElement<{ className?: string; children?: ReactNode }>(
                  children,
                ) &&
                children.props.className?.split(/\s+/).includes("language-mermaid")
              ) {
                return (
                  <MermaidDiagram
                    chart={String(children.props.children).replace(/\n$/, "")}
                  />
                );
              }

              return (
                <pre className="markdown-code mt-5 overflow-x-auto rounded-lg border p-4 text-sm">
                  {children}
                </pre>
              );
            },
            code: ({ children, className }) => (
              <code
                className={
                  className
                    ? `${className} font-mono text-sm`
                    : "rounded bg-muted px-1.5 py-0.5 font-mono text-sm"
                }
              >
                {children}
              </code>
            ),
            img: ({ src, alt, title }) => (
              <img
                src={src}
                alt={alt ?? ""}
                title={title}
                loading="lazy"
                className="my-6 h-auto max-w-full rounded-lg border"
              />
            ),
            table: ({ children }) => (
              <div className="mt-5 overflow-x-auto">
                <table className="w-full border-collapse text-sm">
                  {children}
                </table>
              </div>
            ),
            th: ({ children }) => (
              <th className="border px-3 py-2 text-left font-semibold">
                {children}
              </th>
            ),
            td: ({ children }) => (
              <td className="border px-3 py-2">{children}</td>
            ),
          }}
        >
          {markdown}
        </ReactMarkdown>
      </article>

      {headings.length > 0 && (
        <aside className="hidden lg:block">
          <nav
            aria-label="Tópicos desta página"
            className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto"
          >
            <p className="mb-3 text-sm font-semibold">In this article</p>
            <ul className="space-y-2 border-l text-sm">
              {headings.map((heading) => (
                <li
                  key={heading.id}
                  className={heading.level === 3 ? "pl-6" : "pl-3"}
                >
                  <a
                    href={`#${heading.id}`}
                    aria-current={
                      activeId === heading.id ? "location" : undefined
                    }
                    className={`-ml-px block border-l-2 py-0.5 pl-3 transition-colors ${
                      activeId === heading.id
                        ? "border-primary font-medium text-primary"
                        : "border-transparent text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {heading.text}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
      )}
    </div>
  );
}
