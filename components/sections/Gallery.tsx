import Image from "next/image";
import type { SectionOf } from "./types";

export function Gallery({ section }: { section: SectionOf<"gallery"> }) {
  const cols = section.columns === 3 ? "md:grid-cols-3" : "md:grid-cols-2";
  return (
    <section className="px-2 md:px-3 py-8 md:py-12">
      {section.title && (
        <h2 className="max-w-5xl mx-auto px-4 md:px-3 mb-8 text-3xl md:text-4xl font-semibold tracking-tight text-white">
          {section.title}
        </h2>
      )}
      <div className={`grid grid-cols-1 ${cols} gap-2 md:gap-3`}>
        {section.images.map((img) => (
          <div key={img.src} className="relative aspect-[4/3] md:aspect-[3/2] w-full overflow-hidden bg-surface">
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes={section.columns === 3 ? "(min-width: 768px) 33vw, 100vw" : "(min-width: 768px) 50vw, 100vw"}
              className="object-cover"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
