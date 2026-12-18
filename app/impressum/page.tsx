import type { Metadata } from "next";
import Nav from "@/components/v2/Nav";
import Footer from "@/components/v2/Footer";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Impressum — SAX-Events",
  robots: { index: false },
};

export default function ImpressumPage() {
  return (
    <div className="overflow-x-clip bg-night font-text text-white">
      <Nav />
      <main className="pt-32 sm:pt-40">
        <section className="wrap-v2 pb-24 sm:pb-32">
          <h1 className="font-wide text-6xl font-black leading-[0.9] wd-50 sm:text-8xl">
            Impressum
          </h1>

          <div className="mt-10 max-w-2xl space-y-8 text-white/75">
            <div>
              <h2 className="label-v2 text-accent">
                Medieninhaber &amp; für den Inhalt verantwortlich
              </h2>
              <p className="mt-3 leading-relaxed">
                {site.contact.owner}
                <br />
                {site.contact.address}
              </p>
            </div>

            <div>
              <h2 className="label-v2 text-accent">
                Kontakt
              </h2>
              <p className="mt-3 leading-relaxed">
                Telefon:{" "}
                <a href={`tel:${site.contact.phone.replace(/\s/g, "")}`} className="cursor-pointer text-accent hover:text-accent-bright">
                  {site.contact.phone}
                </a>
                <br />
                E-Mail:{" "}
                <a href={`mailto:${site.contact.email}`} className="cursor-pointer text-accent hover:text-accent-bright">
                  {site.contact.email}
                </a>
              </p>
            </div>

            <div>
              <h2 className="label-v2 text-accent">
                Unternehmensgegenstand
              </h2>
              <p className="mt-3 leading-relaxed">
                Eventagentur — Planung und Durchführung von Veranstaltungen,
                Partyanimation und Entertainment.
              </p>
            </div>

            {/* TODO: Falls vorhanden ergänzen: UID-Nummer, Gewerbeberechtigung,
                Mitgliedschaften (WKO), zuständige Behörde. */}

            <p className="text-sm text-white/50">
              Hinweis: Dieses Impressum ist eine Grundlage und sollte vor
              Veröffentlichung rechtlich geprüft und ggf. um UID, Gewerbeangaben
              etc. ergänzt werden.
            </p>
          </div>
        </section>
      </main>
      <Footer sky />
    </div>
  );
}
