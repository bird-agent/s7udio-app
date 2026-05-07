import Link from "next/link";
import { agency } from "@/data/agency";

export function Footer() {
  const year = new Date().getFullYear();
  // "Studio Norte" -> "studionorte" para a watermark gigante
  const watermark = agency.name;

  return (
    <footer
      className="mt-32 md:mt-48 border-t border-line text-[#AAAAAA] font-medium leading-8"
      style={{
        // "subtle-background-break" da makemore — radial gradient discreto no topo
        backgroundImage:
          "radial-gradient(closest-side at 50% -400px, rgb(38, 38, 41), transparent)",
        backgroundRepeat: "no-repeat",
        fontSize: "1.25rem", // ~20px base, próximo dos 23px do site original
      }}
    >
      {/* CTA central (à la makemore.co) */}
      <section className="px-6 py-28 md:py-40 text-center">
        <h2 className="text-4xl md:text-6xl font-medium tracking-tight text-white leading-[1.05]">
          Build a SaaS in your market.
        </h2>
        <p className="mt-6 md:mt-8 text-base md:text-lg text-[#AAAAAA] max-w-xl mx-auto leading-relaxed">
          You bring the niche and the channel. We bring product, design and
          technology. Recurring revenue, split and built together.
        </p>
        <Link
          href="/contact"
          className="mt-10 md:mt-12 inline-flex items-center justify-center rounded-full bg-accent px-8 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white hover:bg-white hover:text-bg transition-colors"
        >
          Start a conversation
        </Link>
      </section>

      {/* Divisor entre CTA e colunas */}
      <div className="border-t border-line" />

      {/* Stack centralizada (à la makemore.co) */}
      <div className="mx-auto px-6 pt-16 md:pt-24 pb-8 text-center text-sm">
        {/* Marca */}
        <div className="space-y-1">
          <p>
            {agency.name}
            <sup className="text-[0.7em] ml-0.2 align-super">®</sup>
          </p>
        </div>

        {/* Contato */}
        <div className="mt-8 space-y-1">
          <p>
            <a
              href={agency.phone.href}
              className="hover:text-accent transition-colors"
            >
              {agency.phone.display}
            </a>
          </p>
          <p>
            <a
              href={`mailto:${agency.email}`}
              className="hover:text-accent transition-colors"
            >
              {agency.email}
            </a>
          </p>
        </div>

        {/* Atalho */}
        <div className="mt-8 space-y-1">
          <p>
            <a
              href={`mailto:${agency.email}`}
              className="hover:text-accent transition-colors"
            >
              Pitch a partnership
            </a>
          </p>
        </div>

        {/* Navegação */}
        <nav aria-label="Footer" className="mt-10">
          <ul className="space-y-2">
            <li>
              <Link
                href="/work"
                className="hover:text-accent transition-colors"
              >
                Our work
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className="hover:text-accent transition-colors"
              >
                Contact
              </Link>
            </li>
            <li>
              <a
                href={agency.bookingUrl}
                target="_blank"
                rel="noreferrer"
                className="hover:text-accent transition-colors"
              >
                Book
              </a>
            </li>
          </ul>
        </nav>

        {/* Copyright */}
        <p className="mt-12 opacity-80">
          {year} © {agency.name}
          <sup className="text-[0.7em] ml-0.5 align-super">®</sup>
        </p>
      </div>

      {/* Watermark gigante — preenche de ponta a ponta via SVG textLength */}
      <div className="overflow-hidden">
        <svg
          aria-hidden
          viewBox="0 0 100 30"
          preserveAspectRatio="xMidYMid meet"
          className="block w-full select-none -mb-[0.04em]"
        >
          <text
            x="50"
            y="30"
            textAnchor="middle"
            textLength="100"
            lengthAdjust="spacingAndGlyphs"
            style={{
              fontFamily: "inherit",
              fontWeight: 600,
              fontSize: "30px",
              letterSpacing: "-0.04em",
              fill: "rgb(255 255 255 / 0.06)",
            }}
          >
            {watermark}
          </text>
        </svg>
      </div>
    </footer>
  );
}
