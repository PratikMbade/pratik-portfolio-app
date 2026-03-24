"use client";
import Link from "next/link";
import { Mail, Twitter, Github, ArrowRight } from "lucide-react";
import { siteConfig } from "@/lib/data";
import { useState } from "react";
import X from "../svgs/X";

export function ContactSection() {
  const [status, setStatus] = useState<"idle"|"sending"|"sent">("idle");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");
    // Wire up your email service (Resend, Formspree, etc.) here
    setTimeout(() => setStatus("sent"), 1200);
  };

  return (
    <section className="max-w-2xl mx-auto px-4 py-8 border-t border-border animate-fade-up delay-500">
      <h2 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-2">Contact</h2>
      <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
        Whether you want to talk code, collab on a project, or just need some motivation — my inbox is open.
      </p>

      <form onSubmit={handleSubmit} className="space-y-3 mb-8">
        <div className="flex gap-3">
          <input
            required
            placeholder="Your name"
            className="flex-1 px-3 py-2 rounded-lg bg-secondary border border-border text-sm text-foreground placeholder:text-muted-foreground/50 outline-none focus:border-foreground/30 transition-colors"
          />
          <input
            required
            type="email"
            placeholder="Your email"
            className="flex-1 px-3 py-2 rounded-lg bg-secondary border border-border text-sm text-foreground placeholder:text-muted-foreground/50 outline-none focus:border-foreground/30 transition-colors"
          />
        </div>
        <textarea
          required
          rows={4}
          placeholder="What's on your mind?"
          className="w-full px-3 py-2 rounded-lg bg-secondary border border-border text-sm text-foreground placeholder:text-muted-foreground/50 outline-none focus:border-foreground/30 transition-colors resize-none"
        />
        <button
          type="submit"
          disabled={status !== "idle"}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-foreground text-background text-sm font-medium hover:bg-foreground/85 disabled:opacity-50 transition-all"
        >
          {status === "idle" && <><Mail size={13} /> Send message</>}
          {status === "sending" && "Sending…"}
          {status === "sent" && "Sent! I'll be in touch."}
        </button>
      </form>

      {/* Quick links */}
      <div className="flex flex-wrap gap-4">
        <Link href={`mailto:${siteConfig.email}`} className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors group">
          <Mail size={13} /> {siteConfig.email}
          <ArrowRight size={11} className="group-hover:translate-x-0.5 transition-transform" />
        </Link>
        <Link href="https://x.com/pratikbuilds_" target="_blank" className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors group">
          <X  /> @pratikbuilds_
          <ArrowRight size={11} className="group-hover:translate-x-0.5 transition-transform" />
        </Link>
        <Link href="https://github.com/PratikMbade" target="_blank" className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors group">
          <Github size={13} /> github/PratikMbade
          <ArrowRight size={11} className="group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </div>
    </section>
  );
}
