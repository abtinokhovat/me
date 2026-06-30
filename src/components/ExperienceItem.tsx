import { T, Tag } from "./ds";
import type { Job } from "@/lib/data";

export default function ExperienceItem({ job }: { job: Job }) {
  return (
    <div>
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "4px" }}>
        <div>
          <h3 style={{
            fontFamily: T.fontDisplay, fontWeight: 600, fontSize: "16px",
            color: T.ink, letterSpacing: "-.01em", margin: "0 0 2px",
          }}>
            {job.role}
          </h3>
          <p style={{ fontFamily: T.fontBody, fontSize: "14px", color: T.coral, margin: 0 }}>
            {job.company}
          </p>
        </div>
        <span style={{ fontFamily: T.fontMono, fontSize: "12px", color: T.inkFaint, flexShrink: 0, marginTop: "2px" }}>
          {job.period}
        </span>
      </div>
      <p style={{
        fontFamily: T.fontBody, fontSize: "15px", lineHeight: 1.6,
        color: T.inkMut, margin: "10px 0 12px",
      }}>
        {job.description}
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
        {job.tags.map((t) => <Tag key={t}>{t}</Tag>)}
      </div>
    </div>
  );
}
