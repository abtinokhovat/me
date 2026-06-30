"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef, useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
];

export default function Nav() {
  const pathname = usePathname();
  const activeIndex = links.findIndex((l) =>
    l.href === "/" ? pathname === "/" : pathname.startsWith(l.href)
  );
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const [indicator, setIndicator] = useState<{ left: number; width: number } | null>(null);

  useLayoutEffect(() => {
    const el = itemRefs.current[activeIndex];
    setIndicator(el ? { left: el.offsetLeft, width: el.offsetWidth } : null);
  }, [activeIndex]);

  return (
    <nav style={{
      borderBottom: "1px solid var(--line)",
      background: "rgba(241,239,230,0.88)",
      backdropFilter: "blur(12px)",
      WebkitBackdropFilter: "blur(12px)",
      viewTransitionName: "site-header",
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
        <div className="flex items-center gap-0.5" style={{ position: "relative" }}>
          {indicator && (
            <span aria-hidden style={{
              position: "absolute",
              top: 0,
              bottom: 0,
              left: indicator.left,
              width: indicator.width,
              background: "var(--paper-sunk)",
              borderRadius: "var(--radius-md)",
              transition: "left .25s var(--ease-move), width .25s var(--ease-move)",
              zIndex: 0,
            }} />
          )}
          {links.map((l, i) => {
            const active = i === activeIndex;
            return (
              <Link key={l.href} href={l.href}
                ref={(el) => { itemRefs.current[i] = el; }}
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "14px",
                  color: active ? "var(--ink)" : "var(--ink-faint)",
                  fontWeight: active ? 500 : 400,
                  position: "relative",
                  zIndex: 1,
                }} className="px-3 py-1.5 rounded-md transition-colors hover:text-[var(--ink-mut)]">
                {l.label}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
