"use client";

import { useEffect, useState } from "react";

/**
 * Die Seite ist eine Nacht: Scrollen = Zeit. Oben 22:00 (Einlass),
 * unten 05:30 (Morgengrauen beim Kontakt). Desktop: vertikale Leiste am
 * linken Rand mit Stunden-Ticks. Mobile: kleine Uhr unten links.
 * Sektionen tragen `data-slot="…"` — das ist das Label neben der Uhr.
 */
const START = 22 * 60; // 22:00
const SPAN = 7 * 60 + 30; // bis 05:30
const HOURS = [22, 23, 0, 1, 2, 3, 4, 5];

function fmt(min: number) {
  const m = Math.round(min) % (24 * 60);
  const h = Math.floor(m / 60);
  return `${String(h).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;
}

export default function NightClock() {
  const [p, setP] = useState(0);
  const [slot, setSlot] = useState("Einlass");

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setP(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
      const mid = window.innerHeight * 0.5;
      const slots = document.querySelectorAll<HTMLElement>("[data-slot]");
      let current = slots[0]?.dataset.slot ?? "";
      slots.forEach((s) => {
        if (s.getBoundingClientRect().top <= mid) current = s.dataset.slot ?? current;
      });
      setSlot(current);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const time = fmt(START + p * SPAN);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-40 text-white mix-blend-difference">
      {/* Desktop-Leiste */}
      <div className="absolute bottom-[14vh] left-6 top-[22vh] hidden w-10 lg:block">
        <div className="absolute bottom-0 left-[5px] top-0 w-px bg-white/25" />
        {HOURS.map((h) => {
          const at = (((h < 12 ? h + 24 : h) * 60 - START) / SPAN) * 100;
          return (
            <div key={h} className="absolute left-0 flex items-center gap-2" style={{ top: `${at}%` }}>
              <span className="h-px w-[11px] bg-white/50" />
              <span className="font-mono text-[0.55rem] text-white/50">{String(h).padStart(2, "0")}</span>
            </div>
          );
        })}
        <div
          className="absolute left-0 flex -translate-y-1/2 items-center gap-2"
          style={{ top: `${p * 100}%` }}
        >
          <span className="h-[11px] w-[11px] rounded-full bg-white" />
        </div>
      </div>

      {/* Uhr */}
      <div className="absolute right-[5.25rem] top-[1.45rem] flex items-baseline gap-3 md:hidden">
        <span className="font-mono text-[0.72rem] font-medium tabular-nums">{time}</span>
      </div>
      <div className="absolute bottom-6 left-6 hidden items-baseline gap-3 md:flex">
        <span className="font-mono text-base font-medium tabular-nums tracking-tight">{time}</span>
        <span className="label-v2 text-white/70">{slot}</span>
      </div>
    </div>
  );
}
