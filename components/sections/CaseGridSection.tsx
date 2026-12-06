import { CaseCard } from "@/components/CaseCard";
import { getCases } from "@/lib/content";
import type { SectionOf } from "./types";

export function CaseGridSection({ section }: { section: SectionOf<"case-grid"> }) {
  const cases = getCases().slice(0, section.limit);
  return (
    <section className="px-2 md:px-3 py-8 md:py-12">
      {section.title && (
        <h2 className="max-w-5xl mx-auto px-4 md:px-3 mb-8 text-3xl md:text-4xl font-semibold tracking-tight text-white">
          {section.title}
        </h2>
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-3">
        {cases.map((c) => (
          <CaseCard key={c.slug} item={c} />
        ))}
      </div>
    </section>
  );
}
