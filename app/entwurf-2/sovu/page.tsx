import type { Metadata } from "next";
import Nav from "@/components/e2/Nav";
import Footer from "@/components/e2/Footer";
import Process from "@/components/e2/Process";
import Reveal from "@/components/Reveal";
import { ctaE2 } from "@/components/e2/links";
import { sovu, site } from "@/data/site";
import { Check, WhatsApp } from "@/components/Icons";

export const metadata: Metadata = {
  title: "SOVU — Entwurf 2 — SAX-Events",
  robots: { index: false },
};

/* SOVU in Entwurf 2: warmes Sonnenuntergangs-Papier, Fotos wie lose
   Abzüge auf dem Tisch. */
export default function SovuE2() {
  return (
    <div className="overflow-x-clip bg-sunset-paper font-text text-sunset-ink">
      <Nav />
      <main>
        <section className="relative overflow-hidden pb-16 pt-36 sm:pt-44">
          <div className="wrap-e2 grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="tag-e2 rounded-full bg-sunset px-3 py-1.5">Open-Air-Format</span>
              <h1 className="mt-6">
                <span className="sr-only">SOVU</span>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/sovu/sovu-black.png" alt="" className="h-36 w-auto sm:h-52" />
              </h1>
              <p className="mt-6 font-poster text-6xl font-black uppercase leading-[0.85] sm:text-8xl">
                Day to <span className="font-serif font-normal normal-case italic text-[#C2410C]">Night.</span>
              </p>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-sunset-ink/80">{sovu.intro}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={`${ctaE2.href}?format=SOVU`} className="rounded-full bg-sunset-ink px-6 py-4 text-sm font-bold text-sunset-paper hover:bg-[#C2410C]">
                  SOVU anfragen
                </a>
                <a href={`https://wa.me/${site.contact.whatsapp}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border-2 border-sunset-ink/30 px-6 py-4 text-sm font-bold hover:border-sunset-ink">
                  <WhatsApp className="h-4 w-4" /> WhatsApp
                </a>
              </div>
            </div>
            {/* Lose Abzüge */}
            <div className="relative h-[26rem] sm:h-[34rem] lg:col-span-6">
              {[
                { src: "/images/v2/sovu/s1.jpg", cls: "left-[4%] top-[6%] w-[48%] -rotate-6" },
                { src: "/images/v2/sovu/s10.jpg", cls: "right-[2%] top-0 w-[46%] rotate-3" },
                { src: "/images/v2/sovu/s6.jpg", cls: "left-[26%] bottom-0 w-[50%] rotate-[-1deg]" },
              ].map((p) => (
                <div key={p.src} className={`absolute rounded-md bg-white p-2.5 pb-8 shadow-2xl ${p.cls}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.src} alt="SOVU" className="aspect-[4/5] w-full object-cover" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Säulen */}
        <section className="py-20 sm:py-28">
          <div className="wrap-e2 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {sovu.pillars.map((p, i) => (
              <Reveal key={p.label} delay={i * 0.06} className="rounded-[1.5rem] bg-white/70 p-7">
                <p className="tag-e2 text-sunset-ink/55">{p.label}</p>
                <p className="mt-3 font-poster text-4xl font-black uppercase leading-none">{p.value}</p>
                <p className="mt-3 text-sm leading-relaxed text-sunset-ink/75">{p.text}</p>
              </Reveal>
            ))}
          </div>
        </section>

        <Process
          eyebrow="Der Stimmungsbogen"
          title={
            <>
              Vom Nachmittag <span className="font-serif font-normal normal-case italic">in die</span> Nacht.
            </>
          }
          steps={sovu.phases.map((p) => ({ title: p.title, text: p.text, tag: p.label, img: p.img }))}
          tone="sunset"
        />

        {/* Galerie */}
        <section className="py-24 sm:py-32">
          <div className="wrap-e2">
            <h2 className="font-poster text-7xl font-black uppercase leading-[0.82] sm:text-9xl">
              So fühlt sich <span className="font-serif font-normal normal-case italic text-[#C2410C]">SOVU</span> an.
            </h2>
            <div className="mt-12 columns-2 gap-3 lg:columns-3">
              {sovu.gallery.map((src, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={src} src={src} alt="SOVU Open Air" loading="lazy" className={`mb-3 w-full rounded-[1.25rem] object-cover ${i % 3 === 1 ? "aspect-square" : "aspect-[4/5]"}`} />
              ))}
            </div>
          </div>
        </section>

        {/* Sicherheit */}
        <section className="bg-sunset-ink py-24 text-sunset-paper sm:py-32">
          <div className="wrap-e2 grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="font-poster text-6xl font-black uppercase leading-[0.85] sm:text-8xl">
                Durchdacht. Sicher. <span className="font-serif font-normal normal-case italic text-sunset">Leise, wo es zählt.</span>
              </h2>
              <ul className="mt-8 space-y-2 text-sunset-paper/80">
                {sovu.neighbours.map((n) => (
                  <li key={n}>— {n}</li>
                ))}
              </ul>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:col-span-6 lg:col-start-7">
              {sovu.safety.map((s) => (
                <div key={s.title} className="rounded-[1.25rem] bg-white/[0.06] p-6">
                  <h3 className="flex items-center gap-2 font-poster text-2xl font-black uppercase">
                    <Check className="h-4 w-4 text-sunset" /> {s.title}
                  </h3>
                  <p className="mt-2 text-sm text-sunset-paper/70">{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24 sm:py-32">
          <div className="wrap-e2">
            <a href={`${ctaE2.href}?format=SOVU`} className="group block rounded-[2.5rem] bg-sunset p-8 sm:p-14">
              <h2 className="font-poster text-6xl font-black uppercase leading-[0.85] sm:text-8xl">
                SOVU an deine <span className="font-serif font-normal normal-case italic text-white">Location</span> holen →
              </h2>
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
