"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { CheckCircle, Send } from "lucide-react";
import { track } from "@vercel/analytics";
import { CRM_URL } from "@/lib/katalog";

const SITUATIONEN: [string, string][] = [
  ["arbeitslos", "Arbeitslos"],
  ["arbeitsuchend", "Arbeitsuchend gemeldet"],
  ["bedroht", "Von Arbeitslosigkeit bedroht"],
  ["beschaeftigt", "Beschäftigt"],
  ["kurzarbeit", "In Kurzarbeit"],
  ["selbststaendig", "Selbstständig"],
  ["sonstiges", "Sonstiges"],
];

const GUTSCHEIN: [string, string][] = [
  ["Bildungsgutschein liegt vor", "Ja, liegt mir vor"],
  ["Bildungsgutschein ist beantragt oder zugesagt", "Beantragt oder zugesagt"],
  ["Noch kein Bildungsgutschein", "Noch nicht"],
  ["Weiß nicht, ob ein Bildungsgutschein in Frage kommt", "Weiß ich nicht"],
];

const BETRIEB: [string, string][] = [
  ["bis49", "Unter 50 Beschäftigte"],
  ["bis499", "50 bis 499 Beschäftigte"],
  ["ab500", "500 Beschäftigte und mehr"],
];

const feld =
  "w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-base text-slate-900 outline-none sm:text-sm focus:border-[#3f74bc] focus:ring-2 focus:ring-[#3f74bc]/20";
const beschriftung = "mb-1 block text-xs font-medium text-slate-600";

// Anfrageformular für geförderte Weiterbildung. Die Anfrage geht direkt in das CRM der FDM Akademie.
export default function AnfrageFormular({
  kurs,
  kursTitel,
  quelle,
}: {
  kurs?: string;
  kursTitel?: string;
  quelle?: string;
}) {
  const geladen = useRef(0);
  const [stand, setStand] = useState<"offen" | "sendet" | "gesendet">("offen");
  const [fehler, setFehler] = useState<string | null>(null);
  // Arbeitgeber fragen für ihre Beschäftigten an: andere Felder, und im CRM übernimmt die Beratung persönlich.
  // Links wie /weiterbildung?als=arbeitgeber#beratung öffnen das Formular gleich für Arbeitgeber.
  const vorgabe = useSyncExternalStore(
    () => () => {},
    () => new URLSearchParams(window.location.search).get("als") === "arbeitgeber",
    () => false,
  );
  const [wahl, setArbeitgeber] = useState<boolean | null>(null);
  const arbeitgeber = wahl ?? vorgabe;

  useEffect(() => {
    geladen.current = Date.now();
  }, []);

  async function absenden(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFehler(null);
    setStand("sendet");
    const f = new FormData(e.currentTarget);
    const text = (name: string) => String(f.get(name) ?? "");
    // Die Angabe zum Bildungsgutschein steht am Anfang der Nachricht, damit sie im CRM sofort zu sehen ist.
    const nachricht = [text("gutschein") && `${text("gutschein")}.`, text("nachricht").trim()].filter(Boolean).join("\n\n");
    try {
      const antwort = await fetch(`${CRM_URL}/api/anfrage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          anrede: text("anrede"),
          vorname: text("vorname"),
          nachname: text("nachname"),
          email: text("email"),
          telefon: text("telefon"),
          plz: text("plz"),
          ort: text("ort"),
          beschaeftigungsstatus: text("beschaeftigungsstatus"),
          firma: text("firma"),
          betriebsgroesse: text("betriebsgroesse"),
          anzahl: text("anzahl"),
          nachricht,
          zusatz_b7: text("zusatz_b7"),
          einwilligung: f.get("einwilligung") === "on",
          geladen: geladen.current,
          dauer: Date.now() - geladen.current,
          quelle: quelle ?? "fdm-group.de",
          kurs: kurs ?? "",
        }),
      });
      const daten = (await antwort.json().catch(() => ({}))) as { ok?: boolean; fehler?: string };
      if (!antwort.ok || !daten.ok) {
        setFehler(daten.fehler ?? "Ihre Anfrage konnte nicht gesendet werden. Bitte versuchen Sie es später erneut.");
        setStand("offen");
        return;
      }
      setStand("gesendet");
      // Zählt nur, dass eine Anfrage gesendet wurde und von welcher Art Seite; keine Angaben aus dem Formular.
      track("Anfrage gesendet", { seite: kurs ? "Kurs" : "Allgemein" });
    } catch {
      setFehler("Ihre Anfrage konnte nicht gesendet werden. Bitte prüfen Sie Ihre Verbindung oder rufen Sie uns an.");
      setStand("offen");
    }
  }

  if (stand === "gesendet") {
    return (
      <div className="rounded-2xl border border-green-200 bg-green-50 p-8 text-center" role="status">
        <CheckCircle className="mx-auto mb-3 h-10 w-10 text-green-600" aria-hidden="true" />
        <h3 className="text-xl font-bold text-slate-900">Vielen Dank für Ihre Anfrage</h3>
        <p className="mt-2 text-sm text-slate-600">
          Ihre Nachricht ist bei uns angekommen. Sie erhalten in den nächsten Minuten eine Eingangsbestätigung per
          E-Mail; sehen Sie bitte auch im Spam-Ordner nach. Unsere Antwort folgt in Kürze per E-Mail, spätestens innerhalb von zwei Werktagen.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={absenden}
      // Ohne laufendes JavaScript schickt der Browser das Formular auf dem gewöhnlichen Weg an das CRM.
      action={`${CRM_URL}/api/anfrage`}
      method="post"
      className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <input type="hidden" name="quelle" value={quelle ?? "fdm-group.de"} />
      <input type="hidden" name="kurs" value={kurs ?? ""} />
      {kursTitel && (
        <p className="rounded-lg bg-blue-50 p-3 text-sm text-slate-700">
          Ihre Anfrage zum Kurs: <strong>{kursTitel}</strong>
        </p>
      )}
      {fehler && (
        <p role="alert" className="rounded-lg bg-amber-50 p-3 text-sm text-amber-900">
          {fehler}
        </p>
      )}
      <fieldset>
        <legend className={beschriftung}>Ich frage an</legend>
        <div className="grid gap-2 sm:grid-cols-2">
          {(
            [
              [false, "für mich selbst"],
              [true, "als Arbeitgeber für Beschäftigte"],
            ] as const
          ).map(([wert, name]) => (
            <label
              key={name}
              className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2.5 text-sm ${
                arbeitgeber === wert ? "border-[#3f74bc] bg-blue-50 text-slate-900" : "border-slate-300 text-slate-700"
              }`}
            >
              <input
                type="radio"
                name="als"
                value={wert ? "arbeitgeber" : "selbst"}
                checked={arbeitgeber === wert}
                onChange={() => setArbeitgeber(wert)}
                className="h-4 w-4 accent-[#2c3892]"
              />
              {name}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="grid gap-3 sm:grid-cols-2">
        {arbeitgeber && (
          <>
            <label className="sm:col-span-2">
              <span className={beschriftung}>Unternehmen *</span>
              <input name="firma" required className={feld} autoComplete="organization" maxLength={160} />
            </label>
            <label>
              <span className={beschriftung}>Betriebsgröße</span>
              <select name="betriebsgroesse" className={feld} defaultValue="">
                <option value="">– bitte wählen –</option>
                {BETRIEB.map(([wert, name]) => (
                  <option key={wert} value={wert}>
                    {name}
                  </option>
                ))}
              </select>
            </label>
            <label>
              <span className={beschriftung}>Anzahl der Teilnehmenden</span>
              <input name="anzahl" type="number" min={1} max={999} inputMode="numeric" className={feld} />
            </label>
            <p className="text-xs font-medium text-slate-600 sm:col-span-2">Ihre Ansprechperson</p>
          </>
        )}
        <label>
          <span className={beschriftung}>Anrede *</span>
          <select name="anrede" required className={feld} defaultValue="">
            <option value="" disabled>
              Bitte wählen
            </option>
            <option>Frau</option>
            <option>Herr</option>
            <option value="Divers">Divers / keine Angabe</option>
          </select>
        </label>
        <label>
          <span className={beschriftung}>Vorname</span>
          <input name="vorname" className={feld} autoComplete="given-name" maxLength={100} />
        </label>
        <label>
          <span className={beschriftung}>Nachname *</span>
          <input name="nachname" required className={feld} autoComplete="family-name" maxLength={100} />
        </label>
        <label>
          <span className={beschriftung}>E-Mail *</span>
          <input name="email" type="email" required className={feld} autoComplete="email" maxLength={200} />
        </label>
        <label>
          <span className={beschriftung}>Telefon (für Rückruf)</span>
          <input name="telefon" type="tel" className={feld} autoComplete="tel" maxLength={50} />
        </label>
        <div className="grid grid-cols-3 gap-3">
          <label>
            <span className={beschriftung}>PLZ</span>
            <input name="plz" className={feld} autoComplete="postal-code" inputMode="numeric" maxLength={10} />
          </label>
          <label className="col-span-2">
            <span className={beschriftung}>Ort</span>
            <input name="ort" className={feld} autoComplete="address-level2" maxLength={100} />
          </label>
        </div>
        {!arbeitgeber && (
          <>
        <label className="sm:col-span-2">
          <span className={beschriftung}>Ihre aktuelle Situation</span>
          <select name="beschaeftigungsstatus" className={feld} defaultValue="">
            <option value="">– bitte wählen –</option>
            {SITUATIONEN.map(([wert, name]) => (
              <option key={wert} value={wert}>
                {name}
              </option>
            ))}
          </select>
        </label>
        <label className="sm:col-span-2">
          <span className={beschriftung}>Haben Sie bereits einen Bildungsgutschein?</span>
          <select name="gutschein" className={feld} defaultValue="">
            <option value="">– bitte wählen –</option>
            {GUTSCHEIN.map(([wert, name]) => (
              <option key={wert} value={wert}>
                {name}
              </option>
            ))}
          </select>
        </label>
          </>
        )}
        <label className="sm:col-span-2">
          <span className={beschriftung}>Ihre Nachricht</span>
          <textarea
            name="nachricht"
            rows={4}
            maxLength={2900}
            className={feld}
            placeholder={
              arbeitgeber
                ? "Für welche Tätigkeiten oder Themen suchen Sie eine Weiterbildung? Gibt es einen Wunschtermin?"
                : "Was möchten Sie lernen oder erreichen? Gibt es einen Wunschtermin?"
            }
          />
        </label>
      </div>

      {/* Spamschutz: für Menschen unsichtbar, darf nicht ausgefüllt werden */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Bitte dieses Feld leer lassen
          <input name="zusatz_b7" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <label className="flex items-start gap-2 text-sm text-slate-700">
        <input type="checkbox" name="einwilligung" required className="mt-0.5 h-4 w-4 accent-[#2c3892]" />
        <span>
          Ich bin damit einverstanden, dass die FDM GmbH meine Angaben speichert und verwendet, um meine Anfrage zu
          bearbeiten und mich dazu zu kontaktieren. Die Einwilligung kann ich jederzeit widerrufen. Näheres steht in
          der{" "}
          <a href="/datenschutz" className="text-[#3f74bc] underline">
            Datenschutzerklärung
          </a>
          . *
        </span>
      </label>

      <button
        type="submit"
        disabled={stand === "sendet"}
        className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:opacity-60"
        style={{ background: "linear-gradient(135deg, #2c3892, #3f74bc)" }}
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        {stand === "sendet" ? "Wird gesendet …" : "Kostenlose Beratung anfragen"}
      </button>
      <p className="text-xs text-slate-500">* Pflichtangaben</p>
    </form>
  );
}
