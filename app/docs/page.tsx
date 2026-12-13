import type { Metadata } from "next";
import Link from "next/link";
import { getAllDocuments } from "@/lib/utils";

export const metadata: Metadata = {
  title: "BLUMIX OS Documentation",
  description:
    "Technical documentation for BLUMIX, a MINIX-inspired operating system ecosystem connecting the SNES, ESP32 hardware, and server.",
  alternates: { canonical: "/docs" },
};

export default function DocsPage() {
  const documents = getAllDocuments();

  return (
    <section className="py-8">
      <h1 className="text-3xl font-semibold tracking-tight">
        BLUMIX OS Documentation
      </h1>
      <p className="mt-4 max-w-3xl leading-7 text-muted-foreground">
        Learn how BLUMIX connects a MINIX-based server operating system, an
        ESP32 communication bridge, and the Super Nintendo Entertainment
        System (SNES).
      </p>
      <ul className="mt-8 grid gap-4 sm:grid-cols-2">
        {documents.map((document) => (
          <li key={document.path} className="rounded-lg border bg-card p-5">
            <h2 className="font-semibold">
              <Link
                href={`/docs/${document.slug.map(encodeURIComponent).join("/")}`}
                className="underline-offset-4 hover:text-primary hover:underline"
              >
                {document.title}
              </Link>
            </h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              {document.description}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}