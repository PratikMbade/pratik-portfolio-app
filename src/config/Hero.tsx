
import Github from '@/components/svgs/Github';
import LinkedIn from '@/components/svgs/LinkedIn';
import Mail from '@/components/svgs/Mail';
import X from '@/components/svgs/X';
import Bun from '@/components/technologies-icon/Bun';
import JavaScript from '@/components/technologies-icon/JavaScript';
import MongoDB from '@/components/technologies-icon/MongoDB';
import NextJs from '@/components/technologies-icon/NextJs';
import NodeJs from '@/components/technologies-icon/NodeJs';
import PostgreSQL from '@/components/technologies-icon/PostgresSQL';
import Prisma from '@/components/technologies-icon/Prisma';
import ReactIcon from '@/components/technologies-icon/ReactIcon';
// Technology Components
import TypeScript from '@/components/technologies-icon/TypeScript';

// Component mapping for skills
export const skillComponents = {
  TypeScript: TypeScript,
  ReactIcon: ReactIcon,
  NextJs: NextJs,
  Bun: Bun,
  PostgreSQL: PostgreSQL,
  NodeJs: NodeJs,
  MongoDB: MongoDB,
  Prisma: Prisma,
  JavaScript: JavaScript,
};

export const heroConfig = {
  // Personal Information
  name: 'Pratik Bade',
  title: 'A Full Stack developer.',
  avatar: '/public/profile-avatar.png',

  // Skills Configuration
  skills: [
    {
      name: 'Typescript',
      href: 'https://www.typescriptlang.org/',
      component: 'TypeScript',
    },
    {
      name: 'React',
      href: 'https://react.dev/',
      component: 'ReactIcon',
    },
    {
      name: 'Next.js',
      href: 'https://nextjs.org/',
      component: 'NextJs',
    },
    {
      name: 'Bun',
      href: 'https://bun.sh/',
      component: 'Bun',
    },
    {
      name: 'PostgreSQL',
      href: 'https://www.postgresql.org/',
      component: 'PostgreSQL',
    },
  ],

  // Description Configuration
  description: {
    template:
    'I design and develop interactive web experiences using {skills:0}, {skills:1}, {skills:2}, {skills:3}, and {skills:4}. Focused on crafting elegant <b>UI</b> and immersive interfaces, with a strong interest in <b>Three.js</b>.'
  },

  // Buttons Configuration
  buttons: [
    {
      variant: 'outline',
      text: 'Resume / CV',
      href: '/resume',
      icon: 'CV',
    },
    {
      variant: 'default',
      text: 'Get in touch',
      href: '/contact',
      icon: 'Chat',
    },
  ],
};

// Social Links Configuration
export const socialLinks = [
  {
    name: 'X',
    href: 'https://x.com/pratikbuilds_',
    icon: <X />,
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/pratik-bade-6368ba24b/',
    icon: <LinkedIn />,
  },
  {
    name: 'Github',
    href: 'https://github.com/PratikMbade',
    icon: <Github />,
  },
  {
    name: 'Email',
    href: 'mailto:pratikmbade18@gmail.com',
    icon: <Mail />,
  },
];