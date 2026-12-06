import Image from "next/image";
import { SmartLink } from "./SmartLink";
import type { SectionOf } from "./types";

export function Hero({ section }: { section: SectionOf<"hero"> }) {
  return (
    <section className="pt-12 md:pt-16">
      <div className="max-w-5xl mx-auto px-6 text-center md:text-left">
        {section.eyebrow && (
          <p className="text-muted text-sm md:text-base">{section.eyebrow}</p>
        )}
        <h1 className="mt-3 text-4xl md:text-6xl font-semibold tracking-tight text-white leading-[1.05]">
          {section.title}
        </h1>
        {section.text && (
          <p className="mt-6 text-base md:text-lg text-[#AAAAAA] max-w-2xl mx-auto md:mx-0 leading-relaxed">
            {section.text}
          </p>
        )}
        {section.cta && (
          <SmartLink
            href={section.cta.href}
            className="mt-10 inline-flex items-center justify-center rounded-full bg-accent px-8 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white hover:bg-white hover:text-bg transition-colors"
          >
            {section.cta.label}
          </SmartLink>
        )}
      </div>
      {section.image && (
        <div className="relative mt-16 md:mt-20 w-full aspect-[16/9] md:aspect-[21/9]">
          <Image
            src={section.image}
            alt={section.imageAlt ?? ""}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
      )}
    </section>
  );
}
