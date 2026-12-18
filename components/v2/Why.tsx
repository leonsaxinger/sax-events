import { nightlife } from "@/data/site";
import Reveal from "@/components/Reveal";
import { ArrowRight } from "@/components/Icons";

/** "wird leiser." — jeder Buchstabe dünner und blasser: die Lautstärke
 *  fährt herunter, mitten im Satz. */
function Fading({ text }: { text: string }) {
  const chars = Array.from(text);
  const n = chars.length - 1 || 1;
  return (
    <span aria-label={text}>
      {chars.map((c, i) => {
        const t = i / n;
        return (
          <span
            key={i}
            aria-hidden
            style={{ fontWeight: Math.round(900 - t * 780), opacity: 1 - t * 0.72 }}
          >
            {c}
          </span>
        );
      })}
    </span>
  );
}

export default function Why() {
  return (
    <section id="warum" data-slot="Warum" className="relative bg-night py-28 sm:py-40">
      <div className="wrap-v2">
        <Reveal>
          <p className="label-v2 text-accent">{nightlife.eyebrow}</p>
          <h2 className="mt-6 font-wide text-[13vw] font-black leading-[0.9] tracking-[-0.01em] text-white wd-75 sm:text-[9vw] lg:text-[8.2rem]">
            {nightlife.heading}
            <br />
            <span className="wd-100">
              <Fading text={nightlife.headingAccent} />
            </span>
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-12 lg:mt-24 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="font-text text-xl leading-relaxed text-white/85 sm:text-2xl">{nightlife.body}</p>
          </Reveal>
          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-7 lg:col-start-6">
            {nightlife.points.map((pt, i) => (
              <Reveal key={pt.title} delay={i * 0.08} className="border-t border-white/15 pt-5">
                <h3 className="font-wide text-lg font-bold text-white wd-100">{pt.title}</h3>
                <p className="mt-3 font-text text-[0.95rem] leading-relaxed text-white/60">{pt.text}</p>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Die Antwort */}
        <div className="mt-28 grid items-end gap-10 sm:mt-40 lg:grid-cols-12 lg:gap-0">
          <Reveal className="relative lg:col-span-5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={nightlife.image}
              alt="Crowd bei einem SAX-Event"
              loading="lazy"
              className="aspect-[4/5] w-full rounded-[1.25rem] object-cover"
            />
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7 lg:pb-4 lg:pl-4">
            <h3 className="font-wide text-5xl font-black leading-[0.92] text-white wd-100 sm:text-7xl lg:text-[5.2rem]">
              {nightlife.solutionHeading.replace(/\.$/, "")}
              <span className="text-accent">.</span>
            </h3>
            <p className="mt-8 max-w-lg font-text text-lg leading-relaxed text-white/75">
              {nightlife.solutionBody}
            </p>
            <a
              href="/team"
              className="group mt-10 inline-flex items-center gap-3 border-b border-accent pb-2 font-text font-semibold text-white transition-colors hover:text-accent"
            >
              Von jung für jung — unser Team
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
