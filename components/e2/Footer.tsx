import { site } from "@/data/site";
import { BASE, ctaE2, navE2 } from "./links";
import FitText from "@/components/v2/FitText";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-tar text-white">
      <div className="wrap-e2 grid gap-12 pt-20 sm:pt-28 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-serif text-4xl italic leading-tight text-white/90 sm:text-5xl">
            Bis zur nächsten <span className="text-pink">Nacht.</span>
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={`https://wa.me/${site.contact.whatsapp}`} target="_blank" rel="noopener noreferrer" className="rounded-full bg-white px-5 py-3 text-sm font-bold text-tar hover:bg-pink hover:text-white">
              WhatsApp
            </a>
            <a href={`mailto:${site.contact.email}`} className="rounded-full border border-white/25 px-5 py-3 text-sm font-bold hover:border-white">
              {site.contact.email}
            </a>
          </div>
        </div>
        <nav className="grid grid-cols-2 gap-x-8 gap-y-3 text-sm lg:col-span-4 lg:col-start-7" aria-label="Seiten">
          {[...navE2, ctaE2, { label: "Kontakt", href: `${BASE}#kontakt` }].map((l) => (
            <a key={l.href} href={l.href} className="font-semibold text-white/70 hover:text-white">
              {l.label}
            </a>
          ))}
        </nav>
        <div className="space-y-2 text-sm text-white/60 lg:col-span-2">
          <p>{site.contact.address}</p>
          <p>{site.contact.phone}</p>
          <a href={site.socials.instagram} target="_blank" rel="noopener noreferrer" className="block hover:text-white">
            @{site.instagramHandle}
          </a>
        </div>
      </div>
      <div className="wrap-e2 mt-16 overflow-hidden" aria-hidden>
        <FitText className="font-poster font-black uppercase leading-[0.78] text-pink" fallback="22vw">
          SAX EVENTS
        </FitText>
      </div>
      <div className="wrap-e2 flex flex-col gap-3 border-t border-white/10 py-6 text-xs text-white/50 sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} {site.name}. Alle Rechte vorbehalten.</p>
        <div className="flex gap-6">
          <a href="/impressum" className="hover:text-white">Impressum</a>
          <a href="/datenschutz" className="hover:text-white">Datenschutz</a>
        </div>
      </div>
    </footer>
  );
}
