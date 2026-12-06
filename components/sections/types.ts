import type { Section } from "@/lib/content/schemas";

export type SectionOf<T extends Section["type"]> = Extract<Section, { type: T }>;
