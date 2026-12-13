import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MarkdownDocument } from "@/components/markdown-document";
import { getAllDocuments } from "@/lib/utils";

type DocumentationPageProps = {
  params: Promise<{ slug: string[] }> | { slug: string[] };
};

function findDocument(slug: string[]) {
  return getAllDocuments().find(
    (document) => document.slug.join("/") === slug.join("/"),
  );
}

export function generateStaticParams() {
  return getAllDocuments().map((document) => ({ slug: document.slug }));
}

export async function generateMetadata({
  params,
}: DocumentationPageProps): Promise<Metadata> {
  const { slug } = await params;
  const document = findDocument(slug);

  if (!document) {
    return {};
  }

  const url = `/docs/${document.slug.map(encodeURIComponent).join("/")}`;
  return {
    title: document.title,
    description: document.description,
    alternates: { canonical: url },
    openGraph: {
      title: document.title,
      description: document.description,
      url,
      type: "article",
    },
  };
}

export default async function DocumentationPage({
  params,
}: DocumentationPageProps) {
  const { slug } = await params;
  const document = findDocument(slug);

  if (!document) {
    notFound();
  }

  return (
    <MarkdownDocument
      markdown={document.content}
      editUrl={`https://github.com/BLUMIX-OS/blumix-docs/edit/master/${encodeURI(document.path)}`}
    />
  );
}
