"use client";

import { useReducedMotion } from "framer-motion";
import { jars, jarsIntro } from "@/data/site";
import Reveal from "@/components/Reveal";
import { ArrowRight } from "@/components/Icons";

/**
 * Zwei Formate, zwei Welten. FREAKY: Nacht, Orange, Hochkant-Video wie eine
 * Story. SOVU: helles Creme, warmes Licht, echtes Foto vom Event.
 */
export default function Formats() {
  const reduce = useReducedMotion();
  const freaky = jars.find((j) => j.name === "FREAKY")!;
  const sv = jars.find((j) => j.name === "SOVU")!;

  return (
    <section id="konzepte" data-slot="Formate" className="relative bg-night py-24 sm:py-36">
      <div className="wrap-v2">
        <Reveal className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="label-v2 text-accent">{jarsIntro.eyebrow}</p>
            <h2 className="mt-5 font-wide text-6xl font-black leading-[0.88] text-white wd-50 sm:text-8xl lg:text-[9rem]">
              {jarsIntro.heading}
            </h2>
          </div>
          <p className="font-text text-lg leading-relaxed text-white/70 lg:col-span-4 lg:col-start-9">
            {jarsIntro.body}
          </p>
        </Reveal>

        {/* FREAKY */}
        <Reveal className="mt-16 sm:mt-24">
          <article className="grid overflow-hidden rounded-[1.75rem] border border-white/10 bg-black md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
            <a href={freaky.href} className="relative block aspect-[9/14] md:aspect-auto md:min-h-[38rem]" aria-label={freaky.cta}>
              {reduce || !freaky.video ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img src={freaky.poster} alt="" className="absolute inset-0 h-full w-full object-cover" />
              ) : (
                <video
                  className="absolute inset-0 h-full w-full object-cover"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  poster={freaky.poster}
                >
                  <source src={freaky.video} type="video/mp4" />
                </video>
              )}
            </a>
            <div className="relative flex flex-col justify-between gap-12 p-7 sm:p-12">
              <div className="flex items-start justify-between gap-6">
                <span className="label-v2 text-freaky">Nightlife-Format</span>
                <span className="label-v2 hidden text-white/50 sm:block">{freaky.tags.join(" · ")}</span>
              </div>
              <div>
                <h3 className="font-wide text-[19vw] font-black uppercase leading-[0.8] text-white wd-50 sm:text-[8rem] lg:text-[10rem]">
                  Freaky<span className="text-freaky">.</span>
                </h3>
                <p className="mt-6 font-wide text-2xl font-black uppercase text-freaky wd-75 sm:text-3xl">{freaky.tagline}</p>
                <p className="mt-4 max-w-md font-text text-lg leading-relaxed text-white/70">{freaky.description}</p>
              </div>
              <a
                href={freaky.href}
                className="group inline-flex items-center justify-between gap-6 border-t border-white/15 pt-6 font-text font-semibold text-white"
              >
                <span>{freaky.cta}</span>
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-freaky text-black transition-transform duration-300 group-hover:translate-x-1">
                  <ArrowRight className="h-5 w-5" />
                </span>
              </a>
            </div>
          </article>
        </Reveal>

        {/* SOVU */}
        <Reveal className="mt-6 sm:mt-8">
          <a
            href={sv.href}
            className="group grid overflow-hidden rounded-[1.75rem] bg-[#F7EFE1] text-[#2B2118] md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]"
          >
            <div className="order-2 flex flex-col justify-between gap-12 p-7 sm:p-12 md:order-1">
              <div className="flex items-start justify-between gap-6">
                <span className="label-v2 text-[#C2410C]">Open-Air-Format</span>
                <span className="label-v2 hidden text-[#2B2118]/50 sm:block">{sv.tags.join(" · ")}</span>
              </div>
              <div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/sovu/sovu-black.png" alt="SOVU" className="h-24 w-auto sm:h-32" />
                <p className="mt-6 font-wide text-2xl font-black uppercase text-[#C2410C] wd-75 sm:text-3xl">{sv.tagline}</p>
                <p className="mt-4 max-w-md font-text text-lg leading-relaxed text-[#2B2118]/75">{sv.description}</p>
              </div>
              <span className="inline-flex items-center justify-between gap-6 border-t border-[#2B2118]/15 pt-6 font-text font-semibold">
                <span>{sv.cta}</span>
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#2B2118] text-[#F7EFE1] transition-transform duration-300 group-hover:translate-x-1">
                  <ArrowRight className="h-5 w-5" />
                </span>
              </span>
            </div>
            <div className="relative order-1 aspect-[4/5] md:order-2 md:aspect-auto md:min-h-[38rem]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={sv.poster}
                alt="SOVU Open Air"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.03]"
              />
            </div>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
