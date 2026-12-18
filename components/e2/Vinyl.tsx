"use client";

import { useEffect, useRef } from "react";

/**
 * Eine Platte mit dem SAX-Badge als Label. Dreht sich langsam — und
 * schneller, je schneller gescrollt wird (wie Scratchen).
 */
export default function Vinyl({ className = "" }: { className?: string }) {
  const disc = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let angle = 0;
    let boost = 0;
    let lastY = window.scrollY;
    let raf = 0;
    const onScroll = () => {
      const y = window.scrollY;
      boost = Math.min(30, boost + Math.abs(y - lastY) * 0.08) * Math.sign(y - lastY || 1);
      lastY = y;
    };
    const tick = () => {
      angle += 0.35 + boost;
      boost *= 0.92;
      if (disc.current) disc.current.style.transform = `rotate(${angle}deg)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div className={`relative aspect-square ${className}`} aria-hidden>
      <div
        ref={disc}
        className="absolute inset-0 rounded-full shadow-[0_30px_80px_rgba(0,0,0,0.45)]"
        style={{
          background:
            "radial-gradient(circle, transparent 30%, rgba(255,255,255,0.05) 30.5%, transparent 31%), repeating-radial-gradient(circle, #111 0px, #111 2px, #1c1c1f 3px, #111 4px), conic-gradient(from 30deg, rgba(255,255,255,0.12), transparent 20%, rgba(255,255,255,0.08) 50%, transparent 70%, rgba(255,255,255,0.12))",
          backgroundBlendMode: "screen, normal, screen",
        }}
      >
        <div className="absolute inset-[30%] flex items-center justify-center rounded-full bg-[#E0218A]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo/logo-white.png" alt="" className="h-[78%] w-[78%] object-contain" />
          <span className="absolute h-[7%] w-[7%] rounded-full bg-[#0E0E10]" />
        </div>
      </div>
    </div>
  );
}
