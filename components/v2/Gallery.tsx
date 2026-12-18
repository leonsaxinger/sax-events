"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { gallery } from "@/data/site";
import { ArrowRight } from "@/components/Icons";

/**
 * Galerie als Kontaktbogen zum Durchwischen: ein horizontaler Streifen,
 * Bilder in wechselnder Höhe. Klick öffnet die Lightbox (Pfeile, Esc).
 */
const heights = ["h-[62vh]", "h-[44vh]", "h-[54vh]", "h-[48vh]"];

export default function Gallery() {
  const strip = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<number | null>(null);

  const scrollBy = (dir: 1 | -1) =>
    strip.current?.scrollBy({ left: dir * strip.current.clientWidth * 0.7, behavior: "smooth" });

  const step = useCallback(
    (dir: 1 | -1) => setOpen((o) => (o === null ? o : (o + dir + gallery.length) % gallery.length)),
    []
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, step]);

  return (
    <section id="galerie" data-slot="Peak" className="relative bg-night py-28 sm:py-40">
      {/* Laufband */}
      <div className="overflow-hidden border-y border-white/10 py-4" aria-hidden>
        <div className="flex w-max animate-marquee-slow whitespace-nowrap motion-reduce:animate-none">
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} className="flex items-center gap-8 pr-8 font-wide text-4xl font-black uppercase text-white sm:text-6xl">
              <span className="wd-50">Echte Momente</span>
              <span className="text-accent">✕</span>
              <span className="wd-150 text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.7)]">Keine Inszenierung</span>
              <span className="text-accent">✕</span>
            </span>
          ))}
        </div>
      </div>

      <div className="wrap-v2 mt-12 flex items-end justify-between gap-6">
        <div>
          <h2 className="label-v2 text-accent">Galerie</h2>
          <p className="mt-3 max-w-sm font-text text-white/70">
            Ein Blick auf das, was bei unseren Events wirklich passiert.
          </p>
        </div>
        <div className="hidden gap-2 sm:flex">
          <button type="button" onClick={() => scrollBy(-1)} aria-label="Zurück" className="flex h-12 w-12 items-center justify-center border border-white/20 text-white transition-colors hover:border-white">
            <ArrowRight className="h-4 w-4 rotate-180" />
          </button>
          <button type="button" onClick={() => scrollBy(1)} aria-label="Weiter" className="flex h-12 w-12 items-center justify-center border border-white/20 text-white transition-colors hover:border-white">
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div
        ref={strip}
        className="scrollbar-none mt-8 flex snap-x snap-mandatory items-center gap-3 overflow-x-auto px-5 sm:gap-4 sm:px-8 lg:pl-20"
      >
        {gallery.map((img, i) => (
          <button
            key={img.src}
            type="button"
            onClick={() => setOpen(i)}
            aria-label={`Foto vergrößern: ${img.alt}`}
            className={`group relative shrink-0 snap-start overflow-hidden rounded-[1.25rem] ${heights[i % heights.length]} min-h-[16rem] aspect-[2/3]`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={img.src}
              alt={img.alt}
              loading="lazy"
              className="h-full w-full object-cover grayscale-[35%] transition duration-500 group-hover:scale-[1.04] group-hover:grayscale-0"
            />
          </button>
        ))}
        <div className="w-8 shrink-0" />
      </div>

      {open !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Foto"
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/95 p-4"
          onClick={() => setOpen(null)}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={gallery[open].src}
            alt={gallery[open].alt}
            className="max-h-[88vh] max-w-full rounded-2xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          <div className="absolute inset-x-0 bottom-5 flex items-center justify-center gap-6 text-white" onClick={(e) => e.stopPropagation()}>
            <button type="button" onClick={() => step(-1)} aria-label="Vorheriges Foto" className="flex h-12 w-12 items-center justify-center border border-white/25">
              <ArrowRight className="h-4 w-4 rotate-180" />
            </button>
            <span className="font-mono text-xs tabular-nums text-white/70">
              {open + 1} / {gallery.length}
            </span>
            <button type="button" onClick={() => step(1)} aria-label="Nächstes Foto" className="flex h-12 w-12 items-center justify-center border border-white/25">
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
          <button
            type="button"
            onClick={() => setOpen(null)}
            className="absolute right-5 top-5 font-mono text-xs uppercase tracking-[0.12em] text-white"
            autoFocus
          >
            Schließen
          </button>
        </div>
      )}
    </section>
  );
}
