"use client";

import { motion, useReducedMotion } from "framer-motion";
import FitText from "./FitText";
import { ArrowRight } from "@/components/Icons";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const reduce = useReducedMotion();
  const rise = (d: number) =>
    reduce
      ? {}
      : {
          initial: { y: "105%" },
          animate: { y: "0%" },
          transition: { duration: 0.9, delay: d, ease },
        };
  const fade = (d: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          transition: { duration: 0.8, delay: d, ease },
        };

  return (
    <section id="start" data-slot="Einlass" className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-night">
      {reduce ? (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img src="/images/aftermovie-poster.jpg" alt="" className="absolute inset-0 h-full w-full object-cover" />
      ) : (
        <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/images/aftermovie-poster.jpg"
        >
          <source src="/videos/aftermovie.mp4" type="video/mp4" />
        </video>
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-night/60 via-night/20 to-night" />
      <div className="absolute inset-0 bg-night/25 mix-blend-multiply" />

      <div className="wrap-v2 relative z-10 pb-10 pt-32 sm:pb-14">
        <motion.div {...fade(0.1)} className="mb-6 flex flex-wrap items-end justify-between gap-4 text-white/80 sm:mb-8">
          <p className="label-v2">Event-Agentur · Traun, Österreich</p>
          <p className="label-v2 hidden sm:block">Fertige Events mit eigener Community</p>
        </motion.div>

        <h1 className="font-wide font-black uppercase leading-[0.84] text-white">
          <span className="sr-only">Next Generation Partying</span>
          {/* Desktop: zwei Zeilen */}
          <span aria-hidden className="hidden sm:block">
            <span className="block overflow-hidden pb-[0.04em]">
              <motion.span className="block" {...rise(0.15)}>
                <FitText className="wd-50" fallback="12vw">NEXT GENERATION</FitText>
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-[0.04em]">
              <motion.span className="block text-accent" {...rise(0.27)}>
                <FitText className="wd-150" fallback="11vw">PARTYING</FitText>
              </motion.span>
            </span>
          </span>
          {/* Mobile: drei Zeilen */}
          <span aria-hidden className="block sm:hidden">
            {[
              ["NEXT", "wd-150", ""],
              ["GENERATION", "wd-50", ""],
              ["PARTYING", "wd-125", "text-accent"],
            ].map(([w, wd, c], i) => (
              <span key={w} className="block overflow-hidden pb-[0.04em]">
                <motion.span className={`block ${c}`} {...rise(0.15 + i * 0.1)}>
                  <FitText className={wd} fallback="20vw">{w}</FitText>
                </motion.span>
              </span>
            ))}
          </span>
        </h1>

        <motion.div {...fade(0.6)} className="mt-8 grid gap-8 sm:mt-10 md:grid-cols-[1fr_auto] md:items-end">
          <p className="max-w-md font-text text-base leading-relaxed text-white/85 sm:text-lg">
            Fertige Event-Konzepte mit eigenem Charakter und eigener Community. Wir bringen das
            Nachtleben dorthin, wo es noch knistert.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#konzepte"
              className="ticket group inline-flex items-center gap-3 bg-accent px-8 py-4 font-text font-semibold text-white transition-colors hover:bg-accent-bright"
            >
              Unsere Konzepte
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#kontakt"
              className="inline-flex items-center gap-2 border-b border-white/40 px-1 py-3 font-text font-semibold text-white transition-colors hover:border-white"
            >
              Event anfragen
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
