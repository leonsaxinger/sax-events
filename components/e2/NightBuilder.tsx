"use client";

import { useEffect, useMemo, useState } from "react";
import { site } from "@/data/site";
import { Mail, WhatsApp } from "@/components/Icons";

/**
 * "Bau dir deine Nacht": Anfrage zum Zusammenklicken. Rechts wächst ein
 * Ticket mit, das am Ende per WhatsApp oder E-Mail an uns geht.
 * Keine Preise — nur, was du dir wünschst.
 */
const FORMATS = [
  { id: "FREAKY", sub: "Hiphop & Reggaeton, Free Specials, Showacts" },
  { id: "SOVU", sub: "Day-to-Night Open Air, House & Electronic" },
  { id: "Eigenes Konzept", sub: "Wir bauen dir ein neues Format" },
  { id: "Noch offen", sub: "Wir beraten dich" },
];
const SETTINGS = ["Club", "Open Air", "Festival", "Firmenfeier", "Privat", "Sonstiges"];
const EXTRAS = [
  "Showacts",
  "Tänzerinnen",
  "Hostessen",
  "Deko & Material",
  "Partyanimation & Moderation",
  "Content-Paket (Video & Foto)",
  "Social-Media-Promo",
  "Newcomer-Contest",
  "Influencer-Collab",
];
const CROWD = ["bis 200", "200 – 500", "500 – 1.000", "1.000+"];

function Chip({ on, children, onClick }: { on: boolean; children: React.ReactNode; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      className={`rounded-full border-2 px-5 py-2.5 text-sm font-bold transition-colors ${
        on ? "border-pink bg-pink text-white" : "border-white/20 text-white/85 hover:border-white"
      }`}
    >
      {children}
    </button>
  );
}

export default function NightBuilder() {
  const [format, setFormat] = useState("");
  const [setting, setSetting] = useState("");
  const [extras, setExtras] = useState<string[]>([]);
  const [crowd, setCrowd] = useState("");
  const [date, setDate] = useState("");
  const [city, setCity] = useState("");
  const [name, setName] = useState("");
  const [org, setOrg] = useState("");
  const [note, setNote] = useState("");

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    if (p.get("fuer") === "club") setSetting("Club");
    const f = p.get("format");
    if (f && FORMATS.some((x) => x.id === f)) setFormat(f);
  }, []);

  const toggle = (x: string) => setExtras((e) => (e.includes(x) ? e.filter((y) => y !== x) : [...e, x]));

  const lines = useMemo(() => {
    const l = ["Hi SAX-Events! Ich möchte eine Nacht bauen:", ""];
    if (name) l.push(`Name: ${name}`);
    if (org) l.push(`Club / Firma: ${org}`);
    if (format) l.push(`Format: ${format}`);
    if (setting) l.push(`Rahmen: ${setting}`);
    if (crowd) l.push(`Gäste: ${crowd}`);
    if (date) l.push(`Wunschdatum: ${date}`);
    if (city) l.push(`Ort: ${city}`);
    if (extras.length) l.push(`Extras: ${extras.join(", ")}`);
    if (note) l.push("", note);
    return l;
  }, [name, org, format, setting, crowd, date, city, extras, note]);

  const ready = Boolean(name && (format || setting));
  const text = encodeURIComponent(lines.join("\n"));
  const wa = `https://wa.me/${site.contact.whatsapp}?text=${text}`;
  const mail = `mailto:${site.contact.email}?subject=${encodeURIComponent(`Nacht bauen: ${format || setting || "Anfrage"} — ${name}`)}&body=${text}`;

  const field = "w-full rounded-2xl border-2 border-white/15 bg-white/5 px-4 py-3.5 text-white placeholder:text-white/35 focus:border-pink focus:outline-none [color-scheme:dark]";

  return (
    <div className="grid gap-12 lg:grid-cols-12">
      <div className="space-y-14 lg:col-span-7">
        <fieldset>
          <legend className="font-poster text-4xl font-black uppercase">1 · Welches Format?</legend>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {FORMATS.map((f) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={format === f.id}
                onClick={() => setFormat(format === f.id ? "" : f.id)}
                className={`rounded-[1.25rem] border-2 p-5 text-left transition-colors ${
                  format === f.id ? "border-pink bg-pink text-white" : "border-white/15 hover:border-white"
                }`}
              >
                <span className="block font-poster text-3xl font-black uppercase leading-none">{f.id}</span>
                <span className="mt-2 block text-sm opacity-75">{f.sub}</span>
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="font-poster text-4xl font-black uppercase">2 · Welcher Rahmen?</legend>
          <div className="mt-5 flex flex-wrap gap-2">
            {SETTINGS.map((s) => (
              <Chip key={s} on={setting === s} onClick={() => setSetting(setting === s ? "" : s)}>
                {s}
              </Chip>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="font-poster text-4xl font-black uppercase">3 · Was soll dabei sein?</legend>
          <p className="mt-1 text-sm text-white/55">Mehrfachauswahl</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {EXTRAS.map((x) => (
              <Chip key={x} on={extras.includes(x)} onClick={() => toggle(x)}>
                {extras.includes(x) ? "✓ " : "+ "}
                {x}
              </Chip>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="font-poster text-4xl font-black uppercase">4 · Eckdaten</legend>
          <div className="mt-5 flex flex-wrap gap-2">
            {CROWD.map((c) => (
              <Chip key={c} on={crowd === c} onClick={() => setCrowd(crowd === c ? "" : c)}>
                {c} Gäste
              </Chip>
            ))}
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="sr-only">Wunschdatum</span>
              <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className={field} />
            </label>
            <label className="block">
              <span className="sr-only">Stadt oder Location</span>
              <input value={city} onChange={(e) => setCity(e.target.value)} placeholder="Stadt / Location" className={field} />
            </label>
          </div>
        </fieldset>

        <fieldset>
          <legend className="font-poster text-4xl font-black uppercase">5 · Wer bist du?</legend>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="sr-only">Name</span>
              <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Dein Name *" autoComplete="name" className={field} />
            </label>
            <label className="block">
              <span className="sr-only">Club oder Firma</span>
              <input value={org} onChange={(e) => setOrg(e.target.value)} placeholder="Club / Firma (optional)" className={field} />
            </label>
            <label className="block sm:col-span-2">
              <span className="sr-only">Nachricht</span>
              <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={3} placeholder="Noch was, das wir wissen sollten?" className={`${field} resize-none`} />
            </label>
          </div>
        </fieldset>
      </div>

      {/* Das Ticket */}
      <aside className="lg:col-span-4 lg:col-start-9">
        <div className="lg:sticky lg:top-28">
          <div className="ticket overflow-hidden rounded-[1.25rem] bg-white text-tar">
            <div className="relative bg-pink px-6 py-5 text-white">
              <span
                aria-hidden={!ready}
                className={`absolute right-4 top-4 rotate-[-12deg] rounded-md border-[3px] border-white px-2.5 py-1 font-poster text-2xl font-black uppercase transition-all duration-500 ${
                  ready ? "scale-100 opacity-100" : "scale-150 opacity-0"
                }`}
              >
                Bereit ✓
              </span>
              <p className="tag-e2 opacity-80">Deine Nacht</p>
              <p className="font-poster text-5xl font-black uppercase leading-none">{format || "Format ?"}</p>
            </div>
            <dl className="space-y-3 px-6 py-5 text-sm">
              {[
                ["Rahmen", setting],
                ["Gäste", crowd],
                ["Datum", date && new Date(date).toLocaleDateString("de-AT")],
                ["Ort", city],
                ["Name", name],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 border-b border-dashed border-tar/15 pb-2">
                  <dt className="tag-e2 text-tar/50">{k}</dt>
                  <dd className="text-right font-semibold">{v || "—"}</dd>
                </div>
              ))}
              <div>
                <dt className="tag-e2 text-tar/50">Extras</dt>
                <dd className="mt-2 flex flex-wrap gap-1.5">
                  {extras.length ? extras.map((x) => <span key={x} className="rounded-full bg-tar px-3 py-1 text-xs font-semibold text-white">{x}</span>) : "—"}
                </dd>
              </div>
            </dl>
            <div className="space-y-2 border-t-2 border-dashed border-tar/20 px-6 py-5">
              <a
                href={ready ? wa : undefined}
                target="_blank"
                rel="noopener noreferrer"
                aria-disabled={!ready}
                className={`flex items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-bold ${ready ? "bg-tar text-white hover:bg-pink" : "pointer-events-none bg-tar/15 text-tar/40"}`}
              >
                <WhatsApp className="h-4 w-4" /> Per WhatsApp senden
              </a>
              <a
                href={ready ? mail : undefined}
                aria-disabled={!ready}
                className={`flex items-center justify-center gap-2 rounded-full border-2 px-5 py-3 text-sm font-bold ${ready ? "border-tar hover:bg-tar hover:text-white" : "pointer-events-none border-tar/15 text-tar/40"}`}
              >
                <Mail className="h-4 w-4" /> Per E-Mail senden
              </a>
              {!ready && <p className="pt-1 text-center text-xs text-tar/50">Name und Format oder Rahmen fehlen noch.</p>}
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
