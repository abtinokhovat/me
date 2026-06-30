import Link from "next/link";
import { getAllPosts } from "@/lib/posts";
import Tag from "@/components/Tag";
import Reveal from "@/components/Reveal";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Blog" };

// Static entries for pages that aren't MDX (dedicated interactive pages)
const STATIC_POSTS = [
  {
    slug: "reservation-engine",
    title: "Selling the Last Ticket Without Selling It Twice",
    date: "2024-11-15",
    description: "The machinery that hands out exactly the right number of items — no more, no fewer — built on a Redis sorted set and atomic scripts.",
    tags: ["Go", "Redis", "Concurrency", "System Design"],
    readTime: "10 min read",
    interactive: true,
  },
];

export default function BlogIndex() {
  const mdxPosts = getAllPosts();

  // Merge: static posts first (deduplicated against MDX)
  const mdxSlugs = new Set(mdxPosts.map(p => p.slug));
  const merged = [
    ...STATIC_POSTS.filter(p => !mdxSlugs.has(p.slug)),
    ...mdxPosts,
  ].sort((a, b) => (a.date < b.date ? 1 : -1));

  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <div className="mb-12 fade-up">
        <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 700,
          fontSize: "clamp(36px,7vw,52px)", letterSpacing: "-.025em", color: "var(--ink)", margin: "0 0 12px" }}>
          Writing
        </h1>
        <p style={{ fontFamily: "var(--font-body)", fontSize: "18px", color: "var(--ink-mut)" }}>
          Technical deep-dives, system design, and engineering notes.
        </p>
      </div>

      {merged.length === 0 ? (
        <p style={{ fontFamily: "var(--font-mono)", fontSize: "13px", color: "var(--ink-faint)" }}>No posts yet.</p>
      ) : (
        <div>
          {merged.map((post, i) => (
            <Reveal key={post.slug} delay={Math.min(i, 6) * 50}>
              <Link href={`/blog/${post.slug}`}
                style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between",
                  padding: "20px 0", borderBottom: "1px solid var(--line-soft)", textDecoration: "none" }}
                className="group">
                <div style={{ flex: 1, minWidth: 0, marginRight: "32px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
                    <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "16px",
                      letterSpacing: "-.01em", color: "var(--ink)", margin: 0 }}
                      className="group-hover:text-[var(--coral)] transition-colors">
                      {post.title}
                    </h2>
                    {"interactive" in post && post.interactive && (
                      <span style={{ fontFamily: "var(--font-mono)", fontSize: "10px", letterSpacing: ".08em",
                        textTransform: "uppercase", color: "var(--violet)", background: "var(--violet-tint)",
                        border: "1px solid rgba(91,87,224,.2)", borderRadius: "var(--radius-xs)", padding: "2px 6px" }}>
                        interactive
                      </span>
                    )}
                  </div>
                  <p style={{ fontFamily: "var(--font-body)", fontSize: "14px", color: "var(--ink-mut)",
                    lineHeight: 1.5, margin: "0 0 10px", overflow: "hidden", display: "-webkit-box",
                    WebkitLineClamp: 2, WebkitBoxOrient: "vertical" as const }}>
                    {post.description}
                  </p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                    {post.tags.map(t => <Tag key={t}>{t}</Tag>)}
                  </div>
                </div>
                <div style={{ flexShrink: 0, textAlign: "right" }}>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "12px", color: "var(--ink-faint)", display: "block" }}>
                    {post.date}
                  </span>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "11px", color: "var(--ink-faint)" }}>
                    {post.readTime}
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}
