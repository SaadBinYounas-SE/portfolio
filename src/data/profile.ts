/**
 * Single source of truth for all portfolio content.
 * Edit this file to update the site. No component changes needed.
 */

import type { Ground } from "@/projects/_shared/grounds";

export const profile = {
  name: "Saad Bin Younas",
  firstName: "Saad",
  lastName: "Bin Younas",
  title: "Growth Engineer",
  siteTitle: "Saad Bin Younas, Growth Engineer",
  description:
    "Growth engineer with a full-stack background. I build products, launch them, and keep improving them on what the numbers say.",
  tagline: "I build products, launch them, and keep improving them on what the numbers say.",
  statement: "Most projects end at launch. Mine start there.",
  currently: "Growth Engineer, PSEO Agency",
  footerLine: "Growth engineer with a full-stack background. Working with teams in Europe and North America.",
  workLead: "Eight products, from first idea to real numbers.",
  location: "Lahore, Pakistan",
  email: "ranasaadbinyounas@gmail.com",
  phone: "+92 332 448 5239",
  resumeUrl: "/Saad-Bin-Younas-Resume.pdf",
  socials: {
    github: "https://github.com/SaadBinYounas-SE",
    linkedin: "https://www.linkedin.com/in/saad-bin-younas-830485248/",
    // Opens Gmail's compose window with the "to" field pre-filled.
    email:
      "https://mail.google.com/mail/?view=cm&fs=1&to=ranasaadbinyounas@gmail.com&su=Let%27s%20work%20together",
  },
} as const;

/**
 * Web3Forms access key for the contact form.
 * Submissions arrive in the inbox the key was created for.
 */
export const WEB3FORMS_ACCESS_KEY: string = "f7247774-8772-48eb-9ed7-385356e286ae";

/* ------------------------------------------------------------------ */
/* Numbers strip, directly under the hero                              */
/* ------------------------------------------------------------------ */

export const numbers = [
  { value: "1M+", label: "sales leads managed on one platform" },
  { value: "44K", label: "search impressions in a month, on one site" },
  { value: "15+", label: "languages on one website" },
  { value: "6", label: "brands running on one sales platform" },
  { value: "100+", label: "production automations" },
  { value: "15+", label: "products shipped" },
] as const;

/* ------------------------------------------------------------------ */
/* About                                                               */
/* ------------------------------------------------------------------ */

export const about = {
  paragraphs: [
    "I started as a developer who was handed a project and asked to finish it. The more I shipped, the more I cared about what happened next: whether people found it, used it and came back.",
    "Today I work on both sides of launch. I design and build the product, then follow how it performs in the market and change what isn’t working. That has meant sales platforms, AI products and sites with thousands of pages.",
    "I’m most useful to teams that want one person to own a product from first idea to real numbers.",
  ],
  /** "Build, launch, grow" */
  pillars: [
    { title: "Build", detail: "Product thinking, architecture, full-stack development" },
    { title: "Launch", detail: "Staged releases, quality checks, analytics from day one" },
    { title: "Grow", detail: "Search visibility, conversion, steady improvement" },
  ],
} as const;

/* ------------------------------------------------------------------ */
/* Experience                                                          */
/* ------------------------------------------------------------------ */

export type Experience = {
  role: string;
  company: string;
  location: string;
  period: string;
  /** Small extra line under the dates. */
  note?: string;
  current?: boolean;
  bullets: string[];
  tech: string[];
};

export const experience: Experience[] = [
  {
    role: "Growth Engineer",
    company: "PSEO Agency",
    location: "Netherlands, remote",
    period: "Jul 2026 – Present",
    current: true,
    bullets: [
      "Plan, build and grow search-led products: directories, data sites and marketing websites that earn their audience from Google.",
      "Run programmatic SEO end to end: keyword research, page templates, structured data, internal linking and staged releases.",
      "Build and maintain a multilingual agency website in 15+ languages, with free tools that turn visitors into sign-ups.",
      "Track every release in Google Search Console, GA4 and Ahrefs, then change what the numbers say isn’t working.",
      "Set up analytics and conversion tracking so product decisions rest on real visitor data.",
    ],
    tech: ["Programmatic SEO", "Google Search Console", "GA4", "Ahrefs", "Structured data", "Next.js", "React", "TypeScript", "Supabase"],
  },
  {
    role: "Full-Stack Engineer, previously Automation Engineer",
    company: "Automaxion LLC",
    location: "Lahore",
    period: "Aug 2025 – Nov 2026",
    bullets: [
      "Architected and led development of Sidago CRM, the web application that runs daily sales operations for a US telesales group. It launched with three brands, grew to six and carries around a million leads.",
      "Ran its Airtable predecessor first. When that reached the platform’s limits, designed the replacement and moved the data across in stages.",
      "Conceived and built BrandLift AI, which turns a website address into a moodboard and a month of scheduled, on-brand social posts.",
      "Engineered 100+ production automations across Airtable, n8n and Make.com.",
      "Created an AI voice agent that books therapy appointments by phone and follows up on four channels.",
      "Led a small delivery team through issue planning, code review and releases.",
    ],
    tech: ["NestJS", "React", "TypeScript", "PostgreSQL", "RabbitMQ", "Drizzle ORM", "Python", "Airtable", "N8N", "Retell AI"],
  },
  {
    role: "Junior Software Developer",
    company: "RTC League",
    location: "Lahore",
    period: "Aug 2024 – Jan 2025",
    bullets: [
      "Integrated Google’s Tacotron 2 text-to-speech model into a mobile voice assistant.",
      "Delivered features in React Native and native Android (Java).",
    ],
    tech: ["React Native", "Java (Android)", "Google Tacotron 2"],
  },
  {
    role: "Associate Web Developer",
    company: "PacsLink Corporation",
    location: "Lahore",
    period: "Jun 2023 – Sep 2023",
    bullets: [
      "Built reporting and data modules for a hospital system in Java and Oracle.",
      "Developed web features for a diagnostics company in PHP Laravel.",
    ],
    tech: ["PHP Laravel", "Java", "Oracle"],
  },
];

/* ------------------------------------------------------------------ */
/* Education                                                           */
/* ------------------------------------------------------------------ */

export type Education = {
  school: string;
  degree: string;
  period: string;
  location: string;
  summary: string;
  coursesLabel: string;
  courses: string[];
};

export const education: Education[] = [
  {
    school: "FAST-NUCES",
    degree: "BS, Software Engineering",
    period: "2021 – 2025",
    location: "Lahore, PK",
    summary:
      "A rigorous, full-spectrum software engineering degree, from algorithms and systems fundamentals through architecture, databases, and the full software delivery process.",
    coursesLabel: "Core coursework",
    courses: [
      "Data Structures & Algorithms",
      "Design & Analysis of Algorithms",
      "Object-Oriented Programming",
      "Database Systems",
      "Operating Systems",
      "Computer Networks",
      "Software Design & Architecture",
      "Software Requirements Engineering",
      "Software Quality Assurance",
      "Web Engineering",
      "Mobile Application Development",
      "Artificial Intelligence",
      "Human-Computer Interaction",
      "Software Project Management",
    ],
  },
  {
    school: "Pak Turk Maarif International Colleges",
    degree: "FSc. Pre-Engineering",
    period: "2019 – 2021",
    location: "Lahore, PK",
    summary:
      "Pre-engineering foundation with a heavy emphasis on mathematics and physics: the analytical groundwork for an engineering degree.",
    coursesLabel: "Major subjects",
    courses: ["Mathematics", "Physics", "Chemistry", "Computer Science"],
  },
];

/* ------------------------------------------------------------------ */
/* Skills                                                              */
/* ------------------------------------------------------------------ */

export type SkillGroup = {
  title: string;
  blurb: string;
  /** Skill labels, matched against techIcons for brand logos where available. */
  skills: string[];
  /** Concept groups render as text chips (no brand logos). */
  concepts?: boolean;
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Growth",
    blurb: "Getting found, then getting chosen.",
    concepts: true,
    skills: [
      "Programmatic SEO",
      "Google Search Console",
      "GA4",
      "Ahrefs",
      "Structured data",
      "Conversion-focused design",
    ],
  },
  {
    title: "Languages",
    blurb: "The core I build in daily.",
    skills: ["TypeScript", "JavaScript", "Python", "Java", "C++"],
  },
  {
    title: "Frontend",
    blurb: "Web & mobile interfaces.",
    skills: ["React", "Next.js", "React Native", "Vite", "TanStack Query", "Tailwind CSS", "Expo"],
  },
  {
    title: "Backend & APIs",
    blurb: "Services, endpoints & integrations.",
    skills: ["NestJS", "Node.js", "Fastify", "Express.js", "FastAPI", "Flask", "PHP Laravel", "Postman"],
  },
  {
    title: "Databases & ORM",
    blurb: "Schema design to data access.",
    skills: ["PostgreSQL", "Supabase", "Drizzle ORM", "Prisma", "Firebase", "Oracle", "Google Sheets"],
  },
  {
    title: "Architecture & Systems",
    blurb: "How the pieces fit together.",
    concepts: true,
    skills: [
      "System design",
      "Multi-tenant data modelling",
      "Event-driven architecture",
      "Message queues",
      "REST API design",
      "Auth, JWT & RBAC",
      "Real-time & streaming",
      "Audit logging",
      "ETL & data migration",
      "Technical documentation",
    ],
  },
  {
    title: "Automation & AI",
    blurb: "Workflow pipelines, voice agents and AI tools.",
    skills: ["Airtable", "N8N", "Make.com", "Google Apps Script", "Retell AI", "OpenAI", "Claude Code"],
  },
  {
    title: "DevOps & Tools",
    blurb: "Ship, run & collaborate.",
    skills: [
      "Vercel",
      "Linux",
      "Git",
      "GitHub",
      "Railway",
      "Docker",
      "Nginx",
      "PM2",
      "Jira",
      "Figma",
      "Playwright",
      "Selenium",
    ],
  },
];

/** Logo belt under the numbers. Keys must match techIcons so each shows its brand logo. */
export const marqueeItems = [
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "NestJS",
  "PostgreSQL",
  "Python",
  "Tailwind CSS",
  "Supabase",
  "Drizzle ORM",
  "Firebase",
  "Airtable",
  "N8N",
  "Make.com",
  "React Native",
  "Vercel",
];

/* ------------------------------------------------------------------ */
/* Projects: eight case studies                                        */
/* ------------------------------------------------------------------ */

export type ProjectLink = { label: string; href: string };

export type Project = {
  index: string;
  /** URL segment for the case-study page: /work/<slug>. Also the key of its scene. */
  slug: string;
  name: string;
  /** What kind of thing it is, shown under the name. */
  kind: string;
  category: string;
  year: string;
  role: string;
  /** The short line. */
  line: string;
  /** How it appears on the home page. */
  size: "large" | "compact";
  /** The block colour its scene and home-page entry sit on. */
  ground: Ground;
  /** For example "Pre-launch". */
  status?: string;
  chapters: { title: string; body: string }[];
  numbers: { value: string; label: string }[];
  tech: string[];
  links?: ProjectLink[];
};

export const projects: Project[] = [
  {
    index: "01",
    slug: "sidago-crm",
    name: "Sidago CRM",
    kind: "Multi-Brand Sales Platform",
    category: "Full-scale web application",
    year: "2025 – 2026",
    role: "Architect & Lead Developer",
    size: "large",
    ground: "granite",
    line: "A US sales floor outgrew the tool it ran on. I ran the old system, found its ceiling, and built what replaced it.",
    chapters: [
      {
        title: "The floor.",
        body: "A US telesales group ran its whole sales floor from one no-code base: several brands, a fast-growing pool of leads and dozens of automations doing the daily work. I ran that system day to day, so I knew exactly where it held and where it strained.",
      },
      {
        title: "The ceiling.",
        body: "The business kept growing and the platform didn’t. Automations pressed against its limits, so I moved the heaviest work off the platform. That bought time, and it also showed what the next system had to do.",
      },
      {
        title: "The rebuild.",
        body: "I designed Sidago CRM from the data model up. It covers the whole working day, from lead assignment and call queues to follow-ups, scoring and live reporting. Each role and brand sees only what it should, and every change leaves a trail.",
      },
      {
        title: "The move.",
        body: "You can’t close a sales floor to change its engine. The data was cleaned, de-duplicated and carried across in stages, with rehearsals before the real run.",
      },
      {
        title: "What changed.",
        body: "Slow work now waits in a queue instead of blocking the agent. The platform launched with three brands and grew to six, with a seventh on the way, and it now carries around a million leads.",
      },
    ],
    numbers: [
      { value: "1M+", label: "leads managed" },
      { value: "3 to 6", label: "brands since launch" },
    ],
    tech: ["NestJS", "React", "TypeScript", "PostgreSQL", "RabbitMQ", "Drizzle ORM", "Supabase", "Vite", "TanStack Query", "Socket.IO", "Nginx", "Airtable", "N8N"],
  },
  {
    index: "02",
    slug: "brandlift-ai",
    name: "BrandLift AI",
    kind: "Brand Content Generator",
    category: "AI product",
    year: "2025 – 2026",
    role: "Creator & Lead Developer",
    size: "large",
    ground: "snow",
    line: "Give it a website address. It learns the brand, plans the campaign and asks before it posts.",
    chapters: [
      {
        title: "The idea.",
        body: "Creators and small brands know they should post every week. Few have a designer, a copywriter and a planner. Their website already holds most of the answers, so I built a product that starts there.",
      },
      {
        title: "Reading the brand.",
        body: "One address is the only input. BrandLift reads the site and works out its colours, typefaces, layout, imagery and tone of voice. It also explains what the brand sells and who it competes with.",
      },
      {
        title: "The moodboard.",
        body: "Everything comes together on one board that shows how the brand feels. The owner can correct any colour before moving on, so nothing is generated from a wrong guess.",
      },
      {
        title: "The campaign.",
        body: "The owner picks a rhythm, such as Monday, Wednesday and Friday. BrandLift fills the calendar with posts and reels in the brand’s own style, each with a caption, hashtags and alt text.",
      },
      {
        title: "The last word.",
        body: "When a post is due, BrandLift asks first. The owner can approve it, or describe a change in plain words and get a new version. Approved posts go out to the connected social accounts.",
      },
    ],
    numbers: [],
    tech: ["Python", "React", "Web scraping", "Language models", "Image and video generation"],
  },
  {
    index: "03",
    slug: "citytown",
    name: "CityTown",
    kind: "US Cost-of-Living Platform",
    category: "Programmatic SEO product",
    year: "2026",
    role: "Growth Engineer",
    size: "large",
    ground: "ice",
    line: "A US cost-of-living site built for search. Thousands of pages answer real questions, earn their traffic from Google and turn that traffic into revenue.",
    chapters: [
      {
        title: "The goal.",
        body: "CityTown was built as a search business. The plan was simple: answer a question people type into Google every day, earn the traffic, and let that traffic pay for the site.",
      },
      {
        title: "The idea.",
        body: "The question is what a paycheck is really worth. Pick a job and a city, and the page takes away tax, rent and everyday costs until one number is left. One template, fed with public US government data, produces a page for every job and city people search for.",
      },
      {
        title: "What search did.",
        body: "The product went from first sprint to launch in 30 days. Pages were released in stages, tracked in Google Search Console and improved on what the data showed. In 18 days, indexed pages went from 3 to 341.",
      },
    ],
    numbers: [
      { value: "2,636", label: "pages" },
      { value: "179", label: "cities" },
      { value: "40", label: "jobs" },
      { value: "3 to 341", label: "indexed pages in 18 days" },
    ],
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Google Search Console", "GA4", "Structured data"],
    links: [{ label: "citytown.info", href: "https://citytown.info" }],
  },
  {
    index: "04",
    slug: "pseo-nl",
    name: "PSEO.nl",
    kind: "Agency Growth Website",
    category: "Programmatic SEO project",
    year: "2026",
    role: "Growth Engineer",
    size: "large",
    ground: "ink",
    line: "A programmatic SEO site for a Dutch agency, built as a funnel. Search brings visitors in, free tools let them test-drive the product, and sign-up is one step away.",
    chapters: [
      {
        title: "The brief.",
        body: "An agency that sells programmatic SEO needs its own site to prove the method. It had to rank for what the agency offers, explain the services and give visitors a reason to start.",
      },
      {
        title: "The idea.",
        body: "Build the site the way the agency builds for its clients. A small set of page templates carries services, industries, countries and cities across 15+ languages, so every page answers a real search. I led development, working from the art director’s designs.",
      },
      {
        title: "The funnel.",
        body: "Search brings the visitor in. Clear navigation shows the services, a free tool gives them something useful straight away, and sign-up is one step from there. More than 80 service and market pages, 118 help articles and 10+ free tools all lead to the same place.",
      },
    ],
    numbers: [
      { value: "15+", label: "languages" },
      { value: "10+", label: "free tools" },
      { value: "80+", label: "service and market pages" },
      { value: "118", label: "help articles" },
    ],
    tech: ["Next.js", "React", "TypeScript", "Supabase", "Programmatic SEO", "Structured data", "Google Search Console"],
  },
  {
    index: "05",
    slug: "shiftgrit",
    name: "ShiftGrit",
    kind: "AI Medical Booking",
    category: "AI voice and automation system",
    year: "2025 – 2026",
    role: "Automation Architect",
    size: "compact",
    ground: "granite",
    line: "A front desk that runs itself. An AI voice agent books therapy appointments by phone, and a system of automations handles everything around the call.",
    chapters: [
      {
        title: "The problem.",
        body: "A therapy clinic’s front desk ran on people: answering calls, checking calendars, raising tickets, sending confirmations and reminders, and passing messages to the team. Every booking meant the same string of manual steps.",
      },
      {
        title: "The system.",
        body: "An AI voice agent answers the phone. It talks with the caller, checks real availability, respects each therapist’s limits and confirms a slot, or offers another when that one is full. Behind it, a set of connected automations links the calendar, the ticket desk, email, text messages and the team’s inbox.",
      },
      {
        title: "What changed.",
        body: "One booking now sets off everything after it: a ticket, a confirmation email, a text reminder and a message to the team. Almost all of the reception work runs on its own, and the staff spend their time with patients.",
      },
    ],
    numbers: [],
    tech: ["Retell AI", "Make.com", "Google Apps Script", "Freshdesk"],
  },
  {
    index: "06",
    slug: "easyrozee",
    name: "EasyRozee",
    kind: "Affiliate Marketplace App",
    category: "Mobile app",
    year: "2024 – 2025",
    role: "Final-year team project",
    size: "compact",
    ground: "ice",
    line: "A marketplace app where customers, sellers and affiliates each get their own experience.",
    chapters: [
      {
        title: "The problem.",
        body: "Affiliate selling needs three people to meet in one place: the seller with the product, the affiliate who shares it and the customer who buys it.",
      },
      {
        title: "The idea.",
        body: "Our three-person team built one app with three front doors. Sellers run a store and watch live sales analytics. Customers browse, fill a cart and leave reviews. Affiliates get a space of their own.",
      },
      {
        title: "What it became.",
        body: "A working final-year project with accounts, three roles, stores, reviews and seller analytics. Affiliate tracking stayed a prototype.",
      },
    ],
    numbers: [],
    tech: ["React Native", "Expo", "TypeScript", "Firebase"],
  },
  {
    index: "07",
    slug: "prospect-engine",
    name: "Prospect Engine",
    kind: "Local Business Lead Platform",
    category: "Data product",
    year: "2026",
    role: "Lead Developer",
    size: "compact",
    ground: "ink",
    line: "Finds local businesses by type and place, and turns them into a clean, searchable prospect list.",
    chapters: [
      {
        title: "The problem.",
        body: "Sales teams were building prospect lists by hand: search a type of business, open each listing, copy the details, repeat.",
      },
      {
        title: "The idea.",
        body: "Type a kind of business and a place. Results stream in as they are found, each with 14 or more public details, and land in a table you can search and filter.",
      },
      {
        title: "What changed.",
        body: "Past searches stay on file, and repeat searches update records instead of duplicating them. Each user has a private workspace, and any list exports as a CSV.",
      },
    ],
    numbers: [
      { value: "14+", label: "fields per business" },
      { value: "Live", label: "results" },
      { value: "Private", label: "workspace per user" },
    ],
    tech: ["React", "TypeScript", "Python", "PostgreSQL", "Docker"],
  },
  {
    index: "08",
    slug: "monthwisetravel",
    name: "MonthWiseTravel",
    kind: "When to Go, Where",
    category: "Programmatic SEO site",
    year: "2026",
    role: "Solo build",
    size: "compact",
    ground: "snow",
    line: "Answers “when should I visit?” for 15 destinations, and shows what search alone can do: around 44K impressions in one month.",
    chapters: [
      {
        title: "The question.",
        body: "“When should I go?” sounds simple, but most answers are opinions. Weather records hold a better one.",
      },
      {
        title: "The idea.",
        body: "Take ten years of daily weather for 15 destinations and turn it into one verdict a month: great, good, mixed or avoid. One configuration file produces every page.",
      },
      {
        title: "What search did.",
        body: "The site launched with 208 pages, and Google indexed 176 of them. In December 2026 it drew around 44K search impressions, and it earns revenue from that traffic. A small, useful dataset was enough to turn search into a working business.",
      },
    ],
    numbers: [
      { value: "44K", label: "search impressions in one month" },
      { value: "208", label: "pages" },
      { value: "176", label: "indexed by Google" },
      { value: "~55K", label: "weather records" },
    ],
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Open-Meteo", "Programmatic SEO", "Google Search Console", "Structured data"],
    links: [
      { label: "Live site", href: "https://monthwisetravel.vercel.app" },
      { label: "Source", href: "https://github.com/SaadBinYounas-SE/monthwisetravel" },
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/* ------------------------------------------------------------------ */
/* Hero status panel: "Owned end to end"                               */
/* ------------------------------------------------------------------ */

export const lifecycle = [
  { stage: "Discover", detail: "The problem, the market, the goal" },
  { stage: "Design", detail: "Product, data, architecture" },
  { stage: "Build", detail: "Full-stack, automation, AI" },
  { stage: "Launch", detail: "Staged releases, analytics" },
  { stage: "Measure", detail: "Search, usage, conversion" },
  { stage: "Improve", detail: "Change what isn’t working" },
] as const;

/** One-line run summaries shown in the hero readout. Each is a fact from a project above. */
export const runLog = [
  { job: "sidago-crm", result: "1M+ leads" },
  { job: "brandlift-ai", result: "url to campaign" },
  { job: "citytown", result: "341 indexed" },
  { job: "pseo-nl", result: "15+ languages" },
  { job: "shiftgrit", result: "books by phone" },
  { job: "easyrozee", result: "3 roles" },
  { job: "prospect-engine", result: "14+ fields" },
  { job: "monthwisetravel", result: "44K impressions" },
] as const;

/* ------------------------------------------------------------------ */
/* Contact                                                             */
/* ------------------------------------------------------------------ */

export const contact = {
  topics: ["Build a product", "Grow a product", "Automation or AI", "Something else"],
  lead: "A product to build, one to grow, or a seat to fill on your team. Tell me what you need.",
} as const;

/* ------------------------------------------------------------------ */
/* Navigation                                                          */
/* ------------------------------------------------------------------ */

export const navLinks = [
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;
