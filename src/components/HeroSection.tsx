"use client";

import { GitBranch, Sparkles, BarChart3, ArrowRight, Download } from "lucide-react";
import { UserProfile } from "@/lib/portfolio-store";

export default function HeroSection({
  profile,
  projectCount,
  onNavigate,
}: {
  profile: UserProfile;
  projectCount: number;
  onNavigate: (id: string) => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center px-4">
      <div className="animate-pulse-glow w-24 h-24 rounded-full bg-gradient-to-br from-accent to-accent-2 flex items-center justify-center text-3xl font-bold text-white mb-6">
        {profile.name
          .split(" ")
          .map((n) => n[0])
          .join("")
          .toUpperCase()
          .slice(0, 2)}
      </div>

      <h1 className="text-4xl sm:text-5xl font-bold mb-2 animate-fade-in">
        {profile.name}
      </h1>
      <p className="text-lg text-accent mb-4 animate-fade-in" style={{ animationDelay: "0.1s" }}>
        {profile.title}
      </p>
      <p className="text-sm text-foreground/60 max-w-md mb-8 animate-fade-in" style={{ animationDelay: "0.2s" }}>
        {profile.bio}
      </p>

      <div className="flex flex-wrap gap-3 justify-center mb-10 animate-fade-in" style={{ animationDelay: "0.3s" }}>
        <div className="glass rounded-xl px-4 py-2 flex items-center gap-2 text-sm">
          <BarChart3 size={16} className="text-accent" />
          <span>{projectCount} projects</span>
        </div>
        {profile.githubUsername && (
          <a
            href={`https://github.com/${profile.githubUsername}`}
            target="_blank"
            rel="noopener noreferrer"
            className="glass rounded-xl px-4 py-2 flex items-center gap-2 text-sm hover:border-accent/50 transition-all"
          >
            <GitBranch size={16} />
            <span>{profile.githubUsername}</span>
          </a>
        )}
      </div>

      <div className="flex flex-wrap gap-3 justify-center animate-fade-in" style={{ animationDelay: "0.4s" }}>
        <button
          onClick={() => onNavigate("portfolio")}
          className="bg-accent hover:bg-accent/80 text-white px-6 py-2.5 rounded-xl text-sm flex items-center gap-2 transition-all"
        >
          View Portfolio
          <ArrowRight size={16} />
        </button>
        <button
          onClick={() => onNavigate("chat")}
          className="glass hover:bg-accent-2/10 hover:border-accent-2/50 px-6 py-2.5 rounded-xl text-sm flex items-center gap-2 transition-all"
        >
          <Sparkles size={16} className="text-accent-2" />
          Ask AI About Me
        </button>
        {profile.resumeUrl && (
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="glass hover:bg-surface-2 px-6 py-2.5 rounded-xl text-sm flex items-center gap-2 transition-all"
          >
            <Download size={16} />
            Resume
          </a>
        )}
      </div>
    </div>
  );
}
