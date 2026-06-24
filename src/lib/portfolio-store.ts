"use client";

import { PortfolioEntry, BlogPost } from "./types";

export interface UserProfile {
  name: string;
  title: string;
  bio: string;
  githubUsername: string;
  skills?: import("./types").Skill[];
  resumeUrl?: string;
  email?: string;
  socials?: { platform: string; url: string }[];
}

let cachedProfile: UserProfile | null = null;
let cachedEntries: PortfolioEntry[] | null = null;

export async function fetchProfile(): Promise<UserProfile | null> {
  try {
    const res = await fetch("/api/data?type=profile");
    const { data } = await res.json();
    cachedProfile = data;
    return data;
  } catch {
    return cachedProfile;
  }
}

export async function saveProfile(profile: UserProfile): Promise<void> {
  cachedProfile = profile;
  await fetch("/api/data", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ type: "profile", data: profile }),
  });
}

export async function fetchEntries(): Promise<PortfolioEntry[]> {
  try {
    const res = await fetch("/api/data?type=entries");
    const { data } = await res.json();
    cachedEntries = data || [];
    return cachedEntries ?? [];
  } catch {
    return cachedEntries || [];
  }
}

async function saveEntries(entries: PortfolioEntry[]): Promise<void> {
  cachedEntries = entries;
  await fetch("/api/data", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ type: "entries", data: entries }),
  });
}

export async function savePortfolioEntry(entry: PortfolioEntry): Promise<void> {
  const entries = await fetchEntries();
  const idx = entries.findIndex((e) => e.id === entry.id);
  if (idx >= 0) {
    entries[idx] = entry;
  } else {
    entries.push(entry);
  }
  await saveEntries(entries);
}

export async function removePortfolioEntry(id: string): Promise<void> {
  const entries = (await fetchEntries()).filter((e) => e.id !== id);
  await saveEntries(entries);
}

export async function mergeGitHubEntries(ghEntries: PortfolioEntry[]): Promise<void> {
  const existing = await fetchEntries();
  const existingIds = new Set(existing.map((e) => e.id));
  const newEntries = ghEntries.filter((e) => !existingIds.has(e.id));
  await saveEntries([...existing, ...newEntries]);
}

// Blog posts
let cachedBlogPosts: BlogPost[] | null = null;

export async function fetchBlogPosts(): Promise<BlogPost[]> {
  try {
    const res = await fetch("/api/data?type=blog");
    const { data } = await res.json();
    cachedBlogPosts = data || [];
    return cachedBlogPosts ?? [];
  } catch {
    return cachedBlogPosts || [];
  }
}

export async function saveBlogPost(post: BlogPost): Promise<void> {
  const posts = await fetchBlogPosts();
  const idx = posts.findIndex((p) => p.id === post.id);
  if (idx >= 0) {
    posts[idx] = post;
  } else {
    posts.push(post);
  }
  cachedBlogPosts = posts;
  await fetch("/api/data", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ type: "blog", data: posts }),
  });
}

export async function removeBlogPost(id: string): Promise<void> {
  const posts = (await fetchBlogPosts()).filter((p) => p.id !== id);
  cachedBlogPosts = posts;
  await fetch("/api/data", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ type: "blog", data: posts }),
  });
}

// Sync getters for components that already loaded data
export function getProfile(): UserProfile | null {
  return cachedProfile;
}

export function getPortfolioEntries(): PortfolioEntry[] {
  return cachedEntries || [];
}
