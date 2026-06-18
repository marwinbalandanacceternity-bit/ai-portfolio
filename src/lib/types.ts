export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  topics: string[];
  created_at: string;
  updated_at: string;
  pushed_at: string;
}

export interface PortfolioEntry {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  role: string;
  highlights: string[];
  category: string;
  date: string;
  link?: string;
  github?: string;
  fromGitHub?: boolean;
  image?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  content: string;
  date: string;
  tags: string[];
}

export interface Skill {
  name: string;
  level: number; // 0-100
  category: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: number;
}

export interface BotQuestion {
  id: string;
  field: keyof Omit<PortfolioEntry, "id" | "fromGitHub">;
  question: string;
  placeholder: string;
  type: "text" | "list" | "select";
  options?: string[];
}
