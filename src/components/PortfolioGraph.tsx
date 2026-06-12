"use client";

import { useMemo } from "react";
import {
  PieChart, Pie, Cell,
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  RadarChart, PolarGrid, PolarAngleAxis, Radar,
} from "recharts";
import { PortfolioEntry } from "@/lib/types";
import { computeCategoryDistribution } from "@/lib/github";

const COLORS = ["#8b5cf6", "#06b6d4", "#f59e0b", "#10b981", "#ef4444", "#ec4899", "#3b82f6", "#84cc16"];

export default function PortfolioGraph({
  entries,
  languageStats,
  activityTimeline,
}: {
  entries: PortfolioEntry[];
  languageStats: { name: string; value: number }[];
  activityTimeline: { month: string; repos: number }[];
}) {
  const categories = useMemo(() => computeCategoryDistribution(entries), [entries]);

  const techFrequency = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const e of entries) {
      for (const t of e.techStack) {
        counts[t] = (counts[t] || 0) + 1;
      }
    }
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([name, value]) => ({ subject: name, value, fullMark: Math.max(...Object.values(counts)) }));
  }, [entries]);

  if (entries.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 text-foreground/40 text-sm">
        No projects yet. Add some to see your stats!
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Category Distribution */}
      <div className="glass rounded-2xl p-5">
        <h3 className="text-sm font-medium text-foreground/60 mb-4">Project Categories</h3>
        <ResponsiveContainer width="100%" height={220}>
          <PieChart>
            <Pie
              data={categories}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={80}
              paddingAngle={4}
              strokeWidth={0}
            >
              {categories.map((_, i) => (
                <Cell key={i} fill={COLORS[i % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{ background: "#18181b", border: "1px solid #3f3f46", borderRadius: "12px", fontSize: "13px" }}
              itemStyle={{ color: "#e4e4e7" }}
            />
          </PieChart>
        </ResponsiveContainer>
        <div className="flex flex-wrap gap-2 mt-2">
          {categories.map((cat, i) => (
            <span key={cat.name} className="flex items-center gap-1.5 text-xs text-foreground/60">
              <span className="w-2.5 h-2.5 rounded-full" style={{ background: COLORS[i % COLORS.length] }} />
              {cat.name} ({cat.value})
            </span>
          ))}
        </div>
      </div>

      {/* Tech Radar */}
      {techFrequency.length >= 3 && (
        <div className="glass rounded-2xl p-5">
          <h3 className="text-sm font-medium text-foreground/60 mb-4">Tech Radar</h3>
          <ResponsiveContainer width="100%" height={250}>
            <RadarChart data={techFrequency}>
              <PolarGrid stroke="#3f3f46" />
              <PolarAngleAxis dataKey="subject" tick={{ fill: "#a1a1aa", fontSize: 11 }} />
              <Radar dataKey="value" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.3} />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Languages */}
      {languageStats.length > 0 && (
        <div className="glass rounded-2xl p-5">
          <h3 className="text-sm font-medium text-foreground/60 mb-4">Languages Used</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={languageStats} layout="vertical">
              <XAxis type="number" hide />
              <YAxis type="category" dataKey="name" width={80} tick={{ fill: "#a1a1aa", fontSize: 11 }} />
              <Tooltip
                contentStyle={{ background: "#18181b", border: "1px solid #3f3f46", borderRadius: "12px", fontSize: "13px" }}
                itemStyle={{ color: "#e4e4e7" }}
              />
              <Bar dataKey="value" radius={[0, 6, 6, 0]}>
                {languageStats.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Activity Timeline */}
      {activityTimeline.length > 0 && (
        <div className="glass rounded-2xl p-5">
          <h3 className="text-sm font-medium text-foreground/60 mb-4">Activity Timeline</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={activityTimeline}>
              <XAxis
                dataKey="month"
                tick={{ fill: "#a1a1aa", fontSize: 10 }}
                tickFormatter={(v: string) => v.slice(5)}
              />
              <YAxis hide />
              <Tooltip
                contentStyle={{ background: "#18181b", border: "1px solid #3f3f46", borderRadius: "12px", fontSize: "13px" }}
                itemStyle={{ color: "#e4e4e7" }}
              />
              <Bar dataKey="repos" fill="#06b6d4" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Stats summary */}
      <div className="md:col-span-2 glass rounded-2xl p-5">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <StatCard label="Total Projects" value={entries.length} color="#8b5cf6" />
          <StatCard label="Categories" value={categories.length} color="#06b6d4" />
          <StatCard label="Technologies" value={new Set(entries.flatMap((e) => e.techStack)).size} color="#f59e0b" />
          <StatCard label="From GitHub" value={entries.filter((e) => e.fromGitHub).length} color="#10b981" />
        </div>
      </div>
    </div>
  );
}

function StatCard({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="text-center">
      <div className="text-3xl font-bold" style={{ color }}>{value}</div>
      <div className="text-xs text-foreground/50 mt-1">{label}</div>
    </div>
  );
}
