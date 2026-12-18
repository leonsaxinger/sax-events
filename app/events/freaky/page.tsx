import type { Metadata } from "next";
import Nav from "@/components/v2/Nav";
import Footer from "@/components/v2/Footer";
import FitText from "@/components/v2/FitText";
import Reveal from "@/components/Reveal";
import { ArrowRight, Instagram as InstagramIcon } from "@/components/Icons";
import { freaky } from "@/data/site";

export const metadata: Metadata = {
  title: "FREAKY — SAX-Events",
  description:
    "FREAKY by SAX-Events — Free Shots, Hiphop & Reggaeton, Show-Momente & Dancers. Let's Go Freaky. Tickets auf TicketHead.",
};

/* FREAKY: reines Schwarz, Orange aus dem Logo, harte Kanten.
   Die Free Specials sind die Bühne — gesetzt wie eine Getränkekarte. */
const nf = new Intl.NumberFormat("de-DE");

function TicketButton({ label }: { label: string }) {
  return (
    <a
      href={freaky.ticketUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="ticket group inline-flex items-center gap-3 bg-freaky px-8 py-4 font-semibold text-black transition-colors hover:bg-white"
    >
      {label}
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
    </a>
  );
}

export default function FreakyPage() {
  return (
    <div className="overflow-x-clip bg-black font-text text-white">
      <Nav />
      <main>
        {/* Hero */}
        <section className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden">
          <video
            className="absolute inset-0 h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={freaky.heroPoster}
          >
            <source src={freaky.heroVideo} type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-black" />
          <div className="wrap-v2 relative z-10 pb-12 pt-32 sm:pb-16">
            <h1 className="font-wide font-black uppercase leading-[0.8] text-white">
              <FitText className="wd-50" fallback="30vw">
                FREAKY.
              </FitText>
            </h1>
            <div className="mt-6 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
              <div>
                <p className="font-wide text-3xl font-black uppercase text-freaky wd-75 sm:text-5xl">{freaky.tagline}</p>
                <p className="mt-4 max-w-lg text-lg leading-relaxed text-white/80">{freaky.hook}</p>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <TicketButton label="Termine & Tickets" />
                <a
                  href={freaky.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border-b border-white/40 pb-1 font-semibold hover:border-freaky hover:text-freaky"
                >
                  <InstagramIcon className="h-4 w-4" />@{freaky.instagramHandle}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Was ist FREAKY + Zahlen */}
        <section className="wrap-v2 py-32 sm:py-48">
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="min-w-0 lg:col-span-6">
              <p className="label-v2 text-freaky">Was ist FREAKY?</p>
              <h2 className="mt-5 font-wide text-5xl font-black leading-[0.9] wd-75 sm:text-7xl">Mehr als eine Party.</h2>
              <p className="mt-6 text-lg leading-relaxed text-white/75 sm:text-xl">{freaky.intro}</p>
              <p className="mt-6 font-wide text-2xl font-bold text-freaky wd-125">{freaky.claim}</p>
            </Reveal>
            <div className="min-w-0 lg:col-span-5 lg:col-start-8">
              {freaky.stats.map((s, i) => (
                <Reveal key={s.label} delay={i * 0.08} className="flex items-baseline justify-between gap-4 border-t border-white/15 py-5 last:border-b">
                  <span className="whitespace-nowrap font-wide text-[13vw] font-black leading-none wd-100 sm:text-7xl sm:wd-125">
                    {nf.format(s.to)}
                    <span className="text-freaky">{s.suffix}</span>
                  </span>
                  <span className="label-v2 text-right text-white/60">{s.label}</span>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Free Specials — Getränkekarte */}
        <section className="relative border-y border-white/10 bg-[#0d0806] py-32 sm:py-44">
          <div className="wrap-v2 grid gap-14 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <Reveal>
                <p className="label-v2 text-freaky">Das erwartet dich</p>
                <h2 className="mt-5 font-wide text-4xl font-black leading-[0.95] wd-100 sm:text-6xl">Free Specials &amp; mehr.</h2>
              </Reveal>
              <ul className="mt-10">
                {freaky.perks.map((p, i) => {
                  const free = p.startsWith("FREE ");
                  return (
                    <Reveal as="li" key={p} delay={i * 0.05} className="flex items-baseline gap-4 border-b border-dashed border-white/15 py-4">
                      <span className={`w-16 shrink-0 font-mono text-xs font-medium ${free ? "text-freaky" : "text-white/40"}`}>
                        {free ? "FREE" : "LIVE"}
                      </span>
                      <span className="font-wide text-xl font-bold wd-100 sm:text-3xl">{free ? p.slice(5) : p}</span>
                    </Reveal>
                  );
                })}
              </ul>
            </div>
            <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/v2/freaky/l2.jpg" alt="FREAKY Free Specials" loading="lazy" className="aspect-[4/5] w-full rotate-[1.5deg] rounded-[1.25rem] object-cover" />
            </Reveal>
          </div>
        </section>

        {/* Highlights */}
        <section className="wrap-v2 py-32 sm:py-44">
          <Reveal>
            <p className="label-v2 text-freaky">Highlights</p>
            <h2 className="mt-5 font-wide text-4xl font-black leading-[0.95] wd-100 sm:text-6xl">Das macht FREAKY aus.</h2>
          </Reveal>
          <div className="mt-14 grid border-l border-t border-white/15 sm:grid-cols-2">
            {freaky.features.map((f, i) => (
              <Reveal key={f.title} delay={(i % 2) * 0.08} className="group border-b border-r border-white/15 p-7 transition-colors hover:bg-freaky hover:text-black sm:p-10">
                <h3 className="font-wide text-2xl font-black uppercase wd-125 sm:text-3xl">{f.title}</h3>
                <p className="mt-3 max-w-sm text-white/70 group-hover:text-black/80">{f.text}</p>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Aftermovie */}
        <section className="wrap-v2 pb-32 sm:pb-44">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <p className="label-v2 text-freaky">Aftermovie</p>
              <h2 className="mt-5 font-wide text-6xl font-black uppercase leading-[0.85] wd-50 sm:text-8xl">
                Seht es.
                <br />
                <span className="text-freaky">Spürt es.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-5 lg:col-start-7">
              <div className="mx-auto aspect-[9/16] w-full max-w-sm overflow-hidden rounded-[2rem] border-[6px] border-white/10">
                <video className="h-full w-full object-cover" controls playsInline preload="none" poster={freaky.aftermoviePoster}>
                  <source src={freaky.aftermovie} type="video/mp4" />
                </video>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Partner-Clubs — Tourplakat */}
        <section className="border-t border-white/10 py-32 sm:py-44">
          <div className="wrap-v2">
            <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <p className="label-v2 text-freaky">Wo FREAKY läuft</p>
                <h2 className="mt-5 font-wide text-4xl font-black leading-[0.95] wd-100 sm:text-6xl">Unsere Partner-Clubs.</h2>
              </div>
              <p className="text-lg text-white/70 lg:col-span-4 lg:col-start-9">
                Termine findest du auf TicketHead oder direkt bei den Clubs.
              </p>
            </Reveal>
            <ul className="mt-14">
              {freaky.clubs.map((club, i) => (
                <Reveal as="li" key={club} delay={(i % 3) * 0.05} className="group border-t border-white/15 py-4 last:border-b sm:py-5">
                  <span className={`block font-wide text-[8.5vw] font-black uppercase leading-none transition-colors group-hover:text-freaky sm:text-6xl ${i % 2 ? "wd-50" : "wd-125"}`}>
                    {club}
                  </span>
                </Reveal>
              ))}
            </ul>
            <Reveal className="mt-12">
              <TicketButton label="Termine & Tickets" />
            </Reveal>
          </div>
        </section>

        {/* Flyer-Stapel (aus Entwurf 2) */}
        <section className="pb-32 sm:pb-44">
          <div className="wrap-v2">
            <Reveal>
              <h2 className="font-wide text-5xl font-black leading-[0.9] sm:text-7xl">
                Jede Edition, <span className="font-serif font-normal normal-case italic text-freaky">ihr Flyer.</span>
              </h2>
            </Reveal>
            <div className="group mt-16 flex justify-center">
              {freaky.flyers.map((f, i, all) => {
                const d = i - (all.length - 1) / 2;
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
          </div>
        </section>

        {/* Galerie */}
        <section className="wrap-v2 pb-32 sm:pb-44">
          <Reveal>
            <p className="label-v2 text-freaky">Impressionen</p>
            <h2 className="mt-5 font-wide text-4xl font-black leading-[0.95] wd-100 sm:text-6xl">So sieht FREAKY aus.</h2>
          </Reveal>
          <div className="mt-12 columns-2 gap-2 sm:gap-3 lg:columns-4">
            {freaky.gallery.map((src, i) => (
              <Reveal key={src} delay={(i % 4) * 0.05} className="mb-2 break-inside-avoid sm:mb-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src}
                  alt="FREAKY"
                  loading="lazy"
                  className={`w-full rounded-[1.25rem] object-cover ${i % 3 === 0 ? "aspect-[3/4]" : "aspect-square"}`}
                />
              </Reveal>
            ))}
          </div>
        </section>

        {/* Schluss */}
        <section className="relative overflow-hidden border-t border-white/10 bg-black py-24 text-white sm:py-32">
          <div className="wrap-v2 text-center">
            <Reveal>
              <h2 className="font-wide text-[17vw] font-black uppercase leading-[0.85] wd-50 sm:text-[10rem]">
                Let&apos;s Go
                <br />
                <span className="text-freaky">Freaky.</span>
              </h2>
              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                <a
                  href={freaky.ticketUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ticket group inline-flex items-center gap-3 bg-freaky px-8 py-4 font-semibold text-black transition-colors hover:bg-white"
                >
                  Tickets sichern
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href={freaky.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border-b border-white/40 pb-1 font-semibold hover:border-freaky hover:text-freaky"
                >
                  <InstagramIcon className="h-4 w-4" />@{freaky.instagramHandle}
                </a>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer sky />
    </div>
  );
}
