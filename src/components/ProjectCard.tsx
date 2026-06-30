import Link from "next/link";
import { Card, Tag, Badge, T } from "./ds";

interface Project {
  name: string;
  description: string;
  tags: string[];
  link: string;
  github?: string;
  year: string;
  featured?: boolean;
}

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={project.link} style={{ textDecoration: "none", display: "block" }} className="group">
      <Card interactive style={{ padding: "24px" }}>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "12px" }}>
          <div>
            <div style={{ marginBottom: "4px" }}>
              <Badge tone="neutral" style={{ fontSize: 10 }}>{project.year}</Badge>
            </div>
            <h3 style={{ fontFamily: T.fontDisplay, fontWeight: 600, fontSize: "16px",
              letterSpacing: "-.01em", color: T.ink, margin: 0 }}>
              {project.name}
            </h3>
          </div>
          <span style={{ color: T.inkFaint, fontSize: "18px", marginTop: "2px", display: "inline-block" }}
            className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
        </div>
        <p style={{ fontFamily: T.fontBody, color: T.inkMut, fontSize: "14px",
          lineHeight: 1.6, margin: "0 0 16px" }}>
          {project.description}
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
          {project.tags.map(t => <Tag key={t} tone="neutral">{t}</Tag>)}
        </div>
      </Card>
    </Link>
  );
}
