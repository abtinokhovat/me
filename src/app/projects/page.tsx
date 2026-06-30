import { projects } from "@/lib/data";
import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Projects" };

export default function ProjectsPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <div className="mb-12 fade-up">
        <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 700,
          fontSize: "clamp(36px,7vw,52px)", letterSpacing: "-.025em", color: "var(--ink)", margin: "0 0 12px" }}>
          Projects
        </h1>
        <p style={{ fontFamily: "var(--font-body)", fontSize: "18px", color: "var(--ink-mut)" }}>
          Things I&apos;ve built, shipped, and learned from.
        </p>
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        {projects.map((p, i) => (
          <Reveal key={p.name} delay={i * 60}>
            <ProjectCard project={p} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
