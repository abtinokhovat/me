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

export const workHistory = [
  // {
  //   company: "Company Name",
  //   role: "Senior Software Engineer",
  //   period: "2022 – Present",
  //   description: "What you built and why it mattered.",
  //   tags: ["Go", "Kubernetes", "PostgreSQL"],
  // },
];

export const skills = [
  { category: "Languages", items: ["Go", "TypeScript", "Python", "Rust"] },
  { category: "Backend", items: ["gRPC", "PostgreSQL", "Redis", "Kafka"] },
  { category: "Infrastructure", items: ["Kubernetes", "Docker", "AWS", "Terraform"] },
  { category: "Practices", items: ["System Design", "DDD", "TDD", "Event Sourcing"] },
];
