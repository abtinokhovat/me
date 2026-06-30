import { profile, workHistory, skills } from "@/lib/data";
import Tag from "@/components/Tag";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "About" };

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "18px",
      letterSpacing: "-.01em", color: "var(--ink)", borderBottom: "1px solid var(--line)",
      paddingBottom: "10px", marginBottom: "24px" }}>
      {children}
    </h2>
  );
}

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <div className="mb-14">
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
      <section className="mb-12">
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
      </section>

      {/* Work history */}
      {workHistory.length > 0 && (
        <section className="mb-12">
          <SectionTitle>Experience</SectionTitle>
          <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
            {workHistory.map((job: {
              company: string; role: string; period: string; description: string; tags: string[];
            }) => (
              <div key={`${job.company}-${job.period}`}>
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "4px" }}>
                  <div>
                    <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "16px",
                      color: "var(--ink)", letterSpacing: "-.01em", margin: "0 0 2px" }}>
                      {job.role}
                    </h3>
                    <p style={{ fontFamily: "var(--font-body)", fontSize: "14px", color: "var(--coral)", margin: 0 }}>
                      {job.company}
                    </p>
                  </div>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "12px", color: "var(--ink-faint)", flexShrink: 0, marginTop: "2px" }}>
                    {job.period}
                  </span>
                </div>
                <p style={{ fontFamily: "var(--font-body)", fontSize: "15px", lineHeight: 1.6,
                  color: "var(--ink-mut)", margin: "10px 0 12px" }}>
                  {job.description}
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                  {job.tags.map((t: string) => <Tag key={t}>{t}</Tag>)}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      <section>
        <SectionTitle>Skills</SectionTitle>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {skills.map((group) => (
            <div key={group.category}>
              <p style={{ fontFamily: "var(--font-mono)", fontSize: "11px", letterSpacing: ".14em",
                textTransform: "uppercase", color: "var(--ink-faint)", marginBottom: "12px" }}>
                {group.category}
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                {group.items.map((item) => <Tag key={item}>{item}</Tag>)}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
