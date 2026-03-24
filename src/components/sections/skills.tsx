"use client";
import { skills } from "@/lib/data";

export function SkillsSection() {
  return (
    <section className="max-w-2xl mx-auto px-4 py-8 border-t border-border animate-fade-up delay-200">
      <h2 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-6">Skills</h2>

      <div className="space-y-5">
        {skills.map(group => (
          <div key={group.category} className="flex gap-4">
            <span className="text-xs text-muted-foreground/50 w-24 flex-shrink-0 pt-0.5 font-mono">{group.category}</span>
            <div className="flex flex-wrap gap-1.5">
              {group.items.map(skill => (
                <span
                  key={skill}
                  className="px-2.5 py-1 rounded-md bg-secondary text-secondary-foreground text-xs font-medium border border-border/60 hover:border-border transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
