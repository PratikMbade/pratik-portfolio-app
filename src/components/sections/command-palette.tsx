"use client";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Home, Briefcase, BookOpen, FileText, Github, Twitter, Mail, Moon, Sun, Dumbbell, Search } from "lucide-react";
import { useTheme } from "next-themes";
import { siteConfig } from "@/lib/data";

interface Props { open: boolean; setOpen: (v: boolean) => void; }

const all = [
  { label: "Home",        href: "/",               icon: Home,     group: "Navigate" },
  { label: "Work",        href: "/work",            icon: Briefcase,group: "Navigate" },
  { label: "Blog",        href: "/blog",            icon: BookOpen, group: "Navigate" },
  { label: "Resume",      href: "/resume.pdf",      icon: FileText, group: "Navigate" },
  { label: "GitHub",      href: "https://github.com/pratikbade",  icon: Github,  group: "Social", external: true },
  { label: "Twitter / X", href: "https://x.com/pratikbade",       icon: Twitter, group: "Social", external: true },
  { label: "Email",       href: `mailto:${siteConfig.email}`,     icon: Mail,    group: "Social", external: true },
  { label: "Fitness blog",href: "/blog/natural-bodybuilding-101", icon: Dumbbell,group: "Blog" },
];

export function CommandPalette({ open, setOpen }: Props) {
  const router = useRouter();
  const { theme, setTheme } = useTheme();
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!open) { setQuery(""); return; }
    const close = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open, setOpen]);

  if (!open) return null;

  const filtered = query
    ? all.filter(c => c.label.toLowerCase().includes(query.toLowerCase()))
    : all;

  const groups = [...new Set(filtered.map(c => c.group))];

  const go = (href: string, external?: boolean) => {
    setOpen(false);
    external ? window.open(href, "_blank") : router.push(href);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[18vh] px-4" onClick={() => setOpen(false)}>
      <div className="absolute inset-0 bg-background/70 backdrop-blur-sm" />
      <div
        className="relative w-full max-w-md bg-card border border-border rounded-xl shadow-2xl overflow-hidden animate-slide-in"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3 border-b border-border">
          <Search size={14} className="text-muted-foreground flex-shrink-0" />
          <input
            autoFocus
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Type a command or search…"
            className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none"
          />
          <kbd className="px-1.5 py-0.5 text-[10px] text-muted-foreground border border-border rounded font-mono">ESC</kbd>
        </div>

        <div className="py-2 max-h-72 overflow-y-auto">
          {groups.map(group => (
            <div key={group}>
              <p className="px-4 py-1 text-[10px] font-medium text-muted-foreground/50 uppercase tracking-widest">{group}</p>
              {filtered.filter(c => c.group === group).map(cmd => (
                <button
                  key={cmd.href}
                  onClick={() => go(cmd.href, cmd.external)}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-muted-foreground hover:text-foreground hover:bg-accent transition-colors text-left"
                >
                  <cmd.icon size={14} />
                  <span>{cmd.label}</span>
                </button>
              ))}
            </div>
          ))}
          <div>
            <p className="px-4 py-1 text-[10px] font-medium text-muted-foreground/50 uppercase tracking-widest">Appearance</p>
            <button
              onClick={() => { setTheme(theme === "dark" ? "light" : "dark"); setOpen(false); }}
              className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-muted-foreground hover:text-foreground hover:bg-accent transition-colors text-left"
            >
              {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
              <span>Switch to {theme === "dark" ? "light" : "dark"} mode</span>
            </button>
          </div>
        </div>

        <div className="px-4 py-2 border-t border-border flex items-center gap-4 text-[10px] text-muted-foreground/40 font-mono">
          <span>↑↓ navigate</span><span>↵ select</span><span>esc close</span>
        </div>
      </div>
    </div>
  );
}
