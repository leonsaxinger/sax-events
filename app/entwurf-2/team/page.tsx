import type { Metadata } from "next";
import Nav from "@/components/e2/Nav";
import Footer from "@/components/e2/Footer";
import Reveal from "@/components/Reveal";
import SmartImg from "@/components/SmartImg";
import { BASE } from "@/components/e2/links";
import { team } from "@/data/site";
import { ArrowRight } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Team — Entwurf 2 — SAX-Events",
  robots: { index: false },
};

const deptStyle = ["bg-pink text-white", "bg-white text-tar", "bg-[#FF5A1F] text-black"];

/* Team in Entwurf 2: Backstage-Pässe — jeder Bereich ein eigener Pass. */
export default function TeamE2() {
  return (
    <div className="overflow-x-clip bg-tar font-text text-white">
      <Nav />
      <main className="pt-36 sm:pt-44">
        <section className="wrap-e2">
          <p className="tag-e2 text-pink">{team.eyebrow}</p>
          <h1 className="mt-4 font-poster text-[22vw] font-black uppercase leading-[0.78] sm:text-[13rem]">
            Die <span className="font-serif font-normal normal-case italic text-pink">Crew.</span>
          </h1>
          <p className="mt-8 max-w-xl text-lg text-white/75">{team.intro}</p>
        </section>

        <section className="wrap-e2 mt-16 grid gap-6 lg:grid-cols-12">
          <Reveal className="overflow-hidden rounded-[1.75rem] lg:col-span-5">
            <div className="aspect-[4/5]">
              <SmartImg src={team.leadsImg} alt="Leon & Lia" className="h-full w-full object-cover" />
            </div>
          </Reveal>
          <div className="flex flex-col gap-6 lg:col-span-7">
            {team.leads.map((l) => (
              <Reveal key={l.name} className="flex flex-1 flex-col justify-between rounded-[1.75rem] bg-white p-7 text-tar sm:p-9">
                <span className="tag-e2 w-fit rounded-full bg-tar px-3 py-1 text-white">All Access</span>
                <div className="mt-8">
                  <p className="font-poster text-6xl font-black uppercase leading-none sm:text-7xl">{l.name}</p>
                  <p className="mt-2 font-serif text-2xl italic text-pink">{l.role}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="wrap-e2 mt-6">
          <Reveal className="relative overflow-hidden rounded-[1.75rem]">
            <div className="aspect-[4/5] sm:aspect-[16/8]">
              <SmartImg src={team.groupImg} alt="Das ganze SAX-Events Team" className="h-full w-full object-cover" />
            </div>
            <p className="absolute bottom-5 left-5 rounded-full bg-tar/80 px-4 py-2 font-serif text-xl italic backdrop-blur sm:bottom-8 sm:left-8">
              Management, Content & Performer — das Team, das jeden Event trägt.
            </p>
          </Reveal>
        </section>

        <section className="wrap-e2 py-24 sm:py-32">
          <h2 className="font-poster text-7xl font-black uppercase leading-[0.82] sm:text-9xl">
            Drei Bereiche, <span className="font-serif font-normal normal-case italic text-pink">ein Ziel.</span>
          </h2>
          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {team.departments.map((d, i) => (
              <Reveal key={d.no} delay={i * 0.08} className={`flex min-h-[22rem] flex-col justify-between rounded-[1.75rem] p-7 ${deptStyle[i % 3]}`}>
                <div className="flex items-center justify-between">
                  <span className="tag-e2 opacity-70">Backstage-Pass</span>
                  <span className="h-3 w-12 rounded-full bg-current opacity-30" aria-hidden />
                </div>
                <div>
                  <h3 className="font-poster text-5xl font-black uppercase leading-none">{d.name}</h3>
                  <p className="mt-3 leading-relaxed opacity-80">{d.blurb}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="wrap-e2 pb-24 sm:pb-32">
          <a href={`${BASE}#kontakt`} className="group flex flex-col justify-between gap-8 rounded-[2.5rem] border-2 border-pink p-8 sm:flex-row sm:items-end sm:p-14">
            <div>
              <h2 className="font-poster text-6xl font-black uppercase leading-[0.85] sm:text-8xl">
                Willst du <span className="font-serif font-normal normal-case italic text-pink">Teil vom Team</span> werden?
              </h2>
              <p className="mt-4 max-w-md text-white/70">
                Ob Performance, Content oder Organisation — wir suchen immer Leute mit Energie. Meld dich,
                erzähl uns von dir.
              </p>
            </div>
            <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-pink transition-transform group-hover:rotate-[-45deg]">
              <ArrowRight className="h-8 w-8" />
            </span>
          </a>
        </section>
      </main>
      <Footer />
    </div>
  );
}
