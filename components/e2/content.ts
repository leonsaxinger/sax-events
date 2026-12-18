/* Inhalte für Entwurf 2, die es auf der alten Seite so noch nicht gab.
   Alles abgeleitet aus bestehenden Angaben (Leistungen, FAQ, Zahlen) —
   keine erfundenen Preise, Termine oder Kennzahlen. */
import type { Step } from "./Process";

export const processSteps: Step[] = [
  { title: "Anfrage", text: "Per WhatsApp, Formular oder „Nacht bauen“. Per WhatsApp antworten wir meist innerhalb weniger Stunden.", tag: "Tag 1" },
  { title: "Format & Konzept", text: "FREAKY, SOVU oder ein eigenes Konzept — mit Name, Look und Community-Aufbau, passend zu deiner Location." },
  { title: "Content vorab", text: "Rund 10 Creatives pro Event — Video & Foto, vorab produziert und gezielt für die Promo ausgespielt." },
  { title: "Promo", text: "Über 100 Posts pro Event auf Instagram & TikTok. Unsere Kanäle erreichen rund 1,5 Mio Views im Monat." },
  { title: "Die Nacht", text: "Showacts, Tänzerinnen, Hostessen, Deko & Material, Partyanimation — das komplette Programm aus einer Hand." },
  { title: "Recap", text: "Fotos und Clips von der Nacht halten die Community warm — damit sie beim nächsten Mal wiederkommt." },
];

/* Kurzfassung für die Startseite — vier Schritte */
export const processShort: Step[] = [
  { title: "Anfrage", text: "Kurz per WhatsApp oder über „Nacht bauen“ — Antwort meist in wenigen Stunden." },
  { title: "Konzept & Content", text: "Format, Look und rund 10 Creatives vorab." },
  { title: "Promo", text: "100+ Posts auf Instagram & TikTok." },
  { title: "Die Nacht", text: "Showacts, Crew, Animation — alles aus einer Hand." },
];

/* Was Clubs & Locations bekommen */
export const clubGets = [
  { title: "Ein fertiges Format", text: "Eine Marke mit eigenem Look und eigener Crowd statt einer Party von der Stange." },
  { title: "Marketing, das vorglüht", text: "Rund 10 Creatives vorab und 100+ Posts pro Event auf Instagram & TikTok." },
  { title: "Programm & Crew", text: "Showacts, Tänzerinnen, Hostessen, Deko & Material — alles aus einer Hand." },
  { title: "Energie im Raum", text: "Partyanimation & Moderation, die die Crowd abholt und den ganzen Abend hält." },
  { title: "Eine Community", text: "Über 3.000 Leute rund um FREAKY, die wiederkommen — und neue mitbringen." },
  { title: "Newcomer & Collabs", text: "Newcomer-Contests und Influencer-Collabs bringen zusätzliche Reichweite in deinen Club." },
];

/* Was wir von der Location brauchen (aus der FAQ abgeleitet) */
export const clubNeeds = [
  "Location mit Licht & Technik",
  "Bar & Gastro im Haus",
  "Ein Datum, das passt",
  "Lust auf eine Nacht, über die man redet",
];

export const clubFaq = [
  { q: "Wo seid ihr buchbar?", a: "In ganz Österreich und Deutschland — von Clubs über Festivals bis zu Privat- und Firmenfeiern." },
  { q: "Was kostet ein Event?", a: "Jedes Konzept ist individuell. Sag uns Rahmen, Datum und Location — du bekommst ein faires, transparentes Angebot." },
  { q: "Was bringt ihr alles mit?", a: "Das komplette Programm: Showacts, Tänzerinnen, Hostessen, Deko & Material. Licht und Technik stellt die Location — wir bringen die Show und die Crew." },
  { q: "Wie schnell bekomme ich eine Antwort?", a: "Per WhatsApp meist innerhalb weniger Stunden. Über das Formular spätestens am nächsten Werktag." },
];
