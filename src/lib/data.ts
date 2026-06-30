export const profile = {
  name: "Abtin Okhovat",
  title: "Software Engineer",
  bio: "I build reliable, performant systems. Interested in distributed systems, developer tooling, and the intersection of engineering and product.",
  email: "abtinokhovat@gmail.com",
  github: "https://github.com/abtinokhovat",
  linkedin: "https://linkedin.com/in/abtinokhovat",
  twitter: "",
};

export const projects = [
  {
    name: "Reservation Engine",
    description:
      "High-throughput booking system with conflict-free concurrency guarantees. Handles 10k+ concurrent reservations with sub-10ms P99 latency.",
    tags: ["Go", "PostgreSQL", "Redis", "gRPC"],
    link: "/blog/reservation-engine",
    github: "",
    year: "2024",
    featured: true,
  },
  // Add more projects here
];

export interface Job {
  company: string;
  role: string;
  period: string;
  description: string;
  tags: string[];
}

export const workHistory: Job[] = [
  {
    company: "Pasargad Electronic Payment",
    role: "Software Engineer",
    period: "Mar 2026 – Present",
    description:
      "Building a payment gateway API integrating with banking switches over ISO8583, including a TCP module for ISO packet transport with async connection handling and response routing. Hardened the system for high traffic with circuit breakers, health checks, connection retries, context cancellation, and timeouts, keeping it stable at 1000 TPS. Optimized the database layer with batch transaction processing to raise throughput to 200 TPS, and introduced async worker mechanisms with configurable batch windows for stability tuning.",
    tags: ["Go", "ISO8583", "TCP", "Banking Integration", "Resiliency"],
  },
  {
    company: "Sazito",
    role: "Software Engineer",
    period: "Jul 2025 – Apr 2026",
    description:
      "Built an event-driven journey and campaign engine for marketing automation and optimized hot-path bottlenecks across merchant workflows. Designed a lockless reservation engine for coupon and stock booking that eliminated overselling, surviving Black Friday at 800K RPM platform-wide with under 100ms latency. Built a company-wide observability framework (structured logging, metrics, tracing) and internal SDKs that replaced duplicated service integrations with reusable packages. Cut Zishop's P95 latency from 5s to under 1s through cache centralization and async invalidation, and contributed to decomposing the core data service with a unified query DSL spanning MongoDB, Typesense, and StarRocks.",
    tags: ["Go", "Microservices", "Event-Driven", "Observability", "MongoDB", "Typesense", "StarRocks"],
  },
  {
    company: "Dastyar (Dasteaval)",
    role: "Technical Team Lead",
    period: "Sep 2024 – May 2025",
    description:
      "Led a team of 4 building an AI-first news product, part-time alongside Servatino. Designed a scraping and processing pipeline that ingested 1K articles daily and used LLMs to filter, rewrite, and tag ~300 of them without human intervention, serving 500K users at 50 RPS under 500ms latency. Shipped a multi-client platform (website, mobile app, API clients), built a shared mobile UI component library, and mentored developers on code design and architecture.",
    tags: ["Node.js", "LLM", "Leadership", "System Design"],
  },
  {
    company: "Servatino",
    role: "Technical Team Lead",
    period: "Aug 2024 – Aug 2025",
    description:
      "Promoted after building the platform's core asset and notification services. Restored team agility through documentation, sprint planning, and solution-design reviews, managed incidents, and coordinated with product to scale the application without sacrificing delivery pace.",
    tags: ["Leadership", "Go", "Incident Management", "Docker"],
  },
  {
    company: "Servatino",
    role: "Golang Developer",
    period: "Jan 2024 – Aug 2024",
    description:
      "First Go role. Built a multi-tenant wallet for buying and managing multiple asset classes (gold, bonds, stocks) and a price aggregation system across markets, cutting latency from 1-2s to under 60ms by fixing cache thundering herd issues and adding Temporal-backed durable background jobs. Built a multi-channel notification service (webpush, email, SMS, in-app) that scaled to 200K+ messages/day with zero loss. Owned infrastructure with no dedicated DevOps team — Docker-based deployments, staging environment, monitoring, and full CI/CD automation that cut deploy time from hours to minutes.",
    tags: ["Go", "Temporal", "Multi-tenant", "Caching", "Docker", "CI/CD"],
  },
  {
    company: "Dastyar",
    role: "Full Stack Engineer",
    period: "Apr 2021 – Dec 2022",
    description:
      "Sole technical owner across backend, frontend, and infra for most of the tenure at a productivity tool startup that grew from 6K to ~100K active users. Rewrote the application in Vue 3 Composition API, improving code quality and runtime performance. Built backend CRUD and auth services and added server-side capabilities to a browser extension. Rewrote the core calendar module to support Gregorian, Hijri, and Persian (Shamsi) calendars, handling complex date-conversion logic with no adequate library available.",
    tags: ["Vue.js", "JavaScript", "Node.js", "Calendar Systems"],
  },
  {
    company: "Paliz",
    role: "Intern → Full-Stack Developer",
    period: "Jul 2019 – Apr 2021 (est.)",
    description:
      "Started as an intern extending a legacy Visual Basic retail/POS system, learning C# and .NET Framework. Individually built and shipped the first web-based version of the legacy desktop app, later adopted by merchants. Introduced Git to a team with no version control workflow and drove its adoption. Built a self-service setup application with registration-key authentication and asset installation, eliminating the need for on-site specialist installs.",
    tags: ["C#", ".NET Framework", "Git", "Legacy Systems"],
  },
];

export interface SkillGroup {
  category: string;
  items: string[];
}

export const skills: SkillGroup[] = [
  { category: "Languages", items: ["Go", "TypeScript", "JavaScript", "C#"] },
  { category: "Backend", items: ["Microservices", "Event-Driven Architecture", "Temporal", "gRPC"] },
  { category: "Data", items: ["MongoDB", "Typesense", "StarRocks", "Redis"] },
  { category: "Infrastructure", items: ["Docker", "CI/CD", "Observability", "Circuit Breakers"] },
  { category: "Payments", items: ["ISO8583", "Banking Switch Integration", "TCP Protocols"] },
  { category: "Practices", items: ["System Design", "Team Leadership", "Mentoring", "Incident Management"] },
];
