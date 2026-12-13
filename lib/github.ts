const GITHUB_API = "https://api.github.com";
const GITHUB_OWNER = "BLUMIX-OS";

/**
 * Last known descriptions, used only when the GitHub API is unreachable or
 * rate-limited. Live data always wins when it is available.
 */
const FALLBACK_DESCRIPTIONS: Record<string, string> = {
  blumix: "Server kernel source tree for SNES",
  "blumix-esp":
    "ESP32 hardware interface for communication between SNES and Blumix server",
  "blumix-snes": "SNES terminal for blumix OS",
};

/**
 * Last known contributors per repository, used only when the GitHub API is
 * unreachable or rate-limited. Live data always wins when it is available.
 */
const FALLBACK_CONTRIBUTORS: Record<string, GitHubContributor[]> = {
  blumix: [
    {
      login: "LuisOtavio13",
      html_url: "https://github.com/LuisOtavio13",
      avatar_url: "https://avatars.githubusercontent.com/u/204380990?v=4",
      contributions: 1,
    },
  ],
  "blumix-esp": [
    {
      login: "BrunoRNS",
      html_url: "https://github.com/BrunoRNS",
      avatar_url: "https://avatars.githubusercontent.com/u/140832313?v=4",
      contributions: 1,
    },
    {
      login: "LuisOtavio13",
      html_url: "https://github.com/LuisOtavio13",
      avatar_url: "https://avatars.githubusercontent.com/u/204380990?v=4",
      contributions: 1,
    },
  ],
  "blumix-snes": [
    {
      login: "BrunoRNS",
      html_url: "https://github.com/BrunoRNS",
      avatar_url: "https://avatars.githubusercontent.com/u/140832313?v=4",
      contributions: 1,
    },
  ],
};

const FALLBACK_CONTRIBUTOR_NAMES: Record<string, string> = {
  LuisOtavio13: "LuisOtavio",
  BrunoRNS: "BrunoRNS",
};

export function getFallbackContributorName(login: string): string | null {
  return FALLBACK_CONTRIBUTOR_NAMES[login] ?? null;
}

export interface GitHubRepository {
  name: string;
  description: string | null;
  html_url: string;
  default_branch: string;
  stargazers_count: number;
  forks_count: number;
}

export interface GitHubRelease {
  name: string | null;
  tag_name: string;
  html_url: string;
  published_at: string | null;
  prerelease: boolean;
}

export interface GitHubTag {
  name: string;
  commit: {
    sha: string;
  };
}

export interface GitHubContributor {
  login: string;
  html_url: string;
  avatar_url: string;
  contributions: number;
}

export interface GitHubUser {
  login: string;
  name: string | null;
  html_url: string;
  avatar_url: string;
}

export interface RepositoryData {
  repository: GitHubRepository;
  releases: GitHubRelease[];
  tags: GitHubTag[];
  contributors: GitHubContributor[];
}

export interface Discussion {
  id: string;
  title: string;
  url: string;
  createdAt: string;
  bodyHTML: string;
  author: {
    login: string;
    avatarUrl: string;
  } | null;
}

export interface DiscussionsPage {
  discussions: Discussion[];
  pageInfo: {
    hasNextPage: boolean;
    hasPreviousPage: boolean;
    startCursor: string | null;
    endCursor: string | null;
  };
}

async function fetchGitHubJson<T>(url: string): Promise<T> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "blumix-os-website",
    "X-GitHub-Api-Version": "2022-11-28",
  };

  if (typeof process !== "undefined" && process.env?.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  const response = await fetch(url, { headers });

  if (!response.ok) {
    throw new Error(
      `GitHub API request failed: ${response.status} ${response.statusText} (${url})`,
    );
  }

  if (response.status === 204) {
    return [] as T;
  }

  return response.json() as Promise<T>;
}

async function fetchGitHubJsonSafe<T>(url: string, fallback: T): Promise<T> {
  try {
    return await fetchGitHubJson<T>(url);
  } catch (error) {
    console.error(
      `[github] Failed to fetch ${url}; rendering fallback data instead.`,
      error,
    );
    return fallback;
  }
}

function fallbackRepository(repository: string): GitHubRepository {
  return {
    name: repository,
    description: FALLBACK_DESCRIPTIONS[repository] ?? null,
    html_url: `https://github.com/${GITHUB_OWNER}/${repository}`,
    default_branch: "main",
    stargazers_count: 0,
    forks_count: 0,
  };
}

export async function getRepositoryData(
  repository: string,
): Promise<RepositoryData> {
  const apiBase = `${GITHUB_API}/repos/${GITHUB_OWNER}/${repository}`;
  const [repositoryInfo, releases, tags, contributors] = await Promise.all([
    fetchGitHubJsonSafe<GitHubRepository>(
      apiBase,
      fallbackRepository(repository),
    ),
    fetchGitHubJsonSafe<GitHubRelease[]>(`${apiBase}/releases?per_page=100`, []),
    fetchGitHubJsonSafe<GitHubTag[]>(`${apiBase}/tags?per_page=100`, []),
    fetchGitHubJsonSafe<GitHubContributor[]>(
      `${apiBase}/contributors?per_page=100`,
      FALLBACK_CONTRIBUTORS[repository] ?? [],
    ),
  ]);

  return {
    repository: repositoryInfo,
    releases,
    tags,
    contributors,
  };
}

export async function getRepositoryContributors(
  repository: string,
): Promise<GitHubContributor[]> {
  return fetchGitHubJsonSafe<GitHubContributor[]>(
    `${GITHUB_API}/repos/${GITHUB_OWNER}/${repository}/contributors?per_page=100`,
    FALLBACK_CONTRIBUTORS[repository] ?? [],
  );
}

export async function getGitHubUser(login: string): Promise<GitHubUser> {
  return fetchGitHubJson<GitHubUser>(`${GITHUB_API}/users/${login}`);
}

export async function getOrgAnnouncements(
  orgName: string,
  repoName: string = "blumix",
  categorySlug: string = "announcements",
  cursor: string | null = null,
  pageSize: number = 6,
): Promise<DiscussionsPage> {
  const emptyPage: DiscussionsPage = {
    discussions: [],
    pageInfo: {
      hasNextPage: false,
      hasPreviousPage: false,
      startCursor: null,
      endCursor: null,
    },
  };
  console.log("[github env]", {
  processEnv: typeof process !== "undefined"
    ? Boolean(process.env?.GITHUB_TOKEN)
    : "process unavailable",

  importMetaEnv: Boolean(import.meta.env?.GITHUB_TOKEN),
});
  if (!process.env.GITHUB_TOKEN) {
    console.error("[github] GITHUB_TOKEN is required to fetch discussions.");
    return emptyPage;
  }

  const categoryQuery = `
    query($owner: String!, $name: String!) {
      repository(owner: $owner, name: $name) {
        discussionCategories(first: 100) {
          nodes {
            id
            slug
          }
        }
      }
    }
  `;

  const discussionsQuery = `
    query($owner: String!, $name: String!, $categoryId: ID!, $first: Int!, $after: String) {
      repository(owner: $owner, name: $name) {
        discussions(
          first: $first
          after: $after
          categoryId: $categoryId
          orderBy: { field: CREATED_AT, direction: DESC }
        ) {
          nodes {
            id
            title
            url
            createdAt
            bodyHTML
            author {
              login
              avatarUrl
            }
          }
          pageInfo {
            hasNextPage
            hasPreviousPage
            startCursor
            endCursor
          }
        }
      }
    }
  `;

  try {
    const headers = {
      Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
      "Content-Type": "application/json",
      "User-Agent": "blumix-os-website",
    };
    const variables = { owner: orgName, name: repoName };

    const categoryResponse = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers,
      body: JSON.stringify({ query: categoryQuery, variables }),
      next: { revalidate: 3600 },
    });
    const categoryJson = await categoryResponse.json();

    if (!categoryResponse.ok || categoryJson.errors) {
      console.error(
        "[github] Failed to fetch discussion categories:",
        categoryJson.errors,
      );
      return emptyPage;
    }

    const categories = categoryJson.data?.repository?.discussionCategories?.nodes ?? [];
    const category = categories.find(
      (item: { slug: string }) => item.slug === categorySlug,
    );
    if (!category) {
      return emptyPage;
    }

    const response = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers,
      body: JSON.stringify({
        query: discussionsQuery,
        variables: {
          ...variables,
          categoryId: category.id,
          first: pageSize,
          after: cursor,
        },
      }),
      next: { revalidate: 3600 },
    });
    const json = await response.json();

    if (!response.ok || json.errors) {
      console.error("[github] Failed to fetch announcements:", json.errors);
      return emptyPage;
    }

    const connection = json.data?.repository?.discussions;
    if (!connection) {
      return emptyPage;
    }

    return {
      discussions: connection.nodes ?? [],
      pageInfo: connection.pageInfo ?? emptyPage.pageInfo,
    };
  } catch (error) {
    console.error("[github] Failed to fetch announcements:", error);
    return emptyPage;
  }
}
