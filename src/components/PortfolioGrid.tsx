"use client";

import { ExternalLink, GitBranch, Star, Trash2, ImageIcon } from "lucide-react";
import { PortfolioEntry } from "@/lib/types";
import { removePortfolioEntry } from "@/lib/portfolio-store";

const categoryColors: Record<string, string> = {
  Web: "text-blue-400",
  Backend: "text-green-400",
  Mobile: "text-orange-400",
  "AI/ML": "text-purple-400",
  Data: "text-cyan-400",
  Game: "text-red-400",
  Tool: "text-yellow-400",
  Design: "text-pink-400",
  Other: "text-foreground/50",
};

export default function PortfolioGrid({
  entries,
  onRemove,
  isAdmin,
}: {
  entries: PortfolioEntry[];
  onRemove: (id: string) => void;
  isAdmin?: boolean;
}) {
  if (entries.length === 0) {
    return (
      <div className="text-center py-20 text-foreground/40">
        <p className="text-lg">No projects yet</p>
        <p className="text-sm mt-1">Use the Add Project bot to record your work!</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {entries.map((entry, i) => (
        <div
          key={entry.id}
          className="glass rounded-2xl overflow-hidden group hover:border-accent/50 transition-all animate-fade-in"
          style={{ animationDelay: `${i * 0.05}s` }}
        >
          {entry.image ? (
            <div className="h-36 overflow-hidden bg-surface-2">
              <img
                src={entry.image}
                alt={entry.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
          ) : (
            <div className="h-24 bg-gradient-to-br from-accent/10 to-accent-2/10 flex items-center justify-center">
              <ImageIcon size={24} className="text-foreground/20" />
            </div>
          )}

          <div className="p-5">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="font-semibold text-sm">{entry.title}</h3>
                <span className={`text-xs ${categoryColors[entry.category] || "text-foreground/50"}`}>
                  {entry.category}
                </span>
              </div>
              <div className="flex items-center gap-1">
                {entry.fromGitHub && (
                  <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-green-500/10 text-green-400 border border-green-500/20">
                    GitHub
                  </span>
                )}
                {isAdmin && (
                  <button
                    onClick={() => {
                      removePortfolioEntry(entry.id);
                      onRemove(entry.id);
                    }}
                    className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-red-500/10 text-foreground/30 hover:text-red-400 transition-all"
                  >
                    <Trash2 size={14} />
                  </button>
                )}
              </div>
            </div>

            <p className="text-xs text-foreground/60 mb-3 line-clamp-2">{entry.description}</p>

            <div className="flex flex-wrap gap-1 mb-3">
              {entry.techStack.slice(0, 5).map((tech) => (
                <span
                  key={tech}
                  className="text-[10px] px-2 py-0.5 rounded-full bg-surface-2 text-foreground/70"
                >
                  {tech}
                </span>
              ))}
              {entry.techStack.length > 5 && (
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-surface-2 text-foreground/40">
                  +{entry.techStack.length - 5}
                </span>
              )}
            </div>

            {entry.highlights.length > 0 && (
              <div className="flex gap-2 mb-3">
                {entry.highlights.map((h) => (
                  <span key={h} className="flex items-center gap-1 text-[10px] text-foreground/50">
                    <Star size={10} className="text-yellow-500" /> {h}
                  </span>
                ))}
              </div>
            )}

            <div className="flex items-center gap-2 pt-2 border-t border-border">
              <span className="text-[10px] text-foreground/30">{entry.date}</span>
              <span className="text-[10px] text-foreground/30">· {entry.role}</span>
              <div className="ml-auto flex gap-1">
                {entry.github && (
                  <a
                    href={entry.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1 rounded hover:bg-surface-2 text-foreground/40 hover:text-foreground transition-all"
                  >
                    <GitBranch size={14} />
                  </a>
                )}
                {entry.link && (
                  <a
                    href={entry.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1 rounded hover:bg-surface-2 text-foreground/40 hover:text-foreground transition-all"
                  >
                    <ExternalLink size={14} />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
