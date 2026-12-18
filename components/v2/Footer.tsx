import { navLinks, site } from "@/data/site";
import FitText from "./FitText";

const lbl = "label-v2 text-dawn-ink/60";

/**
 * Footer im Morgengrauen. Auf Unterseiten mit `sky` — ein kurzer Himmel,
 * der von Nacht in Dämmerung kippt, damit jede Seite gleich endet.
 */
export default function Footer({ sky = false }: { sky?: boolean }) {
  return (
    <>
      {sky && (
        <div
          aria-hidden
          className="h-48 sm:h-64"
          style={{
            background:
              "linear-gradient(180deg, #0C0A14 0%, #3D1C4A 35%, #8A3A68 60%, #D9788A 82%, #F6D8CB 100%)",
          }}
        />
      )}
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
    </>
  );
}
