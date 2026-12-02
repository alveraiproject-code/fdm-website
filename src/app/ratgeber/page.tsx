import Themenbild from "@/components/Themenbild";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import BeratungCta from "@/components/BeratungCta";
import { RATGEBER, ratgeberPfad, ratgeberRubriken, ratgeberZuletzt } from "@/lib/ratgeber";
import { breadcrumb } from "@/lib/schema";
import { BASE, ldJson } from "@/lib/site";

const titel = "Ratgeber: Bildungsgutschein, Förderung und Weiterbildung";
const text =
  "Verständliche Antworten zur geförderten Weiterbildung: Bildungsgutschein und AVGS, Qualifizierungschancengesetz, Fristen nach einer Kündigung, Wiedereinstieg und die Wahl des passenden Kurses.";

const anker = (name: string) =>
  name
    .toLowerCase()
    .replace(/ä/g, "ae")
    .replace(/ö/g, "oe")
    .replace(/ü/g, "ue")
    .replace(/ß/g, "ss")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const metadata: Metadata = {
  title: titel,
  description: text,
  alternates: { canonical: `${BASE}/ratgeber` },
  openGraph: { title: titel, description: text, url: `${BASE}/ratgeber`, type: "website" },
  twitter: { title: titel, description: text },
};

// Übersicht der Ratgeberartikel.
export default function RatgeberSeite() {
  const rubriken = ratgeberRubriken();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: ldJson(
            breadcrumb([
              { name: "Startseite", pfad: "/" },
              { name: "Ratgeber", pfad: "/ratgeber" },
            ]),
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: ldJson({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            "@id": `${BASE}/ratgeber#seite`,
            name: titel,
            description: text,
            url: `${BASE}/ratgeber`,
            inLanguage: "de-DE",
            dateModified: ratgeberZuletzt(),
            isPartOf: { "@id": `${BASE}/#website` },
            publisher: { "@id": `${BASE}/#organization` },
            mainEntity: { "@id": `${BASE}/ratgeber#liste` },
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: ldJson({
            "@context": "https://schema.org",
            "@type": "ItemList",
            "@id": `${BASE}/ratgeber#liste`,
            name: titel,
            url: `${BASE}/ratgeber`,
            numberOfItems: RATGEBER.length,
            itemListElement: rubriken.flatMap((r) => r.artikel).map((a, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: a.titel,
              url: `${BASE}${ratgeberPfad(a.slug)}`,
            })),
          }),
        }}
      />

      <section className="py-16 text-white" style={{ background: "linear-gradient(135deg, #1e293b, #2c3892, #3f74bc)" }}>
        <div className="mx-auto max-w-4xl px-6">
          <div
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-1.5 text-sm font-medium"
            style={{ background: "rgba(255,255,255,0.1)", color: "#bae6fd" }}
          >
            <BookOpen size={14} aria-hidden="true" />
            Ratgeber
          </div>
          <h1 className="text-4xl font-bold md:text-5xl">Gut informiert zur geförderten Weiterbildung</h1>
          <p className="mt-4 max-w-2xl text-lg" style={{ color: "#cbd5e1" }}>
            Wie bekomme ich einen Bildungsgutschein? Was sage ich bei der Agentur für Arbeit? Wie fördert die Agentur
            die Weiterbildung von Beschäftigten? Hier finden Sie {RATGEBER.length} Beiträge mit verständlichen Antworten.
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto max-w-4xl px-6">
          <nav aria-label="Themen im Ratgeber" className="mb-10 rounded-2xl border border-slate-200 bg-white p-5">
            <h2 className="text-sm font-semibold text-slate-900">Themen im Ratgeber</h2>
            <ul className="mt-2 flex flex-wrap gap-2 text-sm">
              {rubriken.map((r) => (
                <li key={r.name}>
                  <a
                    href={`#${anker(r.name)}`}
                    className="inline-flex min-h-11 items-center rounded-full border border-slate-200 px-4 font-medium text-[#2c3892] hover:bg-blue-50"
                  >
                    {r.name} ({r.artikel.length})
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {rubriken.map((r) => (
            <section key={r.name} id={anker(r.name)} className="mb-14 scroll-mt-24 last:mb-0">
              <h2 className="text-2xl font-bold text-slate-900">{r.name}</h2>
              {r.text && <p className="mt-2 text-slate-600">{r.text}</p>}
              <ul className="mt-6 grid gap-5 md:grid-cols-2">
                {r.artikel.map((a) => (
                  <li key={a.slug} className="min-w-0">
                    <Link
                      href={ratgeberPfad(a.slug)}
                      className="card-hover flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6"
                    >
                      <Themenbild thema={a.slug} dekorativ klasse="mb-4 aspect-[2/1]" sizes="(min-width: 768px) 410px, 90vw" />
                      <h3 className="text-lg font-bold leading-snug text-slate-900">{a.titel}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">{a.beschreibung}</p>
                      <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-[#2c3892]">
                        Weiterlesen <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </section>

      <BeratungCta />
    </>
  );
}
