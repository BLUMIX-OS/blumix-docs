import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ExternalLink, Megaphone } from "lucide-react";
import { getOrgAnnouncements } from "@/lib/github";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "BLUMIX Project News",
  description:
    "Announcements and development updates for the BLUMIX SNES, ESP32, and operating system project.",
  alternates: { canonical: "/news" },
};

const PAGE_SIZE = 6;

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(date));
}

export default async function NewsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }> | { page?: string };
}) {
  const params = await searchParams;
  const requestedPage = Number(params.page ?? "1");
  const currentPage =
    Number.isInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;

  const { discussions } = await getOrgAnnouncements(
    "BLUMIX-OS",
    "blumix",
    "announcements",
    null,
    100,
  );

  const totalPages = Math.max(1, Math.ceil(discussions.length / PAGE_SIZE));
  const activePage = Math.min(currentPage, totalPages);
  const start = (activePage - 1) * PAGE_SIZE;
  const pageDiscussions = discussions.slice(start, start + PAGE_SIZE);

  return (
    <main className="mx-auto w-full max-w-5xl py-10 sm:px-2 sm:py-14">
      <header className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="mb-3 flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-primary">
            <Megaphone aria-hidden="true" className="size-4" />
            BLUMIX-OS
          </div>
          <h1 className="font-pixel text-2xl leading-relaxed sm:text-3xl">
            News
          </h1>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Announcements and project updates published in the BLUMIX
            organization discussions.
          </p>
        </div>

        <a
          href="https://github.com/orgs/BLUMIX-OS/discussions"
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-10 shrink-0 items-center gap-2 self-start rounded-md border border-border bg-card/60 px-3 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-foreground transition-colors hover:border-primary/50 hover:text-primary sm:self-auto"
        >
          GitHub Discussions
          <ExternalLink aria-hidden="true" className="size-3.5" />
        </a>
      </header>

      {pageDiscussions.length > 0 ? (
        <div className="grid gap-4">
          {pageDiscussions.map((discussion, index) => (
            <article
              key={discussion.id}
              className="group overflow-hidden rounded-xl border border-border/80 bg-card/60 transition-colors hover:border-primary/35"
            >
              <div className="flex items-start gap-4 p-5 sm:p-6">
                <div className="hidden min-w-12 flex-col items-center rounded-lg border border-primary/20 bg-primary/5 py-2 sm:flex">
                  <span className="font-pixel text-[9px] text-primary">
                    {String(start + index + 1).padStart(2, "0")}
                  </span>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                    {discussion.author && (
                      <a
                        href={`https://github.com/${discussion.author.login}`}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-2 text-sm font-medium text-foreground"
                      >
                        <img
                          src={discussion.author.avatarUrl}
                          alt=""
                          width={28}
                          height={28}
                          loading="lazy"
                          className="size-7 rounded-full border border-border"
                        />
                        @{discussion.author.login}
                      </a>
                    )}
                    <time
                      dateTime={discussion.createdAt}
                      className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground"
                    >
                      {formatDate(discussion.createdAt)}
                    </time>
                  </div>

                  <h2 className="mt-4 text-xl font-semibold leading-tight sm:text-2xl">
                    <a
                      href={discussion.url}
                      target="_blank"
                      rel="noreferrer"
                      className="underline-offset-4 hover:text-primary hover:underline"
                    >
                      {discussion.title}
                    </a>
                  </h2>

                  <div
                    className="github-discussion-content mt-4 max-w-3xl text-sm leading-7 text-muted-foreground sm:text-base"
                    dangerouslySetInnerHTML={{ __html: discussion.bodyHTML }}
                  />

                  <a
                    href={discussion.url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-primary"
                  >
                    Read on GitHub
                    <ArrowRight aria-hidden="true" className="size-3.5" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-border p-10 text-center">
          <Megaphone aria-hidden="true" className="mx-auto size-8 text-muted-foreground" />
          <h2 className="mt-4 font-semibold">No announcements yet</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            New project updates will appear here when they are published.
          </p>
        </div>
      )}

      {totalPages > 1 && (
        <nav
          aria-label="News pagination"
          className="mt-8 flex items-center justify-center gap-2"
        >
          <Link
            href={activePage === 1 ? "#" : `/news?page=${activePage - 1}`}
            aria-disabled={activePage === 1}
            className="inline-flex h-10 items-center gap-2 rounded-md border border-border px-3 text-sm text-muted-foreground aria-disabled:pointer-events-none aria-disabled:opacity-40 hover:border-primary/50 hover:text-primary"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            <span className="hidden sm:inline">Previous</span>
          </Link>

          {Array.from({ length: totalPages }, (_, index) => index + 1).map(
            (page) => (
              <Link
                key={page}
                href={`/news?page=${page}`}
                aria-current={page === activePage ? "page" : undefined}
                className="inline-flex size-10 items-center justify-center rounded-md border border-border font-mono text-xs font-bold text-muted-foreground hover:border-primary/50 hover:text-primary aria-[current=page]:border-primary/50 aria-[current=page]:bg-primary/10 aria-[current=page]:text-primary"
              >
                {page}
              </Link>
            ),
          )}

          <Link
            href={
              activePage === totalPages
                ? "#"
                : `/news?page=${activePage + 1}`
            }
            aria-disabled={activePage === totalPages}
            className="inline-flex h-10 items-center gap-2 rounded-md border border-border px-3 text-sm text-muted-foreground aria-disabled:pointer-events-none aria-disabled:opacity-40 hover:border-primary/50 hover:text-primary"
          >
            <span className="hidden sm:inline">Next</span>
            <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </nav>
      )}
    </main>
  );
}
