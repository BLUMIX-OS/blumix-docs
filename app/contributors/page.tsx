import type { Metadata } from "next";
import {
  getFallbackContributorName,
  getGitHubUser,
  getRepositoryContributors,
  type GitHubContributor,
} from "@/lib/github";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "BLUMIX Contributors",
  description:
    "Meet the people building the BLUMIX operating system ecosystem for the Super Nintendo and ESP32.",
  alternates: { canonical: "/contributors" },
};

const repositories = [
  { name: "blumix", label: "BLUMIX" },
  { name: "blumix-esp", label: "BLUMIX ESP" },
  { name: "blumix-snes", label: "BLUMIX SNES" },
];

interface ContributorRepository {
  name: string;
  label: string;
  contributions: number;
}

interface ContributorWithRepositories extends GitHubContributor {
  name: string | null;
  repositories: ContributorRepository[];
}

async function getContributors(): Promise<ContributorWithRepositories[]> {
  const repositoryData = await Promise.all(
    repositories.map(async (repository) => ({
      ...repository,
      contributors: await getRepositoryContributors(repository.name),
    })),
  );

  const contributors = new Map<string, ContributorWithRepositories>();

  for (const repository of repositoryData) {
    for (const contributor of repository.contributors) {
      const existing = contributors.get(contributor.login);
      const repositoryEntry: ContributorRepository = {
        name: repository.name,
        label: repository.label,
        contributions: contributor.contributions,
      };

      if (existing) {
        existing.contributions += contributor.contributions;
        existing.repositories.push(repositoryEntry);
      } else {
        contributors.set(contributor.login, {
          ...contributor,
          name: null,
          repositories: [repositoryEntry],
        });
      }
    }
  }

  const result = [...contributors.values()].sort(
    (a, b) =>
      b.contributions - a.contributions || a.login.localeCompare(b.login),
  );

  await Promise.all(
    result.map(async (contributor) => {
      try {
        const user = await getGitHubUser(contributor.login);
        contributor.name =
          user.name ?? getFallbackContributorName(contributor.login);
      } catch {
        // Fall back to the last known display name, then the GitHub login.
        contributor.name = getFallbackContributorName(contributor.login);
      }
    }),
  );

  return result;
}

function ContributorCard({
  contributor,
}: {
  contributor: ContributorWithRepositories;
}) {
  const displayName = contributor.name || contributor.login;

  return (
    <li className="flex flex-col gap-4 rounded-xl border bg-card p-5 text-card-foreground">
      <div className="flex items-center gap-3">
        <img
          src={contributor.avatar_url}
          alt={`${displayName} avatar`}
          width={64}
          height={64}
          loading="lazy"
          className="size-16 shrink-0 rounded-full border"
        />
        <div className="min-w-0">
          <a
            href={contributor.html_url}
            target="_blank"
            rel="noreferrer"
            className="font-semibold underline-offset-4 hover:underline"
          >
            {displayName}
          </a>
          <p className="truncate text-sm text-muted-foreground">
            @{contributor.login}
          </p>
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
          Helped build
        </p>
        <ul className="flex flex-wrap gap-2">
          {contributor.repositories.map((repository) => (
            <li key={repository.name}>
              <a
                href={`https://github.com/BLUMIX-OS/${repository.name}`}
                target="_blank"
                rel="noreferrer"
                title={`${repository.contributions} ${
                  repository.contributions === 1
                    ? "contribution"
                    : "contributions"
                } to ${repository.label}`}
                className="inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium hover:bg-muted"
              >
                {repository.label}
                <span className="text-muted-foreground">
                  · {repository.contributions}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <p className="mt-auto text-sm text-muted-foreground">
        {contributor.contributions}{" "}
        {contributor.contributions === 1 ? "contribution" : "contributions"}{" "}
        across {contributor.repositories.length}{" "}
        {contributor.repositories.length === 1 ? "repository" : "repositories"}
      </p>
    </li>
  );
}

export default async function ContributorsPage() {
  const contributors = await getContributors();

  return (
    <main className="mx-auto w-full max-w-5xl space-y-8 px-4 py-10 sm:px-6">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Contributors</h1>
        <p className="text-muted-foreground">
          The people behind BLUMIX and the repositories they help build. Photos
          and names come from GitHub.
        </p>
      </header>

      {contributors.length > 0 ? (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {contributors.map((contributor) => (
            <ContributorCard
              key={contributor.login}
              contributor={contributor}
            />
          ))}
        </ul>
      ) : (
        <p className="text-sm text-muted-foreground">No contributors found.</p>
      )}
    </main>
  );
}
