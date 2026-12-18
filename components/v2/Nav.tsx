"use client";

import { useEffect, useState } from "react";
import { navLinks, site } from "@/data/site";
import { Instagram, WhatsApp } from "@/components/Icons";

/**
 * Navigation ohne Kasten: weiße Schrift mit mix-blend-difference, dadurch
 * lesbar über Video, Nacht und Morgengrauen gleichermaßen.
 */
export default function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 text-white mix-blend-difference">
        <div className="wrap-v2 flex items-center justify-between py-5">
          <a href="/" aria-label="SAX-Events Startseite" className="block">
            <span className="font-wide text-lg font-black uppercase tracking-tight wd-125 sm:text-xl">SAX·Events</span>
          </a>
          <nav className="hidden items-center gap-8 md:flex" aria-label="Hauptnavigation">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="group relative font-mono text-[0.72rem] uppercase tracking-[0.12em]"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-white transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => setOpen(true)}
            className="font-mono text-[0.72rem] uppercase tracking-[0.12em] md:hidden"
            aria-expanded={open}
            aria-controls="v2-menu"
          >
            Menü
          </button>
        </div>
      </header>

      {open && (
        <div id="v2-menu" role="dialog" aria-modal="true" aria-label="Menü" className="fixed inset-0 z-[60] flex flex-col bg-night text-white md:hidden">
          <div className="wrap-v2 flex items-center justify-between py-5">
            <span className="font-wide text-lg font-black uppercase tracking-tight wd-125">SAX·Events</span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="font-mono text-[0.72rem] uppercase tracking-[0.12em]"
              autoFocus
            >
              Schließen
            </button>
          </div>
          <nav className="wrap-v2 mt-8 flex flex-1 flex-col gap-1" aria-label="Hauptnavigation">
            {navLinks.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`font-wide text-[13vw] font-extrabold uppercase leading-[1.02] ${i % 2 ? "wd-50" : "wd-125"}`}
              >
                {l.label}
              </a>
            ))}
          </nav>
          <div className="wrap-v2 flex items-center gap-6 border-t border-white/10 py-6 text-sm text-white/70">
            <a href={`https://wa.me/${site.contact.whatsapp}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
              <WhatsApp className="h-4 w-4" /> WhatsApp
            </a>
            <a href={site.socials.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
              <Instagram className="h-4 w-4" /> @{site.instagramHandle}
            </a>
          </div>
        </div>
      )}
    </>
  );
}
