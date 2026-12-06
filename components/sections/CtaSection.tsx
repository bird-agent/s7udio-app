import { SmartLink } from "./SmartLink";
import type { SectionOf } from "./types";

export function CtaSection({ section }: { section: SectionOf<"cta"> }) {
  return (
    <section className="px-6 py-24 md:py-32 text-center">
      <h2 className="text-4xl md:text-6xl font-medium tracking-tight text-white leading-[1.05]">
        {section.title}
      </h2>
      {section.text && (
        <p className="mt-6 md:mt-8 text-base md:text-lg text-[#AAAAAA] max-w-xl mx-auto leading-relaxed">
          {section.text}
        </p>
      )}
      <SmartLink
        href={section.button.href}
        className="mt-10 md:mt-12 inline-flex items-center justify-center rounded-full bg-accent px-8 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-white hover:bg-white hover:text-bg transition-colors"
      >
        {section.button.label}
      </SmartLink>
    </section>
  );
}
