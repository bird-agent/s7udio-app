import Image from "next/image";
import type { SectionOf } from "./types";

const aspects = {
  "16/9": "aspect-[16/9]",
  "21/9": "aspect-[21/9]",
  "4/3": "aspect-[4/3]",
  "3/2": "aspect-[3/2]",
  "1/1": "aspect-square",
} as const;

export function ImageSection({ section }: { section: SectionOf<"image"> }) {
  return (
    <figure className="px-2 md:px-3 py-8 md:py-12">
      <div className={`relative w-full overflow-hidden bg-surface ${aspects[section.aspect]}`}>
        <Image src={section.src} alt={section.alt} fill sizes="100vw" className="object-cover" />
      </div>
      {section.caption && (
        <figcaption className="mt-3 text-center text-sm text-muted">{section.caption}</figcaption>
      )}
    </figure>
  );
}
