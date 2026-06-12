import { GitHubRepo, PortfolioEntry } from "./types";

export async function fetchGitHubRepos(username: string): Promise<GitHubRepo[]> {
  const res = await fetch(
    `https://api.github.com/users/${username}/repos?sort=updated&per_page=100`,
    { next: { revalidate: 3600 } }
  );
  if (!res.ok) return [];
  return res.json();
}

export function repoToPortfolio(repo: GitHubRepo): PortfolioEntry {
  return {
    id: `gh-${repo.id}`,
    title: repo.name.replace(/[-_]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
    description: repo.description || "A project from my GitHub.",
    techStack: [repo.language, ...repo.topics].filter(Boolean) as string[],
    role: "Developer",
    highlights: [
      repo.stargazers_count > 0 ? `${repo.stargazers_count} stars` : "",
      repo.forks_count > 0 ? `${repo.forks_count} forks` : "",
    ].filter(Boolean),
    category: categorizeRepo(repo),
    date: repo.created_at.slice(0, 10),
    link: repo.homepage || undefined,
    github: repo.html_url,
    fromGitHub: true,
  };
}

function categorizeRepo(repo: GitHubRepo): string {
  const lang = (repo.language || "").toLowerCase();
  const topics = repo.topics.map((t) => t.toLowerCase());
  const name = repo.name.toLowerCase();
  const desc = (repo.description || "").toLowerCase();
  const all = `${lang} ${topics.join(" ")} ${name} ${desc}`;

  if (all.match(/web|react|next|vue|svelte|angular|html|css|frontend/)) return "Web";
  if (all.match(/api|server|backend|express|fastify|django|flask/)) return "Backend";
  if (all.match(/mobile|ios|android|flutter|react.native|swift/)) return "Mobile";
  if (all.match(/ml|ai|machine.learning|deep.learning|neural|model|nlp/)) return "AI/ML";
  if (all.match(/data|analytics|visualization|dashboard|chart/)) return "Data";
  if (all.match(/game|unity|godot|phaser/)) return "Game";
  if (all.match(/cli|tool|util|lib|package|sdk/)) return "Tool";
  return "Other";
}

export function computeLanguageStats(repos: GitHubRepo[]): { name: string; value: number }[] {
  const counts: Record<string, number> = {};
  for (const repo of repos) {
    if (repo.language) {
      counts[repo.language] = (counts[repo.language] || 0) + 1;
    }
  }
  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([name, value]) => ({ name, value }));
}

export function computeActivityTimeline(repos: GitHubRepo[]): { month: string; repos: number }[] {
  const months: Record<string, number> = {};
  for (const repo of repos) {
    const month = repo.pushed_at.slice(0, 7);
    months[month] = (months[month] || 0) + 1;
  }
  return Object.entries(months)
    .sort((a, b) => a[0].localeCompare(b[0]))
    .slice(-12)
    .map(([month, repos]) => ({ month, repos }));
}

export function computeCategoryDistribution(entries: PortfolioEntry[]): { name: string; value: number }[] {
  const counts: Record<string, number> = {};
  for (const entry of entries) {
    counts[entry.category] = (counts[entry.category] || 0) + 1;
  }
  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .map(([name, value]) => ({ name, value }));
}
