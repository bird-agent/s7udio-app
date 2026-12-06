import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getCase, getCases, getSite } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getCases().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = getCase((await params).slug);
  return item ? { title: `${item.title} — ${getSite().name}`, description: item.tagline } : {};
}

export default async function CasePage({ params }: Props) {
  const { slug } = await params;
  const item = getCase(slug);
  if (!item) notFound();

  const cases = getCases();
  const idx = cases.findIndex((c) => c.slug === item.slug);
  const next = cases[(idx + 1) % cases.length];
  const { nextLabel } = getSite().caseDetail;

  return (
    <div className="pt-24">
      {/* Cover full-bleed */}
      <div className="relative w-full aspect-[16/9] md:aspect-[21/9]">
        <Image src={item.cover} alt={item.coverAlt ?? item.title} fill priority className="object-cover" />
      </div>

      {/* Texto */}
      <article className="max-w-3xl mx-auto px-6 py-20 md:py-28">
        <p className="text-muted text-sm md:text-base">{item.tagline}</p>
        <h1 className="mt-3 text-4xl md:text-6xl font-semibold tracking-tight">
          {item.title}
        </h1>

        <div className="mt-12 space-y-6 text-white/80 leading-relaxed text-lg">
          {item.body.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </article>

      {/* Próximo pilar */}
      <Link
        href={`/work/${next.slug}`}
        className="group block relative w-full aspect-[16/9] md:aspect-[21/9] overflow-hidden border-t border-line"
      >
        <Image
          src={next.cover}
          alt=""
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-[1.03] brightness-50 group-hover:brightness-[0.4]"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <p className="text-white/70 text-sm uppercase tracking-widest">
            {nextLabel}
          </p>
          <h3 className="mt-4 text-4xl md:text-6xl font-semibold tracking-tight">
            {next.title}
          </h3>
        </div>
      </Link>
    </div>
  );
}
