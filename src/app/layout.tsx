import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";
import PageTransition from "@/components/PageTransition";

export const metadata: Metadata = {
  title: { default: "Abtin Okhovat", template: "%s · Abtin Okhovat" },
  description: "Software engineer. Building reliable systems.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Nav />
        <main>
          <PageTransition>{children}</PageTransition>
        </main>
        <footer style={{ borderTop: "1px solid var(--line)", color: "var(--ink-faint)" }}
          className="mt-24 py-8 text-center">
          <div className="max-w-4xl mx-auto px-6"
            style={{ fontFamily: "var(--font-mono)", fontSize: "11px", letterSpacing: ".1em", textTransform: "uppercase" }}>
            Abtin Okhovat · {new Date().getFullYear()}
          </div>
        </footer>
      </body>
    </html>
  );
}
