"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

type NavLink = { href: string; label: string };
type Logo = { src: string; alt: string };

// Links and logo come from content/site.json (passed in by app/layout.tsx).
export function NavPill({ links, logo }: { links: NavLink[]; logo: Logo }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close on route change
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Lock body scroll + close on Escape while menu is open
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/work"
      ? pathname === "/" || pathname.startsWith("/work")
      : pathname.startsWith(href);

  return (
    <>
      {/* ───── Desktop: floating pill (md+) ───── */}
      <header className="hidden md:block fixed top-4 left-1/2 -translate-x-1/2 w-max z-50">
        <nav
          aria-label="Primary"
          className="flex items-center gap-1 h-16 rounded-full bg-black/70 backdrop-blur-md pl-2 pr-2 overflow-hidden text-[#AAAAAA] font-medium leading-8"
          style={{
            fontSize: "1.25rem",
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
              src={logo.src}
              alt={logo.alt}
              className="h-full w-full object-contain"
            />
          </Link>

          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`px-5 h-12 inline-flex items-center rounded-full transition-colors ${
                isActive(l.href)
                  ? "bg-accent text-white"
                  : "text-[#AAAAAA] hover:text-white"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </header>

      {/* ───── Mobile: top bar ───── */}
      <header className="md:hidden fixed top-0 inset-x-0 z-50 bg-black/70 backdrop-blur-md">
        <div className="relative h-16 px-4 flex items-center justify-end">
          <Link
            href="/"
            aria-label="Home"
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={logo.src}
              alt={logo.alt}
              className="h-16 w-16 object-contain"
            />
          </Link>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen(true)}
            className="flex items-center gap-2 text-[#AAAAAA] hover:text-white transition-colors"
            style={{ fontSize: "0.90rem" }}
          >
            <span className="leading-none">Menu</span>
            <BurgerIcon />
          </button>
        </div>
      </header>

      {/* ───── Mobile: fullscreen menu overlay ───── */}
      {open && (
        <div
          id="mobile-nav"
          role="dialog"
          aria-modal="true"
          aria-label="Primary"
          className="md:hidden fixed inset-0 z-[60] bg-black/70 backdrop-blur-xl flex flex-col"
        >
          <div className="relative h-16 px-4 flex items-center justify-end shrink-0">
            <Link
              href="/"
              aria-label="Home"
              onClick={() => setOpen(false)}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={logo.src}
                alt={logo.alt}
                className="h-24 w-24 object-contain"
              />
            </Link>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2 text-[#AAAAAA] hover:text-white transition-colors"
              style={{ fontSize: "0.9rem" }}
            >
              <span className="leading-none">Close</span>
              <CloseIcon />
            </button>
          </div>

          <nav className="flex-1 flex flex-col items-center justify-center gap-6 pb-[10vh] text-3xl font-medium">
            {links.map((l) => {
              const active = isActive(l.href);
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={
                    active
                      ? "px-8 py-3 rounded-full bg-accent text-white"
                      : "text-white hover:text-[#AAAAAA] transition-colors"
                  }
                >
                  {l.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </>
  );
}

function BurgerIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}
