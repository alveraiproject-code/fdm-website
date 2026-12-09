import Themenbild from "@/components/Themenbild";
import Link from "next/link";
import {
  CheckCircle,
  Award,
  Building2,
  UserCheck,
  TrendingUp,
  ArrowRight,
  Phone,
  Lightbulb,
  ShieldCheck,
  BadgePercent,
  Clock,
  ChevronRight,
  Info,
  FileText,
  PenLine,
  Landmark,
  Receipt,
  LayoutDashboard,
  Upload,
  Users,
  FileCheck,
} from "lucide-react";
import BeratungCta from "@/components/BeratungCta";
import FoerderCheckAbschnitt from "@/components/FoerderCheckAbschnitt";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata("qcg");

const subsidies = [
  {
    size: "Kleine Betriebe",
    employees: "Weniger als 50 Beschäftigte",
    rate: "bis zu 100 %",
    rateNum: 100,
    highlight: true,
    color: "#15803d",
    bg: "#f0fdf4",
    border: "#bbf7d0",
  },
  {
    size: "Mittlere Betriebe",
    employees: "50 bis 499 Beschäftigte",
    rate: "bis zu 50 %",
    rateNum: 50,
    highlight: false,
    color: "#1d4ed8",
    bg: "#eff6ff",
    border: "#bfdbfe",
  },
  {
    size: "Große Betriebe",
    employees: "Ab 500 Beschäftigte",
    rate: "bis zu 25 %",
    rateNum: 25,
    highlight: false,
    color: "#7e22ce",
    bg: "#faf5ff",
    border: "#e9d5ff",
  },
];

const employerBenefits = [
  {
    icon: BadgePercent,
    title: "Staatliche Kostenbeteiligung",
    desc: "Die Agentur für Arbeit kann je nach Betriebsgröße bis zu 100 % der Lehrgangskosten Ihrer Mitarbeitenden übernehmen.",
  },
  {
    icon: TrendingUp,
    title: "Zukunftsfähigkeit sichern",
    desc: "Qualifizieren Sie Ihr Team für die digitale Transformation – und halten Sie Fachkräfte, die den Wandel aktiv mitgestalten.",
  },
  {
    icon: ShieldCheck,
    title: "Wenig Aufwand für Sie",
    desc: "Wir liefern das Angebot, die Angaben zur Maßnahme und vorbereitete Bescheinigungen. Den Antrag stellen Sie bei Ihrer Agentur für Arbeit; wir sagen Ihnen, was dazugehört.",
  },
  {
    icon: Clock,
    title: "Lohnkostenzuschuss möglich",
    desc: "Unter bestimmten Voraussetzungen können Arbeitgeber auch einen Zuschuss zu den Lohnkosten während der Weiterbildung erhalten.",
  },
];

const employeeBenefits = [
  {
    icon: UserCheck,
    title: "Weiterbildung im laufenden Arbeitsverhältnis",
    desc: "Sie bleiben beschäftigt. Ihr Arbeitgeber kann bei der Agentur für Arbeit einen Zuschuss zum Arbeitsentgelt beantragen.",
  },
  {
    icon: TrendingUp,
    title: "Karrierechancen verbessern",
    desc: "Neue Kompetenzen sind gefragt. Die Weiterbildung öffnet neue Türen im eigenen Unternehmen.",
  },
  {
    icon: Lightbulb,
    title: "Zukunftssichere Qualifikation",
    desc: "Sie schließen mit einem Zertifikat ab, das Ihre neue Qualifikation gegenüber Arbeitgebern belegt.",
  },
  {
    icon: ShieldCheck,
    title: "Initiative ergreifen",
    desc: "Sie können Ihren Arbeitgeber aktiv auf die QCG-Förderung ansprechen und den Antrag gemeinsam mit der Personalabteilung stellen.",
  },
];

const steps = [
  {
    step: "1",
    title: "Kostenlose Beratung",
    desc: "Wir klären mit Ihnen, welche Weiterbildung zu Ihren Beschäftigten passt und worauf die Agentur für Arbeit bei der Förderung achtet – kostenlos und unverbindlich.",
    icon: Phone,
  },
  {
    step: "2",
    title: "Angebot und Unterlagen",
    desc: "Sie erhalten je Person ein Angebot mit den Angaben zur Maßnahme und den vorbereiteten Bescheinigungen für Ihren Antrag, per E-Mail und in Ihrem Unternehmensbereich.",
    icon: FileText,
  },
  {
    step: "3",
    title: "Antrag bei der Agentur für Arbeit",
    desc: "Sie stellen den Antrag als Arbeitgeber, bevor die Weiterbildung beginnt. Was Sie selbst ergänzen, steht im Angebot.",
    icon: Building2,
  },
  {
    step: "4",
    title: "Entscheidung der Agentur",
    desc: "Über die Förderung entscheidet die Agentur für Arbeit. Den Bescheid laden Sie in Ihrem Unternehmensbereich hoch oder senden ihn uns per E-Mail; wir leiten die nächsten Schritte ein.",
    icon: Award,
  },
  {
    step: "5",
    title: "Vertrag und Start",
    desc: "Den Teilnehmervertrag schließen wir mit der teilnehmenden Person, online und ohne Papier. Danach steht der Starttermin fest, und wir melden uns mit allem für den ersten Tag.",
    icon: PenLine,
  },
  {
    step: "6",
    title: "Abrechnung und Abschluss",
    desc: "Wer die Rechnung erhält und wann welcher Betrag fällig wird, klären wir vor Kursstart anhand des Förderbescheids. Nach dem erfolgreichen Abschluss erhält Ihre Mitarbeiterin oder Ihr Mitarbeiter das Zertifikat.",
    icon: CheckCircle,
  },
];

// Wer zahlt was: mit und ohne bewilligte Förderung.
const zahlwege = [
  {
    icon: Landmark,
    titel: "Mit bewilligter Förderung",
    farbe: "#15803d",
    grund: "#f0fdf4",
    rand: "#bbf7d0",
    punkte: [
      "Beim Sammelantrag zahlt die Agentur für Arbeit die bewilligten Lehrgangskosten an Ihr Unternehmen; wir stellen sie Ihnen in Rechnung.",
      "Bei einer Einzelförderung mit Bildungsgutschein kann die Agentur direkt an uns zahlen.",
      "Einen bewilligten Zuschuss zum Arbeitsentgelt zahlt die Agentur an Ihr Unternehmen.",
      "Übernimmt die Agentur nach ihrem Bescheid nur einen Teil, berechnen wir Ihnen allein den Rest, monatlich nachträglich.",
    ],
  },
  {
    icon: Receipt,
    titel: "Ohne Förderung oder auf eigenen Wunsch",
    farbe: "#1d4ed8",
    grund: "#eff6ff",
    rand: "#bfdbfe",
    punkte: [
      "Bewilligt die Agentur nicht, entscheiden Sie frei, ob die Weiterbildung trotzdem stattfinden soll.",
      "Möchten Sie von vornherein selbst zahlen, geht das ebenso; der Antrag entfällt dann.",
      "In beiden Fällen erhält Ihr Unternehmen die Rechnung monatlich nachträglich.",
      "Die Kosten stehen vorher vollständig im Angebot.",
    ],
  },
];

// Was der Unternehmensbereich kann.
const bereich = [
  {
    icon: LayoutDashboard,
    titel: "Stand je Person",
    text: "Sie sehen für jede angemeldete Person, wo die Anmeldung steht und wer als Nächstes am Zug ist.",
  },
  {
    icon: FileText,
    titel: "Unterlagen für den Antrag",
    text: "Angebot, Angaben zur Maßnahme und vorbereitete Bescheinigungen liegen an einem Ort bereit.",
  },
  {
    icon: FileCheck,
    titel: "Kostenübernahme online",
    text: "Sie bestätigen die Vereinbarung mit einem Klick, ohne Ausdruck und ohne Postweg.",
  },
  {
    icon: Upload,
    titel: "Bescheid hochladen",
    text: "Ein Foto oder PDF genügt. Wir lesen das Schreiben sofort aus und melden uns mit dem nächsten Schritt.",
  },
  {
    icon: Users,
    titel: "Mehrere Ansprechpersonen",
    text: "Geschäftsführung und Personalabteilung erhalten je einen eigenen Zugang, ganz ohne Passwort.",
  },
  {
    icon: ShieldCheck,
    titel: "Datenschutz für Ihr Team",
    text: "Sie sehen nur, was für den Antrag nötig ist. Fehlzeiten und Schriftwechsel der Person bleiben vertraulich.",
  },
];

const faqs = [
  {
    q: "Wie viel Förderung erhalten Arbeitgeber beim QCG?",
    a: "Die Förderung richtet sich nach der Betriebsgröße (§ 82 SGB III): In Betrieben mit weniger als 50 Beschäftigten können die Lehrgangskosten vollständig übernommen werden, bei 50 bis 499 Beschäftigten bis zu 50 % und ab 500 Beschäftigten bis zu 25 %. Dazu kann ein Zuschuss zum Arbeitsentgelt von 75 %, 50 % oder 25 % kommen. Über die Förderung entscheidet die Agentur für Arbeit.",
  },
  {
    q: "Bekommen wir als Arbeitgeber eine Rechnung?",
    a: "Das hängt vom Förderweg ab. Beim Sammelantrag zahlt die Agentur für Arbeit die bewilligten Lehrgangskosten an Ihr Unternehmen; die Rechnung erhalten dann Sie. Bei einer Einzelförderung mit Bildungsgutschein kann die Agentur direkt an uns zahlen. Eine Rechnung bekommen Sie außerdem für einen Anteil, den die Agentur nach ihrem Bescheid nicht übernimmt, oder wenn Sie die Weiterbildung ohne Förderung durchführen möchten. Wer die Rechnung erhält und wann welcher Betrag fällig wird, klären wir vor Kursstart anhand des Förderbescheids.",
  },
  {
    q: "Was passiert, wenn die Agentur den Antrag nicht bewilligt?",
    a: "Die Kostenübernahme Ihres Unternehmens wird erst mit der Bewilligung wirksam. Bewilligt die Agentur nicht, entscheiden Sie frei, ob die Weiterbildung auf eigene Rechnung stattfinden soll.",
  },
  {
    q: "Gilt das QCG auch für Minijobs oder Teilzeitkräfte?",
    a: "Teilzeitkräfte können gefördert werden, wenn sie sozialversicherungspflichtig beschäftigt sind. Geringfügig Beschäftigte (Minijobs) sind grundsätzlich ausgeschlossen.",
  },
  {
    q: "Muss die Mitarbeiterin oder der Mitarbeiter zustimmen?",
    a: "Ja. Arbeitgeber und Beschäftigte müssen sich einig sein; die Weiterbildung kann nicht einseitig angeordnet werden. Den Teilnehmervertrag schließt die teilnehmende Person selbst mit uns.",
  },
  {
    q: "Kann die Weiterbildung auch in der Freizeit stattfinden?",
    a: "Das ist möglich, wenn Arbeitgeber und Beschäftigte das gemeinsam so vereinbaren. Ein Zuschuss zum Arbeitsentgelt kommt nur für Zeiten in Betracht, in denen wegen der Weiterbildung nicht gearbeitet wird.",
  },
  {
    q: "Wie lange dauert die Entscheidung der Agentur für Arbeit?",
    a: "Das ist je nach Agentur unterschiedlich; rechnen Sie mit einigen Wochen. Stellen Sie den Antrag deshalb frühzeitig, in jedem Fall bevor die Weiterbildung beginnt.",
  },
  {
    q: "Können mehrere Beschäftigte gleichzeitig gefördert werden?",
    a: "Ja, es gibt keine Begrenzung auf eine Person. Die Agentur prüft die Voraussetzungen für jede Person einzeln. In Ihrem Unternehmensbereich sehen Sie alle angemeldeten Personen nebeneinander.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://www.fdm-group.de/qcg/#faq",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://www.fdm-group.de/qcg/#service",
  name: "QCG-Förderberatung – Qualifizierungschancengesetz",
  description:
    "FDM GmbH berät Arbeitgeber und Arbeitnehmer zur Förderung nach dem Qualifizierungschancengesetz (§ 82 SGB III) und liefert die Unterlagen für den Antrag des Arbeitgebers.",
  provider: { "@id": "https://www.fdm-group.de/#organization" },
  serviceType: "Weiterbildungsförderung",
  areaServed: {
    "@type": "Country",
    name: "Deutschland",
  },
  url: "https://www.fdm-group.de/qcg",
};

export default function QcgPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd).replace(/</g, "\\u003c") }}
      />
      {/* Hero */}
      <section
        className="py-20 text-white overflow-hidden relative"
        style={{ background: "linear-gradient(135deg, #1e293b 0%, #2c3892 50%, #3f74bc 100%)" }}
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 10% 60%, #51ade5 0%, transparent 45%), radial-gradient(circle at 90% 20%, #3f74bc 0%, transparent 40%)",
          }}
        />
        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <div>
              <div className="max-w-3xl">
                <div
                  className="inline-flex items-center gap-2 text-sm font-medium px-4 py-1.5 rounded-full mb-6 border border-white/20"
                  style={{ background: "rgba(255,255,255,0.1)", color: "#bae6fd" }}
                >
                  <Award size={14} />
                  Förderung nach § 82 SGB III
                </div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                  Qualifizierungs&shy;chancengesetz
                  <span className="block text-2xl md:text-3xl lg:text-4xl mt-2 font-semibold" style={{ color: "#51ade5" }}>
                    Weiterbildung für Beschäftigte, Förderung durch die Agentur für Arbeit möglich
                  </span>
                </h1>
                <p className="text-lg leading-relaxed mb-8 max-w-2xl" style={{ color: "#cbd5e1" }}>
                  Das Qualifizierungschancengesetz (QCG) ermöglicht es Unternehmen,
                  ihre Mitarbeiterinnen und Mitarbeiter weiterzubilden – die Agentur
                  für Arbeit kann einen großen Teil der Kosten übernehmen.
                  Die FDM GmbH ist als Bildungsträger nach AZAV zugelassen.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Link
                    href="/weiterbildung?als=arbeitgeber#beratung"
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-white font-semibold rounded-xl hover:bg-slate-100 transition-colors"
                    style={{ color: "#2c3892" }}
                  >
                    <Building2 size={18} />
                    Beratung für Arbeitgeber
                  </Link>
                  <a
                    href="#foerderhoehe"
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 font-semibold rounded-xl border border-white/30 hover:bg-white/10 transition-colors"
                  >
                    Förderhöhe ansehen
                    <ChevronRight size={17} />
                  </a>
                </div>
              </div>
            </div>
            <Themenbild thema="arbeitgeber" zuerst klasse="aspect-[2/1] lg:aspect-[3/2]" />
          </div>
        </div>

        {/* Stat bar */}
        <div className="max-w-7xl mx-auto px-6 mt-14 relative">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { value: "bis 100 %", label: "der Lehrgangskosten in Betrieben unter 50 Beschäftigten" },
              { value: "§ 82 SGB III", label: "Rechtsgrundlage" },
              { value: "direkt", label: "Abrechnung bewilligter Lehrgangskosten mit der Agentur" },
              { value: "online", label: "Live im virtuellen Klassenzimmer" },
            ].map((s) => (
              <div
                key={s.label}
                className="rounded-2xl p-5 text-center border border-white/20"
                style={{ background: "rgba(255,255,255,0.08)", backdropFilter: "blur(8px)" }}
              >
                <div className="text-2xl font-bold text-white mb-1">{s.value}</div>
                <div className="text-xs leading-snug" style={{ color: "#94a3b8" }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Was ist das QCG */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div>
              <div
                className="inline-flex items-center gap-2 text-sm font-semibold px-3 py-1.5 rounded-full mb-4"
                style={{ background: "#eff6ff", color: "#3f74bc" }}
              >
                <Info size={14} />
                Hintergrund
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-5" style={{ color: "#1e293b" }}>
                Was ist das Qualifizierungs&shy;chancengesetz?
              </h2>
              <p className="text-slate-600 leading-relaxed mb-4">
                Das Qualifizierungschancengesetz ist seit Januar 2019 in Kraft
                und wurde im Zuge der Digitalisierung und des strukturellen
                Wandels eingeführt. Es richtet sich an <strong>Beschäftigte</strong> –
                nicht nur an Arbeitslose – und ermöglicht Unternehmen,
                ihre Belegschaft gezielt weiterzuqualifizieren.
              </p>
              <p className="text-slate-600 leading-relaxed mb-4">
                Finanziert wird die Förderung über die <strong>Agentur für Arbeit</strong>
                {" "}(§ 82 SGB III). Je nach Unternehmensgröße und Beschäftigtengruppe
                kann die Agentur einen erheblichen Teil der Weiterbildungskosten
                übernehmen und einen Zuschuss zum Arbeitsentgelt während der
                Maßnahme zahlen. Über die Förderung entscheidet die Agentur für Arbeit.
              </p>
              <p className="text-slate-600 leading-relaxed">
                Besonders profitieren können Betriebe, deren Tätigkeitsprofile
                durch <strong>Digitalisierung, KI und Automatisierung</strong> einem
                Wandel unterliegen – und Mitarbeitende, die ihre digitalen
                Kompetenzen zukunftsfähig ausbauen möchten.
              </p>
            </div>
            <div
              className="rounded-3xl p-8 text-white"
              style={{ background: "linear-gradient(135deg, #2c3892, #3f74bc)" }}
            >
              <h3 className="font-bold text-lg mb-6">Voraussetzungen auf einen Blick</h3>
              <ul className="space-y-4">
                {[
                  "Arbeitnehmer ist sozialversicherungspflichtig beschäftigt",
                  "Arbeitgeber beantragt die Förderung bei der zuständigen Agentur für Arbeit",
                  "Die Weiterbildung findet bei einem zugelassenen Bildungsträger statt (AZAV-Zertifikat erforderlich)",
                  "Die Weiterbildung umfasst mehr als 120 Stunden und geht über eine kurze Anpassung am Arbeitsplatz hinaus",
                  "Keine Altersgrenze – auch ältere Beschäftigte sind förderfähig",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm">
                    <CheckCircle size={16} style={{ color: "#51ade5", marginTop: 2 }} className="flex-shrink-0" />
                    <span style={{ color: "#e2e8f0" }}>{item}</span>
                  </li>
                ))}
              </ul>
              <div
                className="mt-6 rounded-xl p-4 text-sm"
                style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)" }}
              >
                <p style={{ color: "#bae6fd" }} className="font-medium mb-1">Gut zu wissen:</p>
                <p style={{ color: "#cbd5e1" }}>
                  FDM GmbH ist AZAV-zertifiziert (GZQ / DAkkS, Zertifikat-Nr. Z-000473-2)
                  und damit als Bildungsträger nach AZAV zugelassen.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Förderhöhe */}
      <section id="foerderhoehe" className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: "#1e293b" }}>
              Wie viel Förderung erhalten Arbeitgeber?
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Der Zuschuss zu den Lehrgangskosten richtet sich nach der Betriebsgröße (§ 82 SGB III).
              In Betrieben mit weniger als 50 Beschäftigten können die Lehrgangskosten vollständig übernommen werden.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-8">
            {subsidies.map((sub) => (
              <div
                key={sub.size}
                className="rounded-2xl p-7 border-2 text-center relative overflow-hidden"
                style={{
                  background: sub.bg,
                  borderColor: sub.highlight ? sub.color : sub.border,
                }}
              >
                {sub.highlight && (
                  <div
                    className="absolute top-0 left-0 right-0 text-center text-xs font-bold py-1.5 text-white"
                    style={{ background: sub.color }}
                  >
                    Maximale Förderung
                  </div>
                )}
                <div className={sub.highlight ? "mt-5" : ""}>
                  <div
                    className="text-4xl font-bold mb-2"
                    style={{ color: sub.color }}
                  >
                    {sub.rate}
                  </div>
                  <div className="font-bold text-base mb-1" style={{ color: "#1e293b" }}>
                    {sub.size}
                  </div>
                  <div className="text-sm text-slate-500">{sub.employees}</div>
                </div>
              </div>
            ))}
          </div>
          <div
            className="max-w-4xl mx-auto rounded-xl p-5 border border-amber-200 text-sm"
            style={{ background: "#fffbeb" }}
          >
            <div className="flex items-start gap-2.5">
              <Info size={16} style={{ color: "#b45309", marginTop: 1 }} className="flex-shrink-0" />
              <p className="text-amber-800 leading-relaxed">
                <strong>Gut zu wissen:</strong> Zusätzlich ist ein Zuschuss zum Arbeitsentgelt von 75 %, 50 % oder
                25 % möglich, je nach Betriebsgröße. In Betrieben mit weniger als 500 Beschäftigten soll bei
                Beschäftigten ab 45 Jahren oder mit Schwerbehinderung von einer Beteiligung des Arbeitgebers an den
                Lehrgangskosten abgesehen werden. Eine Betriebsvereinbarung oder ein Tarifvertrag zur Weiterbildung
                erhöht die Förderung um fünf Prozentpunkte. Über die Förderung entscheidet die Agentur für Arbeit.{" "}
                <Link href="/ratgeber/qualifizierungschancengesetz-foerderung-arbeitgeber" className="font-semibold underline">
                  Die Regeln im Einzelnen
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Für Arbeitgeber / Für Arbeitnehmer */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-10">

            {/* Arbeitgeber */}
            <div className="rounded-3xl overflow-hidden border border-slate-200">
              <div
                className="px-8 py-6 text-white"
                style={{ background: "linear-gradient(135deg, #1e293b, #2c3892)" }}
              >
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl" style={{ background: "rgba(255,255,255,0.15)" }}>
                    <Building2 size={22} />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 uppercase tracking-wider">Für</div>
                    <h2 className="text-xl font-bold">Arbeitgeber & HR-Verantwortliche</h2>
                  </div>
                </div>
                <p className="mt-3 text-sm" style={{ color: "#94a3b8" }}>
                  Investieren Sie in Ihre Mitarbeitenden – die Agentur für Arbeit kann einen Großteil der Kosten übernehmen.
                </p>
              </div>
              <div className="p-8 bg-white">
                <div className="space-y-5">
                  {employerBenefits.map(({ icon: Icon, title, desc }) => (
                    <div key={title} className="flex items-start gap-3">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{ background: "#eff6ff" }}
                      >
                        <Icon size={18} style={{ color: "#3f74bc" }} />
                      </div>
                      <div>
                        <div className="font-semibold text-sm mb-0.5" style={{ color: "#1e293b" }}>{title}</div>
                        <p className="text-xs text-slate-500 leading-relaxed">{desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <Link
                  href="/weiterbildung?als=arbeitgeber#beratung"
                  className="mt-7 w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white rounded-xl hover:opacity-90 transition-opacity"
                  style={{ background: "linear-gradient(135deg, #2c3892, #3f74bc)" }}
                >
                  Jetzt Beratungsgespräch vereinbaren
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>

            {/* Arbeitnehmer */}
            <div className="rounded-3xl overflow-hidden border border-slate-200">
              <div
                className="px-8 py-6 text-white"
                style={{ background: "linear-gradient(135deg, #1a4731, #166534)" }}
              >
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl" style={{ background: "rgba(255,255,255,0.15)" }}>
                    <UserCheck size={22} />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 uppercase tracking-wider">Für</div>
                    <h2 className="text-xl font-bold">Arbeitnehmer & Angestellte</h2>
                  </div>
                </div>
                <p className="mt-3 text-sm" style={{ color: "#86efac" }}>
                  Sprechen Sie Ihren Arbeitgeber an – Weiterbildung ist oft günstiger als gedacht.
                </p>
              </div>
              <div className="p-8 bg-white">
                <div className="space-y-5">
                  {employeeBenefits.map(({ icon: Icon, title, desc }) => (
                    <div key={title} className="flex items-start gap-3">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{ background: "#f0fdf4" }}
                      >
                        <Icon size={18} style={{ color: "#15803d" }} />
                      </div>
                      <div>
                        <div className="font-semibold text-sm mb-0.5" style={{ color: "#1e293b" }}>{title}</div>
                        <p className="text-xs text-slate-500 leading-relaxed">{desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <Link
                  href="/weiterbildung#beratung"
                  className="mt-7 w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-xl border-2 hover:bg-green-50 transition-colors"
                  style={{ borderColor: "#15803d", color: "#15803d" }}
                >
                  Ich möchte mich weiterbilden
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Passende Weiterbildungen */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: "#1e293b" }}>
              Passende Weiterbildungen
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Welche Weiterbildung zu Ihrem Betrieb passt und wie hoch die Förderung ausfällt, klären wir gemeinsam mit
              Ihnen und Ihrer Agentur für Arbeit.
            </p>
          </div>
          <div className="mx-auto max-w-xl">
            <Link href="/weiterbildung" className="card-hover flex flex-col rounded-2xl border border-slate-200 bg-white p-6">
              <span className="mb-3 text-xs font-semibold uppercase tracking-wide text-[#3f74bc]">FDM Akademie</span>
              <span className="text-xl font-bold" style={{ color: "#1e293b" }}>
                Gesamtes Kursangebot
              </span>
              <span className="mt-2 text-sm text-slate-600">
                Weiterbildungen aus IT, kaufmännischen Berufen, Gesundheit, Technik, Medien und Sprachen, live im
                virtuellen Klassenzimmer und in Vollzeit oder Teilzeit. Welche Förderung für Ihre Beschäftigten in Frage
                kommt, klären wir in der Beratung.
              </span>
              <span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-semibold text-[#3f74bc]">
                Kursangebot ansehen <ArrowRight size={15} aria-hidden="true" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* So funktioniert es */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12" style={{ color: "#1e293b" }}>
            So läuft es für Ihr Unternehmen ab
          </h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-10">
            {steps.map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.step} className="text-center">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 relative"
                    style={{ background: "linear-gradient(135deg, #2c3892, #3f74bc)" }}
                  >
                    <Icon size={22} className="text-white" />
                    <div
                      className="absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white border-2 border-white"
                      style={{ background: "#2c3892" }}
                    >
                      {s.step}
                    </div>
                  </div>
                  <h3 className="font-bold mb-2 text-sm" style={{ color: "#1e293b" }}>{s.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{s.desc}</p>
                </div>
              );
            })}
          </div>
          <p className="mt-10 text-center text-sm text-slate-600">
            Wie der Weg für die teilnehmende Person aussieht, zeigt die Seite{" "}
            <Link href="/ablauf" className="font-semibold text-[#3f74bc] underline">
              So läuft es ab
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Wer zahlt was */}
      <section id="abrechnung" className="scroll-mt-24 py-16 bg-slate-50">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: "#1e293b" }}>
              Wer zahlt was?
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Ob mit oder ohne Förderung: Sie wissen vorher, was auf Ihr Unternehmen zukommt. Ihre Kostenübernahme
              wird erst wirksam, wenn die Agentur für Arbeit bewilligt hat oder Sie sich ausdrücklich für die
              Weiterbildung ohne Förderung entscheiden.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {zahlwege.map(({ icon: Icon, titel, farbe, grund, rand, punkte }) => (
              <div key={titel} className="rounded-3xl border-2 p-7" style={{ background: grund, borderColor: rand }}>
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-white">
                    <Icon size={20} style={{ color: farbe }} aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold" style={{ color: "#1e293b" }}>
                    {titel}
                  </h3>
                </div>
                <ul className="space-y-3">
                  {punkte.map((p) => (
                    <li key={p} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <CheckCircle size={16} className="flex-shrink-0 mt-0.5" style={{ color: farbe }} aria-hidden="true" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-6 text-center text-xs text-slate-500">
            Ob und in welcher Höhe gefördert wird, entscheidet allein die Agentur für Arbeit.
          </p>
        </div>
      </section>

      {/* Unternehmensbereich */}
      <section id="unternehmensbereich" className="scroll-mt-24 py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="rounded-3xl p-8 md:p-12 text-white" style={{ background: "linear-gradient(135deg, #1e293b, #2c3892)" }}>
            <div className="max-w-2xl mb-10">
              <div
                className="inline-flex items-center gap-2 text-sm font-medium px-4 py-1.5 rounded-full mb-5 border border-white/20"
                style={{ background: "rgba(255,255,255,0.1)", color: "#bae6fd" }}
              >
                <LayoutDashboard size={14} aria-hidden="true" />
                Für Geschäftsführung und Personalabteilung
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Ihr Unternehmensbereich</h2>
              <p className="leading-relaxed" style={{ color: "#cbd5e1" }}>
                Vom Angebot bis zum Bescheid läuft alles über einen eigenen Bereich für Ihr Unternehmen. Sie müssen
                nichts ausdrucken, nichts per Post schicken und nicht nachfragen, wo der Vorgang steht.
              </p>
            </div>
            <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {bereich.map(({ icon: Icon, titel, text }) => (
                <li
                  key={titel}
                  className="rounded-2xl p-5 border border-white/15"
                  style={{ background: "rgba(255,255,255,0.07)" }}
                >
                  <Icon size={20} style={{ color: "#51ade5" }} aria-hidden="true" />
                  <h3 className="font-semibold mt-3 mb-1.5">{titel}</h3>
                  <p className="text-sm leading-relaxed" style={{ color: "#cbd5e1" }}>
                    {text}
                  </p>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-sm" style={{ color: "#94a3b8" }}>
              Den Antrag selbst stellen Sie bei Ihrer Agentur für Arbeit; alles, was Sie dafür von uns brauchen, liegt
              in Ihrem Bereich bereit. Ihre Beschäftigten haben einen eigenen, persönlichen Bereich.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-10" style={{ color: "#1e293b" }}>
            Häufige Fragen zum QCG
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="rounded-2xl border border-slate-200 bg-white overflow-hidden"
              >
                <div className="px-6 py-5">
                  <div className="flex items-start gap-3">
                    <div
                      className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5"
                      style={{ background: "#eff6ff", color: "#3f74bc" }}
                    >
                      ?
                    </div>
                    <div>
                      <p className="font-semibold text-sm mb-2" style={{ color: "#1e293b" }}>{faq.q}</p>
                      <p className="text-sm text-slate-600 leading-relaxed">{faq.a}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FoerderCheckAbschnitt
        quelle="fdm-group.de/qcg (Förder-Check)"
        titel="Passt die Förderung für Beschäftigte zu Ihrer Situation?"
      />

      <BeratungCta
        titel="Förderung für Ihr Team klären"
        text="Wir klären mit Ihnen kostenlos, ob die Förderung nach dem Qualifizierungschancengesetz für Ihr Unternehmen in Frage kommt, und bereiten Ihren Antrag mit Ihnen vor."
      />
    </>
  );
}
