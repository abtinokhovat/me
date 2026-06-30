import Link from "next/link";
import { getAllPosts } from "@/lib/posts";
import { projects, profile, skills } from "@/lib/data";
import ProjectCard from "@/components/ProjectCard";
import Tag from "@/components/Tag";
import Reveal from "@/components/Reveal";

export default function Home() {
  const posts = getAllPosts().slice(0, 4);
  const featuredProjects = projects.filter((p) => p.featured);

  return (
    <div className="max-w-4xl mx-auto px-6 py-16">

      {/* Hero */}
      <section className="mb-20 fade-up">
        <div className="flex items-center gap-2 mb-6">
          <span style={{ background: "var(--green)", boxShadow: "0 0 8px var(--green)", width: 8, height: 8, borderRadius: "50%", display: "inline-block" }} />
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "12px", letterSpacing: ".1em", textTransform: "uppercase", color: "var(--ink-faint)" }}>
            Available for work
          </span>
        </div>
        <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: "clamp(40px,8vw,64px)", lineHeight: 1.04, letterSpacing: "-.025em", color: "var(--ink)", margin: "0 0 12px" }}>
          {profile.name}
        </h1>
        <p style={{ fontFamily: "var(--font-mono)", fontSize: "13px", letterSpacing: ".12em", textTransform: "uppercase", color: "var(--coral)", marginBottom: "18px" }}>
          {profile.title}
        </p>
        <p style={{ fontFamily: "var(--font-body)", fontSize: "18px", lineHeight: 1.6, color: "var(--ink-mut)", maxWidth: "560px", marginBottom: "28px" }}>
          {profile.bio}
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <Link href="/projects" style={{
            background: "var(--coral)", color: "#fff", fontFamily: "var(--font-body)",
            fontWeight: 600, fontSize: "14px", padding: "10px 20px",
            borderRadius: "var(--radius-md)", textDecoration: "none",
            transition: "background var(--ease)",
          }} className="hover:bg-[var(--coral-press)] transition-colors">
            View work
          </Link>
          <Link href="/about" style={{
            border: "1.5px solid var(--line)", color: "var(--ink-mut)", fontFamily: "var(--font-body)",
            fontSize: "14px", padding: "10px 20px", borderRadius: "var(--radius-md)",
            transition: "border-color var(--ease)",
          }} className="hover:border-[rgba(22,21,14,.3)]">
            About me
          </Link>
          <a href={`mailto:${profile.email}`} style={{ fontFamily: "var(--font-mono)", fontSize: "13px", color: "var(--ink-faint)", textDecoration: "none" }}
            className="hover:text-[var(--ink-mut)] transition-colors">
            {profile.email}
          </a>
        </div>
      </section>

      {/* Skills */}
      <section className="mb-20 fade-up delay-1">
        <div style={{ background: "var(--paper-card)", border: "1px solid var(--line)", boxShadow: "var(--shadow-card)", borderRadius: "var(--radius-lg)", padding: "24px" }}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {skills.map((group) => (
              <div key={group.category}>
                <p style={{ fontFamily: "var(--font-mono)", fontSize: "11px", letterSpacing: ".14em", textTransform: "uppercase", color: "var(--ink-faint)", marginBottom: "10px" }}>
                  {group.category}
                </p>
                <div className="flex flex-col gap-1.5">
                  {group.items.map((item) => (
                    <span key={item} style={{ fontFamily: "var(--font-body)", fontSize: "14px", color: "var(--ink-mut)" }}>{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured projects */}
      {featuredProjects.length > 0 && (
        <section className="mb-20 fade-up delay-2">
          <div className="flex items-baseline justify-between mb-6">
            <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "22px", letterSpacing: "-.01em", color: "var(--ink)" }}>
              Featured projects
            </h2>
            <Link href="/projects" style={{ fontFamily: "var(--font-mono)", fontSize: "12px", letterSpacing: ".08em", color: "var(--ink-faint)", textDecoration: "none" }}
              className="hover:text-[var(--coral)] transition-colors">
              All →
            </Link>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {featuredProjects.map((p, i) => (
              <Reveal key={p.name} delay={i * 60}>
                <ProjectCard project={p} />
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* Recent posts */}
      {posts.length > 0 && (
        <section className="fade-up delay-3">
          <div className="flex items-baseline justify-between mb-6">
            <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "22px", letterSpacing: "-.01em", color: "var(--ink)" }}>
              Writing
            </h2>
            <Link href="/blog" style={{ fontFamily: "var(--font-mono)", fontSize: "12px", letterSpacing: ".08em", color: "var(--ink-faint)", textDecoration: "none" }}
              className="hover:text-[var(--coral)] transition-colors">
              All →
            </Link>
          </div>
          <div>
            {posts.map((post, i) => (
              <Reveal key={post.slug} delay={i * 50}>
                <Link href={`/blog/${post.slug}`} style={{ borderBottom: "1px solid var(--line-soft)", display: "flex", justifyContent: "space-between", alignItems: "baseline", padding: "14px 0", textDecoration: "none" }}
                  className="group">
                  <span style={{ fontFamily: "var(--font-body)", fontSize: "15px", color: "var(--ink-mut)" }}
                    className="group-hover:text-[var(--ink)] transition-colors">
                    {post.title}
                  </span>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "11px", color: "var(--ink-faint)", flexShrink: 0, marginLeft: "16px" }}>
                    {post.date}
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
