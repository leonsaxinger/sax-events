"use client";

import { useEffect, useState } from "react";
import { site } from "@/data/site";
import { BASE, ctaE2, navE2 } from "./links";
import { Instagram, WhatsApp } from "@/components/Icons";

/** Schwebende Pille oben — wie ein Bändchen am Handgelenk. */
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
      <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-5">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 rounded-full bg-tar/90 py-2 pl-5 pr-2 text-white shadow-[0_10px_40px_rgba(0,0,0,0.35)] backdrop-blur-md">
          <a href={BASE} className="font-poster text-2xl font-black uppercase leading-none tracking-tight">
            SAX<span className="text-pink">●</span>Events
          </a>
          <nav className="hidden items-center gap-6 lg:flex" aria-label="Hauptnavigation">
            {navE2.map((l) => (
              <a key={l.href} href={l.href} className="text-sm font-semibold text-white/80 transition-colors hover:text-white">
                {l.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a
              href={ctaE2.href}
              className="rounded-full bg-pink px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-white hover:text-tar"
            >
              {ctaE2.label}
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Menü öffnen"
              aria-expanded={open}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 lg:hidden"
            >
              <span className="flex flex-col gap-1">
                <span className="h-0.5 w-4 bg-white" />
                <span className="h-0.5 w-4 bg-white" />
              </span>
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div role="dialog" aria-modal="true" aria-label="Menü" className="fixed inset-0 z-[60] flex flex-col bg-pink text-tar lg:hidden">
          <div className="flex items-center justify-between px-6 py-6">
            <span className="font-poster text-2xl font-black uppercase">SAX●Events</span>
            <button type="button" onClick={() => setOpen(false)} autoFocus className="rounded-full bg-tar px-4 py-2 text-sm font-bold text-white">
              Schließen
            </button>
          </div>
          <nav className="flex flex-1 flex-col justify-center gap-1 px-6" aria-label="Hauptnavigation">
            {[...navE2, ctaE2].map((l) => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="font-poster text-[17vw] font-black uppercase leading-[0.9]">
                {l.label}
              </a>
            ))}
          </nav>
          <div className="flex gap-6 px-6 py-6 text-sm font-semibold">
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
