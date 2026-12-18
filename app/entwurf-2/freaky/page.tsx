import type { Metadata } from "next";
import Nav from "@/components/e2/Nav";
import Footer from "@/components/e2/Footer";
import Reveal from "@/components/Reveal";
import FitText from "@/components/v2/FitText";
import { ctaE2 } from "@/components/e2/links";
import { freaky } from "@/data/site";
import { ArrowRight, Instagram } from "@/components/Icons";

export const metadata: Metadata = {
  title: "FREAKY — Entwurf 2 — SAX-Events",
  robots: { index: false },
};

const nf = new Intl.NumberFormat("de-DE");

/* FREAKY in Entwurf 2: schwarz, Orange, laut. Die Free Specials als
   gestempelte Karten, die Flyer als aufgefächerter Stapel. */
export default function FreakyE2() {
  return (
    <div className="overflow-x-clip bg-black font-text text-white">
      <Nav />
      <main>
        <section className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden">
          <video className="absolute inset-0 h-full w-full object-cover opacity-70" autoPlay muted loop playsInline preload="metadata" poster="/images/v2/freaky/l7.jpg">
            <source src={freaky.heroVideo} type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/60" />
          <div className="wrap-e2 relative pb-10 pt-32">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <span className="tag-e2 rounded-full bg-freaky px-3 py-1.5 text-black">Nightlife-Format · 16+</span>
              <span className="tag-e2 text-white/70">Hiphop · Reggaeton · Free Specials</span>
            </div>
            <h1 className="mt-6 font-poster font-black uppercase leading-[0.78] text-freaky">
              <FitText fallback="40vw">FREAKY</FitText>
            </h1>
            <div className="mt-6 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
              <p className="max-w-lg text-lg text-white/85">
                <span className="font-serif text-3xl italic text-white">{freaky.tagline}</span>
                <br />
                {freaky.hook}
              </p>
              <div className="flex flex-wrap gap-3">
                <a href={freaky.ticketUrl} target="_blank" rel="noopener noreferrer" className="rounded-full bg-freaky px-6 py-4 text-sm font-bold text-black hover:bg-white">
                  Termine & Tickets
                </a>
                <a href={`${ctaE2.href}?format=FREAKY`} className="rounded-full border-2 border-white/30 px-6 py-4 text-sm font-bold hover:border-white">
                  FREAKY in deinen Club holen
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Free Specials — gestempelte Karten */}
        <section className="py-32 sm:py-44">
          <div className="wrap-e2">
            <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <h2 className="font-poster text-7xl font-black uppercase leading-[0.82] sm:text-9xl">
                Free <span className="font-serif font-normal normal-case italic text-freaky">Specials</span>
              </h2>
              <p className="max-w-md text-white/70">{freaky.intro}</p>
            </Reveal>
            <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
              {freaky.perks.map((p, i) => {
                const free = p.startsWith("FREE ");
                return (
                  <Reveal key={p} delay={(i % 3) * 0.06} className={`relative flex aspect-[5/4] flex-col justify-between overflow-hidden rounded-[1.5rem] p-5 sm:p-7 ${i % 3 === 1 ? "bg-freaky text-black" : "bg-[#151515]"}`}>
                    <span className={`w-fit -rotate-6 rounded-md border-2 px-2 py-0.5 font-poster text-xl font-black uppercase ${free ? "border-current" : "border-current opacity-60"}`}>
                      {free ? "Free" : "Live"}
                    </span>
                    <span className="font-poster text-3xl font-black uppercase leading-[0.9] sm:text-5xl">{free ? p.slice(5) : p}</span>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* Zahlen + Bild */}
        <section className="pb-32 sm:pb-44">
          <div className="wrap-e2 grid gap-6 lg:grid-cols-12">
            <Reveal className="min-w-0 overflow-hidden rounded-[1.75rem] lg:col-span-5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/v2/freaky/l2.jpg" alt="FREAKY Free Specials" loading="lazy" className="aspect-[4/5] h-full w-full object-cover" />
            </Reveal>
            <div className="grid min-w-0 gap-6 lg:col-span-7">
              {freaky.stats.map((s) => (
                <Reveal key={s.label} className="flex flex-col gap-2 rounded-[1.75rem] bg-[#151515] p-7 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
                  <span className="whitespace-nowrap font-poster text-[20vw] font-black leading-none text-freaky sm:text-9xl">
                    {nf.format(s.to)}
                    {s.suffix}
                  </span>
                  <span className="font-serif text-2xl italic text-white/80">{s.label}</span>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Highlights */}
        <section className="bg-freaky py-24 text-black sm:py-32">
          <div className="wrap-e2">
            <h2 className="font-poster text-7xl font-black uppercase leading-[0.82] sm:text-9xl">
              Das macht <span className="font-serif font-normal normal-case italic">FREAKY</span> aus.
            </h2>
            <div className="mt-14 grid gap-4 sm:grid-cols-2">
              {freaky.features.map((f) => (
                <Reveal key={f.title} className="rounded-[1.5rem] bg-black p-7 text-white sm:p-9">
                  <h3 className="font-poster text-4xl font-black uppercase leading-none text-freaky">{f.title}</h3>
                  <p className="mt-3 text-white/75">{f.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Flyer-Stapel */}
        <section className="py-32 sm:py-44">
          <div className="wrap-e2">
            <h2 className="font-poster text-7xl font-black uppercase leading-[0.82] sm:text-9xl">
              Jede Edition, <span className="font-serif font-normal normal-case italic text-freaky">ihr Flyer.</span>
            </h2>
            <div className="group mt-16 flex justify-center">
              {freaky.flyers.map((f, i, all) => {
                const mid = (all.length - 1) / 2;
                const d = i - mid;
                return (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={f.src}
                    src={f.src}
                    alt={f.alt}
                    loading="lazy"
                    className="-mx-10 aspect-[4/5] w-[38vw] max-w-[15rem] rounded-xl object-cover shadow-2xl transition-all duration-[1400ms] ease-[cubic-bezier(0.22,1,0.36,1)] sm:-mx-14 group-hover:mx-1 group-hover:!rotate-0"
                    style={{ transform: `rotate(${d * 6}deg) translateY(${Math.abs(d) * 12}px)`, zIndex: 10 - Math.abs(Math.round(d)) }}
                  />
                );
              })}
            </div>
            <p className="mt-8 text-center text-sm text-white/50">Drüberfahren fächert den Stapel auf.</p>
          </div>
        </section>

        {/* Clubs */}
        <section className="border-t border-white/10 py-32 sm:py-44">
          <div className="wrap-e2">
            <p className="tag-e2 text-freaky">Wo FREAKY läuft</p>
            <ul className="mt-8">
              {freaky.clubs.map((c) => (
                <li key={c} className="group border-t border-white/10 py-3 last:border-b">
                  <span className="font-poster text-5xl font-black uppercase leading-none transition-colors group-hover:text-freaky sm:text-8xl">{c}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-white/60">Termine findest du auf TicketHead oder direkt bei den Clubs.</p>
          </div>
        </section>

        {/* Galerie */}
        <section className="pb-32 sm:pb-44">
          <div className="wrap-e2 columns-2 gap-3 lg:columns-4">
            {freaky.gallery.map((src, i) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={src} src={src} alt="FREAKY" loading="lazy" className={`mb-3 w-full rounded-[1.25rem] object-cover ${i % 3 ? "aspect-[4/5]" : "aspect-[3/4]"}`} />
            ))}
          </div>
        </section>

        {/* Schluss */}
        <section className="pb-32 sm:pb-44">
          <div className="wrap-e2">
            <div className="flex flex-col items-start justify-between gap-8 rounded-[2.5rem] border-2 border-freaky p-8 sm:flex-row sm:items-end sm:p-14">
              <h2 className="font-poster text-7xl font-black uppercase leading-[0.82] sm:text-9xl">
                Let&apos;s go <span className="text-freaky">Freaky.</span>
              </h2>
              <div className="flex flex-wrap gap-3">
                <a href={freaky.ticketUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-freaky px-6 py-4 text-sm font-bold text-black hover:bg-white">
                  Tickets sichern <ArrowRight className="h-4 w-4" />
                </a>
                <a href={freaky.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border-2 border-white/30 px-6 py-4 text-sm font-bold hover:border-white">
                  <Instagram className="h-4 w-4" /> @{freaky.instagramHandle}
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
