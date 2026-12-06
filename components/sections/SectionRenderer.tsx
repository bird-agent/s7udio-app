import type { Section } from "@/lib/content/schemas";
import { Hero } from "./Hero";
import { TextSection } from "./TextSection";
import { ImageSection } from "./ImageSection";
import { Gallery } from "./Gallery";
import { CtaSection } from "./CtaSection";
import { CaseGridSection } from "./CaseGridSection";

/**
 * Maps a section from content/pages/*.json to its component.
 * Adding a section type = schema in lib/content/schemas.ts + component here.
 */
export function SectionRenderer({ sections }: { sections: Section[] }) {
  return (
    <>
      {sections.map((section, i) => {
        switch (section.type) {
          case "hero":
            return <Hero key={i} section={section} />;
          case "text":
            return <TextSection key={i} section={section} />;
          case "image":
            return <ImageSection key={i} section={section} />;
          case "gallery":
            return <Gallery key={i} section={section} />;
          case "cta":
            return <CtaSection key={i} section={section} />;
          case "case-grid":
            return <CaseGridSection key={i} section={section} />;
          default: {
            const exhaustive: never = section;
            return exhaustive;
          }
        }
      })}
    </>
  );
}
