"use client";

import { useEffect, useRef, useState } from "react";

export type Step = { title: string; text: string; tag?: string; img?: string };

/**
 * Ablauf als horizontales Band: beim Scrollen wandert es seitlich durch
 * (Desktop). Auf dem Handy stapeln sich die Schritte untereinander.
 */
export default function Process({
  eyebrow,
  title,
  steps,
  tone = "pink",
}: {
  eyebrow: string;
  title: React.ReactNode;
  steps: Step[];
  tone?: "pink" | "dark" | "sunset";
}) {
  const outer = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [x, setX] = useState(0);
  const [pin, setPin] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    const update = () => {
      setPin(mq.matches);
      if (!mq.matches || !outer.current || !track.current) return setX(0);
      const r = outer.current.getBoundingClientRect();
      const total = outer.current.offsetHeight - window.innerHeight;
      const p = Math.min(1, Math.max(0, -r.top / total));
      const max = track.current.scrollWidth - window.innerWidth;
      setX(-p * max);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    mq.addEventListener("change", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      mq.removeEventListener("change", update);
    };
  }, []);

  const bg = { dark: "bg-tar text-white", pink: "bg-pink text-pink-ink", sunset: "bg-sunset text-sunset-ink" }[tone];
  const card = { dark: "bg-white/[0.06] text-white", pink: "bg-white text-tar", sunset: "bg-sunset-paper text-sunset-ink" }[tone];

  return (
    <section ref={outer} className={`relative ${bg}`} style={pin ? { height: `${steps.length * 55 + 60}vh` } : undefined}>
      <div className={pin ? "sticky top-0 flex h-screen flex-col justify-center overflow-hidden" : "py-24"}>
        <div className="wrap-e2">
          <p className="tag-e2 opacity-70">{eyebrow}</p>
          <h2 className="mt-3 font-poster text-6xl font-black uppercase leading-[0.85] sm:text-8xl">{title}</h2>
        </div>
        <div
          ref={track}
          className={`mt-12 flex gap-5 px-5 sm:px-8 lg:px-12 ${pin ? "w-max will-change-transform" : "flex-col"}`}
          style={pin ? { transform: `translate3d(${x}px,0,0)` } : undefined}
        >
          {steps.map((s, i) => (
            <article key={s.title} className={`flex flex-col justify-between rounded-[1.75rem] p-7 sm:p-9 ${card} ${pin ? (steps.some((x) => x.img) ? "w-[26rem]" : "h-[24rem] w-[26rem]") : ""}`}>
              <div className="flex items-start justify-between gap-4">
                <span className="font-poster text-7xl font-black leading-none sm:text-8xl">{String(i + 1).padStart(2, "0")}</span>
                {s.tag && <span className="tag-e2 rounded-full border border-current px-3 py-1 opacity-70">{s.tag}</span>}
              </div>
              {s.img && (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img src={s.img} alt="" loading="lazy" className="mt-6 aspect-[16/10] w-full rounded-xl object-cover" />
              )}
              <div className="mt-6">
                <h3 className="font-poster text-4xl font-black uppercase leading-none">{s.title}</h3>
                <p className="mt-3 leading-relaxed opacity-75">{s.text}</p>
              </div>
            </article>
          ))}
          {pin && <div className="w-[10vw] shrink-0" />}
        </div>
      </div>
    </section>
  );
}
