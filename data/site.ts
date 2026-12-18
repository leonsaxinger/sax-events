/* =====================================================================
   ZENTRALE INHALTS-DATEI — HIER ALLES ANPASSEN
   Suche nach "TODO" für Platzhalter, die noch echte Daten brauchen.
   ===================================================================== */

export const site = {
  name: "SAX-Events",
  tagline: "Fertige Events mit eigener Community.",
  contact: {
    email: "office@sax-events.at",
    phone: "+43 670 6020287",
    whatsapp: "436706020287",
    region: "Traun · Österreich & Europa",
    address: "Traunerstraße 43, 4050 Traun, Österreich",
    owner: "Leon Saxinger",
  },
  socials: {
    instagram: "https://www.instagram.com/events.sax",
    tiktok: "",
    youtube: "",
    facebook: "",
  },
  instagramHandle: "events.sax",
};

// ---- Navigation ------------------------------------------------------
// Anker mit "/#..." damit sie auch von Unterseiten (Team/Office) funktionieren.
export const navLinks = [
  { label: "FREAKY", href: "/events/freaky" },
  { label: "SOVU", href: "/events/sovu" },
  { label: "Team", href: "/team" },
  { label: "Office", href: "/office" },
  { label: "Kontakt", href: "/#kontakt" },
];

// ---- Partner / Sponsoren (Marquee) ----------------------------------
// invert: true => dunkles Logo wird per CSS zu Weiß gedreht (für dunklen BG).
// mode: "white" => Logo wird zu reinem Weiß gefärbt; "natural" => unverändert.
// Silberpfeil: aktuell ohne Logo (gelieferte Datei hat hellen Hintergrund) ->
// zeigt Schriftzug. TODO: transparentes/weißes Silberpfeil-PNG unter
// public/partners/silberpfeil.png ablegen, dann logo wieder setzen.
export const partners = [
  { name: "City Beats", logo: "/partners/citybeats.svg", mode: "white" as const },
  { name: "Empire", logo: "/partners/empire.png", mode: "natural" as const },
  // Datei fehlt aktuell -> zeigt Schriftzug; sobald public/partners/silberpfeil.png
  // (transparent/weiß) abgelegt ist, erscheint automatisch das Logo.
  { name: "Silberpfeil", logo: "/partners/silberpfeil.png", mode: "white" as const },
  { name: "Drip Likör", logo: "/partners/drip.png", mode: "white" as const },
];

// ---- "Warum wir" — Nachtleben-Problem & Antwort ----------------------
export const nightlife = {
  eyebrow: "Warum es uns gibt",
  heading: "Europas Nachtleben",
  headingAccent: "wird leiser.",
  body: "Das Clubsterben ist fast nicht zu übersehen. Die neue Generation braucht neue, moderne und ansprechende Eventformate — keine Partys von der Stange.",
  image: "/images/p-uni-2.jpg",
  points: [
    { title: "Clubs verschwinden", text: "Quer durch Europa schließen Locations schneller, als neue entstehen." },
    { title: "Feiern wird beliebig", text: "Überall dieselbe Playlist, dieselbe Deko, dasselbe Gefühl von nichts." },
    { title: "Eine Generation sucht", text: "Junge Leute wollen Erlebnisse, die sie hören und spüren — und finden sie kaum." },
  ],
  solutionHeading: "Hier treten wir an.",
  solutionBody: "Wir greifen ein: einzigartige Events mit eigener Community und punktgenauem Marketing auf TikTok, Instagram & Co. Wir bespielen die neue Generation wieder mit dem, was sie hören und spüren will — von jung für jung.",
};

// ---- Social-Media-Kennzahlen (echte Zahlen) --------------------------
export const stats = [
  { to: 1.5, decimals: 1, suffix: " Mio", label: "Views / Monat" },
  { to: 20, decimals: 0, suffix: "K", label: "Interaktionen / Monat" },
  { to: 100, decimals: 0, suffix: "+", label: "Posts / Event" },
  { to: 10, decimals: 0, suffix: "", label: "Creatives vorab / Event" },
];

// ---- Unsere fertigen Konzepte (Kurz-Preview + Link zur Event-Seite) --
export const jarsIntro = {
  eyebrow: "Unsere Formate",
  heading: "Fertige Konzepte.",
  body: "Marken statt Partys von der Stange — jedes Format mit eigenem Look, eigener Crowd und eigenem Marketing. Hier der Vorgeschmack — Details auf der jeweiligen Event-Seite.",
};

export const jars = [
  {
    name: "FREAKY",
    logo: "/logo/freaky-logo.png",
    tagline: "Let's Go Freaky.",
    description:
      "Bass, Enthemmung, Free Specials — die Nacht, die anders tickt, mit eigener Crowd.",
    tags: ["Nightlife", "Community", "Showacts"],
    href: "/events/freaky",
    cta: "FREAKY ansehen",
    available: true,
    video: "/videos/freaky-1.mp4",
    poster: "/images/freaky-1-poster.jpg",
    coverGradient: "",
    accent: "#E0218A",
  },
  {
    name: "SOVU",
    logo: "",
    tagline: "Outdoor · Day to Night.",
    description:
      "Entspanntes Open Air — von der Nachmittagssonne bis zur goldenen Stunde.",
    tags: ["Open Air", "Summer", "Day to Night"],
    href: "/events/sovu",
    cta: "SOVU ansehen",
    available: true,
    video: "",
    poster: "/images/sovu/party-1.jpg",
    coverGradient:
      "linear-gradient(135deg, #0a1a3a 0%, #1d4ed8 45%, #fb923c 80%, #fb7185 100%)",
    accent: "#FF7A3D",
  },
];

// ---- Leistungen (Marketing-Fokus) ------------------------------------
export const services = [
  { title: "Marketing & Content", description: "Rund 10 Creatives pro Event — Video & Foto, vorab produziert und gezielt für Promo auf Instagram & TikTok ausgespielt." },
  { title: "Eventkonzepte", description: "Komplette Formate von der Idee bis zur Marke — inklusive Name, Look und Community-Aufbau." },
  { title: "Showacts & Programm", description: "Showacts, Tänzerinnen, Hostessen, Deko & Material — das komplette Programm aus einer Hand." },
  { title: "Partyanimation & Moderation", description: "Wir holen die Crowd ab und halten die Energie den ganzen Abend hoch." },
];

// ---- Showreel (Aftermovie) -------------------------------------------
export const showreel = {
  heading: "Seht es. Spürt es.",
  subheading: "Ein Ausschnitt aus dem, was wir Nacht für Nacht abliefern.",
  videoSrc: "/videos/aftermovie.mp4",
  poster: "/images/aftermovie-poster.jpg",
};

// ---- FREAKY (Event-Detailseite) -------------------------------------
export const freaky = {
  instagram: "https://www.instagram.com/letsgofreaky/",
  instagramHandle: "letsgofreaky",
  ticketUrl: "https://events.tickethead.io?organizer_id=saxevents",
  tagline: "Let's Go Freaky.",
  hook: "Free Shots, Hiphop & Reggaeton, Show-Momente & Dancers — die Nacht, die anders tickt.",
  // Evergreen-Perks (in der Hero-Sequenz). Bei Bedarf pro Saison anpassen.
  perks: [
    "FREE Ananas-Vodka Slushi Shots",
    "FREE Wassereis",
    "FREE Kondome",
    "FREE Tequila Guns",
    "Hiphop & Reggaeton",
    "Show-Momente & Dancers",
  ],
  intro:
    "FREAKY ist mehr als eine Party: ein Erlebnis aus Free Specials, Showacts und einer Community, die wiederkommt. Ein Format, das Interesse weckt und die neue Generation genau dort abholt, wo sie feiern will.",
  claim: "Die Nacht, die anders tickt.",
  heroVideo: "/videos/aftermovie.mp4",
  heroPoster: "/images/aftermovie-poster.jpg",
  aftermovie: "/videos/aftermovie.mp4",
  aftermoviePoster: "/images/aftermovie-poster.jpg",
  stats: [
    { to: 1000, decimals: 0, suffix: "+", label: "Besucher pro Edition" },
    { to: 3000, decimals: 0, suffix: "", label: "Community" },
    { to: 6, decimals: 0, suffix: "", label: "Partner-Clubs" },
  ],
  features: [
    { title: "Showacts & Dancers", text: "Tänzerinnen, Performances und Momente, die im Kopf bleiben." },
    { title: "Eigene Community", text: "Über 3.000 Leute, die FREAKY leben und immer wiederkommen." },
    { title: "Newcomer-Contests", text: "Die Bühne für neue Talente — mitten in der Crowd." },
    { title: "Influencer-Collabs", text: "Reichweite mit Creators wie Colja & Gabriel — weitere folgen." },
  ],
  // TODO: weitere Club-Logos in public/partners/ ergänzen
  clubs: [
    "City Beats",
    "Empire Sankt Martin",
    "Luma Munich",
    "Eventfabrik Graz",
    "Eventfabrik Niklasdorf",
    "Eventhouse Freilassing",
  ],
  gallery: [
    "/images/v2/freaky/f3.jpg",
    "/images/v2/freaky/f8.jpg",
    "/images/p-freaky-8.jpg",
    "/images/v2/freaky/f9.jpg",
    "/images/v2/freaky/f2.jpg",
    "/images/p-freaky-1.jpg",
    "/images/v2/freaky/f7.jpg",
    "/images/v2/freaky/f10.jpg",
  ],
  // Flyer & Key Visuals vergangener Editionen (echte Grafiken)
  flyers: [
    { src: "/images/v2/flyer/p1.jpg", alt: "FREAKY im Empire St. Martin" },
    { src: "/images/v2/flyer/p2.jpg", alt: "FREAKY im Eventhouse Freilassing" },
    { src: "/images/v2/flyer/p3.jpg", alt: "FREAKY in der Eventfabrik Graz" },
    { src: "/images/v2/flyer/p6.jpg", alt: "FREAKY Specials" },
    { src: "/images/v2/flyer/p4.jpg", alt: "FREAKY in der Eventfabrik Niklasdorf" },
    { src: "/images/v2/flyer/p8.jpg", alt: "FREAKY Newcomer-Contest" },
  ],
};

// ---- SOVU (Day-to-Night Open Air — als Eventformat) ------------------
// Universell beschrieben: kein fester Ort, keine Uhrzeiten, kein Termin.
// SOVU ist ein Format, das an passende Outdoor-Locations kommt.
export const sovu = {
  name: "SOVU",
  tagline: "Day-to-Night Open Air",
  intro:
    "SOVU ist unser Day-to-Night Open Air: entspannt am Nachmittag mit Sonne, guten Drinks und feinen House-Vibes — bis aus der goldenen Stunde ein stimmungsvoller, ruhiger Abend wird. Kein lauter Rummel, sondern ein gepflegtes Open Air für alle, die guten Sound und gute Gesellschaft schätzen.",
  keyVisual: "/images/v2/sovu/key.jpg",
  // Was das Format ausmacht
  pillars: [
    { label: "Sound", value: "House · Electronic", text: "Feine elektronische Musik in moderater Lautstärke — zum Zuhören, Reden und Tanzen." },
    { label: "Publikum", value: "20 – 50 Jahre", text: "Ein gemischtes, entspanntes Publikum, das gute Gesellschaft sucht statt Vollgas." },
    { label: "Setting", value: "Outdoor", text: "Grünflächen, Wasser, Terrassen — SOVU kommt dorthin, wo der Sonnenuntergang wirkt." },
    { label: "Vibe", value: "Day to Night", text: "Vom Nachmittag bis in den Abend — der Moment des Übergangs ist das Herz des Formats." },
  ],
  // Der Verlauf — ohne Uhrzeiten, als Stimmungsbogen.
  phases: [
    { label: "Day Vibe", title: "Ankommen.", text: "Sonne, kühle Drinks und ruhige House-Beats. Ein entspannter Nachmittag, bei dem alle ankommen.", img: "/images/v2/sovu/s1.jpg" },
    { label: "Aperitivo", title: "Drinks & gute Gesellschaft.", text: "Aperitivo an der Bar, feine Elektronik und gute Leute — genussvoll und gesellig, nie hektisch.", img: "/images/v2/sovu/s6.jpg" },
    { label: "Sunset", title: "Die goldene Stunde.", text: "Wenn die Sonne sinkt, wird die Musik wärmer und der Moment magisch — der Höhepunkt des Tages.", img: "/images/sovu/party-1.jpg" },
    { label: "Ausklang", title: "Ruhiger Ausklang.", text: "Warme Lichter, entspannter Sound — und zum späteren Abend fahren wir die Lautstärke bewusst zurück.", img: "/images/v2/sovu/s9.jpg" },
  ],
  // Sicherheits- & Organisationsstandard — gilt für jede SOVU-Location.
  safety: [
    { title: "Begrenzte Kapazität", text: "Gezählter Einlass, abgestimmt auf die Location — kein Überfüllen." },
    { title: "Klare Ein- & Ausgänge", text: "Getrennte Zu- und Abgänge, jederzeit freie Fluchtwege." },
    { title: "Abgegrenztes Gelände", text: "Klar abgegrenzter, kontrollierter Partybereich." },
    { title: "Sanitär & Infrastruktur", text: "Sanitäranlagen und Versorgung direkt am Gelände." },
    { title: "Fester Strom", text: "Festanschluss statt lauter Generatoren, wo immer möglich." },
    { title: "Security & Ersthelfer", text: "Geschultes Ordnerpersonal und Erste Hilfe vor Ort." },
  ],
  // Rücksicht auf Anrainer & Natur
  neighbours: [
    "Klare Endzeit — pünktlich Schluss.",
    "Lautstärke wird zum Abend hin schrittweise reduziert.",
    "Entspanntes Genre (House / Electronic) in moderater Lautstärke.",
    "Beschallung bewusst von Wohnbebauung weg ausgerichtet.",
    "Behördlich sauber angemeldet — alle Auflagen werden erfüllt.",
  ],
  gallery: [
    "/images/v2/sovu/s3.jpg",
    "/images/v2/sovu/s8.jpg",
    "/images/v2/sovu/s4.jpg",
    "/images/v2/sovu/s11.jpg",
    "/images/v2/sovu/s5.jpg",
    "/images/v2/sovu/s12.jpg",
    "/images/v2/sovu/s7.jpg",
    "/images/v2/sovu/s10.jpg",
  ],
};

// ---- Team ------------------------------------------------------------
// TODO: Lia = Nachname/genaue Rolle bestätigen (aktuell "Co-Lead").
// Fotos in public/images/team/: leon.jpg, leon-lia.jpg (Duo), team-all.jpg.
export const team = {
  eyebrow: "Die Crew",
  intro:
    "Events wie unsere entstehen nicht allein. Hinter SAX-Events steht eine junge Crew aus Management, Content und Show — von jung für jung.",
  // Die Köpfe (Duo-Foto Leon + Lia)
  leadsImg: "/images/team/leon-lia.jpg",
  leads: [
    { name: "Leon Saxinger", role: "Founder & Event Management" },
    { name: "Lia", role: "Co-Lead & Social Media" },
  ],
  // Gruppenbild der ganzen Crew
  groupImg: "/images/team/team-all.jpg",
  // Abteilungen (Beschreibung, keine Einzelporträts nötig)
  departments: [
    {
      no: "01",
      name: "Management",
      accent: "accent" as const,
      blurb:
        "Konzept, Booking, Organisation & Genehmigungen — hier laufen alle Fäden zusammen und jedes Event wird geplant.",
    },
    {
      no: "02",
      name: "Social Media",
      accent: "grape" as const,
      blurb:
        "1,5 Mio Views im Monat kommen nicht von allein: Content, Video, Schnitt & Fotografie — das Team, das den Hype macht.",
    },
    {
      no: "03",
      name: "Acts & Performers",
      accent: "coral" as const,
      blurb:
        "Showacts, Tänzer:innen, Promo & Hosting — die Energie auf der Bühne und mitten in der Crowd.",
    },
  ],
};

// ---- Office / Creative Space (Vermietung) ----------------------------
export const office = {
  name: "SAX Creative Space",
  location: "Ansfelden · Linz-Land",
  address: "Traunuferstraße 130, 4052 Ansfelden",
  mapsQuery: "Traunuferstraße 130, Ansfelden, Österreich",
  intro:
    "Unser modernes Office & Creative Space in Ansfelden (nahe Linz) — buchbar für Meetings, Coworking, Shootings, Content, Tanz und kreatives Arbeiten. Professionell ausgestattet, flexibel mietbar.",
  // Der Creative Room als eigenes, buchbares Highlight.
  creative: {
    title: "Creative Room",
    subtitle: "Dein Studio zum Buchen",
    text: "Voll ausgestatteter Studio-Raum mit Softbox-Licht, Fotohintergrund und 5-Meter-Spiegelwand. Perfekt für alles, was Content braucht — separat mietbar, stundenweise oder für den ganzen Tag.",
    tags: ["Social Media", "Fotoshoots", "Videodrehs", "Tanzstudio", "Content", "Podcasts"],
    images: ["/images/office/creative.jpg", "/images/office/mirror.jpg"],
  },
  rooms: [
    { icon: "monitor", title: "Office & Arbeitsplätze", text: "Voll ausgestattete Arbeitsplätze zum konzentrierten Arbeiten & Coworking.", img: "/images/office/office.jpg" },
    { icon: "users", title: "Besprechungsraum", text: "Stylischer Meetingraum für Calls, Präsentationen & Workshops.", img: "/images/office/meeting.jpg" },
    { icon: "palette", title: "Creative Room", text: "Studio mit Softbox-Licht & Fotohintergrund — für Content, Shootings & Videodrehs.", img: "/images/office/creative.jpg" },
    { icon: "mirror", title: "Spiegelwand & Tanzstudio", text: "5-Meter-Spiegelwand — ideal für Tanz, Proben, Shootings & Bewegung.", img: "/images/office/mirror.jpg" },
  ],
  useCases: [
    "Social Media",
    "Fotoshoots",
    "Videodrehs",
    "Tanzstudio",
    "Meetings",
    "Coworking",
    "Workshops",
    "Content Creation",
  ],
  gallery: [
    "/images/office/creative.jpg",
    "/images/office/office.jpg",
    "/images/office/mirror.jpg",
    "/images/office/lounge.jpg",
    "/images/office/meeting.jpg",
    "/images/office/kitchen.jpg",
  ],
};

// ---- Galerie (echte Fotos, Mix aus FREAKY + universell) --------------
// feature: true => tile spans 2x2 (hero tiles in the bento grid).
export const gallery = [
  { src: "/images/v2/freaky/f1.jpg", alt: "FREAKY Bühne", feature: true },
  { src: "/images/p-freaky-2.jpg", alt: "FREAKY Moment" },
  { src: "/images/v2/sovu/s10.jpg", alt: "SOVU Open Air" },
  { src: "/images/p-uni-1.jpg", alt: "Crowd auf der Tanzfläche" },
  { src: "/images/v2/freaky/f6.jpg", alt: "Showact auf der Bühne" },
  { src: "/images/p-freaky-5.jpg", alt: "FREAKY Moment" },
  { src: "/images/v2/sovu/s2.jpg", alt: "SOVU am Nachmittag" },
  { src: "/images/p-uni-5.jpg", alt: "Party", feature: true },
  { src: "/images/v2/freaky/f9.jpg", alt: "Performance in der Crowd" },
  { src: "/images/p-freaky-7.jpg", alt: "FREAKY Moment" },
  { src: "/images/v2/sovu/s11.jpg", alt: "SOVU am Abend" },
  { src: "/images/p-uni-6.jpg", alt: "Nacht" },
];

// ---- Weitere Events (Key Visuals aus dem SAX-Archiv) ------------------
export const moreEvents = [
  { src: "/images/v2/events/e1.jpg", alt: "Crash Out" },
  { src: "/images/v2/events/e4.jpg", alt: "Juni geht steil" },
  { src: "/images/v2/events/e5.jpg", alt: "Nachsitzen" },
  { src: "/images/v2/events/e6.jpg", alt: "Pipifein" },
  { src: "/images/v2/events/e2.jpg", alt: "Dreams" },
  { src: "/images/v2/events/e7.jpg", alt: "Viral Vibes" },
  { src: "/images/v2/events/e8.jpg", alt: "Beataly" },
];
