/**
 * GitHub data, fetched ONCE when the site is built. The result is baked into the HTML, so:
 * - visitors' browsers never call GitHub (fast, and nothing to rate-limit),
 * - no API key is ever sent to the browser.
 *
 * Two modes:
 * 1. With a token in the GITHUB_TOKEN environment variable (GitHub Actions provides one
 *    automatically in Phase 9): GraphQL gives your pinned repos and contribution calendar.
 * 2. Without a token (your own computer): the public REST API gives your most recent
 *    non-fork repos, and the contribution graph is skipped.
 * If GitHub can't be reached the build still succeeds; the section just doesn't appear.
 */
import { site } from '../data/site';

export interface Repo {
  name: string;
  description: string | null;
  url: string;
  language: string | null;
  stars: number;
}

export interface Day {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface GitHubData {
  user: string;
  profileUrl: string;
  repos: Repo[];
  pinned: boolean;
  /** Weeks of days, oldest first; null when no token was available. */
  calendar: { total: number; weeks: Day[][] } | null;
}

// GitHub's JSON is untyped from our side; we only read the few fields we need below.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Raw = Record<string, any>;

const levels = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
} as const;

const user = new URL(site.links.github).pathname.split('/').filter(Boolean)[0] ?? '';
const headers = (token?: string) => ({
  Accept: 'application/vnd.github+json',
  'User-Agent': 'portfolio-build',
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
});

async function graphql(token: string): Promise<GitHubData> {
  const query = `query($login: String!) { user(login: $login) {
    pinnedItems(first: 6, types: REPOSITORY) { nodes { ... on Repository {
      name description url stargazerCount primaryLanguage { name } } } }
    contributionsCollection { contributionCalendar { totalContributions weeks {
      contributionDays { date contributionCount contributionLevel } } } } } }`;
  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: { ...headers(token), 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables: { login: user } }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`GraphQL ${res.status}`);
  const { data, errors } = await res.json();
  if (errors || !data?.user) throw new Error(`GraphQL: ${errors?.[0]?.message ?? 'no user'}`);

  const cal = data.user.contributionsCollection.contributionCalendar;
  return {
    user,
    profileUrl: site.links.github,
    pinned: true,
    repos: data.user.pinnedItems.nodes.map((r: Raw) => ({
      name: r.name,
      description: r.description,
      url: r.url,
      language: r.primaryLanguage?.name ?? null,
      stars: r.stargazerCount,
    })),
    calendar: {
      total: cal.totalContributions,
      weeks: cal.weeks.map((w: { contributionDays: Raw[] }) =>
        w.contributionDays.map((d) => ({
          date: d.date,
          count: d.contributionCount,
          level: levels[d.contributionLevel as keyof typeof levels] ?? 0,
        })),
      ),
    },
  };
}

async function rest(): Promise<GitHubData> {
  const res = await fetch(
    `https://api.github.com/users/${user}/repos?sort=pushed&per_page=30&type=owner`,
    { headers: headers(), signal: AbortSignal.timeout(10_000) },
  );
  if (!res.ok) throw new Error(`REST ${res.status}`);
  const repos = (await res.json()) as Raw[];
  return {
    user,
    profileUrl: site.links.github,
    pinned: false,
    calendar: null,
    repos: repos
      .filter((r) => !r.fork && !r.archived)
      .slice(0, 6)
      .map((r) => ({
        name: r.name,
        description: r.description,
        url: r.html_url,
        language: r.language,
        stars: r.stargazers_count,
      })),
  };
}

export async function getGitHubData(): Promise<GitHubData | null> {
  if (!user) return null;
  const token = process.env.GITHUB_TOKEN;
  try {
    if (token) {
      try {
        return await graphql(token);
      } catch (error) {
        console.warn(`[github] GraphQL failed (${error}); falling back to the public repo list.`);
      }
    }
    return await rest();
  } catch (error) {
    console.warn(`[github] Could not load GitHub data (${error}). Skipping the section.`);
    return null;
  }
}
