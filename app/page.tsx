import Nav from "@/components/v2/Nav";
import NightClock from "@/components/v2/NightClock";
import Hero from "@/components/v2/Hero";
import Why from "@/components/v2/Why";
import Numbers from "@/components/v2/Numbers";
import Formats from "@/components/v2/Formats";
import Lineup from "@/components/v2/Lineup";
import Gallery from "@/components/v2/Gallery";
import Insta from "@/components/v2/Insta";
import FaqChat from "@/components/v2/FaqChat";
import Dawn from "@/components/v2/Dawn";

/* Redesign v2 — die Startseite als eine Nacht: 22:00 Einlass bis
   Morgengrauen beim Kontakt. Inhalte kommen unverändert aus data/site.ts. */
export default function Home() {
  return (
    <div className="overflow-x-clip bg-night font-text">
      <Nav />
      <NightClock />
      <main>
        <Hero />
        <Why />
        <Numbers />
        <Formats />
        <Lineup />
        <Gallery />
        <Insta />
        <FaqChat />
      </main>
      <Dawn />
    </div>
  );
}
