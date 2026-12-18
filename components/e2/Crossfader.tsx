"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import FitText from "@/components/v2/FitText";
import { BASE, ctaE2 } from "./links";

/**
 * Der Hero ist ein DJ-Crossfader: links Kanal A (FREAKY, die Nacht),
 * rechts Kanal B (SOVU, der Tag). Wer den Fader schiebt, blendet zwischen
 * den beiden Formaten — genau das, was wir machen.
 */
export default function Crossfader() {
  const reduce = useReducedMotion();
  const [f, setF] = useState(0.5);

  // Kurzer "Anschieben"-Moment beim Laden
  useEffect(() => {
    if (reduce) return;
    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / 1800);
      const e = 1 - Math.pow(1 - p, 3);
      setF(0.12 + e * 0.38);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduce]);

  const split = (1 - f) * 100; // Prozent von links, bis wohin die Nacht reicht

  return (
    <section className="relative flex h-[100svh] min-h-[40rem] flex-col justify-end overflow-hidden bg-black text-white">
      {/* Kanal A — FREAKY */}
      <div className="absolute inset-0">
        {reduce ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img src="/images/v2/freaky/l7.jpg" alt="" className="h-full w-full object-cover" />
        ) : (
          <video className="h-full w-full object-cover" autoPlay muted loop playsInline preload="metadata" poster="/images/v2/freaky/l7.jpg">
            <source src="/videos/aftermovie.mp4" type="video/mp4" />
          </video>
        )}
        <div className="absolute inset-0 bg-black/35" />
      </div>
      {/* Kanal B — SOVU */}
      <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${split}%)` }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/v2/sovu/s1.jpg" alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-[#2B1206]/25" />
      </div>
      {/* Schnittlinie */}
      <div className="pointer-events-none absolute inset-y-0 w-px bg-white/70" style={{ left: `${split}%` }} />

      {/* Kanal-Labels */}
      <div className="pointer-events-none absolute inset-x-0 top-24 flex justify-between px-5 sm:top-28 sm:px-8 lg:px-12">
        <span className="tag-e2 rounded-full bg-black/50 px-3 py-1.5 backdrop-blur" style={{ opacity: 0.4 + (1 - f) * 0.6 }}>
          A · FREAKY · Nacht
        </span>
        <span className="tag-e2 rounded-full bg-black/50 px-3 py-1.5 backdrop-blur" style={{ opacity: 0.4 + f * 0.6 }}>
          B · SOVU · Tag
        </span>
      </div>

      <div className="wrap-e2 relative z-10 pb-6 sm:pb-8">
        <h1 className="font-poster font-black uppercase leading-[0.8] mix-blend-difference">
          <FitText fallback="14vw">NEXT GENERATION</FitText>
          <FitText fallback="14vw">PARTYING</FitText>
        </h1>

        <div className="mt-6 grid items-end gap-6 md:grid-cols-[1fr_auto_1fr]">
          <p className="max-w-sm text-sm leading-relaxed text-white/85 sm:text-base">
            Fertige Event-Konzepte mit eigenem Charakter und eigener Community. Schieb den Fader — von der
            Nacht in den Tag.
          </p>

          {/* Der Fader */}
          <div className="flex flex-col items-center gap-2 rounded-2xl bg-black/55 px-5 pb-3 pt-4 backdrop-blur-md">
            <div className="flex w-64 justify-between sm:w-80" aria-hidden>
              {Array.from({ length: 11 }).map((_, i) => (
                <span key={i} className={`w-px bg-white/50 ${i % 5 === 0 ? "h-3" : "h-1.5"}`} />
              ))}
            </div>
            <input
              type="range"
              min={0}
              max={1}
              step={0.001}
              value={f}
              onChange={(e) => setF(Number(e.target.value))}
              aria-label="Crossfader zwischen FREAKY (Nacht) und SOVU (Tag)"
              className="fader h-12 w-64 sm:w-80"
            />
            <div className="tag-e2 flex w-64 justify-between text-white/60 sm:w-80" aria-hidden>
              <span>A</span>
              <span>Crossfader</span>
              <span>B</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 md:justify-end">
            <a href={`${BASE}/clubs`} className="rounded-full bg-white px-6 py-3.5 text-sm font-bold text-tar hover:bg-pink hover:text-white">
              Für Clubs & Locations
            </a>
            <a href={ctaE2.href} className="rounded-full bg-pink px-6 py-3.5 text-sm font-bold text-white hover:bg-white hover:text-tar">
              {ctaE2.label}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
