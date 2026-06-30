import { getPost, getAllPosts } from "@/lib/posts";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import Link from "next/link";
import Tag from "@/components/Tag";
import type { Metadata } from "next";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import Reveal from "@/components/Reveal";

export async function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return { title: post.title, description: post.description };
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <div className="max-w-4xl mx-auto px-6 py-16">
      <Link href="/blog"
        style={{ fontFamily: "var(--font-mono)", fontSize: "12px", letterSpacing: ".08em",
          color: "var(--ink-faint)", textDecoration: "none", display: "inline-block", marginBottom: "40px" }}
        className="hover:text-[var(--coral)] transition-colors">
        ← Blog
      </Link>

      <header style={{ marginBottom: "40px" }} className="fade-up">
        <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 700,
          fontSize: "clamp(32px,6vw,48px)", lineHeight: 1.1, letterSpacing: "-.025em",
          color: "var(--ink)", margin: "0 0 16px" }}>
          {post.title}
        </h1>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "12px", color: "var(--ink-faint)" }}>{post.date}</span>
          <span style={{ color: "var(--line)" }}>·</span>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "12px", color: "var(--ink-faint)" }}>{post.readTime}</span>
        </div>
        {post.tags.length > 0 && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
            {post.tags.map(t => <Tag key={t}>{t}</Tag>)}
          </div>
        )}
        {post.description && (
          <p style={{ fontFamily: "var(--font-body)", fontSize: "18px", lineHeight: 1.6,
            color: "var(--ink-mut)", borderLeft: "3px solid var(--coral)", background: "var(--coral-tint)",
            padding: "14px 18px", borderRadius: "0 var(--radius-sm) var(--radius-sm) 0", margin: "24px 0 0" }}>
            {post.description}
          </p>
        )}
      </header>

      <hr style={{ border: "none", borderTop: "1px solid var(--line)", marginBottom: "40px" }} />

      <Reveal>
        <article className="prose">
          <MDXRemote source={post.content} options={{ mdxOptions: { remarkPlugins: [remarkGfm], rehypePlugins: [rehypeSlug] } }} />
        </article>
      </Reveal>
    </div>
  );
}
