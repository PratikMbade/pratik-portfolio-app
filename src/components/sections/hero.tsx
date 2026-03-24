/* eslint-disable react-hooks/set-state-in-effect */
"use client";
import Link from "next/link";
import Image from "next/image";
import { Music2, Twitter, Linkedin, Github, Youtube, Instagram, Mail, Copy, Check, ExternalLink, MapPin, Dumbbell, Code2, Flame, X } from "lucide-react";
import { siteConfig } from "@/lib/data";
import { useState, useEffect } from "react";
import { TbRosetteDiscountCheckFilled } from "react-icons/tb";
import { GiGraduateCap, } from "react-icons/gi";

import { FaXTwitter } from "react-icons/fa6";

const iconMap: Record<string, React.ElementType> = {
  x: FaXTwitter, linkedin: Linkedin, github: Github,
  youtube: Youtube, instagram: Instagram, mail: Mail,
};

function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={() => { navigator.clipboard.writeText(email); setCopied(true); setTimeout(() => setCopied(false), 2000); }}
      className="p-1 text-muted-foreground hover:text-foreground transition-colors"
      title="Copy email"
    >
      {copied ? <Check size={13} className="text-green-500" /> : <Copy size={13} />}
    </button>
  );
}

function TypingTagline() {
  const lines = siteConfig.taglines;
  const [lineIdx, setLineIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [visible, setVisible] = useState("");

  useEffect(() => {
    const current = lines[lineIdx];
    let timeout: ReturnType<typeof setTimeout>;
    if (!deleting) {
      if (charIdx < current.length) {
        timeout = setTimeout(() => {
          setVisible(current.slice(0, charIdx + 1));
          setCharIdx(c => c + 1);
        }, 48);
      } else {
        timeout = setTimeout(() => setDeleting(true), 2400);
      }
    } else {
      if (charIdx > 0) {
        timeout = setTimeout(() => {
          setVisible(current.slice(0, charIdx - 1));
          setCharIdx(c => c - 1);
        }, 24);
      } else {
        setDeleting(false);
        setLineIdx(i => (i + 1) % lines.length);
      }
    }
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, lineIdx, lines]);

  return (
    <span className="text-sm text-muted-foreground font-mono">
      {visible}
      <span className="animate-blink text-muted-foreground/70">|</span>
    </span>
  );
}

const identityPills = [
  { icon: Code2, label: "Full Stack Dev", color: "bg-blue-500/10 text-blue-400 border-blue-500/20" },
  { icon: Dumbbell, label: "Natural Bodybuilder", color: "bg-orange-500/10 text-orange-400 border-orange-500/20" },
  { icon: Flame, label: "Motivator", color: "bg-red-500/10 text-red-400 border-red-500/20" },
];

export function HeroSection() {
  return (
    <section className="max-w-2xl mx-auto px-4 pt-10 pb-10 animate-fade-up border-dotted border-2 rounded-sm">
      {/* Avatar + Name row */}
      <div className="flex items-start gap-4 mb-5">
        <div className="relative flex-shrink-0">
          <Image
            src={'/profile-avatar.png'}
            alt="pratik-profile-pic"
            height={20}
            width={100}
            className="rounded-full"
          />
          <span className="absolute bottom-3 -right-0.5 w-3.5 h-3.5 animate-pulse bg-green-500 border-2 border-background rounded-full" />
        </div>

        <div className="flex-1  min-w-0 pt-5">
          <div className="flex items-center gap-1.5 flex-wrap mb-0.5">
            <h1 className="text-2xl font-semibold tracking-tight">{siteConfig.name}</h1>
            <TbRosetteDiscountCheckFilled className="text-blue-500" />
          </div>
          <div className="flex flex-wrap gap-x-2">
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <GiGraduateCap />
              <span>{siteConfig.education}</span>
            </div>
            <span>|</span>

            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <MapPin size={11} />
              <span>{siteConfig.location}</span>
            </div>
            <div>
              <span>|</span>
            </div>
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <Link href={'https://x.com/pratikbuilds_'} target="_blank">
                <span>{siteConfig.x_handle}</span>

              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Typing tagline */}
      <div className="mb-4 h-5">
        <TypingTagline />
      </div>

      {/* Bio */}
      <p className="text-sm text-muted-foreground leading-relaxed mb-5">{siteConfig.bio}</p>

      {/* Identity pills */}
      <div className="flex flex-wrap gap-2 mb-5">
        {identityPills.map(p => (
          <span key={p.label} className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${p.color}`}>
            <p.icon size={11} />
            {p.label}
          </span>
        ))}
      </div>

      {/* Spotify */}
      {/* <div className="flex items-center gap-2 mb-6 text-sm">
        <div className="flex items-center gap-1.5">
          <Music2 size={13} className="text-green-500" />
          <span className="text-muted-foreground/60 text-xs">Last played —</span>
        </div>
        <span className="text-sm text-foreground/75">{siteConfig.spotify.lastPlayed}</span>
        <span className="text-muted-foreground/40">·</span>
        <span className="text-xs text-muted-foreground/60">{siteConfig.spotify.artist}</span>
      </div> */}

      {/* Socials */}
      <div className="flex items-center gap-3.5">
        {siteConfig.socials.map(s => {
          const Icon = iconMap[s.icon] || ExternalLink;
          return (
            <Link
              key={s.href}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <Icon size={16} />
            </Link>
          );
        })}
      </div>
    </section>
  );
}
