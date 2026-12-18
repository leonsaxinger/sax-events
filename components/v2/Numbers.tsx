"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { partners, site, stats } from "@/data/site";
import PartnerItem from "@/components/PartnerItem";
import { ArrowRight, Instagram } from "@/components/Icons";

function Count({ to, decimals, active }: { to: number; decimals: number; active: boolean }) {
  const reduce = useReducedMotion();
  const [v, setV] = useState(reduce ? to : 0);
  useEffect(() => {
    if (!active || reduce) return;
    const c = animate(0, to, { duration: 1.6, ease: [0.22, 1, 0.36, 1], onUpdate: setV });
    return () => c.stop();
  }, [active, reduce, to]);
  return <>{v.toLocaleString("de-AT", { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}</>;
}

/** Zahlen wie eine Anzeigetafel: Zeile für Zeile, Zahl links, Bedeutung rechts. */
export default function Numbers() {
  const ref = useRef<HTMLDivElement>(null);
  const active = useInView(ref, { once: true, margin: "-120px" });

  return (
    <section id="zahlen" data-slot="Reichweite" className="relative bg-night pb-24 sm:pb-32">
      <div className="wrap-v2">
        <div className="flex flex-col justify-between gap-6 border-t border-white/15 pt-6 sm:flex-row sm:items-baseline">
          <p className="label-v2 text-accent">Reichweite, die spricht</p>
          <h2 className="font-text text-lg text-white/70">Unsere Zahlen auf Social Media.</h2>
        </div>

        <div ref={ref} className="mt-6">
          {stats.map((s) => (
            <div
              key={s.label}
              className="group grid grid-cols-[1fr_auto] items-baseline gap-4 border-b border-white/10 py-3 sm:py-2"
            >
              <span className="font-wide whitespace-nowrap text-[14vw] font-black leading-[0.95] text-white wd-125 transition-colors duration-300 group-hover:text-accent sm:text-[10vw] lg:text-[8.5rem]">
                <Count to={s.to} decimals={s.decimals} active={active} />
                <span className="whitespace-nowrap wd-50">{s.suffix}</span>
              </span>
              <span className="label-v2 max-w-[9rem] text-right text-white/60 sm:max-w-none">{s.label}</span>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
          <a
            href={site.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 font-text font-semibold text-white"
          >
            <Instagram className="h-5 w-5 text-accent" />
            <span className="border-b border-white/30 pb-1 transition-colors group-hover:border-accent">Sieh selbst auf Instagram</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>

          <div className="flex flex-wrap items-center gap-x-10 gap-y-6">
            <span className="label-v2 text-white/50">Unsere Partner</span>
            {partners.map((p) => (
              <PartnerItem key={p.name} name={p.name} logo={p.logo} mode={p.mode} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
