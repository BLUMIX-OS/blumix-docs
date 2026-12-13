import type { Metadata } from "next";
import Link from "next/link";
import {
  getRepositoryData,
  type GitHubContributor,
} from "@/lib/github";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "BLUMIX Releases and Versions",
  description:
    "Browse BLUMIX OS, ESP32, and SNES repositories, releases, tags, and contributors.",
  alternates: { canonical: "/versions" },
};

const repositories = [
  {
    name: "blumix",
    label: "BLUMIX",
  },
  {
    name: "blumix-esp",
    label: "BLUMIX ESP",
  },
  {
    name: "blumix-snes",
    label: "BLUMIX SNES",
  },
];

function Contributors({ contributors }: { contributors: GitHubContributor[] }) {
  if (contributors.length === 0) {
    return <p className="text-sm text-muted-foreground">No contributors found.</p>;
  }

  return (
    <ul className="space-y-2">
      {contributors.map((contributor) => (
        <li
          key={contributor.login}
          className="flex items-center justify-between gap-4 text-sm"
        >
          <a
            href={contributor.html_url}
            target="_blank"
            rel="noreferrer"
            className="flex min-w-0 items-center gap-2 font-medium underline-offset-4 hover:underline"
          >
            <img
              src={contributor.avatar_url}
              alt=""
              width={24}
              height={24}
              loading="lazy"
              className="size-6 shrink-0 rounded-full border"
            />
            <span className="truncate">@{contributor.login}</span>
          </a>
          <span className="shrink-0 text-xs text-muted-foreground">
            {contributor.contributions}{" "}
            {contributor.contributions === 1 ? "contribution" : "contributions"}
          </span>
        </li>
      ))}
    </ul>
  );
}

export default async function VersionsPage() {
  const repositoryData = await Promise.all(
    repositories.map(async (repository) => ({
      ...repository,
      ...(await getRepositoryData(repository.name)),
    })),
  );

  return (
    <main className="mx-auto w-full max-w-5xl space-y-8 px-4 py-10 sm:px-6">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Versions & tags</h1>
        <p className="text-muted-foreground">
          Repository descriptions, releases and tags pulled straight from GitHub.
          Looking for the people behind them?{" "}
          <Link
            href="/contributors"
            className="font-medium text-foreground underline underline-offset-4"
          >
            Meet the contributors
          </Link>
          .
        </p>
      </header>

      <div className="grid gap-6">
        {repositoryData.map((repository) => (
          <section
            key={repository.name}
            className="rounded-xl border bg-card p-5 text-card-foreground sm:p-6"
          >
            <div className="mb-5 flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-xl font-semibold">{repository.label}</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  {repository.repository.description ||
                    "This repository has no description yet."}
                </p>
              </div>
              <a
                href={repository.repository.html_url}
                target="_blank"
                rel="noreferrer"
                className="text-sm font-medium underline-offset-4 hover:underline"
              >
                View repository
              </a>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              <div className="space-y-3">
                <h3 className="font-medium">Releases</h3>
                {repository.releases.length > 0 ? (
                  <ul className="space-y-3">
                    {repository.releases.map((release) => (
                      <li key={release.tag_name} className="text-sm">
                        <a
                          href={release.html_url}
                          target="_blank"
                          rel="noreferrer"
                          className="font-medium underline-offset-4 hover:underline"
                        >
                          {release.name || release.tag_name}
                        </a>
                        <span className="ml-2 text-muted-foreground">
                          {release.tag_name}
                          {release.prerelease ? " · pre-release" : ""}
                        </span>
                        {release.published_at && (
                          <p className="mt-1 text-muted-foreground">
                            {new Date(release.published_at).toLocaleDateString(
                              "en-US",
                            )}
                          </p>
                        )}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    No releases published yet.
                  </p>
                )}
              </div>

              <div className="space-y-3">
                <h3 className="font-medium">Tags</h3>
                {repository.tags.length > 0 ? (
                  <ul className="space-y-2">
                    {repository.tags.map((tag) => (
                      <li
                        key={tag.name}
                        className="flex items-center justify-between gap-3 text-sm"
                      >
                        <a
                          href={`${repository.repository.html_url}/tree/${tag.name}`}
                          target="_blank"
                          rel="noreferrer"
                          className="font-medium underline-offset-4 hover:underline"
                        >
                          {tag.name}
                        </a>
                        <span className="font-mono text-xs text-muted-foreground">
                          {tag.commit.sha.slice(0, 7)}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    No tags yet.
                  </p>
                )}
              </div>

              <div className="space-y-3">
                <h3 className="font-medium">Contributors</h3>
                <Contributors contributors={repository.contributors} />
              </div>
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
