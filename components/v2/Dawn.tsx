"use client";

import { useState, type FormEvent } from "react";
import { navLinks, site } from "@/data/site";
import FitText from "./FitText";
import { ArrowRight, Check, Facebook, Instagram, Mail, Phone, Pin, TikTok, WhatsApp, YouTube } from "@/components/Icons";

const socialLinks = [
  { key: "instagram", label: "Instagram", Icon: Instagram, url: site.socials.instagram },
  { key: "tiktok", label: "TikTok", Icon: TikTok, url: site.socials.tiktok },
  { key: "youtube", label: "YouTube", Icon: YouTube, url: site.socials.youtube },
  { key: "facebook", label: "Facebook", Icon: Facebook, url: site.socials.facebook },
].filter((s) => s.url && s.url.trim() !== "");

const field =
  "w-full border-0 border-b border-dawn-ink/25 bg-transparent px-0 py-3 font-text text-lg text-dawn-ink placeholder:text-dawn-ink/35 transition-colors focus:border-accent focus:outline-none focus:ring-0";
const lbl = "label-v2 text-dawn-ink/60";

function readForm(form: HTMLFormElement) {
  const d = new FormData(form);
  const g = (k: string) => String(d.get(k) || "");
  return { name: g("name"), email: g("email"), phone: g("phone"), eventType: g("eventType"), date: g("date"), message: g("message") };
}

/**
 * Morgengrauen: Kontakt + Footer. Der Himmel kippt von Nacht zu Dämmerung —
 * das Ende der Nacht ist der Anfang des Gesprächs.
 */
export default function Dawn() {
  const [sent, setSent] = useState<false | "mail" | "wa">(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = readForm(e.currentTarget);
    const subject = encodeURIComponent(`Anfrage von ${f.name} — ${f.eventType || "Event"}`);
    const body = encodeURIComponent(
      [`Name: ${f.name}`, `E-Mail: ${f.email}`, `Telefon: ${f.phone}`, `Art des Events: ${f.eventType}`, `Wunschdatum: ${f.date}`, "", f.message].join("\n")
    );
    window.location.href = `mailto:${site.contact.email}?subject=${subject}&body=${body}`;
    setSent("mail");
  };

  const onWhatsApp = (e: React.MouseEvent<HTMLButtonElement>) => {
    const form = e.currentTarget.closest("form");
    if (!form || !form.reportValidity()) return;
    const f = readForm(form);
    const lines = [`Hi SAX-Events! Ich möchte anfragen:`, ``, `Name: ${f.name}`];
    if (f.eventType) lines.push(`Event: ${f.eventType}`);
    if (f.date) lines.push(`Wunschdatum: ${f.date}`);
    lines.push(``, f.message);
    window.open(`https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener");
    setSent("wa");
  };

  return (
    <div className="relative">
      {/* Der Himmel */}
      <div
        aria-hidden
        className="h-[55vh] sm:h-[70vh]"
        style={{
          background:
            "linear-gradient(180deg, #0C0A14 0%, #1B1230 22%, #3D1C4A 42%, #8A3A68 62%, #D9788A 80%, #F2B4A2 92%, #F6D8CB 100%)",
        }}
      />

      <section id="kontakt" data-slot="Morgengrauen" className="relative bg-dawn pb-24 text-dawn-ink sm:pb-32">
        <div className="wrap-v2">
          <p className="label-v2 text-accent-deep">Kontakt</p>
          <h2 className="mt-5 max-w-6xl font-wide text-[11vw] font-black leading-[0.92] wd-100 sm:text-7xl lg:text-[6.5rem]">
            Lass uns deine Nacht <span className="text-accent wd-75 sm:wd-125">unvergesslich</span> machen.
          </h2>
        </div>
        <div className="wrap-v2 mt-12 grid gap-16 lg:mt-20 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-5">
            <p className=" max-w-md font-text text-lg leading-relaxed text-dawn-ink/75">
              Erzähl uns kurz, was du planst — wir melden uns schnell mit einem passenden Vorschlag.
            </p>

            <a
              href={`https://wa.me/${site.contact.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="ticket group mt-9 inline-flex items-center gap-3 bg-dawn-ink px-8 py-4 font-text font-semibold text-dawn transition-colors hover:bg-accent hover:text-white"
            >
              <WhatsApp className="h-5 w-5" />
              Direkt per WhatsApp
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>

            <div className="mt-12 space-y-3 font-text text-dawn-ink/80">
              <a href={`mailto:${site.contact.email}`} className="flex items-center gap-3 hover:text-accent">
                <Mail className="h-4 w-4" /> {site.contact.email}
              </a>
              <a href={`tel:${site.contact.phone.replace(/\s/g, "")}`} className="flex items-center gap-3 hover:text-accent">
                <Phone className="h-4 w-4" /> {site.contact.phone}
              </a>
              <p className="flex items-center gap-3">
                <Pin className="h-4 w-4" /> {site.contact.region}
              </p>
            </div>
            {socialLinks.length > 0 && (
              <div className="mt-6 flex gap-2">
                {socialLinks.map(({ key, label, Icon, url }) => (
                  <a key={key} href={url} target="_blank" rel="noopener noreferrer" aria-label={label} className="flex h-10 w-10 items-center justify-center rounded-full border border-dawn-ink/20 transition-colors hover:border-accent hover:text-accent">
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            {sent ? (
              <div className="flex h-full flex-col items-start justify-center py-10">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-accent text-white">
                  <Check className="h-7 w-7" />
                </span>
                <h3 className="mt-6 font-wide text-3xl font-black wd-125">Fast geschafft!</h3>
                <p className="mt-3 max-w-sm font-text text-dawn-ink/75">
                  {sent === "wa"
                    ? "WhatsApp öffnet sich mit deiner fertigen Anfrage. Einfach abschicken — wir melden uns."
                    : "Dein E-Mail-Programm öffnet sich mit der fertigen Anfrage. Einfach abschicken — wir melden uns."}
                </p>
                <button type="button" onClick={() => setSent(false)} className="mt-6 font-text font-semibold text-accent-deep underline underline-offset-4">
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
                  <span className={lbl}>Telefon</span>
                  <input name="phone" type="tel" autoComplete="tel" placeholder="Optional" className={field} />
                </label>
                <label className="block">
                  <span className={lbl}>Art des Events</span>
                  <select name="eventType" defaultValue="" className={`${field} [color-scheme:light]`}>
                    <option value="" disabled>Bitte wählen</option>
                    <option>FREAKY</option>
                    <option>Clubnight</option>
                    <option>Festival</option>
                    <option>Firmenfeier</option>
                    <option>Eigenes Konzept</option>
                    <option>Sonstiges</option>
                  </select>
                </label>
                <label className="block sm:col-span-2">
                  <span className={lbl}>Wunschdatum</span>
                  <input name="date" type="date" className={`${field} [color-scheme:light]`} />
                </label>
                <label className="block sm:col-span-2">
                  <span className={lbl}>Nachricht *</span>
                  <textarea name="message" required rows={3} placeholder="Erzähl uns von deinem Event …" className={`${field} resize-none`} />
                </label>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-4 sm:col-span-2">
                  <button type="submit" className="ticket group inline-flex items-center gap-3 bg-accent px-8 py-4 font-text font-semibold text-white transition-colors hover:bg-accent-deep">
                    Per E-Mail senden
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                  <button type="button" onClick={onWhatsApp} className="inline-flex items-center gap-2 border-b border-dawn-ink/40 pb-1 font-text font-semibold transition-colors hover:border-[#128C4A] hover:text-[#128C4A]">
                    <WhatsApp className="h-4 w-4" /> Per WhatsApp senden
                  </button>
                </div>
                <p className="font-text text-xs text-dawn-ink/55 sm:col-span-2">
                  Mit dem Absenden stimmst du der Verarbeitung deiner Daten zur Bearbeitung der Anfrage zu.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      <footer className="bg-dawn text-dawn-ink">
        <div className="wrap-v2 grid gap-10 border-t border-dawn-ink/15 py-12 font-text text-sm sm:grid-cols-3 lg:grid-cols-[1fr_1fr_1fr_auto]">
          <div className="space-y-2">
            <p className={lbl}>Kontakt</p>
            <a href={`mailto:${site.contact.email}`} className="block hover:text-accent">{site.contact.email}</a>
            <a href={`https://wa.me/${site.contact.whatsapp}`} target="_blank" rel="noopener noreferrer" className="block hover:text-accent">{site.contact.phone}</a>
            <p className="text-dawn-ink/60">{site.contact.address}</p>
          </div>
          <nav className="space-y-2" aria-label="Seiten">
            <p className={lbl}>Seiten</p>
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className="block hover:text-accent">{l.label}</a>
            ))}
          </nav>
          <div className="space-y-2">
            <p className={lbl}>Folge uns</p>
            <a href={site.socials.instagram} target="_blank" rel="noopener noreferrer" className="block hover:text-accent">@{site.instagramHandle}</a>
            <p className="max-w-xs text-dawn-ink/60">Jede Nacht, jeder Moment, jede Crowd — live auf Instagram.</p>
          </div>
          {/* Das Badge-Logo dreht sich langsam wie eine Platte */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo/logo-white.png"
            alt="SAX-Events Logo"
            style={{ filter: "brightness(0)" }}
            className="hidden h-32 w-32 opacity-85 animate-[spin_24s_linear_infinite] motion-reduce:animate-none lg:block"
          />
        </div>
        <div className="wrap-v2 overflow-hidden" aria-hidden>
          <FitText className="font-wide font-black uppercase leading-[0.8] text-dawn-ink wd-150" fallback="15vw">SAX·EVENTS</FitText>
        </div>
        <div className="wrap-v2 flex flex-col gap-3 pb-20 pt-6 font-text text-xs text-dawn-ink/60 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. Alle Rechte vorbehalten.</p>
          <div className="flex gap-6">
            <a href="/impressum" className="hover:text-dawn-ink">Impressum</a>
            <a href="/datenschutz" className="hover:text-dawn-ink">Datenschutz</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
