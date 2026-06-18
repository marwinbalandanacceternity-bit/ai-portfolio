"use client";

import { Terminal, BarChart3, MessageCircle, Plus, User, BookOpen, Mail, Zap, Lock } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const publicItems = [
  { id: "home", label: "Home", icon: Terminal },
  { id: "portfolio", label: "Portfolio", icon: BarChart3 },
  { id: "skills", label: "Skills", icon: Zap },
  { id: "blog", label: "Blog", icon: BookOpen },
  { id: "chat", label: "Ask AI", icon: MessageCircle },
  { id: "contact", label: "Contact", icon: Mail },
];

const adminItems = [
  { id: "add", label: "Add Project", icon: Plus },
];

export default function Navbar({
  active,
  onNavigate,
  hasProfile,
  isAdmin,
}: {
  active: string;
  onNavigate: (id: string) => void;
  hasProfile: boolean;
  isAdmin: boolean;
}) {
  const items = isAdmin ? [...publicItems, ...adminItems] : publicItems;

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass">
      <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
        <button
          onClick={() => onNavigate("home")}
          className="flex items-center gap-2 text-accent font-bold text-lg"
        >
          <Terminal size={20} />
          <span className="hidden sm:inline">portfolio.ai</span>
        </button>
        <div className="flex items-center gap-1">
          {items.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm transition-all ${
                active === item.id
                  ? "bg-accent/20 text-accent"
                  : "text-foreground/60 hover:text-foreground hover:bg-surface-2"
              }`}
            >
              <item.icon size={16} />
              <span className="hidden md:inline">{item.label}</span>
            </button>
          ))}
          <ThemeToggle />
          {hasProfile && isAdmin && (
            <button
              onClick={() => onNavigate("setup")}
              className="p-1.5 rounded-lg text-foreground/40 hover:text-foreground hover:bg-surface-2 transition-all"
            >
              <User size={16} />
            </button>
          )}
          {!isAdmin && (
            <button
              onClick={() => onNavigate("admin")}
              className="p-1.5 rounded-lg text-foreground/20 hover:text-foreground/40 hover:bg-surface-2 transition-all"
              title="Admin"
            >
              <Lock size={14} />
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
