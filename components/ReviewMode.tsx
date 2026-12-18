"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Review-Modus (nur lokal): Knopf "Feedback" unten rechts oder Taste K.
 * Dann ein Element anklicken, "Passt / Passt nicht / Idee" wählen,
 * Kommentar schreiben, speichern. Kommentare landen in review/comments.json.
 */
type Verdict = "passt" | "passt-nicht" | "idee";
type Comment = {
  id: string;
  page: string;
  selector: string;
  section: string;
  snippet: string;
  verdict: Verdict;
  note: string;
  createdAt: string;
};
type Draft = { selector: string; section: string; snippet: string; x: number; y: number };

const VERDICTS: { v: Verdict; label: string; color: string }[] = [
  { v: "passt", label: "Passt", color: "#16a34a" },
  { v: "passt-nicht", label: "Passt nicht", color: "#dc2626" },
  { v: "idee", label: "Idee", color: "#2563eb" },
];
const colorOf = (v: Verdict) => VERDICTS.find((x) => x.v === v)?.color ?? "#111";

function selectorFor(el: Element): string {
  const parts: string[] = [];
  let node: Element | null = el;
  while (node && node !== document.body) {
    if (node.id) {
      parts.unshift(`#${CSS.escape(node.id)}`);
      break;
    }
    const parent: Element | null = node.parentElement;
    if (!parent) break;
    const same = Array.from(parent.children).filter((c) => c.tagName === node!.tagName);
    const idx = same.indexOf(node) + 1;
    parts.unshift(`${node.tagName.toLowerCase()}:nth-of-type(${idx})`);
    node = parent;
  }
  return parts.join(" > ") || "body";
}

function describe(el: Element) {
  const section = el.closest("[data-slot]")?.getAttribute("data-slot") || el.closest("section[id]")?.id || el.closest("section, footer, header")?.tagName.toLowerCase() || "";
  const img = el instanceof HTMLImageElement ? `[Bild] ${el.getAttribute("src")}` : "";
  const text = (el.textContent || "").replace(/\s+/g, " ").trim().slice(0, 120);
  return { section, snippet: img || text || `<${el.tagName.toLowerCase()}>` };
}

const isUi = (t: EventTarget | null) => t instanceof Element && !!t.closest("[data-review-ui]");

export default function ReviewMode() {
  const [active, setActive] = useState(false);
  const [list, setList] = useState<Comment[]>([]);
  const [hover, setHover] = useState<DOMRect | null>(null);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [verdict, setVerdict] = useState<Verdict>("passt-nicht");
  const [note, setNote] = useState("");
  const [showList, setShowList] = useState(false);
  const [, force] = useState(0);
  const [page, setPage] = useState("");
  const noteRef = useRef<HTMLTextAreaElement>(null);

  const load = useCallback(async () => {
    const r = await fetch("/api/review", { cache: "no-store" });
    if (r.ok) setList(await r.json());
  }, []);

  useEffect(() => {
    setPage(window.location.pathname);
    load();
  }, [load]);

  // Taste K schaltet um, Esc beendet
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = e.target instanceof HTMLElement && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName);
      if (e.key === "Escape") {
        if (draft) setDraft(null);
        else setActive(false);
      }
      if (!typing && (e.key === "k" || e.key === "K")) setActive((a) => !a);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [draft]);

  // Element-Auswahl
  useEffect(() => {
    if (!active) {
      setHover(null);
      return;
    }
    const onMove = (e: MouseEvent) => {
      if (draft || isUi(e.target)) return setHover(null);
      const el = e.target as Element;
      setHover(el.getBoundingClientRect());
    };
    const onClick = (e: MouseEvent) => {
      if (isUi(e.target)) return;
      e.preventDefault();
      e.stopPropagation();
      if (draft) return;
      const el = e.target as Element;
      const { section, snippet } = describe(el);
      setDraft({ selector: selectorFor(el), section, snippet, x: e.clientX, y: e.clientY });
      setVerdict("passt-nicht");
      setNote("");
      setHover(null);
      setTimeout(() => noteRef.current?.focus(), 30);
    };
    document.addEventListener("mousemove", onMove, true);
    document.addEventListener("click", onClick, true);
    document.documentElement.style.cursor = "crosshair";
    return () => {
      document.removeEventListener("mousemove", onMove, true);
      document.removeEventListener("click", onClick, true);
      document.documentElement.style.cursor = "";
    };
  }, [active, draft]);

  // Pins bei Scroll/Resize neu positionieren
  useEffect(() => {
    const tick = () => force((n) => n + 1);
    window.addEventListener("scroll", tick, { passive: true });
    window.addEventListener("resize", tick);
    const iv = window.setInterval(tick, 1000);
    return () => {
      window.removeEventListener("scroll", tick);
      window.removeEventListener("resize", tick);
      window.clearInterval(iv);
    };
  }, []);

  const save = async () => {
    if (!draft || !note.trim()) return;
    const r = await fetch("/api/review", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...draft, page, verdict, note, viewport: window.innerWidth }),
    });
    if (r.ok) {
      setDraft(null);
      await load();
    }
  };

  const remove = async (id: string) => {
    await fetch(`/api/review?id=${id}`, { method: "DELETE" });
    await load();
  };

  const mine = list.filter((c) => c.page === page);

  return (
    <div data-review-ui style={{ fontFamily: "system-ui, sans-serif" }}>
      {/* Hover-Rahmen */}
      {active && hover && (
        <div
          className="pointer-events-none fixed z-[9998] rounded-md"
          style={{ left: hover.left - 3, top: hover.top - 3, width: hover.width + 6, height: hover.height + 6, outline: "2px solid #E0218A", background: "rgba(224,33,138,0.08)" }}
        />
      )}

      {/* Pins der Kommentare auf dieser Seite */}
      {(active || showList) &&
        mine.map((c, i) => {
          let el: Element | null = null;
          try {
            el = document.querySelector(c.selector);
          } catch {}
          if (!el) return null;
          const r = el.getBoundingClientRect();
          if (r.bottom < 0 || r.top > window.innerHeight) return null;
          return (
            <button
              key={c.id}
              type="button"
              title={c.note}
              onClick={() => setShowList(true)}
              className="fixed z-[9998] flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold text-white shadow-lg"
              style={{ left: Math.max(4, r.left - 10), top: Math.max(4, r.top - 10), background: colorOf(c.verdict) }}
            >
              {i + 1}
            </button>
          );
        })}

      {/* Kommentar-Fenster */}
      {draft && (
        <div
          className="fixed z-[10000] w-[min(22rem,calc(100vw-1.5rem))] rounded-2xl bg-white p-4 text-[#111] shadow-2xl"
          style={{
            left: Math.min(Math.max(12, draft.x - 20), window.innerWidth - Math.min(352, window.innerWidth - 24) - 12),
            top: Math.min(draft.y + 12, window.innerHeight - 300),
          }}
        >
          <p className="text-xs text-black/50">{draft.section ? `${draft.section} · ` : ""}{draft.snippet}</p>
          <div className="mt-3 flex gap-2">
            {VERDICTS.map((v) => (
              <button
                key={v.v}
                type="button"
                onClick={() => setVerdict(v.v)}
                className="flex-1 rounded-full border px-2 py-2 text-sm font-semibold"
                style={verdict === v.v ? { background: v.color, borderColor: v.color, color: "#fff" } : { borderColor: "#ddd" }}
              >
                {v.label}
              </button>
            ))}
          </div>
          <textarea
            ref={noteRef}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) save();
            }}
            rows={3}
            placeholder="Was passt, was soll anders sein?"
            className="mt-3 w-full resize-none rounded-xl border border-black/15 bg-white p-3 text-sm text-[#111] outline-none [color-scheme:light] placeholder:text-black/40 focus:border-[#E0218A]"
          />
          <div className="mt-3 flex items-center justify-between">
            <button type="button" onClick={() => setDraft(null)} className="text-sm text-black/60">
              Abbrechen
            </button>
            <button
              type="button"
              onClick={save}
              disabled={!note.trim()}
              className="rounded-full bg-[#E0218A] px-5 py-2 text-sm font-semibold text-white disabled:opacity-40"
            >
              Speichern
            </button>
          </div>
        </div>
      )}

      {/* Liste */}
      {showList && (
        <div className="fixed bottom-20 right-4 z-[9999] max-h-[60vh] w-[min(24rem,calc(100vw-2rem))] overflow-y-auto rounded-2xl bg-white p-4 text-[#111] shadow-2xl">
          <div className="flex items-center justify-between">
            <p className="text-sm font-bold">Kommentare auf dieser Seite ({mine.length})</p>
            <button type="button" onClick={() => setShowList(false)} className="text-sm text-black/50">
              Schließen
            </button>
          </div>
          {mine.length === 0 && <p className="mt-3 text-sm text-black/60">Noch keine. Feedback einschalten und ein Element anklicken.</p>}
          <ol className="mt-3 space-y-3">
            {mine.map((c, i) => (
              <li key={c.id} className="rounded-xl border border-black/10 p-3 text-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2 font-semibold">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full text-[10px] text-white" style={{ background: colorOf(c.verdict) }}>
                      {i + 1}
                    </span>
                    {VERDICTS.find((v) => v.v === c.verdict)?.label}
                  </span>
                  <button type="button" onClick={() => remove(c.id)} className="text-xs text-black/50 hover:text-red-600">
                    Löschen
                  </button>
                </div>
                <p className="mt-2 whitespace-pre-wrap">{c.note}</p>
                <p className="mt-1 truncate text-xs text-black/40">{c.snippet}</p>
              </li>
            ))}
          </ol>
          {list.length > mine.length && <p className="mt-3 text-xs text-black/40">Insgesamt {list.length} Kommentare auf allen Seiten.</p>}
        </div>
      )}

      {/* Bedienleiste */}
      <div className="fixed bottom-4 right-4 z-[9999] flex items-center gap-2">
        <a
          href={page.startsWith("/entwurf-2") ? "/" : "/entwurf-2"}
          className="rounded-full bg-white px-4 py-3 text-sm font-semibold text-[#111] shadow-xl"
        >
          {page.startsWith("/entwurf-2") ? "← Entwurf 1" : "Entwurf 2 →"}
        </a>
        {active && <span className="hidden rounded-full bg-black/80 px-3 py-2 text-xs text-white sm:block">Element anklicken · Esc beendet</span>}
        <button
          type="button"
          onClick={() => setShowList((s) => !s)}
          className="rounded-full bg-white px-4 py-3 text-sm font-semibold text-[#111] shadow-xl"
        >
          {mine.length}
        </button>
        <button
          type="button"
          onClick={() => {
            setActive((a) => !a);
            setDraft(null);
          }}
          className="rounded-full px-5 py-3 text-sm font-semibold text-white shadow-xl"
          style={{ background: active ? "#111" : "#E0218A" }}
        >
          {active ? "Feedback aus" : "Feedback (K)"}
        </button>
      </div>
    </div>
  );
}
