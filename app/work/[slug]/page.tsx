import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { cases } from "@/data/cases";

export function generateStaticParams() {
  return cases.map((c) => ({ slug: c.slug }));
}

export default function CasePage({ params }: { params: { slug: string } }) {
  const item = cases.find((c) => c.slug === params.slug);
  if (!item) notFound();

  const idx = cases.findIndex((c) => c.slug === item.slug);
  const next = cases[(idx + 1) % cases.length];

  return (
    <div className="pt-24">
      {/* Cover full-bleed */}
      <div className="relative w-full aspect-[16/9] md:aspect-[21/9]">
        <Image src={item.cover} alt={item.client} fill priority className="object-cover" />
      </div>

      {/* Texto */}
      <article className="max-w-3xl mx-auto px-6 py-20 md:py-28">
        <p className="text-muted text-sm md:text-base">{item.tagline}</p>
        <h1 className="mt-3 text-4xl md:text-6xl font-semibold tracking-tight">
          {item.client}
        </h1>

        <div className="mt-12 space-y-6 text-white/80 leading-relaxed text-lg">
          <p>
            Trabalhamos com {item.client} para repensar a presença digital
            da marca, do posicionamento ao produto final. O resultado traduz
            uma trajetória rica em uma identidade contemporânea.
          </p>
          <p>
            O projeto envolveu pesquisa, sistema visual, design de interface
            e desenvolvimento — entregue em ciclos curtos junto com a equipe
            interna do cliente.
          </p>
        </div>
      </article>

      {/* Próximo projeto */}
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
            Próximo projeto
          </p>
          <h3 className="mt-4 text-4xl md:text-6xl font-semibold tracking-tight">
            {next.client}
          </h3>
        </div>
      </Link>
    </div>
  );
}
