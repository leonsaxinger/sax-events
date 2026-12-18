import type { Metadata } from "next";
import Nav from "@/components/e2/Nav";
import Footer from "@/components/e2/Footer";
import NightBuilder from "@/components/e2/NightBuilder";

export const metadata: Metadata = {
  title: "Bau dir deine Nacht — Entwurf 2 — SAX-Events",
  robots: { index: false },
};

export default function BuildPage() {
  return (
    <div className="overflow-x-clip bg-tar font-text text-white">
      <Nav />
      <main className="pb-24 pt-36 sm:pb-32 sm:pt-44">
        <div className="wrap-e2">
          <p className="tag-e2 text-pink">Anfrage in 2 Minuten</p>
          <h1 className="mt-4 font-poster text-[18vw] font-black uppercase leading-[0.8] sm:text-[10rem]">
            Bau dir deine <span className="font-serif font-normal normal-case italic text-pink">Nacht.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/70">
            Klick dir zusammen, was du dir vorstellst. Rechts entsteht dein Ticket — das schickst du uns per
            WhatsApp oder E-Mail, und wir melden uns mit einem passenden Vorschlag.
          </p>
          <div className="mt-16">
            <NightBuilder />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
