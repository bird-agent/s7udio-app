import Link from "next/link";
import { LogoM } from "./LogoM";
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
        <h2 className="text-4xl md:text-6xl font-medium tracking-tight text-[#AAAAAA] leading-[1.1]">
          Tomamos um <span className="inline-block">☕</span> agora?
        </h2>
        <p className="mt-6 md:mt-8 text-base md:text-lg text-[#AAAAAA]/80 max-w-md mx-auto">
          Vamos tomar um café e conversar sobre o seu próximo projeto
        </p>
        <Link
          href="/contact"
          className="mt-10 md:mt-12 inline-flex items-center justify-center rounded-full bg-accent px-8 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white hover:bg-white hover:text-bg transition-colors"
        >
          Contate-nos
        </Link>
      </section>

      {/* Divisor entre CTA e colunas */}
      <div className="border-t border-line" />

      {/* Grid de colunas: marca | nav | (vazio) | copyright */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 pt-16 md:pt-24 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-8 text-base">
          {/* Col 1 — Marca + endereço + contato + atalhos */}
          <div className="space-y-1">
            <p>
              {agency.name}
              <sup className="text-[0.6em] ml-0.5 align-super">®</sup>
            </p>
            <p>{agency.address.line1}</p>
            <p>{agency.address.line2}</p>
            <p>{agency.address.country}</p>

            <p className="pt-5">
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

            <div className="pt-5 flex flex-col gap-1">
              <a
                href={agency.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="w-fit hover:text-accent transition-colors"
              >
                Veja no mapa
              </a>
              <a
                href={`mailto:${agency.email}`}
                className="w-fit hover:text-accent transition-colors"
              >
                Mande uma mensagem ✍🏻
              </a>
            </div>
          </div>

          {/* Col 2 — Navegação */}
          <nav aria-label="Rodapé">
            <ul className="space-y-2">
              <li>
                <Link
                  href="/work"
                  className="hover:text-accent transition-colors"
                >
                  Projetos
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-accent transition-colors"
                >
                  Contato
                </Link>
              </li>
              <li>
                <a
                  href={agency.bookingUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-accent transition-colors"
                >
                  Agendar
                </a>
              </li>
            </ul>
          </nav>

          {/* Col 3 — espaço propositalmente vazio (igual ao gap visual da Makemore) */}
          <div aria-hidden className="hidden md:block" />

          {/* Col 4 — Copyright (à direita no desktop) */}
          <div className="md:text-right space-y-1 opacity-80">
            <p>
              {year} © {agency.name}
              <sup className="text-[0.7em] ml-0.5 align-super">®</sup>
            </p>
          </div>
        </div>
      </div>

      {/* Watermark gigante — sangra nas laterais como na makemore.co */}
      <div className="overflow-hidden">
        <p
          aria-hidden
          className="select-none whitespace-nowrap font-semibold tracking-tight leading-none text-white/[0.06] -mb-[0.18em] px-4"
          style={{ fontSize: "clamp(120px, 28vw, 520px)" }}
        >
          {watermark}
        </p>
      </div>
    </footer>
  );
}
