import { site } from "@/data/site";
import Reveal from "@/components/Reveal";
import { ArrowRight, Instagram } from "@/components/Icons";

const tiles = [
  "/images/v2/freaky/l1.jpg",
  "/images/v2/sovu/s4.jpg",
  "/images/v2/freaky/m4.jpg",
  "/images/v2/freaky/l6.jpg",
  "/images/v2/sovu/s8.jpg",
  "/images/v2/freaky/l8.jpg",
];

export default function Insta() {
  const url = site.socials.instagram;
  return (
    <section id="instagram" data-slot="Story" className="relative bg-night py-20 sm:py-28">
      <div className="wrap-v2 grid gap-12 lg:grid-cols-12 lg:items-center">
        <Reveal className="lg:col-span-5">
          <p className="label-v2 flex items-center gap-2 text-accent">
            <Instagram className="h-3.5 w-3.5" /> Instagram
          </p>
          <h2 className="mt-5 font-wide text-5xl font-black leading-[0.9] text-white wd-75 sm:text-7xl">
            Folge dem Wahnsinn.
          </h2>
          <p className="mt-5 max-w-sm font-text text-lg text-white/70">
            Jede Nacht, jeder Moment, jede Crowd — live auf Instagram.
          </p>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="ticket group mt-9 inline-flex items-center gap-3 bg-accent px-8 py-4 font-text font-semibold text-white transition-colors hover:bg-accent-bright"
          >
            @{site.instagramHandle}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </Reveal>

        <div className="grid grid-cols-3 gap-1.5 sm:gap-2 lg:col-span-6 lg:col-start-7">
          {tiles.map((src, i) => (
            <Reveal key={src} delay={i * 0.05}>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`@${site.instagramHandle} auf Instagram`}
                className="group relative block aspect-[4/5] overflow-hidden rounded-xl"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <span className="absolute inset-0 bg-accent/0 mix-blend-multiply transition-colors duration-300 group-hover:bg-accent/40" />
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
