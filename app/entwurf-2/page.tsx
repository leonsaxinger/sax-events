import type { Metadata } from "next";
import Nav from "@/components/e2/Nav";
import Footer from "@/components/e2/Footer";
import Crossfader from "@/components/e2/Crossfader";
import Process from "@/components/e2/Process";
import { BuildTeaser, ContactBig, Manifest, PhotoBooth, PosterWall, Scoreboard } from "@/components/e2/Sections";
import { processSteps } from "@/components/e2/content";

export const metadata: Metadata = {
  title: "Entwurf 2 — SAX-Events",
  robots: { index: false },
};

export default function Entwurf2Home() {
  return (
    <div className="overflow-x-clip bg-tar font-text">
      <Nav />
      <main>
        <Crossfader />
        <Manifest />
        <PosterWall />
        <Process
          eyebrow="So läuft's mit uns"
          title={
            <>
              Von der Anfrage <span className="font-serif font-normal normal-case italic">bis zur</span> Nacht.
            </>
          }
          steps={processSteps}
          tone="dark"
        />
        <Scoreboard />
        <PhotoBooth />
        <BuildTeaser />
        <ContactBig />
      </main>
      <Footer />
    </div>
  );
}
