"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/work", label: "Method" },
  { href: "/contact", label: "Partnership" },
];

export function NavPill() {
  const pathname = usePathname();

  return (
    <header className="fixed top-4 left-1/2 -translate-x-1/2 z-50">
      <nav
        aria-label="Primary"
        className="flex items-center gap-1 h-16 rounded-full bg-black/70 backdrop-blur-md pl-2 pr-2 overflow-hidden text-[#AAAAAA] font-medium leading-8"
        style={{
          // Tokens extraídos do CSSViewer da Makemore (.navbar)
          fontSize: "1.25rem", // ~20px (próximo dos 23px do site original)
          // bevel sutil: borda branca no topo + borda preta na base
          borderTop: "1px solid rgba(255,255,255,0.10)",
          borderBottom: "1px solid rgba(0,0,0,0.50)",
          boxShadow: "0 0 4px rgba(0, 0, 0, 0.333)",
        }}
      >
        <Link
          href="/"
          aria-label="Home"
          className="flex items-center justify-center w-12 h-12 rounded-full overflow-hidden hover:opacity-80 transition-opacity"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logos/svg-s7.svg"
            alt="S7udio Seven"
            className="h-9 w-9 object-contain"
          />
        </Link>

        {links.map((l) => {
          const active =
            l.href === "/work"
              ? pathname === "/" || pathname.startsWith("/work")
              : pathname.startsWith(l.href);

          return (
            <Link
              key={l.href}
              href={l.href}
              className={`px-5 h-12 inline-flex items-center rounded-full transition-colors ${
                active
                  ? "bg-accent text-white"
                  : "text-[#AAAAAA] hover:text-white"
              }`}
            >
              {l.label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
