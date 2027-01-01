"use client";
import { useEffect, useRef, useState } from "react"; import { Btn, cx, Note, Speak2 } from "./ui"; import { Icon } from "./icons"; import { act, toast, useStore } from "@/lib/store"; import { authHeaders, useStatus } from "@/lib/status"; import { canRecord, saveRec, startRecording, toWav, type Recording } from "@/lib/recorder"; import { speak, stop } from "@/lib/tts"; import { tipFor, type PronResult } from "@/lib/pron";
/** Hören, aufnehmen, vergleichen. Eine Punktzahl erscheint nur nach echter Azure-Analyse. */
export function RecordPanel({ text, onSpoken, hideRef, maxSec = 25, assess = true }: { text: string; onSpoken?: (r: Recording, p: PronResult | null) => void; hideRef?: boolean; maxSec?: number; assess?: boolean }) {
  const azure = useStatus((s) => s.azure), keep = useStore((s) => s.settings.saveRecordings), [st, setSt] = useState<"idle" | "ask" | "rec" | "work">("idle"), [rec, setRec] = useState<Recording | null>(null), [res, setRes] = useState<PronResult | null>(null), [err, setErr] = useState(""), [lvl, setLvl] = useState(0), ctl = useRef<{ stop: () => void } | null>(null), own = useRef<HTMLAudioElement | null>(null), alive = useRef(true), last = useRef<Recording | null>(null);
  useEffect(() => { alive.current = true; return () => { alive.current = false; ctl.current?.stop(); own.current?.pause(); if (last.current) URL.revokeObjectURL(last.current.url); }; }, []);
  useEffect(() => { setRec(null); setRes(null); setErr(""); }, [text]);
  const start = async () => {
    stop(); own.current?.pause(); setErr(""); setRes(null); setSt("ask");
    try {
      const c = await startRecording(maxSec); if (!alive.current) return c.stop(); ctl.current = c; setSt("rec"); const t = setInterval(() => setLvl(c.level()), 70), r = await c.done; clearInterval(t); setLvl(0); ctl.current = null; if (!alive.current) return URL.revokeObjectURL(r.url);
      if (r.sec < 0.4) { setSt("idle"); return setErr("Das war sehr kurz. Tippe zum Starten und nach dem Sprechen nochmals zum Beenden."); }
      if (last.current) URL.revokeObjectURL(last.current.url); last.current = r; setRec(r); act.spoke(r.sec); let p: PronResult | null = null;
      if (azure && assess) { setSt("work"); try { const q = await fetch("/api/pronounce", { method: "POST", headers: { "x-text": encodeURIComponent(text), ...(await authHeaders()) }, body: await toWav(r.blob) }), j = await q.json(); if (!q.ok) throw new Error(j.error); p = j as PronResult; setRes(p); act.pronScore({ at: new Date().toISOString(), text, acc: p.acc, flu: p.flu, comp: p.comp, weak: p.words.filter((w) => w.acc < 60).map((w) => w.word) }); } catch (e) { setErr(`${(e as Error).message} Du kannst trotzdem im Hörvergleich üben.`); } }
      if (keep) await saveRec(text, r.blob).catch(() => {}); setSt("idle"); onSpoken?.(r, p);
    } catch (e) { setSt("idle"); setErr((e as Error).name === "NotAllowedError" ? "Das Mikrofon ist gesperrt. Erlaube es in den Browser-Einstellungen für diese Seite." : "Kein Mikrofon gefunden. Schliess eines an oder prüfe die Einstellungen."); }
  };
  const play = () => new Promise<void>((r) => { stop(); const a = (own.current = new Audio(rec!.url)); a.onended = a.onpause = a.onerror = () => r(); a.play().catch(() => r()); });
  if (!canRecord()) return <Note kind="warn">Dieser Browser erlaubt hier keine Aufnahme. Öffne Parlé über https oder auf diesem Mac unter localhost.</Note>;
  return <div data-recorder className="rounded-3xl bg-soft p-5 text-center">
    {!hideRef && <div className="mb-4 flex items-center justify-center gap-2"><span className="text-[15px] text-mut">Vorbild</span><Speak2 text={text} /></div>}
    <button type="button" aria-label={st === "rec" ? "Aufnahme beenden" : "Aufnahme starten"} disabled={st === "ask" || st === "work"} onClick={() => (st === "rec" ? ctl.current?.stop() : void start())} className={cx("mx-auto grid size-20 place-items-center rounded-full transition active:scale-95", st === "rec" ? "bg-err text-[#171717]" : "bg-pri text-onpri")} style={{ boxShadow: st === "rec" ? `0 0 0 ${6 + lvl * 26}px color-mix(in srgb, var(--err) 28%, transparent)` : undefined }}><Icon n={st === "rec" ? "square" : st === "idle" ? "mic" : "loader"} size={30} className={st === "ask" || st === "work" ? "animate-spin" : ""} /></button>
    <p aria-live="polite" className="mt-3 text-[15px] text-mut">{st === "rec" ? "Ich höre zu. Tippe zum Beenden." : st === "ask" ? "Mikrofon wird freigegeben …" : st === "work" ? "Aussprache wird analysiert …" : rec ? "Nochmals aufnehmen?" : "Tippen und nachsprechen"}</p>
    {err && <p role="alert" className="mt-3 rounded-2xl bg-warnbg p-3 text-[15px] text-warnink">{err}</p>}
    {rec && st === "idle" && <div className="mt-4 flex flex-wrap justify-center gap-2"><Btn v="line" icon="play" onClick={() => void play()}>Meine Aufnahme</Btn><Btn v="acc" icon="repeat" onClick={async () => { if (await speak(text)) await play(); }}>Direkt vergleichen</Btn>{!keep && <Btn v="ghost" icon="save" onClick={() => void saveRec(text, rec.blob).then(() => toast("Aufnahme gespeichert", "Nur auf diesem Gerät, im Bereich Sprechen"))}>Behalten</Btn>}</div>}
    {res && <Score r={res} />}
    {rec && !res && st === "idle" && !azure && <p className="mt-4 text-[14px] text-mut">Hör auf Vokale und Rhythmus. Punkte gibt es erst, wenn die Ausspracheanalyse eingerichtet ist.</p>}
  </div>;
}
function Score({ r }: { r: PronResult }) {
  const weak = r.words.filter((w) => w.error !== "Insertion" && w.acc < 80).sort((a, b) => a.acc - b.acc).slice(0, 3);
  return <div className="mt-5 text-left"><dl className="grid grid-cols-3 gap-2 text-center">{[["Aussprache", r.acc], ["Flüssigkeit", r.flu], ["Vollständig", r.comp]].map(([l, v]) => <div key={l} className="rounded-2xl bg-card p-3"><dd className="tnum text-2xl font-semibold">{v} %</dd><dt className="text-[13px] text-mut">{l}</dt></div>)}</dl>
    <p className="mt-4 flex flex-wrap gap-1.5" lang="fr">{r.words.map((w, i) => <span key={i} title={`${w.acc} %`} className={cx("rounded-lg px-2 py-1 font-medium", w.error === "Omission" || w.acc < 60 ? "bg-errbg text-errink underline decoration-wavy" : w.acc < 80 ? "bg-warnbg text-warnink underline decoration-dotted" : "bg-okbg text-okink")}>{w.word}{w.error === "Omission" ? " (fehlt)" : ""}</span>)}</p><p className="mt-2 text-[13px] text-mut">Grün: sehr gut. Gepunktet: geht besser. Wellenlinie: erneut üben.</p>
    {weak.map((w) => <p key={w.word} className="mt-3 text-[15px]"><b lang="fr" className="fr">{w.word}</b>: {tipFor(w.word)}{w.phonemes.some((p) => p.acc < 60) ? ` Schwächster Laut: /${[...w.phonemes].sort((a, b) => a.acc - b.acc)[0].p}/.` : ""}</p>)}</div>;
}
