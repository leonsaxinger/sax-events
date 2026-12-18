"use client";

import { useReducedMotion } from "framer-motion";
import { jars, jarsIntro, moreEvents } from "@/data/site";
import Reveal from "@/components/Reveal";
import { ArrowRight } from "@/components/Icons";

/**
 * Zwei Formate, zwei Welten. FREAKY: harte Kanten, Nacht, Orange aus dem
 * Logo, Hochkant-Video wie eine Story. SOVU: weiche Rundung, Sonnenuntergang
 * im Querformat.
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
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={freaky.logo} alt="FREAKY" className="-ml-3 w-[min(26rem,85%)]" />
                <p className="mt-8 font-wide text-3xl font-extrabold text-white wd-125 sm:text-4xl">{freaky.tagline}</p>
                <p className="mt-4 max-w-md font-text text-lg leading-relaxed text-white/70">{freaky.description}</p>
              </div>
              <a
                href={freaky.href}
                className="group inline-flex items-center justify-between gap-6 border-t border-white/15 pt-6 font-text font-semibold text-white"
              >
                <span>{freaky.cta}</span>
                <span className="flex h-12 w-12 items-center justify-center bg-freaky text-black transition-transform duration-300 group-hover:translate-x-1">
                  <ArrowRight className="h-5 w-5" />
                </span>
              </a>
            </div>
          </article>
        </Reveal>

        {/* SOVU */}
        <Reveal className="mt-6 sm:mt-8">
          <a href={sv.href} className="group relative block overflow-hidden rounded-[2.5rem] sm:rounded-[4rem]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={sv.poster}
              alt="SOVU Open Air im Sonnenuntergang"
              loading="lazy"
              className="aspect-[4/5] w-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.03] sm:aspect-[16/8]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1a0b14]/85 via-[#1a0b14]/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 grid gap-6 p-7 sm:p-12 lg:grid-cols-[1fr_auto] lg:items-end">
              <div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/sovu/sovu-white.png" alt="SOVU" className="h-12 w-auto sm:h-16" />
                <p className="mt-5 font-wide text-2xl font-bold text-white wd-125 sm:text-3xl">{sv.tagline}</p>
                <p className="mt-3 max-w-md font-text leading-relaxed text-white/80">{sv.description}</p>
              </div>
              <div className="flex flex-col items-start gap-5 lg:items-end">
                <p className="label-v2 text-[#FFC9A3]">
                  {sv.tags.join(" · ")}
                </p>
                <span className="inline-flex items-center gap-3 rounded-full bg-[#FFC9A3] px-6 py-3 font-text font-semibold text-[#1a0b14] transition-colors group-hover:bg-white">
                  {sv.cta}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </div>
          </a>
        </Reveal>
        {/* Weitere Events */}
        <Reveal className="mt-20 sm:mt-28">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <h3 className="font-wide text-3xl font-black wd-100 sm:text-4xl">Und noch mehr Nächte.</h3>
            <p className="max-w-sm text-white/60">Key Visuals weiterer Events aus unserem Archiv.</p>
          </div>
        </Reveal>
      </div>
      <div className="scrollbar-none mt-8 flex snap-x gap-3 overflow-x-auto px-5 sm:px-8 lg:pl-20">
        {moreEvents.map((e) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={e.src}
            src={e.src}
            alt={e.alt}
            loading="lazy"
            className="aspect-[4/5] w-[62vw] shrink-0 snap-start rounded-[1.25rem] object-cover sm:w-[17rem]"
          />
        ))}
        <div className="w-6 shrink-0" />
      </div>
    </section>
  );
}
