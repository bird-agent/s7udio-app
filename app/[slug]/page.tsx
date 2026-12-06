import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SectionRenderer } from "@/components/sections/SectionRenderer";
import { getPage, getPages, getSite } from "@/lib/content";

// Pages built from content/pages/<slug>.json. Static routes (/work, /contact)
// take precedence; those names are reserved in lib/content/schemas.ts.

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getPages().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = getPage((await params).slug);
  return page ? { title: `${page.title} — ${getSite().name}`, description: page.description } : {};
}

export default async function ContentPage({ params }: Props) {
  const page = getPage((await params).slug);
  if (!page) notFound();
  return (
    <div className="pt-16 md:pt-24">
      <SectionRenderer sections={page.sections} />
    </div>
  );
}
