import { profile, workHistory, skills } from "@/lib/data";
import SectionTitle from "@/components/SectionTitle";
import ExperienceItem from "@/components/ExperienceItem";
import SkillsSection from "@/components/SkillsSection";
import Reveal from "@/components/Reveal";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <div className="mb-14 fade-up">
        <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 700,
          fontSize: "clamp(36px,7vw,52px)", letterSpacing: "-.025em", color: "var(--ink)", margin: "0 0 10px" }}>
          {profile.name}
        </h1>
        <p style={{ fontFamily: "var(--font-mono)", fontSize: "13px", letterSpacing: ".12em",
          textTransform: "uppercase", color: "var(--coral)", marginBottom: "16px" }}>
          {profile.title}
        </p>
        <p style={{ fontFamily: "var(--font-body)", fontSize: "18px", lineHeight: 1.65,
          color: "var(--ink-mut)", maxWidth: "640px" }}>
          {profile.bio}
        </p>
      </div>

      {/* Contact */}
      <Reveal className="mb-12">
        <SectionTitle>Contact</SectionTitle>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <a href={`mailto:${profile.email}`}
            style={{ fontFamily: "var(--font-mono)", fontSize: "14px", color: "var(--coral)", textDecoration: "none" }}
            className="hover:opacity-75 transition-opacity">
            {profile.email}
          </a>
          {profile.github && (
            <a href={profile.github} target="_blank" rel="noopener noreferrer"
              style={{ fontFamily: "var(--font-body)", fontSize: "14px", color: "var(--ink-mut)", textDecoration: "none" }}
              className="hover:text-[var(--ink)] transition-colors">
              GitHub ↗
            </a>
          )}
          {profile.linkedin && (
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer"
              style={{ fontFamily: "var(--font-body)", fontSize: "14px", color: "var(--ink-mut)", textDecoration: "none" }}
              className="hover:text-[var(--ink)] transition-colors">
              LinkedIn ↗
            </a>
          )}
        </div>
      </Reveal>

      {/* Work history */}
      {workHistory.length > 0 && (
        <Reveal className="mb-12">
          <SectionTitle>Experience</SectionTitle>
          <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
            {workHistory.map((job, i) => (
              <Reveal key={`${job.company}-${job.period}`} delay={i * 80}>
                <ExperienceItem job={job} />
              </Reveal>
            ))}
          </div>
        </Reveal>
      )}

      <Reveal>
        <SkillsSection skills={skills} />
      </Reveal>
    </div>
  );
}
