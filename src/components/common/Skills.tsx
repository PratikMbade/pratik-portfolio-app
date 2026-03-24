"use client";
import Link from "next/link";
import React, { useState } from "react";

interface SkillProps {
  name: string;
  href: string;
  children: React.ReactNode;
}

export default function Skill({ name, href, children }: SkillProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <Link
      href={href ?? ""}
      target="_blank"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
      className="skill-inner-shadow inline-flex items-center self-end rounded-md border border-dashed border-black/20 bg-black/5 px-2 py-1 text-black dark:border-white/30 dark:bg-white/15 dark:text-white overflow-hidden"
      style={{
        transition: "border-color 250ms ease",
      }}
    >
      {/* Icon — always visible */}
      <div className="size-4 flex-shrink-0">{children}</div>

      {/* Name — slides in on hover */}
      <span
        className="text-sm font-bold whitespace-nowrap overflow-hidden leading-none"
        style={{
          maxWidth: hovered ? "160px" : "0px",
          opacity: hovered ? 1 : 0,
          marginLeft: hovered ? "4px" : "0px",
          transition: "max-width 280ms ease, opacity 190ms ease, margin-left 280ms ease",
        }}
      >
        {name}
      </span>
    </Link>
  );
}