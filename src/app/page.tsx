"use client";

import { useState, useEffect, useCallback } from "react";
import Navbar from "@/components/Navbar";
import SetupBot from "@/components/SetupBot";
import HeroSection from "@/components/HeroSection";
import PortfolioGrid from "@/components/PortfolioGrid";
import PortfolioGraph from "@/components/PortfolioGraph";
import AddProjectBot from "@/components/AddProjectBot";
import AiChat from "@/components/AiChat";
import {
  getProfile,
  getPortfolioEntries,
  mergeGitHubEntries,
  UserProfile,
} from "@/lib/portfolio-store";
import { PortfolioEntry } from "@/lib/types";
import {
  fetchGitHubRepos,
  repoToPortfolio,
  computeLanguageStats,
  computeActivityTimeline,
} from "@/lib/github";
import { BarChart3, LayoutGrid } from "lucide-react";

type View = "home" | "portfolio" | "chat" | "add" | "setup";

export default function Home() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [entries, setEntries] = useState<PortfolioEntry[]>([]);
  const [langStats, setLangStats] = useState<{ name: string; value: number }[]>([]);
  const [timeline, setTimeline] = useState<{ month: string; repos: number }[]>([]);
  const [view, setView] = useState<View>("home");
  const [portfolioView, setPortfolioView] = useState<"grid" | "graph">("grid");
  const [loaded, setLoaded] = useState(false);

  const loadData = useCallback(async (p?: UserProfile) => {
    const current = p || getProfile();
    if (!current) return;
    setProfile(current);

    if (current.githubUsername) {
      try {
        const repos = await fetchGitHubRepos(current.githubUsername);
        const ghEntries = repos.map(repoToPortfolio);
        mergeGitHubEntries(ghEntries);
        setLangStats(computeLanguageStats(repos));
        setTimeline(computeActivityTimeline(repos));
      } catch {
        // GitHub fetch failed, continue with local entries
      }
    }

    setEntries(getPortfolioEntries());
  }, []);

  useEffect(() => {
    const p = getProfile();
    if (p) {
      setProfile(p);
      loadData(p);
    }
    setLoaded(true);
  }, [loadData]);

  if (!loaded) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="h-screen flex flex-col">
        <div className="flex items-center justify-center px-4 py-6 shrink-0">
          <h1 className="text-lg font-bold text-accent">portfolio.ai</h1>
        </div>
        <div className="flex-1 min-h-0">
          <SetupBot
            onComplete={(p) => {
              setProfile(p);
              loadData(p);
              setView("home");
            }}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar active={view} onNavigate={(v) => setView(v as View)} hasProfile={!!profile} />

      <main className="flex-1 pt-14">
        {view === "home" && (
          <HeroSection
            profile={profile}
            projectCount={entries.length}
            onNavigate={(v) => setView(v as View)}
          />
        )}

        {view === "portfolio" && (
          <div className="max-w-6xl mx-auto px-4 py-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">Portfolio</h2>
              <div className="flex gap-1 glass rounded-xl p-1">
                <button
                  onClick={() => setPortfolioView("grid")}
                  className={`p-2 rounded-lg transition-all ${
                    portfolioView === "grid" ? "bg-accent/20 text-accent" : "text-foreground/40 hover:text-foreground"
                  }`}
                >
                  <LayoutGrid size={16} />
                </button>
                <button
                  onClick={() => setPortfolioView("graph")}
                  className={`p-2 rounded-lg transition-all ${
                    portfolioView === "graph" ? "bg-accent/20 text-accent" : "text-foreground/40 hover:text-foreground"
                  }`}
                >
                  <BarChart3 size={16} />
                </button>
              </div>
            </div>

            {portfolioView === "grid" ? (
              <PortfolioGrid
                entries={entries}
                onRemove={(id) => setEntries((prev) => prev.filter((e) => e.id !== id))}
              />
            ) : (
              <PortfolioGraph
                entries={entries}
                languageStats={langStats}
                activityTimeline={timeline}
              />
            )}
          </div>
        )}

        {view === "chat" && (
          <div className="h-[calc(100vh-3.5rem)]">
            <AiChat profile={profile} entries={entries} />
          </div>
        )}

        {view === "add" && (
          <div className="h-[calc(100vh-3.5rem)]">
            <AddProjectBot
              onComplete={() => {
                setEntries(getPortfolioEntries());
                setView("portfolio");
              }}
            />
          </div>
        )}

        {view === "setup" && (
          <div className="h-[calc(100vh-3.5rem)]">
            <SetupBot
              onComplete={(p) => {
                setProfile(p);
                loadData(p);
                setView("home");
              }}
            />
          </div>
        )}
      </main>
    </div>
  );
}
