import { nightlife } from "@/data/site";
import Reveal from "@/components/Reveal";
import { ArrowRight } from "@/components/Icons";

export default function Why() {
  return (
    <section data-slot="Antwort" className="relative bg-night py-32 sm:py-48">
      <div className="wrap-v2">
        <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-0">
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
              <span className="font-serif font-normal normal-case italic">{nightlife.solutionHeading.replace(/\.$/, "")}</span>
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
