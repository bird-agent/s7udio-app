import type { SectionOf } from "./types";

export function TextSection({ section }: { section: SectionOf<"text"> }) {
  return (
    <section className="max-w-5xl mx-auto px-6 py-16 md:py-24">
      {section.title && (
        <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-white">
          {section.title}
        </h2>
      )}
      <div className={`${section.title ? "mt-8" : ""} max-w-3xl space-y-6 text-white/80 leading-relaxed text-lg`}>
        {section.paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
    </section>
  );
}
