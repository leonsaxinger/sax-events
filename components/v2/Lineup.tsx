import { services } from "@/data/site";
import Reveal from "@/components/Reveal";

/**
 * Leistungen gesetzt wie ein Festival-Line-up-Plakat: zentriert,
 * Zeile für Zeile in wechselnder Breite.
 */
const cuts = ["wd-150", "wd-50", "wd-125", "wd-75"];

export default function Lineup() {
  return (
    <section id="leistungen" data-slot="Line-up" className="relative overflow-hidden bg-night-2 py-32 sm:py-48">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-[28rem] w-[60rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 blur-3xl"
        style={{ background: "radial-gradient(ellipse, rgba(91,75,255,0.35), transparent 70%)" }}
      />
      <div className="wrap-v2 relative text-center">
        <Reveal>
          <p className="label-v2 text-white/60">Was wir machen · Alles aus einer Hand</p>
          <h2 className="mx-auto mt-5 max-w-3xl font-text text-2xl leading-snug text-white sm:text-3xl">
            Vom ersten Reel bis zum letzten Song. Marketing, das vorglüht. Programm, das abliefert.
          </h2>
        </Reveal>

        <ul className="mt-16 sm:mt-24">
          {services.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 0.06} className="border-t border-white/10 py-8 last:border-b sm:py-10">
              <h3
                className={`font-wide font-black uppercase leading-[0.95] ${cuts[i % cuts.length]} ${
                  i === 0 ? "text-[9vw] text-accent sm:text-[6.5vw] lg:text-[5.6rem]" : "text-[8vw] text-white sm:text-[5vw] lg:text-[4.2rem]"
                }`}
              >
                {s.title}
              </h3>
              <p className="mx-auto mt-4 max-w-lg font-text leading-relaxed text-white/65">{s.description}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
