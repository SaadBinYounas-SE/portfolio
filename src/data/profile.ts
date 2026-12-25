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
  { value: "2,800+", label: "search pages built" },
  { value: "500+", label: "pages indexed by Google" },
  { value: "30 days", label: "from first sprint to live product" },
  { value: "36K", label: "sales leads run on one platform" },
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
    period: "Nov 2026 – Present",
    note: "Began as a contract project, Sep – Oct 2026",
    current: true,
    bullets: [
      "Took CityTown, a US cost-of-living platform, from concept to launch in a 30-day build: 2,636 pages covering 179 cities and 40 jobs.",
      "Managed its staged release in search; indexed pages rose from 3 to 341 in 18 days.",
      "Lead development of the agency’s new website in English and Dutch, now in pre-launch.",
      "Set up analytics and conversion tracking so product decisions rest on real visitor data.",
    ],
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "GA4"],
  },
  {
    role: "Full-Stack Engineer, previously Automation Engineer",
    company: "Automaxion LLC",
    location: "Lahore",
    period: "Aug 2025 – Nov 2026",
    bullets: [
      "Architected and led development of Sidago CRM, the web application that runs daily sales operations for a US telesales group with three brands and 36K leads.",
      "Ran its Airtable predecessor first. When that reached the platform’s limits, designed the replacement and migrated about 700K rows in stages.",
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
        body: "Three sales brands worked tens of thousands of leads from one Airtable base. I owned it alone: 16 tables, 489 fields and more than 40 custom automations. They assigned leads, handled call results, moved hot leads forward, scored the leaderboard and checked phone numbers and emails.",
      },
      {
        title: "The ceiling.",
        body: "The business kept growing and the platform didn’t. Automations pressed against its limits, so I moved the heaviest work to a separate n8n server. That bought time, and it also showed what the next system had to do.",
      },
      {
        title: "The rebuild.",
        body: "I designed Sidago CRM from the data model up. It covers the whole working day, from lead assignment and call queues to follow-ups, scoring and live reporting. Each role and brand sees only what it should, and every change leaves a trail.",
      },
      {
        title: "The move.",
        body: "You can’t close a sales floor to change its engine. About 700K rows were cleaned, de-duplicated and carried across in stages, with rehearsals before the real run.",
      },
      {
        title: "What changed.",
        body: "Slow work now waits in a queue instead of blocking the agent. The sales team works in software shaped around its day, with room to add more.",
      },
    ],
    numbers: [
      { value: "36K", label: "leads" },
      { value: "3", label: "brands" },
      { value: "~700K", label: "rows migrated" },
      { value: "97", label: "API routes" },
    ],
    tech: ["NestJS", "React", "TypeScript", "PostgreSQL", "RabbitMQ", "Drizzle ORM", "Supabase", "Airtable", "N8N"],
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
    numbers: [
      { value: "1", label: "web address in" },
      { value: "1 month", label: "of content out" },
      { value: "2", label: "formats, posts and reels" },
      { value: "0", label: "posts without approval" },
    ],
    tech: ["Python", "React", "Web scraping", "Language models", "Image and video generation"],
  },
  {
    index: "03",
    slug: "citytown",
    name: "CityTown",
    kind: "US Cost-of-Living Platform",
    category: "Growth and data product",
    year: "2026",
    role: "Growth Engineer",
    size: "large",
    ground: "ice",
    line: "Shows what a paycheck is really worth across US cities, and earns its audience through search.",
    chapters: [
      {
        title: "The question.",
        body: "A salary says very little on its own. The same job pays differently in Austin and New York, and tax, rent and groceries change with it. I shaped the product around one question: what do you keep?",
      },
      {
        title: "The idea.",
        body: "Pick a job and a city. The page takes away tax, rent and everyday costs until one number is left. Every figure traces back to public US government data.",
      },
      {
        title: "What changed.",
        body: "The product went from first sprint to launch in 30 days. Pages were then released in stages, tracked in search and improved on what the data showed. In 18 days, indexed pages went from 3 to 341.",
      },
    ],
    numbers: [
      { value: "2,636", label: "pages" },
      { value: "179", label: "cities" },
      { value: "40", label: "jobs" },
      { value: "3 to 341", label: "indexed pages in 18 days" },
    ],
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "GA4"],
    links: [{ label: "citytown.info", href: "https://citytown.info" }],
  },
  {
    index: "04",
    slug: "pseo-nl",
    name: "PSEO.nl",
    kind: "Agency Growth Website",
    category: "Growth website",
    year: "2026",
    role: "Growth Engineer",
    status: "Pre-launch",
    size: "large",
    ground: "ink",
    line: "A new home for a Dutch programmatic SEO agency, designed to turn visitors into sign-ups.",
    chapters: [
      {
        title: "The brief.",
        body: "An agency that grows other companies’ websites needs its own to prove the point. It had to explain the services, show the product and give visitors a reason to start.",
      },
      {
        title: "The idea.",
        body: "Build one clear path, then repeat it well. A small set of page templates carries services, industries, countries and Dutch cities, in two languages. Free tools give visitors something useful before they sign up. I led development, working from the art director’s designs.",
      },
      {
        title: "Where it stands.",
        body: "More than 80 service and market pages, 118 help articles and 8 free tools now sit in one journey. The site is in pre-launch. Once it is live, the next job is to watch what visitors do and improve it.",
      },
    ],
    numbers: [
      { value: "80+", label: "service and market pages" },
      { value: "118", label: "help articles" },
      { value: "8", label: "free tools" },
      { value: "2", label: "languages" },
    ],
    tech: ["Next.js", "React", "TypeScript", "Supabase"],
  },
  {
    index: "05",
    slug: "shiftgrit",
    name: "ShiftGrit",
    kind: "AI Medical Booking",
    category: "AI voice automation",
    year: "2025 – 2026",
    role: "Automation Architect",
    size: "compact",
    ground: "granite",
    line: "A voice agent that books therapy appointments by phone and handles everything that follows.",
    chapters: [
      {
        title: "The problem.",
        body: "Every booking at a therapy clinic meant a call, a calendar check and a string of follow-ups, all handled by hand at the front desk.",
      },
      {
        title: "The idea.",
        body: "Let an AI voice agent answer. It talks with the caller, checks real availability, respects each therapist’s limits and confirms a slot, or offers another when that one is full.",
      },
      {
        title: "What changed.",
        body: "One booking now sets off everything after it: a ticket, a confirmation email, a text reminder and a message to the team. The follow-up runs on its own.",
      },
    ],
    numbers: [
      { value: "4", label: "follow-up channels" },
      { value: "Live", label: "availability on every call" },
    ],
    tech: ["Retell AI", "Make.com", "Google Apps Script"],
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
    numbers: [
      { value: "3", label: "user roles" },
      { value: "3-person", label: "team" },
      { value: "Live", label: "seller analytics" },
    ],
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
    category: "Growth experiment",
    year: "2026",
    role: "Solo build",
    size: "compact",
    ground: "snow",
    line: "Answers “when should I visit?” for 15 destinations, using ten years of weather data.",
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
        title: "What changed.",
        body: "The site launched with 208 pages, and Google indexed 176 of them. A small, useful dataset was enough to get a brand-new site into search.",
      },
    ],
    numbers: [
      { value: "208", label: "pages" },
      { value: "176", label: "indexed by Google" },
      { value: "~55K", label: "weather records" },
    ],
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Open-Meteo"],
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
  { job: "sidago-crm", result: "36K leads" },
  { job: "brandlift-ai", result: "url to campaign" },
  { job: "citytown", result: "341 indexed" },
  { job: "pseo-nl", result: "2 languages" },
  { job: "shiftgrit", result: "books by phone" },
  { job: "easyrozee", result: "3 roles" },
  { job: "prospect-engine", result: "14+ fields" },
  { job: "monthwisetravel", result: "208 pages" },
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
