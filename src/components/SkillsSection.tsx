import { T, Tag } from "./ds";
import type { SkillGroup } from "@/lib/data";
import SectionTitle from "./SectionTitle";

export default function SkillsSection({ skills }: { skills: SkillGroup[] }) {
  return (
    <section>
      <SectionTitle>Skills</SectionTitle>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {skills.map((group) => (
          <div key={group.category}>
            <p style={{
              fontFamily: T.fontMono, fontSize: "11px", letterSpacing: ".14em",
              textTransform: "uppercase", color: T.inkFaint, marginBottom: "12px",
            }}>
              {group.category}
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
              {group.items.map((item) => <Tag key={item}>{item}</Tag>)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
