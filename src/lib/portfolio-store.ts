"use client";

import { PortfolioEntry } from "./types";

const STORAGE_KEY = "portfolio-entries";
const GITHUB_USER_KEY = "github-username";
const PROFILE_KEY = "portfolio-profile";

export interface UserProfile {
  name: string;
  title: string;
  bio: string;
  githubUsername: string;
}

export function getProfile(): UserProfile | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(PROFILE_KEY);
  return raw ? JSON.parse(raw) : null;
}

export function saveProfile(profile: UserProfile): void {
  localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  localStorage.setItem(GITHUB_USER_KEY, profile.githubUsername);
}

export function getGitHubUsername(): string {
  if (typeof window === "undefined") return "";
  return localStorage.getItem(GITHUB_USER_KEY) || "";
}

export function getPortfolioEntries(): PortfolioEntry[] {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : [];
}

export function savePortfolioEntry(entry: PortfolioEntry): void {
  const entries = getPortfolioEntries();
  const idx = entries.findIndex((e) => e.id === entry.id);
  if (idx >= 0) {
    entries[idx] = entry;
  } else {
    entries.push(entry);
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}

export function removePortfolioEntry(id: string): void {
  const entries = getPortfolioEntries().filter((e) => e.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
}

export function mergeGitHubEntries(ghEntries: PortfolioEntry[]): void {
  const existing = getPortfolioEntries();
  const existingIds = new Set(existing.map((e) => e.id));
  const newEntries = ghEntries.filter((e) => !existingIds.has(e.id));
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...existing, ...newEntries]));
}
