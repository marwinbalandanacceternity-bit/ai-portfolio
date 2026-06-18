"use client";

import { Skill } from "@/lib/types";

const defaultSkills: Skill[] = [
  { name: "JavaScript", level: 80, category: "Languages" },
  { name: "TypeScript", level: 70, category: "Languages" },
  { name: "Python", level: 65, category: "Languages" },
  { name: "HTML/CSS", level: 85, category: "Languages" },
  { name: "React", level: 75, category: "Frameworks" },
  { name: "Next.js", level: 70, category: "Frameworks" },
  { name: "Node.js", level: 65, category: "Frameworks" },
  { name: "Tailwind CSS", level: 80, category: "Frameworks" },
  { name: "Git", level: 75, category: "Tools" },
  { name: "AI/ML", level: 60, category: "Tools" },
];

export default function SkillsSection({ skills }: { skills?: Skill[] }) {
  const data = skills && skills.length > 0 ? skills : defaultSkills;
  const categories = [...new Set(data.map((s) => s.category))];

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h2 className="text-2xl font-bold mb-8 text-center">Skills</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {categories.map((cat) => (
          <div key={cat} className="glass rounded-2xl p-5">
            <h3 className="text-sm font-semibold text-accent mb-4">{cat}</h3>
            <div className="space-y-3">
              {data
                .filter((s) => s.category === cat)
                .map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between text-xs mb-1">
                      <span>{skill.name}</span>
                      <span className="text-foreground/40">{skill.level}%</span>
                    </div>
                    <div className="h-1.5 bg-surface-2 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-accent to-accent-2 rounded-full transition-all duration-1000"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
