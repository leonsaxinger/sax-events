import type { Metadata } from "next";
import Nav from "@/components/e2/Nav";
import Footer from "@/components/e2/Footer";
import Process from "@/components/e2/Process";
import Reveal from "@/components/Reveal";
import { clubFaq, clubGets, clubNeeds, processSteps } from "@/components/e2/content";
import { ctaE2 } from "@/components/e2/links";
import { freaky, site, stats } from "@/data/site";
import { ArrowRight, Check, WhatsApp } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Für Clubs & Locations — Entwurf 2 — SAX-Events",
  robots: { index: false },
};

/* Neue Seite: alles, was ein Club oder eine Location wissen muss,
   bevor sie ein Format von uns bucht. */
export default function ClubsPage() {
  return (
    <div className="overflow-x-clip bg-tar font-text text-white">
      <Nav />
      <main>
        {/* Hero */}
        <section className="relative overflow-hidden pb-20 pt-36 sm:pb-28 sm:pt-44">
          <div className="halftone absolute inset-0 opacity-20" />
          <div className="wrap-e2 relative">
            <p className="tag-e2 text-pink">Für Clubs, Locations & Veranstalter</p>
            <h1 className="mt-6 font-poster text-[20vw] font-black uppercase leading-[0.8] sm:text-[11rem] lg:text-[14rem]">
              Volle <span className="text-pink">Hütte.</span>
              <br />
              <span className="font-serif text-[0.7em] font-normal normal-case italic">Fertiges Format.</span>
            </h1>
            <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
              <p className="max-w-xl text-lg leading-relaxed text-white/75 lg:col-span-6">
                Du hast die Location, wir bringen das Format: Marke, Content, Promo, Showacts und eine Crowd,
                die wiederkommt. Kein Rundum-Risiko-Experiment, sondern Nächte, die schon funktioniert haben.
              </p>
              <div className="flex flex-wrap gap-3 lg:col-span-5 lg:col-start-8 lg:justify-end">
                <a href={`${ctaE2.href}?fuer=club`} className="rounded-full bg-pink px-6 py-4 text-sm font-bold hover:bg-white hover:text-tar">
                  Format für meinen Club anfragen
                </a>
                <a href={`https://wa.me/${site.contact.whatsapp}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-4 text-sm font-bold hover:border-white">
                  <WhatsApp className="h-4 w-4" /> Kurz schreiben
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Zahlen-Band */}
        <section className="border-y border-white/10">
          <div className="wrap-e2 grid grid-cols-2 lg:grid-cols-4">
            {[
              { v: "1,5 Mio", l: stats[0].label },
              { v: "10.000+", l: "FREAKY-Besucher insgesamt" },
              { v: "100+", l: stats[2].label },
              { v: "6", l: "Partner-Clubs" },
            ].map((s, i) => (
              <div key={s.l} className={`py-8 pr-4 ${i ? "lg:border-l lg:border-white/10 lg:pl-8" : ""}`}>
                <p className="font-poster text-5xl font-black text-pink sm:text-6xl">{s.v}</p>
                <p className="mt-1 text-sm text-white/60">{s.l}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Was du bekommst */}
        <section className="bg-pink py-24 text-pink-ink sm:py-32">
          <div className="wrap-e2">
            <Reveal>
              <p className="tag-e2">Im Paket</p>
              <h2 className="mt-3 font-poster text-6xl font-black uppercase leading-[0.85] sm:text-8xl">
                Was du <span className="font-serif font-normal normal-case italic text-white">bekommst.</span>
              </h2>
            </Reveal>
            <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {clubGets.map((g, i) => (
                <Reveal key={g.title} delay={(i % 3) * 0.06} className="rounded-[1.5rem] bg-white p-7 text-tar">
                  <h3 className="font-poster text-3xl font-black uppercase leading-none">{g.title}</h3>
                  <p className="mt-3 leading-relaxed text-tar/70">{g.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Was wir brauchen */}
        <section className="bg-[#f1eef2] py-24 text-tar sm:py-32">
          <div className="wrap-e2 grid gap-12 lg:grid-cols-12 lg:items-center">
            <Reveal className="lg:col-span-5">
              <p className="tag-e2 text-tar/60">Deine Seite</p>
              <h2 className="mt-3 font-poster text-6xl font-black uppercase leading-[0.85] sm:text-7xl">
                Was wir <span className="font-serif font-normal normal-case italic text-pink">von dir</span> brauchen.
              </h2>
              <p className="mt-5 max-w-md text-tar/70">
                Licht und Technik stellt die Location — wir bringen die Show und die Crew. Mehr braucht es
                zum Start nicht.
              </p>
            </Reveal>
            <ul className="space-y-3 lg:col-span-6 lg:col-start-7">
              {clubNeeds.map((n, i) => (
                <Reveal as="li" key={n} delay={i * 0.06} className="flex items-center gap-5 rounded-full bg-white py-4 pl-4 pr-6 shadow-sm">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-tar text-white">
                    <Check className="h-5 w-5" />
                  </span>
                  <span className="font-poster text-2xl font-black uppercase sm:text-3xl">{n}</span>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        <Process
          eyebrow="Ablauf"
          title={
            <>
              So wird <span className="font-serif font-normal normal-case italic text-white">deine</span> Nacht.
            </>
          }
          steps={processSteps}
          tone="pink"
        />

        {/* Wo FREAKY schon lief */}
        <section className="py-32 sm:py-44">
          <div className="wrap-e2">
            <p className="tag-e2 text-pink">Referenzen</p>
            <h2 className="mt-3 font-poster text-6xl font-black uppercase leading-[0.85] sm:text-8xl">
              Hier lief <span className="font-serif font-normal normal-case italic">FREAKY</span> schon.
            </h2>
            <ul className="mt-12 flex flex-wrap gap-3">
              {freaky.clubs.map((c) => (
                <li key={c} className="rounded-full border-2 border-white/20 px-6 py-3 font-poster text-2xl font-black uppercase sm:text-4xl">
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* FAQ */}
        <section className="border-t border-white/10 py-32 sm:py-44">
          <div className="wrap-e2 grid gap-12 lg:grid-cols-12">
            <h2 className="font-poster text-6xl font-black uppercase leading-[0.85] sm:text-7xl lg:col-span-4">
              Fragen von <span className="font-serif font-normal normal-case italic text-pink">Clubs.</span>
            </h2>
            <div className="lg:col-span-7 lg:col-start-6">
              {clubFaq.map((f) => (
                <details key={f.q} className="group border-t border-white/15 py-6 last:border-b">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-poster text-3xl font-black uppercase sm:text-4xl">
                    {f.q}
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-2xl transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-4 max-w-xl leading-relaxed text-white/70">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="pb-32 sm:pb-44">
          <div className="wrap-e2">
            <a href={`${ctaE2.href}?fuer=club`} className="group flex flex-col justify-between gap-8 rounded-[2.5rem] bg-pink p-8 text-pink-ink sm:flex-row sm:items-end sm:p-14">
              <h2 className="font-poster text-6xl font-black uppercase leading-[0.85] sm:text-8xl">
                Bereit für <span className="font-serif font-normal normal-case italic text-white">volle Hütte?</span>
              </h2>
              <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-pink-ink text-white transition-transform group-hover:rotate-[-45deg]">
                <ArrowRight className="h-8 w-8" />
              </span>
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
