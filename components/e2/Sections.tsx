import { freaky, nightlife, site, stats } from "@/data/site";
import Reveal from "@/components/Reveal";
import { ArrowRight, Instagram, Mail, Phone, WhatsApp } from "@/components/Icons";
import { BASE, ctaE2 } from "./links";
import Vinyl from "./Vinyl";

/* ------------------------------------------------------------------ */
/* Manifest — Siebdruck-Pink, das Problem in einem Satz                */
/* ------------------------------------------------------------------ */
export function Manifest({ answer = true, teamHref = `${BASE}/team` }: { answer?: boolean; teamHref?: string } = {}) {
  return (
    <>
      <section className="halftone relative overflow-hidden bg-pink py-32 text-pink-ink sm:py-48">
        <div className="wrap-e2">
          <Reveal>
            <h2 className="max-w-6xl font-poster text-[16vw] font-black uppercase leading-[0.82] sm:text-[9rem] lg:text-[11rem]">
              {nightlife.heading} <span className="font-serif text-[0.8em] font-normal normal-case italic">wird leiser.</span>
              <br />
              Wir drehen <span className="font-serif text-[0.8em] font-normal normal-case italic text-white">auf.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="mt-16 sm:mt-24 lg:ml-[50%]">
            <p className="max-w-lg text-xl font-medium leading-relaxed sm:text-2xl">{nightlife.body}</p>
          </Reveal>
        </div>
      </section>

      {/* Die Antwort — ruhig, viel Luft */}
      {answer && <section className="bg-tar py-32 text-white sm:py-48">
        <div className="wrap-e2 text-center">
          <Reveal>
            <p className="font-serif text-5xl italic leading-tight sm:text-7xl lg:text-8xl">{nightlife.solutionHeading}</p>
            <p className="mx-auto mt-10 max-w-xl text-lg leading-relaxed text-white/70">{nightlife.solutionBody}</p>
            <a href={teamHref} className="group mt-12 inline-flex items-center gap-3 rounded-full border border-white/25 px-6 py-4 text-sm font-bold hover:border-white">
              Von jung für jung — unser Team <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </Reveal>
        </div>
      </section>}
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Formate als Gig-Poster, leicht schief an die Wand geklebt           */
/* ------------------------------------------------------------------ */
export function PosterWall({ freakyHref = `${BASE}/freaky`, sovuHref = `${BASE}/sovu` }: { freakyHref?: string; sovuHref?: string } = {}) {
  return (
    <section className="relative overflow-hidden bg-[#141416] py-32 text-white sm:py-48">
      <div className="wrap-e2">
        <Reveal>
          <h2 className="font-poster text-7xl font-black uppercase leading-[0.82] sm:text-[9rem]">
            Unsere <span className="font-serif font-normal normal-case italic text-pink">Formate</span>
          </h2>
        </Reveal>

        <div className="mt-20 grid gap-8 md:grid-cols-3 md:gap-6">
          {/* FREAKY */}
          <a href={freakyHref} className="group block -rotate-2 transition-transform duration-500 hover:rotate-0 hover:scale-[1.02]">
            <div className="relative aspect-[3/4] overflow-hidden rounded-[1.25rem] bg-black shadow-2xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/v2/freaky/l1.jpg" alt="FREAKY Crowd" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-80 transition-opacity group-hover:opacity-100" />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-black/40" />
              <div className="absolute inset-x-0 top-0 p-5">
                <span className="tag-e2 rounded-full bg-freaky px-3 py-1 text-black">Nightlife</span>
              </div>
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="font-poster text-8xl font-black uppercase leading-[0.8]">Freaky</p>
              </div>
            </div>
          </a>
          {/* SOVU */}
          <a href={sovuHref} className="group block rotate-1 transition-transform duration-500 hover:rotate-0 hover:scale-[1.02] md:mt-16">
            <div className="relative aspect-[3/4] overflow-hidden rounded-[1.25rem] bg-sunset-paper shadow-2xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/v2/sovu/s10.jpg" alt="SOVU Open Air" loading="lazy" className="absolute inset-x-4 top-4 h-[62%] w-[calc(100%-2rem)] rounded-xl object-cover" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-sunset-ink">
                <span className="tag-e2 rounded-full bg-sunset px-3 py-1 text-sunset-ink">Open Air</span>
                <p className="mt-3 font-poster text-8xl font-black uppercase leading-[0.8]">Sovu</p>
              </div>
            </div>
          </a>
          {/* SAUCY — kommt */}
          <div className="-rotate-1 md:mt-6">
            <div className="relative flex aspect-[3/4] flex-col justify-between overflow-hidden rounded-[1.25rem] border-2 border-dashed border-white/25 p-6">
              <span className="tag-e2 w-fit rounded-full bg-white px-3 py-1 text-tar">Neues Format</span>
              <div>
                <p className="font-poster text-8xl font-black uppercase leading-[0.8] text-white/90">Saucy</p>
                <p className="mt-3 font-serif text-3xl italic text-pink">kommt bald.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Zahlen als Anzeigetafel                                              */
/* ------------------------------------------------------------------ */
const fmt = (to: number, d: number) => to.toLocaleString("de-DE", { minimumFractionDigits: d, maximumFractionDigits: d });

export function Scoreboard() {
  const items = [
    { value: `${fmt(stats[0].to, stats[0].decimals)}${stats[0].suffix}`, label: stats[0].label },
    { value: `${fmt(freaky.stats[0].to, 0)}${freaky.stats[0].suffix}`, label: "FREAKY-Besucher insgesamt" },
    { value: `${fmt(freaky.stats[1].to, 0)}`, label: "Leute in der Community" },
    { value: `${stats[3].to}`, label: stats[3].label },
  ];
  return (
    <section className="bg-tar py-28 text-white sm:py-40">
      <div className="wrap-e2">
        <p className="tag-e2 text-white/50">Reichweite, die spricht</p>
        <div className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-[1.5rem] bg-white/10 lg:grid-cols-4">
          {items.map((s) => (
            <Reveal key={s.label} className="bg-tar p-6 sm:p-8">
              <p className="whitespace-nowrap font-poster text-5xl font-black leading-none text-pink sm:text-7xl">{s.value}</p>
              <p className="mt-3 font-serif text-xl italic text-white/80">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Fotoautomat — drei Streifen, die unterschiedlich schnell laufen     */
/* ------------------------------------------------------------------ */
const STRIPS = [
  ["/images/v2/freaky/l1.jpg", "/images/v2/freaky/m4.jpg", "/images/v2/sovu/s4.jpg", "/images/v2/freaky/l6.jpg"],
  ["/images/v2/sovu/s10.jpg", "/images/v2/freaky/l3.jpg", "/images/v2/freaky/m1.jpg", "/images/v2/sovu/s8.jpg"],
  ["/images/v2/freaky/l8.jpg", "/images/v2/sovu/s2.jpg", "/images/v2/freaky/l5.jpg", "/images/v2/freaky/m2.jpg"],
];

export function PhotoBooth() {
  return (
    <section className="relative overflow-hidden bg-[#f1eef2] py-32 text-tar sm:py-48">
      <div className="wrap-e2 grid gap-12 lg:grid-cols-12 lg:items-center">
        <div className="min-w-0 lg:col-span-4">
          <h2 className="font-poster text-[15vw] font-black uppercase leading-[0.82] sm:text-8xl">
            Echte <span className="font-serif font-normal normal-case italic text-pink">Momente.</span>
            <br />
            Keine Inszenierung.
          </h2>
          <a href={site.socials.instagram} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 rounded-full bg-tar px-6 py-4 text-sm font-bold text-white hover:bg-pink">
            <Instagram className="h-4 w-4" /> Mehr auf @{site.instagramHandle}
          </a>
        </div>
        <div className="strip-pause relative h-[38rem] min-w-0 overflow-hidden lg:col-span-7 lg:col-start-6 [mask-image:linear-gradient(transparent,black_12%,black_88%,transparent)]">
          <div className="grid h-full grid-cols-3 gap-3 sm:gap-5">
            {STRIPS.map((strip, i) => (
              <div key={i} className={i === 1 ? "pt-24" : ""}>
                <div className={`flex flex-col gap-3 sm:gap-5 ${i === 1 ? "strip-up-slow" : "strip-up"}`}>
                  {[...strip, ...strip].map((src, j) => (
                    <div key={j} className="rotate-[0.6deg] rounded-md bg-white p-2 pb-6 shadow-lg odd:-rotate-[0.8deg]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={src} alt="" loading="lazy" className="aspect-[4/5] w-full rounded-sm object-cover" />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Nacht bauen — Teaser                                                  */
/* ------------------------------------------------------------------ */
export function BuildTeaser() {
  return (
    <section className="bg-[#f1eef2] pb-32 text-tar sm:pb-48">
      <div className="wrap-e2">
        <a href={ctaE2.href} className="group relative block overflow-hidden rounded-[2.5rem] bg-tar p-8 text-white sm:p-14">
          <div className="halftone absolute inset-0 opacity-30" />
          <div className="relative grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="font-serif text-2xl italic text-pink">in zwei Minuten</p>
              <h2 className="mt-4 font-poster text-6xl font-black uppercase leading-[0.85] sm:text-8xl">
                Bau dir deine <span className="font-serif font-normal normal-case italic text-pink">Nacht.</span>
              </h2>
            </div>
            <span className="flex h-20 w-20 items-center justify-center rounded-full bg-pink transition-transform duration-300 group-hover:rotate-[-45deg] lg:col-span-2 lg:col-start-11 lg:h-28 lg:w-28 lg:justify-self-end">
              <ArrowRight className="h-8 w-8" />
            </span>
          </div>
        </a>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Kontakt — drei riesige Wege zu uns                                   */
/* ------------------------------------------------------------------ */
export function ContactBig() {
  const rows = [
    { label: "WhatsApp", value: site.contact.phone, href: `https://wa.me/${site.contact.whatsapp}`, Icon: WhatsApp, ext: true },
    { label: "Anrufen", value: site.contact.phone, href: `tel:${site.contact.phone.replace(/\s/g, "")}`, Icon: Phone, ext: false },
    { label: "E-Mail", value: site.contact.email, href: `mailto:${site.contact.email}`, Icon: Mail, ext: false },
  ];
  return (
    <section id="kontakt" className="bg-pink py-32 text-pink-ink sm:py-44">
      <div className="wrap-e2 grid items-center gap-16 lg:grid-cols-12">
       <div className="lg:col-span-7">
        <h2 className="max-w-4xl font-poster text-6xl font-black uppercase leading-[0.85] sm:text-7xl">
          Lass uns deine Nacht <span className="font-serif font-normal normal-case italic text-white">unvergesslich</span> machen.
        </h2>
        <ul className="mt-20 max-w-3xl">
          {rows.map(({ label, value, href, Icon, ext }) => (
            <li key={label} className="border-t-2 border-pink-ink last:border-b-2">
              <a
                href={href}
                {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group flex items-center justify-between gap-4 py-4 transition-all hover:bg-pink-ink hover:px-5 hover:text-white sm:py-5"
              >
                <span className="flex items-center gap-4 font-poster text-4xl font-black uppercase leading-none sm:text-5xl">
                  <Icon className="h-6 w-6 shrink-0" /> {label}
                </span>
                <span className="hidden text-right text-sm font-semibold sm:block">{value}</span>
              </a>
            </li>
          ))}
        </ul>
       </div>
        <Vinyl className="mx-auto w-[70vw] max-w-[26rem] lg:col-span-4 lg:col-start-9 lg:w-full" />
      </div>
    </section>
  );
}
