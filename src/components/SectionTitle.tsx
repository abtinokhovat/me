import { T } from "./ds";

export default function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 style={{
      fontFamily: T.fontDisplay, fontWeight: 600, fontSize: "18px",
      letterSpacing: "-.01em", color: T.ink, borderBottom: `1px solid ${T.line}`,
      paddingBottom: "10px", marginBottom: "24px",
    }}>
      {children}
    </h2>
  );
}
