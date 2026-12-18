import type { Metadata } from "next";
import Nav from "@/components/v2/Nav";
import Footer from "@/components/v2/Footer";
import OfficeForm from "@/components/v2/OfficeForm";
import Reveal from "@/components/Reveal";
import SmartImg from "@/components/SmartImg";
import { office, site } from "@/data/site";
import { ArrowRight, Mirror, Monitor, Palette, Users, WhatsApp } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Creative Space mieten — SAX-Events",
  description:
    "Modernes Office & Creative Space in Ansfelden (Linz-Land) — buchbar für Social Media, Fotoshoots, Videodrehs, Tanzstudio, Meetings & Content. Mit 5-Meter-Spiegelwand.",
};

const roomIcons: Record<string, (p: React.SVGProps<SVGSVGElement>) => React.JSX.Element> = {
  monitor: Monitor,
  users: Users,
  palette: Palette,
  mirror: Mirror,
};

const waLink = `https://wa.me/${site.contact.whatsapp}`;
const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(office.mapsQuery)}`;

/* Office = Tageslicht. Die einzige Seite, die hell beginnt: ein kühles
   Studio-Grau wie eine Hohlkehle, Magenta als Akzent. */
const STUDIO = "#E7E6EC";

export default function OfficePage() {
  return (
    <div className="overflow-x-clip font-text text-night" style={{ backgroundColor: STUDIO }}>
      <Nav />
      <main>
        {/* Hero */}
        <section className="wrap-v2 pb-16 pt-32 sm:pb-24 sm:pt-40">
          <Reveal>
            <p className="label-v2 text-accent-deep">Creative Space · {office.location}</p>
            <h1 className="mt-5 font-wide text-[15vw] font-black leading-[0.85] wd-50 sm:text-[7.5rem] lg:text-[8.5rem]">
              Dein Space für <span className="text-accent wd-125">jede Idee.</span>
            </h1>
          </Reveal>
          <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-7">
              <div className="aspect-[4/3] overflow-hidden rounded-[1.25rem] bg-night/10">
                <SmartImg src="/images/office/hero.jpg" alt="SAX Creative Space" className="h-full w-full object-cover" />
              </div>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9">
              <p className="text-lg leading-relaxed text-night/75">{office.intro}</p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a href="#anfrage" className="ticket group inline-flex items-center gap-3 bg-accent px-7 py-4 font-semibold text-white transition-colors hover:bg-accent-deep">
                  Verfügbarkeit anfragen
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a href={waLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 border-b border-night/40 pb-1 font-semibold">
                  <WhatsApp className="h-4 w-4" /> WhatsApp
                </a>
              </div>
            </Reveal>
          </div>
        </section>

        {/* Wofür — Laufband */}
        <section aria-label="Wofür?" className="overflow-hidden border-y border-night/15 py-4">
          <p className="sr-only">Wofür? {office.useCases.join(", ")}</p>
          <div aria-hidden className="flex w-max animate-marquee-slow whitespace-nowrap motion-reduce:animate-none">
            {[...office.useCases, ...office.useCases].map((u, i) => (
              <span key={i} className={`pr-10 font-wide text-3xl font-black uppercase sm:text-5xl ${i % 2 ? "wd-50" : "wd-125 text-accent"}`}>
                {u}
              </span>
            ))}
          </div>
        </section>

        {/* Creative Room */}
        <section className="bg-night py-24 text-white sm:py-32">
          <div className="wrap-v2 grid gap-12 lg:grid-cols-12 lg:items-center">
            <Reveal className="grid grid-cols-2 gap-2 lg:col-span-6">
              {office.creative.images.map((src, i) => (
                <div key={src} className={`overflow-hidden rounded-[1.25rem] ${i ? "mt-12 aspect-[3/4]" : "aspect-[3/4]"}`}>
                  <SmartImg src={src} alt={`${office.creative.title} ${i + 1}`} className="h-full w-full object-cover" />
                </div>
              ))}
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-5 lg:col-start-8">
              <p className="label-v2 text-accent">{office.creative.subtitle}</p>
              <h2 className="mt-5 font-wide text-5xl font-black leading-[0.9] wd-125 sm:text-7xl">{office.creative.title}</h2>
              <p className="mt-6 leading-relaxed text-white/75">{office.creative.text}</p>
              <p className="label-v2 mt-6 text-white/55">{office.creative.tags.join(" · ")}</p>
              <a href="#anfrage" className="ticket group mt-9 inline-flex items-center gap-3 bg-accent px-7 py-4 font-semibold text-white transition-colors hover:bg-accent-bright">
                Creative Room buchen
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </Reveal>
          </div>
        </section>

        {/* Räume */}
        <section className="wrap-v2 py-24 sm:py-32">
          <Reveal>
            <p className="label-v2 text-accent-deep">Die Räume</p>
            <h2 className="mt-5 font-wide text-4xl font-black leading-[0.95] wd-100 sm:text-6xl">Alles unter einem Dach.</h2>
          </Reveal>
          <div className="mt-14 grid gap-x-6 gap-y-14 sm:grid-cols-2">
            {office.rooms.map((room, i) => {
              const Icon = roomIcons[room.icon] ?? Monitor;
              return (
                <Reveal key={room.title} delay={(i % 2) * 0.1} className={`group ${i % 2 ? "sm:mt-20" : ""}`}>
                  <div className="aspect-[16/11] overflow-hidden rounded-[1.25rem] bg-night/10">
                    <SmartImg src={room.img} alt={room.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                  </div>
                  <h3 className="mt-5 flex items-center gap-3 font-wide text-2xl font-bold wd-100">
                    <Icon className="h-5 w-5 text-accent" />
                    {room.title}
                  </h3>
                  <p className="mt-2 max-w-md text-night/70">{room.text}</p>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* Eindrücke */}
        <section className="wrap-v2 pb-8">
          <Reveal>
            <p className="label-v2 text-accent-deep">Eindrücke</p>
            <h2 className="mt-5 font-wide text-4xl font-black leading-[0.95] wd-100 sm:text-6xl">Der Space.</h2>
          </Reveal>
          <div className="mt-12 grid grid-cols-2 gap-2 lg:grid-cols-3">
            {office.gallery.map((src, i) => (
              <Reveal key={src} delay={(i % 3) * 0.06} className={i === 0 ? "col-span-2 lg:row-span-2" : ""}>
                <div className={`h-full overflow-hidden rounded-[1.25rem] bg-night/10 ${i === 0 ? "aspect-[16/10] lg:aspect-auto" : "aspect-[4/3]"}`}>
                  <SmartImg src={src} alt="Creative Space" className="h-full w-full object-cover" />
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <OfficeForm />

        {/* Standort */}
        <section className="wrap-v2 pb-24 sm:pb-32">
          <div className="grid gap-10 border-t border-night/15 pt-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <p className="label-v2 text-accent-deep">Standort</p>
              <h2 className="mt-5 font-wide text-4xl font-black leading-[0.95] wd-100 sm:text-6xl">{office.location}.</h2>
              <p className="mt-5 text-lg text-night/75">{office.address}</p>
              <p className="mt-2 text-night/60">Nur wenige Minuten von Linz entfernt.</p>
              <a href={mapsLink} target="_blank" rel="noopener noreferrer" className="group mt-8 inline-flex items-center gap-3 border-b border-night/40 pb-1 font-semibold hover:border-accent hover:text-accent">
                Route planen
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-7">
              <div className="aspect-[4/3] overflow-hidden rounded-[1.25rem]">
                <iframe
                  title="Standort SAX Creative Space"
                  src={`https://www.google.com/maps?q=${encodeURIComponent(office.mapsQuery)}&output=embed`}
                  className="h-full w-full grayscale"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
