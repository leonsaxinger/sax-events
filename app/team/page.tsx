import type { Metadata } from "next";
import Nav from "@/components/v2/Nav";
import Footer from "@/components/v2/Footer";
import Reveal from "@/components/Reveal";
import SmartImg from "@/components/SmartImg";
import { ArrowRight } from "@/components/Icons";
import { team } from "@/data/site";

export const metadata: Metadata = {
  title: "Team — SAX-Events",
  description:
    "Die Crew hinter SAX-Events: Management, Social Media und Acts & Performers — von jung für jung.",
};

/* Team-Seite gesetzt wie der Abspann eines Films: Rolle links, Name rechts,
   die ganze Crew als großes Gruppenbild. */
const depColor: Record<string, string> = {
  accent: "text-accent",
  grape: "text-grape",
  coral: "text-coral",
};

export default function TeamPage() {
  return (
    <div className="overflow-x-clip bg-night font-text text-white">
      <Nav />
      <main className="pt-32 sm:pt-40">
        {/* Intro */}
        <section className="wrap-v2 pb-16 sm:pb-24">
          <Reveal>
            <p className="label-v2 text-accent">{team.eyebrow}</p>
            <h1 className="mt-5 font-wide text-[22vw] font-black uppercase leading-[0.82] wd-50 sm:text-[11rem]">
              Das Team<span className="text-accent">.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-white/75 sm:text-xl">{team.intro}</p>
          </Reveal>
        </section>

        {/* Die Köpfe */}
        <section className="wrap-v2 pb-20 sm:pb-28">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-6">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem] bg-night-3">
                <SmartImg src={team.leadsImg} alt="Leon & Lia" className="h-full w-full object-cover" />
              </div>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-5 lg:col-start-8">
              <p className="label-v2 text-white/50">Die Köpfe dahinter</p>
              <h2 className="mt-4 font-wide text-4xl font-black leading-[0.95] wd-100 sm:text-6xl">
                Klein gestartet, groß gedacht.
              </h2>
              <p className="mt-5 leading-relaxed text-white/70">
                Angefangen als Idee, heute eine Marke mit eigener Community. Wir bauen SAX-Events Event
                für Event weiter aus.
              </p>
              <dl className="mt-10">
                {team.leads.map((l) => (
                  <div key={l.name} className="grid grid-cols-[1fr_auto] items-baseline gap-4 border-t border-white/15 py-4">
                    <dt className="label-v2 text-white/55">{l.role}</dt>
                    <dd className="font-wide text-xl font-bold wd-125 sm:text-2xl">{l.name}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </section>

        {/* Gruppenbild */}
        <section className="wrap-v2">
          <Reveal className="relative overflow-hidden rounded-[1.75rem]">
            <div className="relative aspect-[4/5] w-full bg-night-3 sm:aspect-[16/8]">
              <SmartImg src={team.groupImg} alt="Das ganze SAX-Events Team" className="h-full w-full object-cover" />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-night/90 via-night/10 to-transparent" />
            </div>
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10">
              <h2 className="font-wide text-5xl font-black uppercase leading-[0.9] wd-125 sm:text-8xl">Die ganze Crew.</h2>
              <p className="mt-3 max-w-xl text-white/75">
                Management, Content & Performer — das Team, das jeden Event trägt.
              </p>
            </div>
          </Reveal>
        </section>

        {/* Bereiche als Abspann */}
        <section className="wrap-v2 py-24 sm:py-36">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="label-v2 text-accent">Wie wir aufgestellt sind</p>
            <h2 className="mt-4 font-wide text-4xl font-black leading-[0.95] wd-100 sm:text-6xl">Drei Bereiche, ein Ziel.</h2>
          </Reveal>
          <div className="mx-auto mt-16 max-w-4xl">
            {team.departments.map((dep, i) => (
              <Reveal
                key={dep.no}
                delay={i * 0.08}
                className="grid gap-4 border-t border-white/10 py-10 text-center last:border-b sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] sm:items-center sm:gap-16 sm:text-left"
              >
                <h3
                  className={`font-wide text-4xl font-black uppercase leading-none sm:text-5xl ${depColor[dep.accent]} ${
                    i % 2 ? "wd-50" : "wd-125"
                  }`}
                >
                  {dep.name}
                </h3>
                <p className="leading-relaxed text-white/70">{dep.blurb}</p>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Mitmachen */}
        <section className="wrap-v2 pb-24 sm:pb-32">
          <Reveal className="grid gap-8 border-t border-white/15 pt-10 lg:grid-cols-12 lg:items-end">
            <h2 className="font-wide text-4xl font-black leading-[0.95] wd-100 sm:text-6xl lg:col-span-7">
              Willst du <span className="text-accent">Teil vom Team</span> werden?
            </h2>
            <div className="lg:col-span-4 lg:col-start-9">
              <p className="text-white/70">
                Ob Performance, Content oder Organisation — wir suchen immer Leute mit Energie. Meld dich,
                erzähl uns von dir.
              </p>
              <a
                href="/#kontakt"
                className="ticket group mt-7 inline-flex items-center gap-3 bg-accent px-8 py-4 font-semibold text-white transition-colors hover:bg-accent-bright"
              >
                Teil der Crew werden
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </Reveal>
        </section>
      </main>
      <Footer sky />
    </div>
  );
}
