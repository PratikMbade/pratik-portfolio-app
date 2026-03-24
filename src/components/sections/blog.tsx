"use client";
import Link from "next/link";
import { Calendar, ArrowRight } from "lucide-react";
import { blogPosts } from "@/lib/data";

export function BlogSection() {
  return (
    <section className="max-w-2xl mx-auto px-4 py-8 border-t border-border animate-fade-up delay-400">
      <h2 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-6">Blog</h2>

      <div className="space-y-7">
        {blogPosts.map((post, i) => (
          <div key={i} className="flex items-start justify-between gap-4 group">
            <div className="flex-1 min-w-0">
              <Link href={post.href} className="block">
                <h3 className="text-sm font-medium text-foreground group-hover:text-foreground/70 transition-colors mb-1">
                  {post.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-2">{post.excerpt}</p>
                <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground/50 font-mono">
                  <Calendar size={10} />
                  <span>{post.date}</span>
                </div>
              </Link>
            </div>
            <Link
              href={post.href}
              className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors flex-shrink-0 mt-0.5 group/link"
            >
              Read more <ArrowRight size={11} className="group-hover/link:translate-x-0.5 transition-transform" />
            </Link>
          </div>
        ))}
      </div>

      <Link href="/blog" className="mt-6 inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors group">
        All posts <ArrowRight size={12} className="group-hover:translate-x-0.5 transition-transform" />
      </Link>
    </section>
  );
}
