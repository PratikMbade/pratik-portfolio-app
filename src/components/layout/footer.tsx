import Link from "next/link";
import { siteConfig } from "@/lib/data";

export function Footer() {
  return (
    <footer className="max-w-2xl mx-auto px-4 py-8 border-t border-border">
      <div className="flex items-center justify-between text-[11px] text-muted-foreground/40 font-mono">
        <span>© {new Date().getFullYear()} {siteConfig.name}</span>
        <span>Built with Next.js + shadcn/ui</span>
      </div>
    </footer>
  );
}
