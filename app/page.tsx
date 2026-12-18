import Nav from "@/components/v2/Nav";
import NightClock from "@/components/v2/NightClock";
import Hero from "@/components/v2/Hero";
import Why from "@/components/v2/Why";
import Numbers from "@/components/v2/Numbers";
import Lineup from "@/components/v2/Lineup";
import FaqChat from "@/components/v2/FaqChat";
import Dawn from "@/components/v2/Dawn";
import Process from "@/components/e2/Process";
import { Manifest, PhotoBooth, PosterWall } from "@/components/e2/Sections";
import { processShort } from "@/components/e2/content";

/* Kombi: Entwurf 1 („Eine Nacht“) als Basis, dazu Schrift und die
   Lieblings-Elemente aus Entwurf 2 — Pink-Raster-Manifest, Format-Poster,
   kurzer Ablauf, Fotoautomat. Inhalte kommen aus data/site.ts. */
export default function Home() {
  return (
    <div className="overflow-x-clip bg-night font-text">
      <Nav />
      <NightClock />
      <main>
        <Hero />
        <div id="warum" data-slot="Warum">
          <Manifest answer={false} />
        </div>
        <Why />
        <Numbers />
        <div id="konzepte" data-slot="Formate">
          <PosterWall freakyHref="/events/freaky" sovuHref="/events/sovu" />
        </div>
        <Lineup />
        <div data-slot="Ablauf">
          <Process
            eyebrow="So läuft's mit uns"
            title={
              <>
                Von der Anfrage <span className="font-serif font-normal normal-case italic">bis zur</span> Nacht.
              </>
            }
            steps={processShort}
            tone="dark"
          />
        </div>
        <div id="galerie" data-slot="Peak">
          <PhotoBooth />
        </div>
        <FaqChat />
      </main>
      <Dawn />
    </div>
  );
}
