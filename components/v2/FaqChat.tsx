"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/data/site";
import { ArrowRight, WhatsApp } from "@/components/Icons";

/* Gleiche Fragen & Antworten wie bisher. */
const faqs: { q: string; a: string; link?: { label: string; href: string } }[] = [
  {
    q: "Wo seid ihr buchbar?",
    a: "In ganz Österreich und Deutschland — von Clubs über Festivals bis zu Privat- und Firmenfeiern.",
  },
  {
    q: "Was kostet ein Event?",
    a: "Jedes Konzept ist individuell. Sag uns Rahmen, Datum und Location — du bekommst ein faires, transparentes Angebot.",
  },
  {
    q: "Was bringt ihr alles mit?",
    a: "Das komplette Programm: Showacts, Tänzerinnen, Hostessen, Deko & Material. Licht und Technik stellt die Location — wir bringen die Show und die Crew.",
  },
  {
    q: "Wer steht hinter den Shows?",
    a: "Ein großes Team aus Showacts, Tänzerinnen und Promo-Crew sorgt für die richtige Energie — auf der Bühne und auf Social Media.",
    link: { label: "Zum Team", href: "/team" },
  },
  {
    q: "Wie schnell bekomme ich eine Antwort?",
    a: "Per WhatsApp meist innerhalb weniger Stunden. Über das Formular spätestens am nächsten Werktag.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

/**
 * FAQ als Chatverlauf — so, wie die meisten ohnehin mit uns reden.
 * Offene Fragen stehen unten als Vorschläge; Antippen stellt die Frage.
 */
export default function FaqChat() {
  const [asked, setAsked] = useState<number[]>([0]);
  const [typing, setTyping] = useState<number | null>(null);
  const log = useRef<HTMLDivElement>(null);

  const ask = (i: number) => {
    if (asked.includes(i) || typing !== null) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setAsked((a) => [...a, i]);
    if (reduce) return;
    setTyping(i);
    window.setTimeout(() => setTyping(null), 700);
  };

  useEffect(() => {
    const el = log.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [asked, typing]);

  const open = faqs.map((_, i) => i).filter((i) => !asked.includes(i));

  return (
    <section id="faq" data-slot="Fragen" className="relative bg-night py-32 sm:py-48">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <div className="wrap-v2 grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="label-v2 text-accent">FAQ</p>
          <h2 className="mt-5 font-wide text-5xl font-black leading-[0.9] text-white wd-125 sm:text-7xl">
            Kurz <span className="font-serif font-normal normal-case italic text-accent">erklärt.</span>
          </h2>
          <p className="mt-5 max-w-xs font-text text-lg text-white/70">
            Noch Fragen offen? Schreib uns einfach direkt.
          </p>
          <a
            href={`https://wa.me/${site.contact.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-8 inline-flex items-center gap-3 border-b border-white/30 pb-1 font-text font-semibold text-white transition-colors hover:border-[#25D366] hover:text-[#25D366]"
          >
            <WhatsApp className="h-5 w-5" />
            Frag uns direkt
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        <div className="lg:col-span-7 lg:col-start-6">
          <div className="overflow-hidden rounded-[1.75rem] border border-white/10 bg-night-3/60">
            <div className="flex items-center gap-3 border-b border-white/10 px-5 py-4">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent font-wide text-[0.6rem] font-black text-white wd-125">SAX</span>
              <span className="label-v2 text-white/45">Fragen & Antworten</span>
            </div>

            <div ref={log} aria-live="polite" className="max-h-[30rem] space-y-3 overflow-y-auto px-4 py-6 sm:px-6">
              {asked.map((i) => (
                <div key={i} className="space-y-3">
                  <p className="ml-auto w-fit max-w-[80%] rounded-2xl rounded-br-md bg-accent px-4 py-3 font-text text-[0.95rem] font-medium text-white">
                    {faqs[i].q}
                  </p>
                  {typing === i ? (
                    <p className="flex w-fit gap-1 rounded-2xl rounded-bl-md bg-white/10 px-4 py-4" aria-label="schreibt …">
                      {[0, 1, 2].map((d) => (
                        <span key={d} className="h-1.5 w-1.5 animate-bounce rounded-full bg-white/60" style={{ animationDelay: `${d * 120}ms` }} />
                      ))}
                    </p>
                  ) : (
                    <div className="w-fit max-w-[85%] rounded-2xl rounded-bl-md bg-white/10 px-4 py-3 font-text text-[0.95rem] leading-relaxed text-white/90">
                      {faqs[i].a}
                      {faqs[i].link && (
                        <a href={faqs[i].link!.href} className="mt-2 flex items-center gap-2 font-semibold text-accent-bright hover:underline">
                          {faqs[i].link!.label} <ArrowRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="border-t border-white/10 px-4 py-4 sm:px-6">
              {open.length ? (
                <div className="flex flex-wrap gap-2">
                  {open.map((i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => ask(i)}
                      className="rounded-full border border-white/20 px-4 py-2 text-left font-text text-sm text-white/85 transition-colors hover:border-accent hover:text-white"
                    >
                      {faqs[i].q}
                    </button>
                  ))}
                </div>
              ) : (
                <a
                  href={`https://wa.me/${site.contact.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 font-text text-sm text-white/70 hover:text-[#25D366]"
                >
                  <WhatsApp className="h-4 w-4" /> Deine Frage war nicht dabei? Schreib uns auf WhatsApp.
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
