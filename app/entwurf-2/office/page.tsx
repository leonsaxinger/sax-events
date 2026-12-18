import type { Metadata } from "next";
import Nav from "@/components/e2/Nav";
import Footer from "@/components/e2/Footer";
import OfficeForm from "@/components/v2/OfficeForm";
import Reveal from "@/components/Reveal";
import SmartImg from "@/components/SmartImg";
import { office } from "@/data/site";
import { ArrowRight } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Creative Space — Entwurf 2 — SAX-Events",
  robots: { index: false },
};

const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(office.mapsQuery)}`;

/* Office in Entwurf 2: helles Studio, Räume wie Karten zum Durchblättern. */
export default function OfficeE2() {
  return (
    <div className="overflow-x-clip bg-[#E7E6EC] font-text text-tar">
      <Nav />
      <main className="pt-36 sm:pt-44">
        <section className="wrap-e2">
          <p className="tag-e2 text-pink">{office.name} · {office.location}</p>
          <h1 className="mt-4 font-poster text-[18vw] font-black uppercase leading-[0.8] sm:text-[11rem]">
            Dein Space <span className="font-serif font-normal normal-case italic text-pink">für jede Idee.</span>
          </h1>
          <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:items-end">
            <Reveal className="overflow-hidden rounded-[1.75rem] lg:col-span-8">
              <div className="aspect-[16/10]">
                <SmartImg src="/images/office/hero.jpg" alt="SAX Creative Space" className="h-full w-full object-cover" />
              </div>
            </Reveal>
            <div className="lg:col-span-4">
              <p className="text-lg leading-relaxed text-tar/75">{office.intro}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {office.useCases.map((u) => (
                  <span key={u} className="rounded-full bg-white px-4 py-2 text-sm font-bold">
                    {u}
                  </span>
                ))}
              </div>
              <a href="#anfrage" className="mt-8 inline-flex items-center gap-2 rounded-full bg-pink px-6 py-4 text-sm font-bold text-white hover:bg-tar">
                Verfügbarkeit anfragen <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>

        {/* Creative Room */}
        <section className="mt-24 bg-tar py-24 text-white sm:py-32">
          <div className="wrap-e2 grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="tag-e2 text-pink">{office.creative.subtitle}</p>
              <h2 className="mt-4 font-poster text-7xl font-black uppercase leading-[0.82] sm:text-9xl">{office.creative.title}</h2>
              <p className="mt-6 text-white/75">{office.creative.text}</p>
              <p className="mt-6 font-serif text-2xl italic text-white/80">{office.creative.tags.join(" · ")}</p>
            </div>
            <div className="grid grid-cols-2 gap-3 lg:col-span-6 lg:col-start-7">
              {office.creative.images.map((src, i) => (
                <div key={src} className={`overflow-hidden rounded-[1.5rem] ${i ? "mt-16" : ""}`}>
                  <div className="aspect-[3/4]">
                    <SmartImg src={src} alt={office.creative.title} className="h-full w-full object-cover" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Räume */}
        <section className="wrap-e2 py-32 sm:py-44">
          <h2 className="font-poster text-7xl font-black uppercase leading-[0.82] sm:text-9xl">
            Alles unter <span className="font-serif font-normal normal-case italic text-pink">einem Dach.</span>
          </h2>
          <div className="mt-14 grid gap-4 sm:grid-cols-2">
            {office.rooms.map((r, i) => (
              <Reveal key={r.title} delay={(i % 2) * 0.08} className="overflow-hidden rounded-[1.75rem] bg-white">
                <div className="aspect-[16/10]">
                  <SmartImg src={r.img} alt={r.title} className="h-full w-full object-cover" />
                </div>
                <div className="p-7">
                  <h3 className="font-poster text-4xl font-black uppercase leading-none">{r.title}</h3>
                  <p className="mt-2 text-tar/70">{r.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <OfficeForm />

        <section className="wrap-e2 pb-32 sm:pb-44">
          <div className="grid gap-6 rounded-[2rem] bg-white p-6 sm:p-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <h2 className="font-poster text-6xl font-black uppercase leading-[0.85]">{office.location}</h2>
              <p className="mt-3 text-tar/70">{office.address} · Nur wenige Minuten von Linz entfernt.</p>
              <a href={mapsLink} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-full bg-tar px-6 py-3.5 text-sm font-bold text-white hover:bg-pink">
                Route planen <ArrowRight className="h-4 w-4" />
              </a>
            </div>
            <div className="aspect-[4/3] overflow-hidden rounded-[1.25rem] lg:col-span-7">
              <iframe
                title="Standort SAX Creative Space"
                src={`https://www.google.com/maps?q=${encodeURIComponent(office.mapsQuery)}&output=embed`}
                className="h-full w-full grayscale"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
