import type { Metadata } from "next";
import Nav from "@/components/v2/Nav";
import Footer from "@/components/v2/Footer";
import Reveal from "@/components/Reveal";
import { ArrowRight, WhatsApp, Check } from "@/components/Icons";
import { sovu, site } from "@/data/site";

export const metadata: Metadata = {
  title: "SOVU — Day-to-Night Open Air | SAX-Events",
  description:
    "SOVU: das Day-to-Night Open Air von SAX-Events. House & Electronic, gute Drinks, ruhiger Vibe — vom Nachmittag bis in den Abend, mit durchdachtem Sicherheits- und Lärmschutzkonzept.",
};

const waLink = `https://wa.me/${site.contact.whatsapp}`;

/* SOVU läuft umgekehrt zur Startseite: vom hellen Nachmittag in die Nacht.
   Die Sonne (Kreis) sinkt von Abschnitt zu Abschnitt. */
const CREAM = "#F7EFE1";
const INK = "#2B2118";
const EMBER = "#C2410C";

const phaseStyle = [
  { bg: "linear-gradient(180deg,#F7EFE1,#F6E6C6)", fg: INK, mute: "rgba(43,33,24,0.72)", acc: EMBER, sun: "8%" },
  { bg: "linear-gradient(180deg,#F6E6C6,#F4B860)", fg: INK, mute: "rgba(43,33,24,0.78)", acc: "#9A3412", sun: "34%" },
  { bg: "linear-gradient(180deg,#F4B860,#C2410C 55%,#6E2A63)", fg: "#fff", mute: "rgba(255,255,255,0.85)", acc: "#FFE0B0", sun: "62%" },
  { bg: "linear-gradient(180deg,#6E2A63,#1A0A24 60%,#0C0A14)", fg: "#fff", mute: "rgba(255,255,255,0.75)", acc: "#FF8A4C", sun: "96%" },
];

export default function SovuPage() {
  return (
    <div className="overflow-x-clip bg-night font-text">
      <Nav />
      <main>
        {/* Hero */}
        <section className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden" style={{ backgroundColor: CREAM, color: INK }}>
          <div
            aria-hidden
            className="pointer-events-none absolute right-[-12vw] top-[10vh] h-[62vw] w-[62vw] rounded-full sm:right-[-6vw] sm:h-[38rem] sm:w-[38rem]"
            style={{ background: "radial-gradient(circle at 40% 40%, #FFB347, #FF7A3D 55%, #E2553A)" }}
          />
          <div className="wrap-v2 relative z-10 pb-12 pt-32 sm:pb-16">
            <h1>
              <span className="sr-only">{sovu.name}</span>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/sovu/sovu-black.png" alt="" className="h-28 w-auto sm:h-44" />
            </h1>
            <p className="mt-6 font-wide text-4xl font-black uppercase leading-[0.9] wd-125 sm:text-7xl">{sovu.tagline}</p>
            <div className="mt-8 grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
              <div>
                <p className="label-v2" style={{ color: EMBER }}>Ein Eventformat von SAX-Events</p>
                <p className="mt-4 max-w-xl text-lg leading-relaxed" style={{ color: "rgba(43,33,24,0.8)" }}>
                  {sovu.intro}
                </p>
              </div>
              <a
                href="#dabei"
                className="ticket group inline-flex w-fit items-center gap-3 px-8 py-4 font-semibold text-white"
                style={{ backgroundColor: INK }}
              >
                SOVU anfragen
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </section>

        {/* Was SOVU ausmacht */}
        <section style={{ backgroundColor: "#F6E6C6", color: INK }} className="py-20 sm:py-28">
          <div className="wrap-v2">
            <Reveal>
              <p className="label-v2" style={{ color: EMBER }}>Das Format</p>
              <h2 className="mt-4 font-wide text-4xl font-black leading-[0.95] wd-100 sm:text-6xl">Ein Nachmittag, ein Abend.</h2>
            </Reveal>
            <div className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
              {sovu.pillars.map((p, i) => (
                <Reveal key={p.label} delay={i * 0.06} className="border-t border-[#2B2118]/20 pt-5">
                  <p className="label-v2" style={{ color: "rgba(43,33,24,0.55)" }}>{p.label}</p>
                  <p className="mt-2 font-wide text-2xl font-black wd-100 sm:text-3xl">{p.value}</p>
                  <p className="mt-3 leading-relaxed" style={{ color: "rgba(43,33,24,0.75)" }}>{p.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Day-to-Night */}
        {sovu.phases.map((p, i) => {
          const s = phaseStyle[i];
          const flip = i % 2 === 1;
          return (
            <section key={p.label} className="relative overflow-hidden py-24 sm:py-32" style={{ background: s.bg, color: s.fg }}>
              <div
                aria-hidden
                className={`pointer-events-none absolute h-40 w-40 rounded-full sm:h-64 sm:w-64 ${flip ? "left-[6vw]" : "right-[6vw]"}`}
                style={{
                  top: s.sun,
                  background: i === 3 ? "radial-gradient(circle, #F7EFE1 0%, #D9C9B0 60%, transparent 62%)" : "radial-gradient(circle, #FFB347, #FF7A3D)",
                  opacity: i === 3 ? 0.3 : 0.9,
                }}
              />
              <div className="wrap-v2 relative z-10 grid items-center gap-10 lg:grid-cols-12">
                <Reveal className={`lg:col-span-5 ${flip ? "lg:order-2 lg:col-start-8" : ""}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.img} alt={`SOVU — ${p.label}`} loading="lazy" className="aspect-[4/5] w-full rounded-[1.5rem] object-cover" />
                </Reveal>
                <Reveal delay={0.1} className={`lg:col-span-6 ${flip ? "lg:order-1" : "lg:col-start-7"}`}>
                  <p className="label-v2" style={{ color: s.acc }}>{p.label}</p>
                  <h2 className="mt-5 font-wide text-5xl font-black leading-[0.9] wd-75 sm:text-7xl">{p.title}</h2>
                  <p className="mt-6 max-w-lg text-lg leading-relaxed sm:text-xl" style={{ color: s.mute }}>{p.text}</p>
                </Reveal>
              </div>
            </section>
          );
        })}

        {/* Galerie */}
        <section className="bg-night py-24 text-white sm:py-32">
          <div className="wrap-v2">
            <Reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <p className="label-v2 text-[#FF8A4C]">Eindrücke</p>
                <h2 className="mt-5 font-wide text-5xl font-black leading-[0.9] wd-100 sm:text-7xl">So fühlt sich SOVU an.</h2>
              </div>
            </Reveal>
            <div className="mt-12 columns-2 gap-3 lg:columns-4">
              {sovu.gallery.map((src, i) => (
                <Reveal key={src} delay={(i % 4) * 0.05} className="mb-3 break-inside-avoid">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={src} alt="SOVU Open Air" loading="lazy" className={`w-full rounded-[1.25rem] object-cover ${i % 3 === 1 ? "aspect-square" : "aspect-[4/5]"}`} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Konzept & Sicherheit */}
        <section className="bg-night pb-24 text-white sm:pb-32">
          <div className="wrap-v2">
            <Reveal className="max-w-3xl border-t border-white/10 pt-16">
              <p className="label-v2 text-[#FF8A4C]">Konzept & Sicherheit</p>
              <h2 className="mt-5 font-wide text-[11vw] font-black leading-[0.9] wd-100 sm:text-7xl">
                Durchdacht. Sicher. <span className="text-[#FF8A4C] wd-75 sm:wd-100">Rücksichtsvoll.</span>
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-white/70">
                SOVU ist ein ruhiges, sauber organisiertes Open Air. Begrenzte Gästezahl, klarer Aufbau und
                ein Lärmschutz, der Anrainer und Natur bewusst respektiert — an jeder Location.
              </p>
            </Reveal>

            <div className="mt-14 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
              {sovu.safety.map((item, i) => (
                <Reveal key={item.title} delay={(i % 3) * 0.06} className="border-t border-white/15 py-6">
                  <h3 className="flex items-center gap-3 font-wide text-lg font-bold wd-100">
                    <Check className="h-4 w-4 text-[#FF8A4C]" />
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{item.text}</p>
                </Reveal>
              ))}
            </div>

            <Reveal className="mt-16 grid gap-10 rounded-[1.75rem] border border-[#FF8A4C]/30 p-8 sm:p-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="label-v2 text-[#FF8A4C]">Rücksicht auf Anrainer & Natur</p>
                <h3 className="mt-4 font-wide text-4xl font-black leading-[0.95] wd-75 sm:text-5xl">Leise, wo es zählt.</h3>
                <p className="mt-4 leading-relaxed text-white/70">
                  Uns ist wichtig, dass ringsum niemand gestört wird. Deshalb setzen wir auf moderate
                  Lautstärke, klare Endzeiten und einen entspannten Sound — kein lauter Rummel.
                </p>
              </div>
              <ul className="space-y-3 lg:col-span-6 lg:col-start-7">
                {sovu.neighbours.map((n, i) => (
                  <li key={n} className="flex items-baseline gap-4 border-b border-white/10 pb-3">
                    {/* Pegel: Balken werden kürzer — die Lautstärke fährt runter */}
                    <span aria-hidden className="h-1.5 shrink-0 rounded-full bg-[#FF8A4C]" style={{ width: `${40 - i * 7}px` }} />
                    <span className="text-white/85">{n}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* Anfragen */}
        <section id="dabei" className="relative overflow-hidden bg-night pb-28 text-white sm:pb-36">
          <div className="wrap-v2">
            <div className="grid items-center gap-10 border-t border-white/10 pt-16 lg:grid-cols-12">
              <Reveal className="lg:col-span-7">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={sovu.keyVisual} alt="SOVU im Sonnenuntergang" loading="lazy" className="aspect-[16/10] w-full rounded-[1.75rem] object-cover" />
              </Reveal>
              <Reveal delay={0.1} className="lg:col-span-5">
                <h2 className="font-wide text-4xl font-black leading-[0.95] wd-100 sm:text-5xl">
                  SOVU an deine Location holen — oder beim nächsten Mal dabei sein.
                </h2>
                <p className="mt-4 text-white/70">
                  Du hast den passenden Ort oder willst wissen, wann das nächste SOVU steigt? Schreib uns.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ticket group inline-flex items-center gap-3 bg-[#FF7A3D] px-8 py-4 font-semibold text-black transition-colors hover:bg-white"
                  >
                    <WhatsApp className="h-5 w-5" />
                    Per WhatsApp
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>
                  <a href={`mailto:${site.contact.email}`} className="border-b border-white/50 pb-1 font-semibold hover:border-white">
                    Anfrage per E-Mail
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      </main>
      <Footer sky />
    </div>
  );
}
