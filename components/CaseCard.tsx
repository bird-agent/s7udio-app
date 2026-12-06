"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useRef } from "react";
import type { Case } from "@/lib/content/schemas";

export function CaseCard({ item, priority = false }: { item: Case; priority?: boolean }) {
  const [touched, setTouched] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // No mobile, tap mostra overlay por 2.2s antes de seguir o link
  function handleTouchStart() {
    setTouched(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setTouched(false), 2200);
  }

  return (
    <Link
      href={`/work/${item.slug}`}
      onTouchStart={handleTouchStart}
      className={`group relative block overflow-hidden bg-surface ${touched ? "is-touched" : ""}`}
      aria-label={item.title}
    >
      <div className="relative aspect-[4/3] md:aspect-[3/2] w-full">
        <Image
          src={item.cover}
          alt={item.coverAlt ?? ""}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="card-img object-cover"
          priority={priority}
        />

        {/* Gradiente sutil só atrás do texto */}
        <div className="card-overlay absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent pointer-events-none" />

        <div className="card-overlay absolute left-6 right-6 bottom-6 md:left-8 md:bottom-8">
          <p className="text-white/85 text-sm md:text-[0.95rem] leading-snug max-w-[34ch]">
            {item.tagline}
          </p>
          <h3 className="mt-1.5 text-white font-semibold text-xl md:text-2xl tracking-tight">
            {item.title}
          </h3>
        </div>
      </div>
    </Link>
  );
}
