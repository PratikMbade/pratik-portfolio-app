"use client";
import Link from "next/link";
import { ExternalLink, ArrowRight } from "lucide-react";
import { projects } from "@/lib/data";
import { useState } from "react";

export function ProjectsSection() {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? projects : projects.slice(0, 2);

  return (
    <section className="max-w-2xl mx-auto px-4 py-8 mt-2 border-dotted border-2 rounded-sm animate-fade-up delay-300">
      <h2 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-6">Projects</h2>

      <div className="space-y-6">
        {visible.map((project, i) => (
          <Link
            key={i}
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start justify-between gap-4 group block"
          >
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5 mb-1.5">
                <span className="text-sm font-medium text-foreground group-hover:text-foreground/70 transition-colors">
                  {project.title}
                </span>
                <ExternalLink size={11} className="text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed mb-2.5">{project.description}</p>
              <div className="flex flex-wrap gap-1.5">
                {project.tags.map(tag => (
                  <span key={tag} className="px-2 py-0.5 rounded-md bg-secondary text-secondary-foreground text-xs border border-border/60">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <span className="text-xs text-muted-foreground/40 flex-shrink-0 mt-0.5 font-mono">{project.year}</span>
          </Link>
        ))}
      </div>

      {!showAll && projects.length > 2 && (
        <button
          onClick={() => setShowAll(true)}
          className="mt-6 w-full flex items-center justify-center gap-2 py-2 rounded-lg border border-border text-xs text-muted-foreground hover:text-foreground hover:border-foreground/25 transition-all"
        >
          Show all projects <ArrowRight size={12} />
        </button>
      )}
    </section>
  );
}
