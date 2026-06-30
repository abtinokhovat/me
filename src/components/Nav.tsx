"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
];

export default function Nav() {
  const pathname = usePathname();
  return (
    <nav style={{
      borderBottom: "1px solid var(--line)",
      background: "rgba(241,239,230,0.88)",
      backdropFilter: "blur(12px)",
      WebkitBackdropFilter: "blur(12px)",
    }} className="sticky top-0 z-50">
      <div className="max-w-4xl mx-auto px-6 h-14 flex items-center justify-between">
        <Link href="/" style={{
          fontFamily: "var(--font-display)",
          fontWeight: 700,
          color: "var(--ink)",
          letterSpacing: "-.02em",
          fontSize: "15px",
        }} className="hover:opacity-70 transition-opacity">
          AO
        </Link>
        <div className="flex items-center gap-0.5">
          {links.map((l) => {
            const active = l.href === "/" ? pathname === "/" : pathname.startsWith(l.href);
            return (
              <Link key={l.href} href={l.href} style={{
                fontFamily: "var(--font-body)",
                fontSize: "14px",
                color: active ? "var(--ink)" : "var(--ink-faint)",
                background: active ? "var(--paper-sunk)" : "transparent",
                fontWeight: active ? 500 : 400,
              }} className="px-3 py-1.5 rounded-md transition-all hover:text-[var(--ink-mut)]">
                {l.label}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
