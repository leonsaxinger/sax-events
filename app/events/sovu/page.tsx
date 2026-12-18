import type { Metadata } from "next";
import Nav from "@/components/v2/Nav";
import Footer from "@/components/v2/Footer";
import Reveal from "@/components/Reveal";
import { ArrowRight, WhatsApp, Check } from "@/components/Icons";
import { sovu, site } from "@/data/site";

export const metadata: Metadata = {
  title: "SOVU — Day-to-Night Open Air am Oedter See | SAX-Events",
  description:
    "SOVU: entspanntes Day-to-Night Open Air am Oedter See in Traun (16–24 Uhr). House & Electronic, gute Drinks, ruhiger Vibe — mit durchdachtem Sicherheits- und Lärmschutzkonzept.",
};

const waLink = `https://wa.me/${site.contact.whatsapp}`;

/* SOVU läuft umgekehrt zur Startseite: vom hellen Nachmittag in die Nacht.
   Die Sonne (Kreis rechts) sinkt von Phase zu Phase. */
const CREAM = "#F7EFE1";
const INK = "#2B2118";
const EMBER = "#C2410C";

const phases = [
  { bg: "linear-gradient(180deg,#F7EFE1,#F6E6C6)", fg: INK, mute: "rgba(43,33,24,0.7)", acc: EMBER, sun: 12 },
  { bg: "linear-gradient(180deg,#F6E6C6,#F4B860)", fg: INK, mute: "rgba(43,33,24,0.75)", acc: "#9A3412", sun: 38 },
  { bg: "linear-gradient(180deg,#F4B860,#C2410C 55%,#6E2A63)", fg: "#fff", mute: "rgba(255,255,255,0.85)", acc: "#FFE0B0", sun: 66 },
  { bg: "linear-gradient(180deg,#6E2A63,#1A0A24 60%,#0C0A14)", fg: "#fff", mute: "rgba(255,255,255,0.75)", acc: "#FF8A4C", sun: 104 },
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
                <p className="label-v2" style={{ color: EMBER }}>
                  {sovu.dateLabel} · {sovu.dateNote} · {sovu.location}
                </p>
                <p className="mt-4 max-w-xl text-lg leading-relaxed" style={{ color: "rgba(43,33,24,0.8)" }}>
                  {sovu.intro}
                </p>
              </div>
              <a
                href="#dabei"
                className="ticket group inline-flex w-fit items-center gap-3 px-8 py-4 font-semibold text-white transition-colors"
                style={{ backgroundColor: INK }}
              >
                Sei dabei
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </section>

        {/* Fakten */}
        <section style={{ backgroundColor: "#F6E6C6", color: INK }} className="py-16 sm:py-24">
          <div className="wrap-v2">
            <Reveal>
              <p className="label-v2" style={{ color: EMBER }}>Das Wichtigste in Kürze</p>
              <h2 className="mt-4 font-wide text-4xl font-black leading-[0.95] wd-100 sm:text-6xl">Ein Nachmittag, ein Abend.</h2>
            </Reveal>
            <dl className="mt-12 grid grid-cols-2 border-t lg:grid-cols-3" style={{ borderColor: "rgba(43,33,24,0.2)" }}>
              {sovu.facts.map((f) => (
                <div key={f.label} className="border-b py-6 pr-4" style={{ borderColor: "rgba(43,33,24,0.2)" }}>
                  <dt className="label-v2" style={{ color: "rgba(43,33,24,0.6)" }}>{f.label}</dt>
                  <dd className="mt-2 font-wide text-xl font-bold wd-100 sm:text-3xl">{f.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Day-to-Night */}
        {sovu.phases.map((p, i) => {
          const s = phases[i];
          const img = "img" in p ? (p as { img?: string }).img : undefined;
          return (
            <section
              key={p.no}
              className="relative flex min-h-[80svh] items-center overflow-hidden py-24"
              style={{ background: s.bg, color: img ? "#fff" : s.fg }}
            >
              {img ? (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img} alt={`${p.label} — SOVU am Oedter See`} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                  <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(12,8,14,0.85), rgba(12,8,14,0.25) 60%, rgba(12,8,14,0.45))" }} />
                </>
              ) : (
                <div
                  aria-hidden
                  className="pointer-events-none absolute right-[8vw] h-40 w-40 rounded-full sm:h-64 sm:w-64"
                  style={{
                    top: `${s.sun}%`,
                    background: i === 3 ? "radial-gradient(circle, #F7EFE1 0%, #D9C9B0 60%, transparent 62%)" : "radial-gradient(circle, #FFB347, #FF7A3D)",
                    opacity: i === 3 ? 0.35 : 1,
                  }}
                />
              )}
              <div className="wrap-v2 relative z-10">
                <Reveal className="max-w-2xl">
                  <p className="label-v2" style={{ color: img ? "#FFD9A8" : s.acc }}>
                    {p.time} · {p.label}
                  </p>
                  <h2 className="mt-5 font-wide text-5xl font-black leading-[0.9] wd-75 sm:text-8xl">{p.title}</h2>
                  <p className="mt-6 max-w-lg text-lg leading-relaxed sm:text-xl" style={{ color: img ? "rgba(255,255,255,0.85)" : s.mute }}>
                    {p.text}
                  </p>
                </Reveal>
              </div>
            </section>
          );
        })}

        {/* Konzept & Sicherheit */}
        <section className="bg-night py-24 text-white sm:py-32">
          <div className="wrap-v2">
            <Reveal className="max-w-3xl">
              <p className="label-v2 text-[#FF8A4C]">Konzept & Sicherheit</p>
              <h2 className="mt-5 font-wide text-[11vw] font-black leading-[0.9] wd-100 sm:text-7xl">
                Durchdacht. Sicher. <span className="text-[#FF8A4C] wd-75 sm:wd-100">Rücksichtsvoll.</span>
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-white/70">
                SOVU ist ein ruhiges, sauber organisiertes Open Air. Begrenzte Gästezahl, klarer Aufbau und
                ein Lärmschutz, der Anrainer und Natur bewusst respektiert.
              </p>
            </Reveal>

            <Reveal className="mt-14">
              <figure>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/sovu/lageplan.jpg"
                  alt="Geländeaufteilung der SOVU Outdoor-Party am Oedter See: umzäunter Partybereich, DJ-Pult, zwei Ein- und Ausgänge, öffentliche Toiletten und Starkstromanschluss."
                  loading="lazy"
                  className="w-full border border-white/10"
                />
                <figcaption className="mt-3 text-sm text-white/50">
                  Geländeaufteilung am Oedter See — umzäunter Partybereich, zwei Ein-/Ausgänge, Sanitäranlagen
                  und fester Stromanschluss.
                </figcaption>
              </figure>
            </Reveal>

            <div className="mt-16 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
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

            <Reveal className="mt-16 grid gap-10 border border-[#FF8A4C]/30 p-8 sm:p-12 lg:grid-cols-12">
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
                    <span aria-hidden className="h-1.5 shrink-0 bg-[#FF8A4C]" style={{ width: `${40 - i * 7}px` }} />
                    <span className="text-white/85">{n}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* Ablauf */}
        <section className="bg-night pb-24 text-white sm:pb-32">
          <div className="wrap-v2">
            <Reveal>
              <p className="label-v2 text-[#FF8A4C]">So läuft&apos;s ab</p>
              <h2 className="mt-5 font-wide text-5xl font-black leading-[0.9] wd-100 sm:text-7xl">Vom Termin zur Party.</h2>
            </Reveal>
            <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
              {sovu.process.map((step, i) => (
                <Reveal as="li" key={step.no} delay={i * 0.08} className="border-t-2 border-[#FF8A4C] pt-5">
                  <span className="font-mono text-xs text-[#FF8A4C]">Schritt {step.no}</span>
                  <h3 className="mt-3 font-wide text-xl font-bold wd-100 sm:text-2xl">{step.title}</h3>
                  <p className="mt-2 text-white/65">{step.text}</p>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* Sei dabei */}
        <section id="dabei" className="relative overflow-hidden bg-night py-28 text-white sm:py-36">
          <div className="wrap-v2 relative z-10 text-center">
            <Reveal>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/sovu/sovu-white.png" alt="SOVU" className="mx-auto h-20 w-auto sm:h-28" />
              <h2 className="mt-8 font-wide text-4xl font-black leading-[0.95] wd-100 sm:text-6xl">Sei von Anfang an dabei.</h2>
              <p className="label-v2 mt-6 text-[#FF8A4C]">
                {sovu.dateLabel} · {sovu.dateNote} · {sovu.location}
              </p>
              <p className="mt-3 text-white/60">Eintritt &amp; Bar vor Ort · Preise auf Anfrage · begrenzte Plätze.</p>
              <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ticket group inline-flex items-center gap-3 bg-[#FF7A3D] px-8 py-4 font-semibold text-black transition-colors hover:bg-white"
                >
                  <WhatsApp className="h-5 w-5" />
                  Dabei sein
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a href={`mailto:${site.contact.email}`} className="border-b border-white/40 pb-1 font-semibold hover:border-white">
                  Anfrage senden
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
