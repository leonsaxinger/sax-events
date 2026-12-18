"use client";

import { useLayoutEffect, useRef, type CSSProperties } from "react";

/**
 * Setzt eine Zeile so groß, dass sie exakt die Containerbreite füllt —
 * wie auf einem Flyer, wo jede Zeile auf Satzbreite getrieben wird.
 * `fallback` ist die Schriftgröße vor dem Messen (SSR / ohne JS).
 */
export default function FitText({
  children,
  className = "",
  style,
  fallback = "10vw",
  as: Tag = "span",
}: {
  children: string;
  className?: string;
  style?: CSSProperties;
  fallback?: string;
  as?: "span" | "div";
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const parent = el.parentElement;
    if (!parent) return;

    const fit = () => {
      const avail = parent.clientWidth;
      if (!avail) return;
      el.style.fontSize = "100px";
      const w = el.getBoundingClientRect().width;
      if (w) el.style.fontSize = `${(avail / w) * 100 * 0.995}px`;
    };

    fit();
    document.fonts?.ready.then(fit);
    const ro = new ResizeObserver(fit);
    ro.observe(parent);
    return () => ro.disconnect();
  }, [children]);

  return (
    <Tag className="block">
      <span
        ref={ref}
        className={`inline-block whitespace-nowrap ${className}`}
        style={{ fontSize: fallback, ...style }}
      >
        {children}
      </span>
    </Tag>
  );
}
