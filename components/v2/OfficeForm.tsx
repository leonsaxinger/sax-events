"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/data/site";
import { ArrowRight, Check, WhatsApp } from "@/components/Icons";

const field =
  "w-full border-0 border-b border-night/25 bg-transparent px-0 py-3 text-lg text-night placeholder:text-night/35 transition-colors focus:border-accent focus:outline-none focus:ring-0";
const lbl = "label-v2 text-night/55";

/** Buchungsanfrage für den Creative Space — gleiche Felder wie bisher. */
export default function OfficeForm() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const g = (k: string) => String(d.get(k) || "");
    const subject = encodeURIComponent(`Space-Anfrage: ${g("purpose") || "Creative Space"} — ${g("date")}`);
    const body = encodeURIComponent(
      [
        `Name: ${g("name")}`,
        `E-Mail: ${g("email")}`,
        `Telefon: ${g("phone")}`,
        `Wunschtermin: ${g("date")}`,
        `Zweck: ${g("purpose")}`,
        `Personen: ${g("people")}`,
        "",
        g("message"),
      ].join("\n")
    );
    window.location.href = `mailto:${site.contact.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section id="anfrage" className="py-32 sm:py-44">
      <div className="wrap-v2 grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="label-v2 text-accent">Verfügbarkeit anfragen</p>
          <h2 className="mt-5 font-wide text-5xl font-black leading-[0.92] wd-100 sm:text-6xl">
            Sichere dir deinen <span className="text-accent">Termin.</span>
          </h2>
          <p className="mt-6 max-w-md text-lg text-night/70">
            Trag deinen Wunschtermin ein — wir melden uns mit Verfügbarkeit und Angebot. Schneller geht&apos;s
            per WhatsApp.
          </p>
          <a
            href={`https://wa.me/${site.contact.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="ticket group mt-9 inline-flex items-center gap-3 bg-night px-8 py-4 font-semibold text-white transition-colors hover:bg-accent"
          >
            <WhatsApp className="h-5 w-5" />
            Per WhatsApp anfragen
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <p className="mt-8 text-night/70">
            Oder direkt:{" "}
            <a href={`mailto:${site.contact.email}`} className="text-accent-deep underline underline-offset-4">
              {site.contact.email}
            </a>
          </p>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          {sent ? (
            <div className="flex h-full flex-col items-start justify-center py-10">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-accent text-white">
                <Check className="h-7 w-7" />
              </span>
              <h3 className="mt-6 font-wide text-3xl font-black wd-125">Fast geschafft!</h3>
              <p className="mt-3 max-w-sm text-night/70">
                Dein E-Mail-Programm öffnet sich mit der fertigen Anfrage. Abschicken — wir bestätigen die
                Verfügbarkeit.
              </p>
              <button type="button" onClick={() => setSent(false)} className="mt-6 font-semibold text-accent-deep underline underline-offset-4">
                Neue Anfrage
              </button>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
              <label className="block">
                <span className={lbl}>Name *</span>
                <input name="name" required autoComplete="name" placeholder="Dein Name" className={field} />
              </label>
              <label className="block">
                <span className={lbl}>E-Mail *</span>
                <input name="email" type="email" required autoComplete="email" placeholder="name@beispiel.at" className={field} />
              </label>
              <label className="block">
                <span className={lbl}>Wunschtermin *</span>
                <input name="date" type="date" required className={`${field} [color-scheme:light]`} />
              </label>
              <label className="block">
                <span className={lbl}>Zweck</span>
                <select name="purpose" defaultValue="" className={`${field} [color-scheme:light]`}>
                  <option value="" disabled>Bitte wählen</option>
                  <option>Meeting</option>
                  <option>Coworking</option>
                  <option>Workshop</option>
                  <option>Shooting</option>
                  <option>Content Creation</option>
                  <option>Tanz</option>
                  <option>Yoga</option>
                  <option>Proben / Creative Work</option>
                  <option>Sonstiges</option>
                </select>
              </label>
              <label className="block">
                <span className={lbl}>Personen</span>
                <input name="people" type="number" min="1" placeholder="z.B. 8" className={field} />
              </label>
              <label className="block">
                <span className={lbl}>Telefon</span>
                <input name="phone" type="tel" autoComplete="tel" placeholder="Optional" className={field} />
              </label>
              <label className="block sm:col-span-2">
                <span className={lbl}>Nachricht</span>
                <textarea name="message" rows={3} placeholder="Was hast du vor?" className={`${field} resize-none`} />
              </label>
              <div className="sm:col-span-2">
                <button type="submit" className="ticket group inline-flex items-center gap-3 bg-accent px-8 py-4 font-semibold text-white transition-colors hover:bg-accent-deep">
                  Anfrage senden
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
