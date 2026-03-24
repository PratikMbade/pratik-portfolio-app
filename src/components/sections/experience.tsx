"use client";


import { useState } from "react";
import { ChevronDown, ChevronUp, Square } from "lucide-react";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import AWS from '@/components/technologies-icon/AWS';
import Bun from '@/components/technologies-icon/Bun';
import ExpressJs from '@/components/technologies-icon/ExpressJs';
import Figma from '@/components/technologies-icon/Figma';
import MongoDB from '@/components/technologies-icon/MongoDB';
import NextJs from '@/components/technologies-icon/NextJs';

import PostgreSQL from '@/components/technologies-icon/PostgresSQL';
import Postman from '@/components/technologies-icon/Postman';
import Prisma from '@/components/technologies-icon/Prisma';
import ReactIcon from '@/components/technologies-icon/ReactIcon';
import TailwindCss from '@/components/technologies-icon/TailwindCss';
import TypeScript from '@/components/technologies-icon/TypeScript';
import Vercel from '@/components/technologies-icon/Vercel';
import Skill from "../common/Skills";
export const experiences = [
  {
    company: "RD Blocks",
    role: "Full Stack Developer",
    period: "2025 – Present",
    location: "UK (Remote)",
    status: "working" as const,
    technologies: [
      {
        name: 'Next.js',
        href: 'https://nextjs.org/',
        icon: <NextJs />,
      },
      {
        name: 'Tailwind CSS',
        href: 'https://tailwindcss.com/',
        icon: <TailwindCss />,
      },
      {
        name: 'TypeScript',
        href: 'https://typescriptlang.org/',
        icon: <TypeScript />,
      },
      {
        name: 'React',
        href: 'https://react.dev/',
        icon: <ReactIcon />,
      },
      {
        name: 'AWS',
        href: 'https://aws.amazon.com/',
        icon: <AWS />,
      },
      {
        name: 'Postman',
        href: 'https://www.postman.com/',
        icon: <Postman />,
      },
      {
        name:'ExpressJs',
        href:'https://expressjs.com/',
        icon:<ExpressJs/>
      },
      {
        name: 'Bun',
        href: 'https://bun.sh/',
        icon: <Bun />,
      },
       {
        name: 'Prisma',
        href: 'https://prisma.com/',
        icon: <Prisma />,
      },
      {
        name: 'PostgreSQL',
        href: 'https://www.postgresql.org/',
        icon: <PostgreSQL />,
      }
    ],
     projects:[
      {
        id:'1',
        name:'RD Auditors',
        logo:'/rd-auditors-logo.png',
        url:'https://rdauditors.com/'
      },
      {
        id:'2',
        name:'MarkiumPro',
        logo:'/markium-logo.jpg',
        url:'https://markiumpro.com'
      },
      {
        id:'3',
        name:'Hubseer',
        logo:'/hubseer-logo.png',
        url:'https://hubseer.com'
      }
    ],
    bullets: [
      "Architected and built scalable full-stack features used by thousands of users daily.",
      "Owned product areas end-to-end from DB schema to deployed UI.",
      "Optimised API response times by 40% through query tuning and Redis caching.",
      "Collaborated with design to ship consistent, accessible UI components.",
    ],
  },
    {
    company: "Freelance",
    role: "Full Stack Developer",
    period: "December 2023 – Present",
    location: "India (Remote)",
    status: "past" as const,

       technologies: [
      {
        name: 'Next.js',
        href: 'https://nextjs.org/',
        icon: <NextJs />,
      },
      {
        name: 'Tailwind CSS',
        href: 'https://tailwindcss.com/',
        icon: <TailwindCss />,
      },
      {
        name: 'TypeScript',
        href: 'https://typescriptlang.org/',
        icon: <TypeScript />,
      },
      {
        name: 'React',
        href: 'https://react.dev/',
        icon: <ReactIcon />,
      },
      
      {
        name: 'Vercel',
        href: 'https://vercel.com/',
        icon: <Vercel />,
      },
      {
        name: 'AWS',
        href: 'https://aws.amazon.com/',
        icon: <AWS />,
      },
      {
        name: 'Postman',
        href: 'https://www.postman.com/',
        icon: <Postman />,
      },
      {
        name: 'MongoDB',
        href: 'https://www.mongodb.com/',
        icon: <MongoDB />,
      },
       {
        name: 'PostgreSQL',
        href: 'https://www.postgresql.org/',
        icon: <PostgreSQL />,
      },
      {
        name: 'Bun',
        href: 'https://bun.sh/',
        icon: <Bun />,
      },
    ],
     projects:[
      {
        id:'1',
        name:"Web3X",
        logo:'/Web3X7.png',
        url:'https://web3x.space/'

      },
      {
        id:'2',
        name:"KORA Fashion",
        logo:"/kora-fashion-logo.JPG",
        url:"https://korafashion.studio"
      },
      {
        id:'3',
        name:'Believe Network',
        logo:'/BN_Logo.png',
        url:'https://www.bnetwork.space'
      }
    ],
    bullets: [
      "Delivered end-to-end web applications for clients across e-commerce and Web3 DApp.",
      "Built and deployed REST APIs with authentication, payments, orders, shipment and file uploads, smart contract integration.",
      "Maintained 100% client satisfaction and support across 5+ projects.",
    ],
  },
  {
    company: "AI CHEF",
    role: "Frontend Developer",
    period: "July 2023 - September 2023",
    location: "India (Remote)",
    status: "past" as const,
       technologies: [
      {
        name: 'Next.js',
        href: 'https://nextjs.org/',
        icon: <NextJs />,
      },
      {
        name: 'Tailwind CSS',
        href: 'https://tailwindcss.com/',
        icon: <TailwindCss />,
      },
      {
        name: 'TypeScript',
        href: 'https://typescriptlang.org/',
        icon: <TypeScript />,
      },
      {
        name: 'React',
        href: 'https://react.dev/',
        icon: <ReactIcon />,
      },
      {
        name: 'Figma',
        href: 'https://figma.com/',
        icon: <Figma />,
      },
      {
        name: 'Vercel',
        href: 'https://vercel.com/',
        icon: <Vercel />,
      },
      {
        name: 'Postman',
        href: 'https://www.postman.com/',
        icon: <Postman />,
      },

    ],
    projects:[
      {
        id:'1',
        name:'AI Chef Master',
        logo:'/ai-chef-logo.png',
        url:'#'
      }
    ],
    bullets: [
      "Led the frontend architecture from zero, shipping the core product in 3 months.",
      "Built a reusable component library that cut feature development time by 30%.",
      "Integrated backend APIs and implemented efficient data-fetching with React Query.",
      "Mentored junior developers and established code review standards.",
    ],
  },

];



function Project({ name, logo, url }: { name: string; logo: string; url?: string }) {
  const [hovered, setHovered] = useState(false);
 
  return (
    <div>
      <Link
        href={url || "#"}
        target="_blank"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        className="inline-flex items-center border-dashed border-2 rounded-sm bg-accent overflow-hidden"
      >
        {/* Fixed-size logo container — all logos same box */}
        <div className="w-10 h-10 flex-shrink-0 flex items-center justify-center p-1.5">
          <Image
            src={logo}
            alt={name}
            width={40}
            height={40}
            className="w-full h-full object-contain rounded-sm"
          />
        </div>
 
        {/* Name slides in on hover */}
        <span
          className="text-sm font-bold whitespace-nowrap overflow-hidden leading-none"
          style={{
            maxWidth: hovered ? "200px" : "0px",
            opacity: hovered ? 1 : 0,
            paddingRight: hovered ? "10px" : "0px",
            transition: "max-width 180ms ease, opacity 130ms ease, padding-right 180ms ease",
          }}
        >
          {name}
        </span>
      </Link>
    </div>
  );
}
function ExperienceItem({ exp, defaultOpen }: { exp: typeof experiences[0]; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen ?? false);

  return (
    <div className={cn(
      "rounded-xl  transition-all duration-200",
      open ? " " : ""
    )}>
      {/* Header row — always visible */}
      <button
        onClick={() => setOpen(v => !v)}
        className="w-full flex items-start justify-between gap-4 py-4 text-left"
      >
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5 flex-wrap">
            <span className="text-sm font-semibold text-foreground">{exp.company}</span>
            {exp.status === "working" && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-green-500/10 text-green-500 text-[11px] font-medium border border-green-500/20">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse inline-block" />
                Working
              </span>
            )}
            <span className="ml-auto shrink-0">
              {open
                ? <ChevronUp size={14} className="text-muted-foreground" />
                : <ChevronDown size={14} className="text-muted-foreground" />}
            </span>
          </div>
          <p className="text-xs text-muted-foreground">{exp.role}</p>
        </div>
        <div className="text-right flex-shrink-0 hidden sm:block">
          <p className="text-xs text-muted-foreground">{exp.period}</p>
          <p className="text-[11px] text-muted-foreground/50 mt-0.5">{exp.location}</p>
        </div>
      </button>

      {/* Mobile period (shown below on small screens) */}
      <div className="sm:hidden px-4 pb-2 -mt-2 flex justify-between text-[11px] text-muted-foreground/60">
        <span>{exp.period}</span>
        <span>{exp.location}</span>
      </div>

      {/* Expandable content */}
      {open && (
        <div className="px-4 pb-5 border-t border-border/50 pt-4 space-y-5 animate-fade-in">

          {/* Projects  */}
          <div>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground/50 mb-2.5">
              Project
            </p>
              <div className="flex flex-wrap gap-1.5">
              {exp.projects.map(t => <Project key={t.id} name={t.name}  logo={t.logo} url={t.url}/>)}
            </div>
          </div>

          {/* Tech stack */}
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground/50 mb-2.5">
              Technologies &amp; Tools
            </p>
            <div className="flex flex-wrap gap-2">
          {exp.technologies.map((technology, techIndex: number) => (
            <Skill
              key={techIndex}
              name={technology.name}
              href={technology.href}
            >
              {technology.icon}
            </Skill>
          ))}
        </div>
          </div>

          {/* What I've done */}
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground/50 mb-2.5">
              What I&apos;ve done
            </p>
            <ul className="space-y-2">
              {exp.bullets.map((b, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground leading-relaxed">
                  <Square size={5} className="mt-2 flex-shrink-0 fill-muted-foreground text-muted-foreground" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

export function ExperienceSection() {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? experiences : experiences.slice(0, 3);

  return (
    <section className="max-w-2xl mx-auto px-4 py-8 border-2 mt-2 border-dotted rounded-sm animate-fade-up delay-100">
      <h2 className=" font-semibold uppercase tracking-widest  mb-5">
        Experience
      </h2>

      <div className="space-y-1">
        {visible.map((exp, i) => (
          <ExperienceItem key={i} exp={exp} defaultOpen={i === 5} />
        ))}
      </div>

      {experiences.length > 3 && (
        <button
          onClick={() => setShowAll(v => !v)}
          className="mt-4 w-full flex items-center justify-center gap-2 py-2 rounded-lg border border-border text-xs text-muted-foreground hover:text-foreground hover:border-foreground/25 transition-all"
        >
          {showAll
            ? <><ChevronUp size={13} /> Show less</>
            : <><ChevronDown size={13} /> Show all work experiences</>}
        </button>
      )}
    </section>
  );
}