import Image from "next/image";
import Link from "next/link";
import { Building2, CheckCircle, Compass, KeyRound, Landmark, MessageCircle, ShieldCheck, Wallet } from "lucide-react";
import BeratungCta from "@/components/BeratungCta";
import { buildMetadata } from "@/lib/metadata";
import { breadcrumb } from "@/lib/schema";
import { ldJson } from "@/lib/site";

export const metadata = buildMetadata("ablauf");

type Bild = { src: string; alt: string; breite: number; hoehe: number };

type Schritt = {
  titel: string;
  text: string;
  punkte: string[];
  bild?: Bild;
};

// Die Aufnahmen zeigen ein Beispielkonto mit erfundenen Daten (Name, Anschrift, Kurs).
const schritte: Schritt[] = [
  {
    titel: "Sie fragen an",
    text: "Sie schreiben uns über das Formular auf dieser Website, per E-Mail oder rufen an. Es genügt, wenn Sie uns kurz sagen, welche Weiterbildung Sie interessiert und in welcher Situation Sie gerade sind.",
    punkte: [
      "Sie erhalten in Kürze eine Antwort per E-Mail mit den nächsten Schritten, spätestens innerhalb von zwei Werktagen.",
      "Sie müssen noch nichts entscheiden und nichts unterschreiben.",
    ],
  },
  {
    titel: "Sie ergänzen Ihre Angaben",
    text: "Für ein passendes Angebot brauchen wir einige Angaben von Ihnen, zum Beispiel Name, Anschrift und den gewünschten Starttermin. Dafür erhalten Sie einen persönlichen Link zu einem kurzen Aufnahmebogen, den Sie am Handy oder am Computer ausfüllen.",
    punkte: [
      "Ihre Angaben können Sie später jederzeit ansehen.",
      "Anschrift und Telefonnummer ändern Sie bei Bedarf selbst.",
    ],
    bild: {
      src: "/bilder/portal-beispiel-weg-schritt-fuer-schritt.webp",
      alt: "Beispielansicht: Liste „Ihr Weg, Schritt für Schritt“ mit erledigten Schritten und dem Schritt, der gerade ansteht.",
      breite: 779,
      hoehe: 835,
    },
  },
  {
    titel: "Sie erhalten Angebot und Unterlagen",
    text: "Wir stellen Ihnen ein Angebot mit allen Unterlagen zu Ihrer Weiterbildung zusammen: Inhalte, Dauer, Unterrichtszeiten und Kosten. Sie bekommen es per E-Mail und finden es zusätzlich in Ihrem persönlichen Bereich.",
    punkte: [
      "Alle Dokumente liegen an einem Ort und lassen sich jederzeit erneut öffnen.",
      "Fragen dazu stellen Sie direkt über „Nachrichten“.",
    ],
    bild: {
      src: "/bilder/portal-beispiel-unterlagen.webp",
      alt: "Beispielansicht: Seite „Unterlagen“ mit Angebot, Teilnehmervertrag, Aufnahmebogen und einer hochgeladenen Datei.",
      breite: 779,
      hoehe: 760,
    },
  },
  {
    titel: "Sie sprechen mit der Agentur für Arbeit oder dem Jobcenter",
    text: "Wenn Sie eine Förderung mit Bildungsgutschein anstreben, nehmen Sie unser Angebot mit in Ihr Beratungsgespräch. Über die Förderung entscheidet Ihre Agentur für Arbeit oder Ihr Jobcenter. Wir sagen Ihnen vorher, welche Unterlagen Sie dabeihaben sollten.",
    punkte: [
      "In Ihrem Bereich steht, dass jetzt das Gespräch ansteht und wer als Nächstes am Zug ist.",
      "Wird ein Lebenslauf verlangt, erstellen Sie ihn in Ihrem Bereich aus Ihren eigenen Angaben.",
      "Zahlen Sie selbst oder beantragt Ihr Arbeitgeber die Förderung, entfällt dieser Schritt.",
    ],
  },
  {
    titel: "Sie laden Ihren Bildungsgutschein hoch",
    text: "Haben Sie einen Bildungsgutschein erhalten, fotografieren Sie alle Seiten mit dem Handy oder laden Sie die Datei hoch. Das Original behalten Sie. Den Teil für den Bildungsträger füllen wir aus und stimmen alles Weitere mit der zuständigen Stelle ab.",
    punkte: [
      "Sie müssen nichts ausdrucken und nichts per Post schicken.",
      "Sie sehen sofort, dass Ihr Gutschein bei uns angekommen ist.",
      "Auch andere Schreiben der Agentur oder des Jobcenters laden Sie dort hoch.",
    ],
    bild: {
      src: "/bilder/portal-beispiel-bildungsgutschein-hochladen.webp",
      alt: "Beispielansicht: Seite „Bildungsgutschein hochladen“ mit der Bestätigung, dass ein Gutschein hochgeladen wurde.",
      breite: 779,
      hoehe: 790,
    },
  },
  {
    titel: "Sie unterschreiben den Teilnehmervertrag",
    text: "Ihren Teilnehmervertrag lesen Sie in Ruhe am Bildschirm durch. Wenn alles stimmt, unterschreiben Sie mit dem Finger, einem Stift oder der Maus. Stimmt etwas nicht, schreiben Sie uns zuerst; unterschrieben wird erst, wenn alles geklärt ist.",
    punkte: [
      "Kein Drucker, kein Scanner, kein Postweg.",
      "Eine Kopie des unterschriebenen Vertrags liegt danach bei Ihren Unterlagen.",
    ],
    bild: {
      src: "/bilder/portal-beispiel-vertrag-unterschreiben.webp",
      alt: "Beispielansicht: Seite zum Unterzeichnen des Teilnehmervertrags mit Namensfeld und Unterschriftsfeld.",
      breite: 696,
      hoehe: 501,
    },
  },
  {
    titel: "Sie starten Ihre Weiterbildung",
    text: "Vor dem ersten Tag melden wir uns mit allem, was Sie für den Start brauchen: Zugang zum virtuellen Klassenzimmer, Unterrichtszeiten und Ansprechpartner. Bis dahin müssen Sie nichts weiter tun.",
    punkte: [
      "In Ihrem Bereich steht das Datum Ihres Starts.",
      "Während der Weiterbildung melden Sie dort eine Abwesenheit oder eine neue Anschrift.",
    ],
  },
  {
    titel: "Sie schließen ab",
    text: "Nach erfolgreichem Abschluss erhalten Sie Ihr Zertifikat. Eine Teilnahmebescheinigung rufen Sie bei Bedarf selbst in Ihrem Bereich ab, etwa für Ihre Unterlagen oder eine Bewerbung.",
    punkte: ["Wir bleiben auch während der Weiterbildung für Ihre Fragen erreichbar."],
  },
];

// Drei Wege der Finanzierung: was sich am Ablauf ändert und wer mit wem abrechnet.
const wege = [
  {
    icon: Landmark,
    titel: "Mit Bildungsgutschein",
    fuer: "Arbeitsuchende und von Arbeitslosigkeit Bedrohte",
    punkte: [
      "Sie gehen alle acht Schritte.",
      "Über den Gutschein entscheidet Ihre Agentur für Arbeit oder Ihr Jobcenter.",
      "Die Lehrgangskosten rechnen wir direkt mit der zuständigen Stelle ab.",
    ],
    link: { href: "/azav", text: "Mehr zum Bildungsgutschein" },
  },
  {
    icon: Building2,
    titel: "Über den Arbeitgeber",
    fuer: "Beschäftigte (Qualifizierungschancengesetz)",
    punkte: [
      "Statt der Schritte 4 und 5 stellt Ihr Arbeitgeber den Antrag bei der Agentur für Arbeit.",
      "Ihr Arbeitgeber erhält dafür einen eigenen Unternehmensbereich.",
      "Wer die Rechnung erhält, klären wir vor Kursstart anhand des Förderbescheids.",
    ],
    link: { href: "/qcg", text: "Mehr zur Förderung für Beschäftigte" },
  },
  {
    icon: Wallet,
    titel: "Auf eigene Rechnung",
    fuer: "Selbstzahler und Unternehmen ohne Förderung",
    punkte: [
      "Die Schritte 4 und 5 entfallen.",
      "Die Kosten stehen vollständig im Angebot, bevor Sie sich entscheiden.",
      "Die Rechnung geht an Sie oder an den Rechnungsempfänger, den Sie uns nennen.",
    ],
    link: { href: "/weiterbildung#beratung", text: "Beratung anfragen" },
  },
];

const zusagen = [
  {
    icon: Compass,
    titel: "Immer ein klarer nächster Schritt",
    text: "Ganz oben steht, was als Nächstes ansteht und ob Sie oder wir am Zug sind. Ein Knopf führt direkt dorthin.",
  },
  {
    icon: KeyRound,
    titel: "Anmelden ohne Passwort",
    text: "Sie geben Ihre E-Mail-Adresse ein und erhalten einen sechsstelligen Code. Ein Passwort müssen Sie sich nicht merken.",
  },
  {
    icon: MessageCircle,
    titel: "Fragen jederzeit stellen",
    text: "Über „Nachrichten“ schreiben Sie uns direkt. Die Antwort finden Sie an derselben Stelle und in Ihrem Postfach.",
  },
  {
    icon: ShieldCheck,
    titel: "Nur Sie sehen Ihre Daten",
    text: "Ihr Bereich ist persönlich. Ein Arbeitgeber sieht nur, was für eine geförderte Weiterbildung seiner Beschäftigten mit deren Einverständnis einzeln freigegeben wurde.",
  },
];

function Aufnahme({ bild, zuerst }: { bild: Bild; zuerst?: boolean }) {
  return (
    <figure className="mx-auto w-full max-w-md">
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <Image
          src={bild.src}
          alt={bild.alt}
          width={bild.breite}
          height={bild.hoehe}
          sizes="(min-width: 1024px) 448px, 92vw"
          preload={zuerst}
          className="h-auto w-full"
        />
      </div>
      <figcaption className="mt-2 text-center text-xs text-slate-500">Beispielansicht mit erfundenen Daten</figcaption>
    </figure>
  );
}

// Der Weg von der Anfrage bis zum Abschluss, mit Aufnahmen aus dem persönlichen Bereich.
export default function AblaufSeite() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: ldJson(
            breadcrumb([
              { name: "Startseite", pfad: "/" },
              { name: "So läuft es ab", pfad: "/ablauf" },
            ]),
          ),
        }}
      />

      <section className="py-16 text-white" style={{ background: "linear-gradient(135deg, #1e293b, #2c3892, #3f74bc)" }}>
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2">
          <div>
            <div
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-1.5 text-sm font-medium"
              style={{ background: "rgba(255,255,255,0.1)", color: "#bae6fd" }}
            >
              <Compass size={14} aria-hidden="true" />
              Von der Anfrage bis zum Abschluss
            </div>
            <h1 className="text-4xl font-bold leading-tight md:text-5xl">So läuft es ab</h1>
            <p className="mt-5 text-lg leading-relaxed" style={{ color: "#cbd5e1" }}>
              Bei uns müssen Sie nicht selbst herausfinden, was als Nächstes kommt. Wir begleiten Sie Schritt für
              Schritt, und in Ihrem persönlichen Bereich sehen Sie jederzeit, wo Sie stehen und was noch fehlt.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/weiterbildung#beratung"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold transition-colors hover:bg-slate-100"
                style={{ color: "#2c3892" }}
              >
                Beratung anfragen
              </Link>
              <Link
                href="/weiterbildung"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-6 py-3 font-semibold transition-colors hover:bg-white/10"
              >
                Weiterbildung finden
              </Link>
            </div>
          </div>
          <Aufnahme
            zuerst
            bild={{
              src: "/bilder/portal-beispiel-uebersicht-naechster-schritt.webp",
              alt: "Beispielansicht: Übersicht im persönlichen Bereich mit Fortschrittsbalken und dem Feld „Ihr nächster Schritt“.",
              breite: 779,
              hoehe: 735,
            }}
          />
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <h2 className="text-3xl font-bold md:text-4xl" style={{ color: "#1e293b" }}>
              Ihr persönlicher Bereich
            </h2>
            <p className="mt-4 text-slate-600">
              Auf Wunsch richten wir Ihnen zu Ihrer Anfrage einen persönlichen Bereich ein und laden Sie per E-Mail
              dazu ein. Er funktioniert am Handy genauso wie am Computer.
            </p>
          </div>
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {zusagen.map((z) => {
              const Icon = z.icon;
              return (
                <li key={z.titel} className="rounded-2xl border border-slate-200 bg-white p-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl" style={{ background: "#eff6ff" }}>
                    <Icon size={22} style={{ color: "#3f74bc" }} aria-hidden="true" />
                  </div>
                  <h3 className="mb-2 font-bold" style={{ color: "#1e293b" }}>
                    {z.titel}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600">{z.text}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-5xl px-6">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="text-3xl font-bold md:text-4xl" style={{ color: "#1e293b" }}>
              Acht Schritte, einer nach dem anderen
            </h2>
            <p className="mt-4 text-slate-600">
              So sieht der Weg bei einer Weiterbildung mit Bildungsgutschein aus. Welche Schritte für Sie gelten und
              wer gerade am Zug ist, zeigt Ihr Bereich.
            </p>
          </div>
          <ol className="space-y-8">
            {schritte.map((s, i) => (
              <li key={s.titel} className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
                <div className={s.bild ? "grid items-center gap-8 lg:grid-cols-2" : ""}>
                  <div>
                    <div className="mb-4 flex items-center gap-4">
                      <div
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-lg font-bold text-white"
                        style={{ background: "linear-gradient(135deg, #2c3892, #3f74bc)" }}
                        aria-hidden="true"
                      >
                        {i + 1}
                      </div>
                      <h3 className="text-xl font-bold leading-snug" style={{ color: "#1e293b" }}>
                        {s.titel}
                      </h3>
                    </div>
                    <p className="leading-relaxed text-slate-600">{s.text}</p>
                    <ul className="mt-4 space-y-2">
                      {s.punkte.map((p) => (
                        <li key={p} className="flex items-start gap-2 text-sm text-slate-700">
                          <CheckCircle size={17} className="mt-0.5 shrink-0" style={{ color: "#15803d" }} aria-hidden="true" />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  {s.bild && <Aufnahme bild={s.bild} />}
                </div>
              </li>
            ))}
          </ol>
          <p className="mx-auto mt-10 max-w-2xl text-center text-sm text-slate-600">
            Wie der Bildungsgutschein funktioniert, lesen Sie unter{" "}
            <Link href="/azav" className="font-semibold text-[#3f74bc] underline">
              Bildungsgutschein
            </Link>
            , die Förderung für Beschäftigte unter{" "}
            <Link href="/qcg" className="font-semibold text-[#3f74bc] underline">
              Qualifizierungschancengesetz
            </Link>
            . Weitere Antworten finden Sie in den{" "}
            <Link href="/faq" className="font-semibold text-[#3f74bc] underline">
              häufigen Fragen
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <h2 className="text-3xl font-bold md:text-4xl" style={{ color: "#1e293b" }}>
              Drei Wege, ein Ablauf
            </h2>
            <p className="mt-4 text-slate-600">
              Wer die Weiterbildung bezahlt, ändert nur wenige Schritte. Über eine Förderung entscheidet immer die
              Agentur für Arbeit oder das Jobcenter.
            </p>
          </div>
          <ul className="grid gap-6 md:grid-cols-3">
            {wege.map((w) => {
              const Icon = w.icon;
              return (
                <li key={w.titel} className="flex flex-col rounded-3xl border border-slate-200 bg-slate-50 p-7">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white">
                    <Icon size={22} style={{ color: "#3f74bc" }} aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold" style={{ color: "#1e293b" }}>
                    {w.titel}
                  </h3>
                  <p className="mb-4 mt-1 text-xs font-semibold uppercase tracking-wide text-slate-500">{w.fuer}</p>
                  <ul className="space-y-2.5">
                    {w.punkte.map((p) => (
                      <li key={p} className="flex items-start gap-2 text-sm text-slate-700">
                        <CheckCircle size={16} className="mt-0.5 shrink-0" style={{ color: "#15803d" }} aria-hidden="true" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href={w.link.href} className="mt-auto pt-5 text-sm font-semibold text-[#3f74bc] underline">
                    {w.link.text}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <BeratungCta
        titel="Den ersten Schritt gehen wir gemeinsam"
        text="Schreiben Sie uns oder rufen Sie an. Wir klären mit Ihnen, welche Weiterbildung passt und wie es danach weitergeht."
      />
    </>
  );
}
