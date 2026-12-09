// =============================================================
// lib/ratgeber-2026-12.ts — Ratgeberartikel vom Dezember 2026
// Wird in lib/ratgeber.ts an die Liste angehängt. Es gelten dieselben Grundsätze:
// keine Förderung zusagen, keine Rechtsberatung, Beträge und Fristen nur, wenn sie im Gesetz stehen.
// Rechtsstand geprüft am 02.12.2026 (SGB III §§ 8, 20, 38, 45, 81, 82, 83, 87, 147, 148, 159, 324).
// =============================================================
import type { RatgeberArtikel } from "./ratgeber";

const STAND = "2026-12-02";

export const RATGEBER_2026_12: RatgeberArtikel[] = [
  {
    slug: "qualifizierungschancengesetz-foerderung-arbeitgeber",
    veroeffentlicht: STAND,
    stichworte: ["Qualifizierungschancengesetz", "§ 82 SGB III", "Weiterbildung für Beschäftigte", "Arbeitsentgeltzuschuss"],
    titel: "Qualifizierungschancengesetz: Förderung der Weiterbildung für Beschäftigte",
    beschreibung:
      "Was Arbeitgeber über die Förderung nach § 82 SGB III wissen müssen: Voraussetzungen, Zuschüsse zu Lehrgangskosten und Arbeitsentgelt nach Betriebsgröße und der Ablauf des Antrags.",
    kurz: "Nach dem Qualifizierungschancengesetz (§ 82 SGB III) kann die Agentur für Arbeit die Weiterbildung von Beschäftigten fördern: Sie übernimmt Lehrgangskosten ganz oder teilweise und kann dem Arbeitgeber einen Zuschuss zum Arbeitsentgelt zahlen. Wie hoch die Förderung ausfallen kann, hängt von der Betriebsgröße ab. Die Weiterbildung muss mehr als 120 Stunden dauern, und der Antrag muss vor Kursbeginn gestellt sein.",
    abschnitte: [
      {
        titel: "Für wen die Förderung gedacht ist",
        absaetze: [
          "Die Förderung richtet sich an Arbeitnehmerinnen und Arbeitnehmer in einem bestehenden Arbeitsverhältnis, unabhängig von Alter, Qualifikation und Betriebsgröße. Sie soll Beschäftigten helfen, mit veränderten Anforderungen Schritt zu halten, etwa durch neue Software, Künstliche Intelligenz oder geänderte Abläufe. Rechtsgrundlage ist § 82 des Dritten Buches Sozialgesetzbuch (SGB III).",
          "Die Förderung ist eine Ermessensleistung. Die Agentur für Arbeit prüft jeden Fall und entscheidet, ob und in welcher Höhe sie fördert.",
        ],
      },
      {
        titel: "Die Voraussetzungen nach § 82 SGB III",
        absaetze: ["Das Gesetz nennt fünf Voraussetzungen, die zusammen erfüllt sein müssen:"],
        punkte: [
          "Die Weiterbildung vermittelt Kenntnisse, die über eine kurze, rein arbeitsplatzbezogene Anpassung hinausgehen.",
          "Der Berufsabschluss der oder des Beschäftigten liegt in der Regel mindestens zwei Jahre zurück.",
          "In den letzten zwei Jahren vor dem Antrag wurde keine Weiterbildung nach dieser Vorschrift gefördert.",
          "Die Weiterbildung dauert mehr als 120 Stunden.",
          "Der Bildungsträger und die Maßnahme sind für die Förderung zugelassen.",
        ],
      },
      {
        titel: "Zuschuss zu den Lehrgangskosten nach Betriebsgröße",
        absaetze: [
          "Bei den Lehrgangskosten erwartet das Gesetz je nach Betriebsgröße eine Beteiligung des Arbeitgebers. Daraus ergibt sich, welchen Anteil die Agentur für Arbeit höchstens übernehmen kann:",
        ],
        punkte: [
          "Weniger als 50 Beschäftigte: Von einer Beteiligung des Arbeitgebers soll abgesehen werden; die Lehrgangskosten können vollständig übernommen werden.",
          "50 bis 499 Beschäftigte: Der Arbeitgeber trägt 50 Prozent, die Agentur für Arbeit kann die andere Hälfte übernehmen.",
          "500 Beschäftigte und mehr: Der Arbeitgeber trägt 75 Prozent, die Agentur für Arbeit kann 25 Prozent übernehmen.",
          "In Betrieben mit weniger als 500 Beschäftigten soll von der Beteiligung abgesehen werden, wenn die oder der Beschäftigte bei Kursbeginn 45 Jahre oder älter oder schwerbehindert ist.",
          "Gibt es eine Betriebsvereinbarung oder einen Tarifvertrag zur beruflichen Weiterbildung, sinkt der Anteil des Arbeitgebers um fünf Prozentpunkte.",
        ],
      },
      {
        titel: "Zuschuss zum Arbeitsentgelt",
        absaetze: [
          "Für die Zeit, in der Beschäftigte wegen der Weiterbildung nicht arbeiten, kann der Arbeitgeber einen Zuschuss zum weitergezahlten Arbeitsentgelt erhalten. Das Gesetz sieht dafür 75 Prozent in Betrieben mit weniger als 50 Beschäftigten vor, 50 Prozent in Betrieben mit 50 bis 499 Beschäftigten und 25 Prozent in Betrieben ab 500 Beschäftigten. Mit einer Betriebsvereinbarung oder einem Tarifvertrag zur Weiterbildung kann der Zuschuss um fünf Prozentpunkte höher ausfallen.",
          "Für Beschäftigte ohne Berufsabschluss, die einen Abschluss nachholen, kann der Zuschuss bis zur vollen Höhe des Arbeitsentgelts für die ausgefallene Arbeitszeit gehen.",
        ],
      },
      {
        titel: "Wie die Beschäftigtenzahl ermittelt wird",
        absaetze: [
          "Maßgeblich ist nicht nur der einzelne Betrieb: Gezählt werden alle Beschäftigten des Unternehmens und, wenn es zu einem Konzern gehört, die des Konzerns. Teilzeitkräfte zählen anteilig, bei bis zu zehn Wochenstunden mit 0,25, bei bis zu 20 Wochenstunden mit 0,5 und bei bis zu 30 Wochenstunden mit 0,75.",
        ],
      },
      {
        titel: "Der Ablauf in fünf Schritten",
        absaetze: ["So gehen Arbeitgeber und Beschäftigte in der Praxis vor:"],
        punkte: [
          "Bedarf klären: Welche Kenntnisse fehlen, und welche Weiterbildung schließt die Lücke?",
          "Angebot einholen: Der Bildungsträger nennt Inhalte, Umfang in Unterrichtseinheiten, Dauer, Zeitmodell und Kosten.",
          "Mit dem Arbeitgeber-Service der Agentur für Arbeit sprechen und den Antrag stellen, und zwar vor Beginn der Weiterbildung. Leistungen der Arbeitsförderung werden nur erbracht, wenn sie vorher beantragt wurden.",
          "Entscheidung abwarten: Die Agentur für Arbeit stellt einen Bildungsgutschein aus oder bewilligt die Förderung ohne Gutschein, wenn alle Beteiligten einverstanden sind.",
          "Weiterbildung beginnen. Der Bildungsträger meldet Beginn, Teilnahme und Ende an die Agentur für Arbeit. Mit Bildungsgutschein kann die Agentur die bewilligten Lehrgangskosten direkt an uns als Bildungsträger zahlen; beim Sammelantrag zahlt sie an den Arbeitgeber, der dann unsere Rechnung erhält. Für einen nicht übernommenen Anteil erhält der Arbeitgeber ebenfalls eine Rechnung.",
        ],
      },
      {
        titel: "Was nicht gefördert wird",
        absaetze: [
          "Ausgeschlossen sind Schulungen, zu denen der Arbeitgeber gesetzlich verpflichtet ist, zum Beispiel vorgeschriebene Unterweisungen. Kurze Einweisungen am Arbeitsplatz und Kurse mit 120 Stunden oder weniger fallen ebenfalls nicht unter die Förderung.",
        ],
      },
    ],
    fragen: [
      {
        frage: "Wer stellt den Antrag nach dem Qualifizierungschancengesetz?",
        antwort:
          "In der Praxis wendet sich der Arbeitgeber an den Arbeitgeber-Service der Agentur für Arbeit; die oder der Beschäftigte muss einverstanden sein. Betrifft der Antrag mehrere Beschäftigte mit vergleichbarem Bedarf, kann der Arbeitgeber einen gemeinsamen Antrag stellen. Der Antrag muss vor Beginn der Weiterbildung gestellt werden.",
      },
      {
        frage: "Wie viele Stunden muss die Weiterbildung haben?",
        antwort:
          "Mehr als 120 Stunden. Mehrere aufeinander aufbauende Kurse können zusammen diesen Umfang erreichen, wenn sie als eine Weiterbildung beantragt werden. Ob das im Einzelfall anerkannt wird, entscheidet die Agentur für Arbeit.",
      },
      {
        frage: "Wie hoch ist die Förderung für einen Betrieb mit weniger als 50 Beschäftigten?",
        antwort:
          "Nach § 82 SGB III können die Lehrgangskosten vollständig übernommen werden, und der Zuschuss zum Arbeitsentgelt kann 75 Prozent betragen. Es handelt sich um eine Ermessensleistung; die Entscheidung trifft die Agentur für Arbeit.",
      },
      {
        frage: "Findet die Weiterbildung während der Arbeitszeit statt?",
        antwort:
          "Das vereinbaren Arbeitgeber und Beschäftigte. Der Zuschuss zum Arbeitsentgelt bezieht sich auf die Zeit, in der wegen der Weiterbildung nicht gearbeitet wird. Bei Unterricht in Teilzeit bleibt ein Teil des Arbeitstags für die Arbeit im Betrieb.",
      },
      {
        frage: "Können auch Teilzeitkräfte gefördert werden?",
        antwort:
          "Ja, wenn sie in einem sozialversicherungspflichtigen Arbeitsverhältnis stehen und die übrigen Voraussetzungen erfüllt sind.",
      },
    ],
    links: [
      { name: "Qualifizierungschancengesetz bei der FDM Akademie", pfad: "/qcg" },
      { name: "Förder-Check für Beschäftigte", pfad: "/qcg#foerder-check" },
      { name: "Künstliche Intelligenz im Büro: Weiterbildung für Beschäftigte", pfad: "/ratgeber/ki-weiterbildung-fuer-beschaeftigte" },
      { name: "Weiterbildung in Vollzeit oder Teilzeit", pfad: "/ratgeber/vollzeit-oder-teilzeit-weiterbildung" },
    ],
  },
  {
    slug: "avgs-oder-bildungsgutschein",
    veroeffentlicht: STAND,
    stichworte: ["AVGS", "Aktivierungs- und Vermittlungsgutschein", "Bildungsgutschein", "§ 45 SGB III", "§ 81 SGB III"],
    titel: "AVGS oder Bildungsgutschein: Wo liegt der Unterschied?",
    beschreibung:
      "Aktivierungs- und Vermittlungsgutschein (AVGS) und Bildungsgutschein im Vergleich: Zweck, Dauer, Inhalte und für welches Vorhaben welcher Gutschein der richtige ist.",
    kurz: "Der Bildungsgutschein fördert eine berufliche Weiterbildung, also den Erwerb fachlicher Kenntnisse über Wochen oder Monate (§ 81 SGB III). Der Aktivierungs- und Vermittlungsgutschein, kurz AVGS, fördert Unterstützung bei der Arbeitsuche, zum Beispiel ein Bewerbungscoaching oder eine private Arbeitsvermittlung (§ 45 SGB III). Wer neue Fachkenntnisse braucht, fragt nach dem Bildungsgutschein; wer Hilfe bei Orientierung und Bewerbung braucht, nach dem AVGS.",
    abschnitte: [
      {
        titel: "Der Bildungsgutschein: fachliche Weiterbildung",
        absaetze: [
          "Mit dem Bildungsgutschein bescheinigt die Agentur für Arbeit oder das Jobcenter, dass die Voraussetzungen für die Förderung einer beruflichen Weiterbildung vorliegen. Gefördert wird, was notwendig ist, um Sie beruflich einzugliedern oder eine drohende Arbeitslosigkeit abzuwenden. Das können einzelne Kurse, mehrere aufeinander aufbauende Kurse oder eine Umschulung sein. Träger und Maßnahme müssen zugelassen sein.",
        ],
      },
      {
        titel: "Der AVGS: Aktivierung und Vermittlung",
        absaetze: [
          "Der Aktivierungs- und Vermittlungsgutschein gehört zu den Maßnahmen zur Aktivierung und beruflichen Eingliederung. Er soll den Weg in Arbeit ebnen, ohne dass ein neuer Beruf oder ein neues Fachgebiet gelernt wird. Typische Inhalte sind:",
        ],
        punkte: [
          "Berufliche Orientierung und Klärung, welche Tätigkeiten in Frage kommen",
          "Bewerbungstraining und Coaching, einzeln oder in der Gruppe",
          "Vermittlung durch eine private Arbeitsvermittlung",
          "Erprobung bei einem Arbeitgeber für höchstens sechs Wochen",
          "Heranführung an eine selbständige Tätigkeit",
        ],
      },
      {
        titel: "Die wichtigsten Unterschiede",
        absaetze: ["Im direkten Vergleich:"],
        punkte: [
          "Zweck: Bildungsgutschein für fachliche Qualifizierung, AVGS für Unterstützung bei Orientierung, Bewerbung und Vermittlung",
          "Rechtsgrundlage: Bildungsgutschein § 81 SGB III, AVGS § 45 SGB III",
          "Dauer: Beim AVGS darf die Vermittlung beruflicher Kenntnisse höchstens acht Wochen dauern. Für Weiterbildungen mit Bildungsgutschein gibt es eine solche Grenze nicht; die Dauer richtet sich nach dem Bildungsziel.",
          "Ergebnis: Eine Weiterbildung endet mit einem Zertifikat über Inhalte und Umfang, eine AVGS-Maßnahme mit einer Teilnahmebescheinigung oder einer Vermittlung.",
          "Gemeinsam ist beiden: Der Gutschein muss dem Träger vor Beginn vorliegen, und der Träger legt ihn der Agentur für Arbeit vor.",
        ],
      },
      {
        titel: "Welcher Gutschein passt zu Ihrem Vorhaben?",
        absaetze: [
          "Stellen Sie sich eine einfache Frage: Fehlen mir Kenntnisse, die in Stellenanzeigen verlangt werden, oder fehlt mir der Zugang zu Stellen, für die ich bereits qualifiziert bin? Im ersten Fall ist eine Weiterbildung der richtige Weg, im zweiten eher ein Coaching oder eine Vermittlung.",
          "Beides lässt sich nacheinander nutzen. Manche Arbeitsuchende klären zuerst in einem Coaching ihre Richtung und beantragen danach eine Weiterbildung. Andere schließen eine Weiterbildung ab und lassen sich anschließend bei der Bewerbung unterstützen.",
        ],
      },
      {
        titel: "Was die FDM Akademie anbietet",
        absaetze: [
          "Die Kurse der FDM Akademie sind berufliche Weiterbildungen im virtuellen Klassenzimmer. Der Förderweg dafür ist für Arbeitsuchende der Bildungsgutschein und für Beschäftigte das Qualifizierungschancengesetz. Über die Förderung entscheidet die Agentur für Arbeit oder das Jobcenter. In der kostenlosen Beratung klären wir mit Ihnen, welche Kurse zu Ihrem Ziel passen.",
        ],
      },
    ],
    fragen: [
      {
        frage: "Kann ich mit einem AVGS eine Weiterbildung machen?",
        antwort:
          "Nur sehr begrenzt. Mit einem AVGS dürfen berufliche Kenntnisse höchstens acht Wochen lang vermittelt werden, und die Maßnahme muss der Aktivierung und Eingliederung dienen. Für eine fachliche Weiterbildung ist der Bildungsgutschein vorgesehen.",
      },
      {
        frage: "Habe ich Anspruch auf einen AVGS?",
        antwort:
          "Meist ist auch der AVGS eine Ermessensleistung. Einen Anspruch auf einen AVGS für die private Arbeitsvermittlung haben Arbeitslose mit Anspruch auf Arbeitslosengeld, die nach sechs Wochen Arbeitslosigkeit innerhalb von drei Monaten noch nicht vermittelt sind.",
      },
      {
        frage: "Kann ich AVGS und Bildungsgutschein gleichzeitig nutzen?",
        antwort:
          "In der Regel nacheinander, nicht gleichzeitig, weil beide Maßnahmen Zeit beanspruchen. Was in Ihrem Fall sinnvoll ist, besprechen Sie mit Ihrer Vermittlungsfachkraft.",
      },
      {
        frage: "Wer stellt die Gutscheine aus?",
        antwort:
          "Beide Gutscheine stellt die Agentur für Arbeit oder das Jobcenter aus, jeweils nach einem Beratungsgespräch mit Ihrer Vermittlungsfachkraft.",
      },
    ],
    links: [
      { name: "Bildungsgutschein beantragen: Schritt für Schritt", pfad: "/ratgeber/bildungsgutschein-beantragen" },
      { name: "Gespräch bei der Agentur für Arbeit vorbereiten", pfad: "/ratgeber/gespraech-arbeitsagentur-weiterbildung" },
      { name: "Bildungsgutschein bei der FDM Akademie", pfad: "/azav" },
      { name: "Alle Weiterbildungen", pfad: "/weiterbildung" },
    ],
  },
  {
    slug: "kuendigung-erhalten-weiterbildung",
    veroeffentlicht: STAND,
    stichworte: ["Kündigung", "arbeitsuchend melden", "von Arbeitslosigkeit bedroht", "befristeter Vertrag", "Bildungsgutschein"],
    titel: "Kündigung erhalten oder Vertrag läuft aus: Fristen und Weiterbildung",
    beschreibung:
      "Was nach einer Kündigung oder vor dem Ende eines befristeten Vertrags zu tun ist: Fristen für die Meldung bei der Agentur für Arbeit und wie Sie früh eine Weiterbildung ansprechen.",
    kurz: "Melden Sie sich spätestens drei Monate vor dem Ende Ihres Arbeitsverhältnisses arbeitsuchend; erfahren Sie später davon, innerhalb von drei Tagen. Wer von Arbeitslosigkeit bedroht ist, kann schon vor dem letzten Arbeitstag über eine geförderte Weiterbildung sprechen. Je früher Sie das Thema ansprechen, desto eher schließt die Weiterbildung ohne lange Lücke an.",
    abschnitte: [
      {
        titel: "Erster Schritt: arbeitsuchend melden",
        absaetze: [
          "Wer weiß, dass sein Arbeitsverhältnis endet, muss sich spätestens drei Monate vorher bei der Agentur für Arbeit arbeitsuchend melden. Liegen zwischen der Kenntnis und dem Ende weniger als drei Monate, gilt eine Frist von drei Tagen. Das steht in § 38 SGB III und gilt auch für befristete Verträge sowie dann, wenn Sie gegen die Kündigung klagen oder der Arbeitgeber eine Verlängerung in Aussicht stellt.",
          "Die Meldung ist online, telefonisch oder persönlich möglich. Wer sich verspätet meldet, muss mit einer Sperrzeit von einer Woche beim Arbeitslosengeld rechnen.",
        ],
      },
      {
        titel: "Arbeitsuchend und arbeitslos sind zwei Meldungen",
        absaetze: [
          "Die Arbeitsuchendmeldung zeigt an, dass Sie bald eine Stelle brauchen. Die Arbeitslosmeldung ist die Voraussetzung für das Arbeitslosengeld; sie muss spätestens am ersten Tag der Arbeitslosigkeit erfolgen. Erkundigen Sie sich bei der ersten Meldung gleich, wie und wann Sie sich arbeitslos melden.",
        ],
      },
      {
        titel: "Weiterbildung schon vor dem letzten Arbeitstag ansprechen",
        absaetze: [
          "Nach der Arbeitsuchendmeldung soll die Agentur für Arbeit zügig ein erstes Beratungsgespräch führen. Nutzen Sie diesen Termin. Eine Weiterbildung kann nach § 81 SGB III auch gefördert werden, um eine drohende Arbeitslosigkeit abzuwenden; Sie müssen also nicht erst arbeitslos sein, um das Thema anzusprechen.",
          "Bringen Sie mit, was Ihre Vermittlungsfachkraft für die Entscheidung braucht: Ihr Berufsziel, drei bis fünf Stellenanzeigen mit den verlangten Kenntnissen und die Kursunterlagen des Bildungsträgers.",
        ],
      },
      {
        titel: "Die Zeit bis zum Ende des Vertrags nutzen",
        absaetze: ["Diese Schritte lassen sich schon während der Kündigungsfrist erledigen:"],
        punkte: [
          "Arbeitszeugnis oder Zwischenzeugnis anfordern",
          "Lebenslauf aktualisieren und Tätigkeiten der letzten Jahre genau beschreiben",
          "Stellenanzeigen sammeln und notieren, welche Anforderungen immer wieder auftauchen",
          "Beim Bildungsträger beraten lassen, welche Kurse diese Anforderungen abdecken und wann sie beginnen",
          "Den Termin bei der Agentur für Arbeit mit diesen Unterlagen vorbereiten",
        ],
      },
      {
        titel: "Aufhebungsvertrag und eigene Kündigung",
        absaetze: [
          "Wer selbst kündigt oder einen Aufhebungsvertrag unterschreibt, riskiert eine Sperrzeit beim Arbeitslosengeld, wenn kein wichtiger Grund vorliegt. Sprechen Sie vor einer Unterschrift mit der Agentur für Arbeit und lassen Sie sich bei Bedarf rechtlich beraten, zum Beispiel bei einer Gewerkschaft oder in einer Fachanwaltskanzlei für Arbeitsrecht. Dieser Artikel ersetzt keine Rechtsberatung.",
        ],
      },
    ],
    fragen: [
      {
        frage: "Bis wann muss ich mich nach einer Kündigung arbeitsuchend melden?",
        antwort:
          "Spätestens drei Monate vor dem Ende des Arbeitsverhältnisses. Erfahren Sie weniger als drei Monate vorher davon, innerhalb von drei Tagen nach Kenntnis. Bei verspäteter Meldung droht eine Sperrzeit von einer Woche.",
      },
      {
        frage: "Kann ich während der Kündigungsfrist schon eine Weiterbildung beantragen?",
        antwort:
          "Ja. Wer von Arbeitslosigkeit bedroht ist, kann die Förderung einer Weiterbildung bereits ansprechen. Ob und ab wann gefördert wird, entscheidet die Agentur für Arbeit im Einzelfall.",
      },
      {
        frage: "Gilt die Meldefrist auch bei einem befristeten Vertrag?",
        antwort:
          "Ja. Auch wenn der Vertrag durch Zeitablauf endet, müssen Sie sich spätestens drei Monate vor dem Ende arbeitsuchend melden. Das gilt auch, wenn eine Verlängerung im Gespräch, aber noch nicht vereinbart ist.",
      },
      {
        frage: "Was ist, wenn ich noch freigestellt bin oder Resturlaub habe?",
        antwort:
          "Für die Meldefrist zählt das rechtliche Ende des Arbeitsverhältnisses. Ob eine Weiterbildung schon während einer Freistellung beginnen kann, klären Sie mit der Agentur für Arbeit und Ihrem Arbeitgeber.",
      },
    ],
    links: [
      { name: "Bildungsgutschein beantragen: Schritt für Schritt", pfad: "/ratgeber/bildungsgutschein-beantragen" },
      { name: "Gespräch bei der Agentur für Arbeit vorbereiten", pfad: "/ratgeber/gespraech-arbeitsagentur-weiterbildung" },
      { name: "Weiterbildung während der Arbeitslosigkeit", pfad: "/ratgeber/weiterbildung-waehrend-arbeitslosigkeit" },
      { name: "Förder-Check", pfad: "/#foerder-check" },
    ],
  },
  {
    slug: "wiedereinstieg-nach-elternzeit-weiterbildung",
    veroeffentlicht: STAND,
    stichworte: ["Wiedereinstieg", "Elternzeit", "Berufsrückkehrende", "Pflege von Angehörigen", "Teilzeit-Weiterbildung"],
    titel: "Wiedereinstieg nach Elternzeit oder Pflegezeit: Weiterbildung für Berufsrückkehrende",
    beschreibung:
      "Nach Familien- oder Pflegezeit zurück in den Beruf: wer als berufsrückkehrend gilt, welche Unterstützung die Agentur für Arbeit vorsieht und wie eine Weiterbildung in Teilzeit gelingt.",
    kurz: "Wer wegen der Betreuung von Kindern oder der Pflege von Angehörigen pausiert hat und wieder arbeiten möchte, gilt als berufsrückkehrend. Das Gesetz sieht für diese Gruppe ausdrücklich Beratung, Vermittlung und die Förderung beruflicher Weiterbildung vor. Eine Weiterbildung in Teilzeit bringt Kenntnisse auf den aktuellen Stand und lässt sich mit Betreuungszeiten verbinden.",
    abschnitte: [
      {
        titel: "Wer als berufsrückkehrend gilt",
        absaetze: [
          "Berufsrückkehrende sind nach § 20 SGB III Frauen und Männer, die ihre Erwerbstätigkeit, ihre Arbeitslosigkeit oder eine betriebliche Ausbildung unterbrochen haben, um Kinder zu betreuen oder pflegebedürftige Angehörige zu versorgen, und die in angemessener Zeit danach wieder arbeiten wollen. Nach § 8 SGB III sollen sie die Leistungen erhalten, die für ihre Rückkehr notwendig sind; das Gesetz nennt Beratung, Vermittlung und die Übernahme von Weiterbildungskosten.",
          "Ein Anspruch auf eine bestimmte Weiterbildung ergibt sich daraus nicht. Über die Förderung entscheidet die Agentur für Arbeit nach Ihrer persönlichen Lage.",
        ],
      },
      {
        titel: "Auch ohne Arbeitslosengeld zur Agentur für Arbeit",
        absaetze: [
          "Viele Rückkehrerinnen und Rückkehrer haben keinen Anspruch auf Arbeitslosengeld mehr und gehen deshalb gar nicht erst zur Agentur für Arbeit. Das ist ein Missverständnis: Beratung und Vermittlung stehen allen offen, und die Förderung einer Weiterbildung setzt keinen Leistungsbezug voraus. Melden Sie sich arbeitsuchend und vereinbaren Sie ein Beratungsgespräch.",
        ],
      },
      {
        titel: "Was nach einer längeren Pause meist fehlt",
        absaetze: ["In der Beratung hören wir vor allem diese Punkte:"],
        punkte: [
          "Aktuelle Software: neue Versionen der Büroprogramme, Fachsoftware wie DATEV oder Programme für die Zusammenarbeit im Team",
          "Fachliche Neuerungen im eigenen Beruf, etwa geänderte Vorschriften oder Abläufe",
          "Sicherheit im Umgang mit digitalen Werkzeugen, zunehmend auch mit Künstlicher Intelligenz",
          "Übung und Selbstvertrauen nach Jahren mit anderen Aufgaben",
        ],
      },
      {
        titel: "Weiterbildung in Teilzeit",
        absaetze: [
          "Für Berufsrückkehrende ist Teilzeit oft die passende Form: Der Unterrichtstag ist kürzer, der Kurs hat denselben Umfang und dauert entsprechend länger. Bei Unterricht im virtuellen Klassenzimmer entfallen Fahrzeiten. Sagen Sie Ihrer Vermittlungsfachkraft früh, dass Sie Teilzeit brauchen, denn das Zeitmodell wird auf dem Bildungsgutschein vermerkt.",
        ],
      },
      {
        titel: "Kinderbetreuung während der Weiterbildung",
        absaetze: [
          "Zu den Weiterbildungskosten, die übernommen werden können, gehören auch Kosten für die Betreuung von Kindern. Das Gesetz sieht dafür eine Pauschale von 160 Euro monatlich je Kind vor (§ 87 SGB III). Fragen Sie im Gespräch ausdrücklich danach; die Leistung wird nicht von selbst bewilligt.",
        ],
      },
      {
        titel: "So bereiten Sie den Wiedereinstieg vor",
        absaetze: ["Bewährt hat sich diese Reihenfolge:"],
        punkte: [
          "Ziel festlegen: zurück in den alten Beruf, in ein verwandtes Feld oder in eine neue Richtung?",
          "Stellenanzeigen ansehen und notieren, welche Kenntnisse verlangt werden",
          "Betreuung und Unterrichtszeiten abgleichen und das Zeitmodell wählen",
          "Beim Bildungsträger beraten lassen und Kursunterlagen mitnehmen",
          "Termin bei der Agentur für Arbeit vereinbaren und die Weiterbildung dort begründen",
        ],
      },
    ],
    fragen: [
      {
        frage: "Bekomme ich als Berufsrückkehrerin einen Bildungsgutschein?",
        antwort:
          "Das ist möglich, wenn die Weiterbildung für Ihre Rückkehr in den Beruf notwendig ist. Das Gesetz sieht die Förderung für Berufsrückkehrende ausdrücklich vor; die Entscheidung trifft die Agentur für Arbeit im Einzelfall.",
      },
      {
        frage: "Muss ich arbeitslos gemeldet sein, um beraten zu werden?",
        antwort:
          "Nein. Die Beratung der Agentur für Arbeit steht allen offen. Für eine Förderung melden Sie sich arbeitsuchend und führen ein Beratungsgespräch.",
      },
      {
        frage: "Kann ich schon während der Elternzeit eine Weiterbildung machen?",
        antwort:
          "Auf eigene Kosten jederzeit. Ob eine Förderung schon vor dem Ende der Elternzeit möglich ist, hängt von Ihrer Situation ab; sprechen Sie rechtzeitig mit der Agentur für Arbeit und, wenn Ihr Arbeitsverhältnis fortbesteht, mit Ihrem Arbeitgeber über eine Förderung für Beschäftigte.",
      },
      {
        frage: "Werden Kosten für die Kinderbetreuung übernommen?",
        antwort:
          "Sie können übernommen werden. § 87 SGB III sieht eine Pauschale von 160 Euro monatlich je Kind vor. Ob sie in Ihrem Fall bewilligt wird, steht im Bewilligungsbescheid.",
      },
    ],
    links: [
      { name: "Weiterbildung in Vollzeit oder Teilzeit", pfad: "/ratgeber/vollzeit-oder-teilzeit-weiterbildung" },
      { name: "Bildungsgutschein beantragen: Schritt für Schritt", pfad: "/ratgeber/bildungsgutschein-beantragen" },
      { name: "Kurskette Tabellenkalkulation mit MS Excel in Teilzeit", pfad: "/weiterbildung/kurskette/tabellenkalkulation-mit-ms-excel-teilzeit" },
      { name: "Fachbereich Kaufmännisch", pfad: "/weiterbildung/fachbereich/kaufmaennisch" },
    ],
  },
  {
    slug: "weiterbildung-ab-50",
    veroeffentlicht: STAND,
    stichworte: ["Weiterbildung ab 50", "ältere Arbeitnehmer", "Bildungsgutschein", "Qualifizierungschancengesetz", "Arbeitslosengeld"],
    titel: "Weiterbildung ab 50: Förderung, Chancen und passende Kurse",
    beschreibung:
      "Mit 50 plus noch einmal lernen: Es gibt keine Altersgrenze für den Bildungsgutschein. Welche Regeln für Ältere gelten, wie Sie die Weiterbildung begründen und welche Kurse sich eignen.",
    kurz: "Für die Förderung einer Weiterbildung gibt es keine Altersgrenze. Entscheidend ist, ob die Weiterbildung Ihre Chancen auf eine Stelle verbessert oder Ihren Arbeitsplatz sichert. Für Beschäftigte ab 45 Jahren sieht das Gesetz in Betrieben mit weniger als 500 Beschäftigten sogar vor, dass der Arbeitgeber sich nicht an den Lehrgangskosten beteiligen muss.",
    abschnitte: [
      {
        titel: "Keine Altersgrenze im Gesetz",
        absaetze: [
          "Weder beim Bildungsgutschein nach § 81 SGB III noch bei der Förderung für Beschäftigte nach § 82 SGB III nennt das Gesetz ein Höchstalter. Die Agentur für Arbeit prüft, ob die Weiterbildung notwendig und zweckmäßig ist. Wer noch viele Berufsjahre vor sich hat, und das gilt mit 50 oder 55 allemal, kann das gut begründen.",
        ],
      },
      {
        titel: "Was Ältere mitbringen und was oft fehlt",
        absaetze: [
          "Berufserfahrung, Zuverlässigkeit und Branchenkenntnis sind bei Arbeitgebern gefragt. In Stellenanzeigen scheitert es meist an einzelnen Punkten: an einer aktuellen Softwareversion, an digitalen Abläufen, an einem Nachweis über Kenntnisse, die man sich im Beruf selbst angeeignet hat. Eine gezielte Weiterbildung schließt diese Lücke und liefert ein Zertifikat, das den Stand belegt.",
        ],
      },
      {
        titel: "Arbeitslosengeld und Weiterbildung",
        absaetze: [
          "Ältere haben bei entsprechend langen Versicherungszeiten einen längeren Anspruch auf Arbeitslosengeld: ab 50 Jahren bis zu 15 Monate, ab 55 Jahren bis zu 18 Monate und ab 58 Jahren bis zu 24 Monate (§ 147 SGB III). Während einer geförderten Weiterbildung wird das Arbeitslosengeld weitergezahlt, und für zwei Tage Weiterbildung wird nur ein Tag der Anspruchsdauer verbraucht. Die Minderung unterbleibt, soweit dadurch weniger als drei Monate Anspruch übrig blieben (§ 148 SGB III).",
        ],
      },
      {
        titel: "Förderung für Beschäftigte ab 45",
        absaetze: [
          "Wer in einem Arbeitsverhältnis steht, kann über das Qualifizierungschancengesetz gefördert werden. Für Beschäftigte, die bei Kursbeginn 45 Jahre oder älter sind, sieht § 82 SGB III in Betrieben mit weniger als 500 Beschäftigten vor, dass von einer Beteiligung des Arbeitgebers an den Lehrgangskosten abgesehen werden soll. Den Antrag stellt der Arbeitgeber vor Beginn der Weiterbildung; die Entscheidung trifft die Agentur für Arbeit.",
        ],
      },
      {
        titel: "Welche Kurse sich eignen",
        absaetze: ["Sinnvoll sind Kurse, die an Ihre Erfahrung anschließen:"],
        punkte: [
          "Kaufmännische Berufe: Finanzbuchhaltung und Lohnabrechnung mit DATEV, Tabellenkalkulation",
          "Technische Berufe: aktuelle CAD-Programme, Qualitätsmanagement",
          "Führung und Organisation: Projektmanagement, Personalwesen",
          "Büro und Verwaltung: PC-Grundlagen, Office-Programme und der sichere Umgang mit Künstlicher Intelligenz",
        ],
      },
      {
        titel: "So begründen Sie die Weiterbildung",
        absaetze: [
          "Zeigen Sie den Zusammenhang zwischen Ihrer Erfahrung, der Lücke und den Stellen: Was können Sie, was verlangen aktuelle Anzeigen zusätzlich, und wie schließt der Kurs genau diese Lücke? Kurze, gezielte Weiterbildungen mit klarem Bezug zu Stellenangeboten lassen sich leichter begründen als lange Vorhaben ohne erkennbares Ziel.",
        ],
      },
    ],
    fragen: [
      {
        frage: "Bekomme ich mit über 50 noch einen Bildungsgutschein?",
        antwort:
          "Ja, das ist möglich. Das Gesetz kennt keine Altersgrenze. Entscheidend ist, ob die Weiterbildung für Ihre berufliche Eingliederung notwendig ist; darüber entscheidet die Agentur für Arbeit oder das Jobcenter.",
      },
      {
        frage: "Lohnt sich eine Weiterbildung kurz vor der Rente noch?",
        antwort:
          "Das hängt davon ab, wie viele Berufsjahre Sie noch planen und wie lang die Weiterbildung ist. Kurze, gezielte Kurse können sich auch wenige Jahre vor der Rente lohnen. Die Agentur für Arbeit wägt das im Einzelfall ab.",
      },
      {
        frage: "Bin ich im Online-Unterricht mit Jüngeren im Nachteil?",
        antwort:
          "Nein. Die Bedienung des virtuellen Klassenzimmers wird zu Beginn erklärt, und im Unterricht zählt, was Sie fachlich einbringen. Wer am Computer unsicher ist, kann mit einem Kurs zu PC-Grundlagen beginnen.",
      },
      {
        frage: "Was gilt für Beschäftigte über 45 beim Qualifizierungschancengesetz?",
        antwort:
          "In Betrieben mit weniger als 500 Beschäftigten soll bei Beschäftigten ab 45 Jahren von einer Beteiligung des Arbeitgebers an den Lehrgangskosten abgesehen werden. Die Förderung bleibt eine Ermessensleistung der Agentur für Arbeit.",
      },
    ],
    links: [
      { name: "Qualifizierungschancengesetz: Förderung für Beschäftigte", pfad: "/ratgeber/qualifizierungschancengesetz-foerderung-arbeitgeber" },
      { name: "Weiterbildung während der Arbeitslosigkeit", pfad: "/ratgeber/weiterbildung-waehrend-arbeitslosigkeit" },
      { name: "Kurskette Windows und PC-Grundlagen", pfad: "/weiterbildung/kurskette/windows-und-pc-grundlagen-vollzeit" },
      { name: "Alle Weiterbildungen nach Fachbereich", pfad: "/weiterbildung" },
    ],
  },
  {
    slug: "projektmanagement-weiterbildung-scrum",
    veroeffentlicht: STAND,
    stichworte: ["Projektmanagement", "Scrum", "agiles Projektmanagement", "Scrum Master", "Product Owner"],
    titel: "Projektmanagement-Weiterbildung: klassisch, agil oder Scrum?",
    beschreibung:
      "Projektmanagement lernen: Unterschiede zwischen klassischem und agilem Vorgehen, die Rollen in Scrum, für wen sich welche Weiterbildung eignet und wie die Kurse aufeinander aufbauen.",
    kurz: "Klassisches Projektmanagement plant ein Vorhaben von Anfang bis Ende mit festen Phasen, Terminen und Budgets. Agiles Projektmanagement, am bekanntesten ist Scrum, arbeitet in kurzen Abschnitten und passt den Plan laufend an. Die meisten Stellen verlangen heute Grundwissen in beidem. Sinnvoll ist deshalb, mit den Grundlagen zu beginnen und danach die Richtung zu vertiefen, die in Ihrer Branche üblich ist.",
    abschnitte: [
      {
        titel: "Klassisches Projektmanagement",
        absaetze: [
          "Beim klassischen Vorgehen wird zuerst festgelegt, was am Ende stehen soll; daraus entstehen Arbeitspakete, ein Zeitplan, ein Kostenplan und eine Einschätzung der Risiken. Diese Arbeitsweise ist verbreitet, wo Ergebnisse und Termine von Anfang an feststehen, etwa im Bau, im Anlagenbau, in der öffentlichen Verwaltung oder bei Aufträgen mit festem Leistungsumfang.",
        ],
      },
      {
        titel: "Agiles Projektmanagement und Scrum",
        absaetze: [
          "Agile Methoden gehen davon aus, dass sich Anforderungen während eines Projekts ändern. Das Team arbeitet deshalb in kurzen Abschnitten, in Scrum Sprints genannt, und liefert nach jedem Abschnitt ein nutzbares Zwischenergebnis. Scrum kennt drei Rollen:",
        ],
        punkte: [
          "Product Owner: verantwortet, was entwickelt wird und in welcher Reihenfolge",
          "Scrum Master: sorgt dafür, dass das Team nach den Regeln von Scrum arbeiten kann, und räumt Hindernisse aus dem Weg",
          "Entwicklerinnen und Entwickler: setzen die Aufgaben um und organisieren ihre Arbeit selbst",
        ],
      },
      {
        titel: "Für wen sich die Weiterbildung eignet",
        absaetze: [
          "Projektmanagement ist selten ein Einstiegsberuf, sondern eine Zusatzqualifikation. Sie passt zu Fachkräften, die Verantwortung für Vorhaben übernehmen sollen oder das bereits tun, ohne es je systematisch gelernt zu haben: Technikerinnen und Ingenieure, kaufmännische Angestellte, IT-Fachleute, Mitarbeitende aus Marketing und Verwaltung. In Stellenanzeigen steht die Qualifikation oft als Anforderung neben dem eigentlichen Beruf.",
        ],
      },
      {
        titel: "Wie die Kurse aufeinander aufbauen",
        absaetze: [
          "Am Anfang stehen die Grundlagen: Projektauftrag, Planung, Steuerung und Abschluss. Ein Aufbaukurs vertieft Themen wie Risiken, Kosten und Führung im Projekt. Dazu kommen je nach Ziel die Planung mit Software wie Microsoft Project, agiles Arbeiten mit Scrum oder IT-Projektmanagement. Bei der FDM Akademie sind die Stufen als Kurskette Projektmanagement zusammengestellt.",
          "Kurse zu Scrum Master und Product Owner richten sich an Teilnehmende, die in agilen Teams arbeiten wollen. Ob ein Kurs auf eine externe Prüfung vorbereitet und wie diese abläuft, steht in der Kursbeschreibung und klären wir in der Beratung.",
        ],
      },
      {
        titel: "Zertifikate im Projektmanagement",
        absaetze: [
          "Am Markt gibt es mehrere Zertifikate, etwa von scrum.org für Scrum sowie von Verbänden wie der GPM (IPMA) oder dem PMI für klassisches Projektmanagement. Welche davon Arbeitgeber erwarten, unterscheidet sich nach Branche. Ein Blick in die Stellenanzeigen Ihrer Zielbranche zeigt schnell, was dort verlangt wird.",
        ],
      },
    ],
    fragen: [
      {
        frage: "Was ist der Unterschied zwischen Scrum Master und Projektleiter?",
        antwort:
          "Eine Projektleitung plant und steuert das Projekt und verantwortet Termine, Kosten und Ergebnis. Ein Scrum Master leitet das Team nicht, sondern sorgt dafür, dass es nach Scrum arbeiten kann; über die Inhalte entscheidet der Product Owner.",
      },
      {
        frage: "Brauche ich Vorkenntnisse für eine Projektmanagement-Weiterbildung?",
        antwort:
          "Für den Grundlagenkurs genügt Berufserfahrung, am besten mit ersten Aufgaben in Projekten. Die Aufbaukurse setzen die Grundlagen voraus.",
      },
      {
        frage: "Wird eine Projektmanagement-Weiterbildung gefördert?",
        antwort:
          "Eine Förderung mit Bildungsgutschein oder für Beschäftigte nach dem Qualifizierungschancengesetz ist möglich, wenn die Voraussetzungen vorliegen. Über die Förderung entscheidet die Agentur für Arbeit oder das Jobcenter.",
      },
      {
        frage: "Klassisch oder agil: Was soll ich zuerst lernen?",
        antwort:
          "Beginnen Sie mit den Grundlagen des Projektmanagements. Begriffe wie Ziel, Arbeitspaket, Risiko und Stakeholder brauchen Sie in beiden Welten. Danach vertiefen Sie das Vorgehen, das in Ihrer Branche üblich ist.",
      },
    ],
    links: [
      { name: "Kurskette Projektmanagement", pfad: "/weiterbildung/kurskette/projektmanagement-vollzeit" },
      { name: "Fachbereich Management und Personal", pfad: "/weiterbildung/fachbereich/management-und-personal" },
      { name: "Umschulung oder Weiterbildung: Was passt zu mir?", pfad: "/ratgeber/umschulung-oder-weiterbildung" },
    ],
  },
  {
    slug: "qualitaetsmanagement-weiterbildung",
    veroeffentlicht: STAND,
    stichworte: ["Qualitätsmanagement", "ISO 9001", "Qualitätsmanagementbeauftragte", "QMB", "Auditor"],
    titel: "Weiterbildung im Qualitätsmanagement: von der Qualitätsfachkraft bis zum Auditor",
    beschreibung:
      "Qualitätsmanagement als Zusatzqualifikation: was Qualitätsfachkraft, Qualitätsmanagementbeauftragte, Qualitätsmanager und Auditoren tun und wie die Weiterbildungen aufeinander aufbauen.",
    kurz: "Qualitätsmanagement sorgt dafür, dass ein Betrieb seine Abläufe festlegt, überprüft und verbessert, meist nach der Norm DIN EN ISO 9001. Die Weiterbildung ist in Stufen aufgebaut: Grundlagen als Qualitätsfachkraft, darauf Qualitätsmanagementbeauftragte oder -beauftragter, dann Qualitätsmanagerin oder -manager und schließlich Auditorin oder Auditor. Sie eignet sich als Zusatzqualifikation für Fachkräfte aus Produktion, Dienstleistung und Gesundheitswesen.",
    abschnitte: [
      {
        titel: "Was Qualitätsmanagement im Betrieb bedeutet",
        absaetze: [
          "Ein Qualitätsmanagementsystem beschreibt, wie ein Betrieb arbeitet: wer wofür zuständig ist, wie Abläufe geregelt sind, wie Fehler erkannt und abgestellt werden. Die bekannteste Grundlage ist die Norm DIN EN ISO 9001. Viele Auftraggeber verlangen von ihren Lieferanten ein Zertifikat nach dieser Norm, und in Branchen wie der Automobilindustrie, der Medizintechnik oder der Pflege gelten zusätzliche Vorgaben. Deshalb suchen Betriebe aller Größen Menschen, die solche Systeme aufbauen, pflegen und prüfen können.",
        ],
      },
      {
        titel: "Die Stufen der Weiterbildung",
        absaetze: ["Die Qualifikationen bauen aufeinander auf:"],
        punkte: [
          "Qualitätsfachkraft: Grundlagen, Begriffe, Aufbau der Norm und einfache Werkzeuge zur Fehleranalyse",
          "Qualitätsmanagementbeauftragte oder -beauftragter: Einführung und Pflege eines Qualitätsmanagementsystems, Dokumentation und Zusammenarbeit mit der Leitung",
          "Qualitätsmanagerin oder -manager: Weiterentwicklung des Systems, Kennzahlen, statistische Methoden und umfassende Ansätze wie TQM",
          "Auditorin oder Auditor: Planung und Durchführung interner Audits, in denen geprüft wird, ob der Betrieb seine Regeln einhält",
        ],
      },
      {
        titel: "Für wen sich die Weiterbildung eignet",
        absaetze: [
          "Qualitätsmanagement setzt auf Berufserfahrung auf. Wer die Abläufe einer Branche kennt, kann sie beurteilen und verbessern. Typische Teilnehmende sind Facharbeiter und Meister aus der Fertigung, Technikerinnen, kaufmännische Angestellte, Pflegefachkräfte und medizinische Fachangestellte. Für den medizinischen Bereich gibt es eine eigene Qualifikation als Qualitätsfachkraft.",
        ],
      },
      {
        titel: "Abschlüsse und Zertifikate",
        absaetze: [
          "Mehrere Kurse im Qualitätsmanagement schließen mit einer Prüfung beim TÜV ab; das ist im Kurstitel angegeben. Nach jeder Stufe erhalten Sie außerdem ein Zertifikat des Bildungsträgers mit Inhalten und Umfang. Die Prüfungsbedingungen des einzelnen Kurses erfahren Sie in der Beratung.",
        ],
      },
      {
        titel: "Lernweg bei der FDM Akademie",
        absaetze: [
          "Die Stufen sind als Kursketten zusammengestellt: Die Kurskette Qualitätsmanagement führt von den Grundlagen zur Qualitätsmanagementbeauftragten, die Kurskette Qualitätsmanager/-in baut darauf auf. Die ersten Stufen gibt es in Vollzeit und in Teilzeit. Teilnehmende beginnen in der Regel mit Stufe 1 und belegen so viele Stufen, wie ihr Ziel verlangt.",
        ],
      },
    ],
    fragen: [
      {
        frage: "Was macht eine Qualitätsmanagementbeauftragte oder ein Qualitätsmanagementbeauftragter?",
        antwort:
          "Sie oder er betreut das Qualitätsmanagementsystem eines Betriebs: pflegt die Dokumentation, schult Kolleginnen und Kollegen, bereitet Audits vor und berichtet der Leitung, wo Abläufe verbessert werden sollten.",
      },
      {
        frage: "Brauche ich eine technische Ausbildung für das Qualitätsmanagement?",
        antwort:
          "Nein. Qualitätsmanagement gibt es in Produktion, Dienstleistung, Verwaltung und Gesundheitswesen. Wichtig ist Berufserfahrung in der Branche, in der Sie arbeiten möchten.",
      },
      {
        frage: "Wie lange dauert die Weiterbildung im Qualitätsmanagement?",
        antwort:
          "Ein einzelner Kurs dauert in Vollzeit meist wenige Wochen. Der gesamte Weg über mehrere Stufen dauert einige Monate, in Teilzeit entsprechend länger. Die genaue Dauer steht bei jeder Kurskette.",
      },
      {
        frage: "Wird die Weiterbildung im Qualitätsmanagement gefördert?",
        antwort:
          "Eine Förderung mit Bildungsgutschein oder nach dem Qualifizierungschancengesetz ist möglich, wenn die Voraussetzungen vorliegen. Über die Förderung entscheidet die Agentur für Arbeit oder das Jobcenter.",
      },
    ],
    links: [
      { name: "Kurskette Qualitätsmanagement", pfad: "/weiterbildung/kurskette/qualitaetsmanagement-vollzeit" },
      { name: "Kurskette Qualitätsmanager/-in", pfad: "/weiterbildung/kurskette/qualitaetsmanager-in-vollzeit" },
      { name: "Fachbereich Qualitätsmanagement", pfad: "/weiterbildung/fachbereich/qualitaetsmanagement" },
    ],
  },
  {
    slug: "cad-weiterbildung-autocad-solidworks",
    veroeffentlicht: STAND,
    stichworte: ["CAD-Weiterbildung", "AutoCAD", "SolidWorks", "Inventor", "ArchiCAD", "Allplan"],
    titel: "CAD-Weiterbildung: AutoCAD, Inventor, SolidWorks, ArchiCAD oder Allplan?",
    beschreibung:
      "Welches CAD-Programm für welchen Beruf: AutoCAD, Inventor und SolidWorks im Maschinenbau, ArchiCAD und Allplan am Bau. Mit Hinweisen zu Vorkenntnissen und Aufbau der Kurse.",
    kurz: "Welches CAD-Programm Sie lernen sollten, hängt von der Branche ab. Im Maschinenbau und in der Produktentwicklung sind Inventor und SolidWorks verbreitet, in Architektur und Bauplanung ArchiCAD und Allplan. AutoCAD wird branchenübergreifend für 2D-Zeichnungen eingesetzt. Maßgeblich ist, was die Betriebe verlangen, bei denen Sie sich bewerben möchten.",
    abschnitte: [
      {
        titel: "2D und 3D: zwei Arbeitsweisen",
        absaetze: [
          "In 2D entstehen technische Zeichnungen mit Ansichten, Schnitten und Maßen, wie man sie früher am Zeichenbrett erstellt hat. In 3D wird ein Bauteil oder Gebäude als Modell aufgebaut; Zeichnungen, Stücklisten und Ansichten werden daraus abgeleitet. Viele Betriebe arbeiten mit beidem. Wer 3D konstruiert, muss trotzdem technische Zeichnungen lesen und normgerecht bemaßen können.",
        ],
      },
      {
        titel: "Welches Programm in welcher Branche",
        absaetze: ["Eine grobe Orientierung:"],
        punkte: [
          "AutoCAD: 2D-Zeichnungen und einfache 3D-Modelle in vielen Branchen, von der Haustechnik bis zum Anlagenbau",
          "Inventor und SolidWorks: 3D-Konstruktion von Bauteilen und Baugruppen im Maschinenbau, im Vorrichtungsbau und in der Produktentwicklung",
          "ArchiCAD und Allplan: Gebäudeplanung in Architektur- und Ingenieurbüros, zunehmend mit digitalen Gebäudemodellen (BIM)",
          "AutoCAD Architecture und Civil 3D: Erweiterungen für Hochbau sowie für Tiefbau, Straßenplanung und Vermessung",
        ],
      },
      {
        titel: "Für wen sich eine CAD-Weiterbildung eignet",
        absaetze: [
          "CAD ist ein Werkzeug, kein eigener Beruf. Die Weiterbildung lohnt sich für technische Zeichner und Produktdesignerinnen, deren Kenntnisse veraltet sind, für Bauzeichner, Facharbeiter, Meister und Techniker, die in die Konstruktion oder Arbeitsvorbereitung wechseln wollen, und für Ingenieurinnen und Architekten, die ein weiteres Programm brauchen. Technisches Verständnis und räumliches Vorstellungsvermögen sollten Sie mitbringen; die Bedienung des Programms lernen Sie im Kurs.",
        ],
      },
      {
        titel: "Wie die Kurse aufgebaut sind",
        absaetze: [
          "Zu jedem Programm gibt es einen Grundkurs, in dem Sie die Oberfläche, das Zeichnen und Bemaßen oder das Modellieren einfacher Teile lernen. Aufbau- und Spezialkurse behandeln Baugruppen, Zeichnungsableitung, Blechteile oder komplexe Gebäudemodelle. Bei der FDM Akademie ist AutoCAD 2D als Kurskette in Vollzeit und Teilzeit zusammengestellt; für Inventor, SolidWorks, ArchiCAD und Allplan gibt es jeweils Grund- und Spezialistenkurse.",
        ],
      },
      {
        titel: "Technik für den Online-Unterricht",
        absaetze: [
          "CAD-Programme stellen höhere Anforderungen an den Rechner als Büroprogramme. Welche Ausstattung Sie für den jeweiligen Kurs brauchen und wie Sie im Unterricht mit dem Programm arbeiten, klären wir vor dem Start in der Beratung.",
        ],
      },
    ],
    fragen: [
      {
        frage: "Welches CAD-Programm soll ich lernen?",
        antwort:
          "Das Programm, das in Ihrer Zielbranche verlangt wird. Sehen Sie sich zehn Stellenanzeigen aus Ihrer Region an und zählen Sie, welches Programm am häufigsten genannt wird. Im Maschinenbau sind das meist Inventor oder SolidWorks, am Bau ArchiCAD, Allplan oder AutoCAD.",
      },
      {
        frage: "Kann ich ohne technische Ausbildung CAD lernen?",
        antwort:
          "Die Bedienung ja. Für eine Stelle in der Konstruktion erwarten Arbeitgeber aber in der Regel eine technische Ausbildung oder Berufserfahrung, weil zum Konstruieren Kenntnisse über Werkstoffe, Fertigung und Normen gehören.",
      },
      {
        frage: "Wie lange dauert eine CAD-Weiterbildung?",
        antwort:
          "Ein Grundkurs dauert in Vollzeit meist wenige Wochen. Mit Aufbau- und Spezialkursen kommen Sie auf einige Monate. Die Dauer steht bei jedem Kurs im Katalog.",
      },
      {
        frage: "Wird eine CAD-Weiterbildung gefördert?",
        antwort:
          "Eine Förderung mit Bildungsgutschein oder nach dem Qualifizierungschancengesetz ist möglich, wenn die Voraussetzungen vorliegen. Über die Förderung entscheidet die Agentur für Arbeit oder das Jobcenter.",
      },
    ],
    links: [
      { name: "Fachbereich Technik und CAD", pfad: "/weiterbildung/fachbereich/technik-und-cad" },
      { name: "Kurskette AutoCAD 2D in Vollzeit", pfad: "/weiterbildung/kurskette/autocad-2d-vollzeit" },
      { name: "Kurskette AutoCAD 2D in Teilzeit", pfad: "/weiterbildung/kurskette/autocad-2d-teilzeit" },
    ],
  },
  {
    slug: "berufsbezogenes-deutsch-weiterbildung",
    veroeffentlicht: STAND,
    stichworte: ["Deutsch für den Beruf", "berufsbezogenes Deutsch", "B1", "B2", "Deutsch für Pflegeberufe"],
    titel: "Deutsch für den Beruf: Welche Weiterbildung auf welchem Niveau?",
    beschreibung:
      "Berufsbezogenes Deutsch von B1 bis C1: was die Niveaustufen bedeuten, wie sich Kurse für kaufmännische Berufe und Pflege unterscheiden und wie Sie den passenden Einstieg finden.",
    kurz: "Berufsbezogene Deutschkurse üben die Sprache, die am Arbeitsplatz gebraucht wird: E-Mails, Telefonate, Besprechungen, Fachbegriffe und Dokumentation. Der passende Kurs richtet sich nach Ihrem aktuellen Niveau und nach der Branche. Die Stufen bauen aufeinander auf, sodass sich mehrere Kurse zu einem durchgehenden Lernweg verbinden lassen.",
    abschnitte: [
      {
        titel: "Allgemeines Deutsch und Deutsch für den Beruf",
        absaetze: [
          "In allgemeinen Sprachkursen geht es um den Alltag: einkaufen, Arzttermine, Gespräche mit Nachbarn. Im Beruf gelten andere Anforderungen. Sie schreiben sachliche E-Mails, verstehen Arbeitsanweisungen, telefonieren mit Kunden, nehmen an Besprechungen teil und verwenden die Fachbegriffe Ihrer Branche. Berufsbezogene Kurse trainieren genau diese Situationen.",
        ],
      },
      {
        titel: "Die Niveaustufen kurz erklärt",
        absaetze: ["Sprachkenntnisse werden nach dem Gemeinsamen Europäischen Referenzrahmen eingeteilt:"],
        punkte: [
          "B1: Sie verstehen das Wichtigste, wenn klar gesprochen wird, und können sich zu vertrauten Themen zusammenhängend äußern.",
          "B2: Sie verstehen auch längere, anspruchsvollere Texte und können sich fließend verständigen; dieses Niveau verlangen viele Arbeitgeber für qualifizierte Tätigkeiten.",
          "C1: Sie drücken sich in Beruf und Ausbildung sicher und differenziert aus, auch bei schwierigen Themen.",
        ],
      },
      {
        titel: "Kurse für kaufmännische Berufe",
        absaetze: [
          "Für Büro, Verwaltung und Handel gibt es einen Lernweg von der Mittelstufe über Aufbaukurse bis zum fortgeschrittenen berufsbezogenen Deutsch. Geübt werden Geschäftskorrespondenz, Telefonate, Gespräche mit Kunden und Kolleginnen sowie der Wortschatz aus Einkauf, Vertrieb und Buchhaltung. Wer noch nicht auf dem Niveau der Mittelstufe ist, beginnt mit einem Vorbereitungskurs.",
        ],
      },
      {
        titel: "Deutsch für Pflegeberufe",
        absaetze: [
          "In der Pflege kommt es auf genaue Verständigung an: bei der Übergabe, im Gespräch mit Patientinnen, Patienten und Angehörigen und in der Dokumentation. Die Kurse führen in mehreren Stufen von B1 bis B2. Für die Anerkennung eines ausländischen Pflegeabschlusses werden in der Regel Sprachkenntnisse auf dem Niveau B2 verlangt; die genauen Anforderungen legt die zuständige Anerkennungsstelle des Bundeslandes fest.",
        ],
      },
      {
        titel: "Den passenden Einstieg finden",
        absaetze: [
          "Maßgeblich ist Ihr aktueller Stand. Ein vorhandenes Sprachzertifikat gibt die Richtung vor; fehlt es, schätzen wir Ihr Niveau mit Ihnen in der Beratung ein. Ein zu schwerer Kurs frustriert, ein zu leichter kostet Zeit. Sprachkurse lassen sich gut mit einem Fachkurs verbinden, zum Beispiel berufsbezogenes Deutsch mit einer kaufmännischen Weiterbildung.",
        ],
      },
      {
        titel: "Förderung und andere Angebote",
        absaetze: [
          "Berufsbezogene Deutschkurse können mit einem Bildungsgutschein gefördert werden, wenn sie für die berufliche Eingliederung notwendig sind. Daneben gibt es die Berufssprachkurse des Bundesamts für Migration und Flüchtlinge. Welcher Weg für Sie in Frage kommt, besprechen Sie mit Ihrer Vermittlungsfachkraft bei der Agentur für Arbeit oder im Jobcenter.",
        ],
      },
    ],
    fragen: [
      {
        frage: "Welches Deutschniveau brauche ich für eine Arbeitsstelle?",
        antwort:
          "Das hängt von der Tätigkeit ab. Für viele qualifizierte Tätigkeiten erwarten Arbeitgeber B2, für einfache Tätigkeiten genügt oft B1, für Berufe mit viel Schriftverkehr oder Beratung wird C1 erwartet. In der Stellenanzeige steht meist, was verlangt wird.",
      },
      {
        frage: "Kann ich einen Deutschkurs online besuchen?",
        antwort:
          "Ja. Die Kurse der FDM Akademie finden live im virtuellen Klassenzimmer statt. Sie sprechen dort mit der Lehrkraft und den anderen Teilnehmenden und brauchen dafür einen Computer, ein Headset und eine stabile Internetverbindung.",
      },
      {
        frage: "Erhalte ich nach dem Kurs ein Sprachzertifikat?",
        antwort:
          "Sie erhalten ein Zertifikat des Bildungsträgers mit Inhalten und Umfang. Ob ein Kurs zusätzlich auf eine anerkannte Sprachprüfung vorbereitet, steht in der Kursbeschreibung.",
      },
      {
        frage: "Gibt es die Deutschkurse auch in Teilzeit?",
        antwort:
          "Ja. Die Lernwege für kaufmännische Berufe und für die Pflege gibt es in Vollzeit und in Teilzeit.",
      },
    ],
    links: [
      { name: "Fachbereich Sprachen und Schlüsselkompetenzen", pfad: "/weiterbildung/fachbereich/sprachen-und-schluesselkompetenzen" },
      { name: "Kurskette Deutsch für den Pflegeberuf", pfad: "/weiterbildung/kurskette/deutsch-fuer-den-pflegeberuf-vollzeit" },
      { name: "Kurskette Berufsbezogenes Deutsch, Mittelstufe kaufmännisch", pfad: "/weiterbildung/kurskette/berufsbezogenes-deutsch-mittelstufe-kaufmaennisch-vollzeit" },
      { name: "Online-Weiterbildung im virtuellen Klassenzimmer", pfad: "/ratgeber/online-weiterbildung-ablauf" },
    ],
  },
  {
    slug: "weiterbildung-finanzieren-foerdermoeglichkeiten",
    veroeffentlicht: STAND,
    stichworte: ["Weiterbildung finanzieren", "Fördermöglichkeiten", "Bildungsgutschein", "Qualifizierungschancengesetz", "Aufstiegs-BAföG"],
    titel: "Weiterbildung finanzieren: die Fördermöglichkeiten im Überblick",
    beschreibung:
      "Wer bezahlt eine Weiterbildung? Bildungsgutschein, Qualifizierungschancengesetz, Aufstiegs-BAföG, Rentenversicherung, Länderprogramme und Steuer: welcher Weg zu welcher Lebenslage passt.",
    kurz: "Welche Förderung in Frage kommt, hängt von Ihrer Lage ab. Arbeitsuchende und von Arbeitslosigkeit Bedrohte fragen bei der Agentur für Arbeit oder beim Jobcenter nach dem Bildungsgutschein. Für Beschäftigte kann der Arbeitgeber eine Förderung nach dem Qualifizierungschancengesetz beantragen. Für Aufstiegsfortbildungen gibt es das Aufstiegs-BAföG. Wer selbst zahlt, kann die Kosten in der Regel steuerlich geltend machen.",
    abschnitte: [
      {
        titel: "Arbeitsuchend oder von Arbeitslosigkeit bedroht: der Bildungsgutschein",
        absaetze: [
          "Mit dem Bildungsgutschein übernimmt die Agentur für Arbeit oder das Jobcenter die Lehrgangskosten einer zugelassenen Weiterbildung, wenn sie für die berufliche Eingliederung notwendig ist. Dazu können Fahrkosten und Kosten für die Kinderbetreuung kommen. Arbeitslosengeld oder Grundsicherungsgeld (bis Juni 2026: Bürgergeld) wird während der Weiterbildung weitergezahlt. Der Gutschein muss vor Kursbeginn bewilligt sein.",
        ],
      },
      {
        titel: "Beschäftigt: das Qualifizierungschancengesetz",
        absaetze: [
          "Für Beschäftigte kann die Agentur für Arbeit Lehrgangskosten ganz oder teilweise übernehmen und dem Arbeitgeber einen Zuschuss zum Arbeitsentgelt zahlen. Die Höhe hängt von der Betriebsgröße ab, die Weiterbildung muss mehr als 120 Stunden dauern, und der Antrag muss vor Beginn gestellt werden. Der erste Ansprechpartner ist der Arbeitgeber-Service der Agentur für Arbeit.",
        ],
      },
      {
        titel: "Aufstiegsfortbildung: das Aufstiegs-BAföG",
        absaetze: [
          "Wer sich auf einen Fortbildungsabschluss wie Meisterin, Fachwirt oder Technikerin vorbereitet, kann Aufstiegs-BAföG nach dem Aufstiegsfortbildungsförderungsgesetz beantragen. Es besteht aus Zuschüssen und einem Darlehen zu Lehrgangs- und Prüfungsgebühren. Für kürzere Anpassungsweiterbildungen und einzelne Module ist es nicht gedacht. Zuständig sind die Förderämter der Länder.",
        ],
      },
      {
        titel: "Nach Krankheit oder Unfall: Leistungen zur Teilhabe am Arbeitsleben",
        absaetze: [
          "Wer seinen Beruf aus gesundheitlichen Gründen nicht mehr ausüben kann, wendet sich an den zuständigen Rehabilitationsträger, zum Beispiel die Deutsche Rentenversicherung, die Agentur für Arbeit oder die Berufsgenossenschaft. Diese Träger können eine berufliche Neuorientierung fördern. Ob und was gefördert wird, entscheidet der jeweilige Träger.",
        ],
      },
      {
        titel: "Programme der Bundesländer und weitere Stellen",
        absaetze: [
          "Einige Bundesländer fördern Weiterbildung mit eigenen Programmen, meist für Beschäftigte und kleine Betriebe. Die Bedingungen und Budgets ändern sich häufig; aktuelle Auskunft gibt die Förderdatenbank des Bundes oder die Weiterbildungsberatung Ihres Landes. Die Bildungsprämie des Bundes gibt es seit Ende 2021 nicht mehr. Für ausscheidende Soldatinnen und Soldaten auf Zeit ist der Berufsförderungsdienst der Bundeswehr zuständig.",
        ],
      },
      {
        titel: "Selbst zahlen und die Steuer",
        absaetze: [
          "Wer eine berufliche Weiterbildung selbst bezahlt, kann die Kosten in der Regel als Werbungskosten in der Steuererklärung angeben. Dazu zählen neben den Kursgebühren auch Fachliteratur und Arbeitsmittel. Was in Ihrem Fall anerkannt wird, klären Sie mit dem Finanzamt, einem Lohnsteuerhilfeverein oder einer Steuerberatung.",
        ],
      },
      {
        titel: "Die wichtigste Regel: erst der Antrag, dann der Kurs",
        absaetze: [
          "Bei fast allen Förderungen gilt: Der Antrag muss gestellt und in vielen Fällen bewilligt sein, bevor die Weiterbildung beginnt. Wer zuerst startet und danach fragt, geht meist leer aus. Klären Sie den Förderweg deshalb, bevor Sie einen Vertrag unterschreiben. Der Förder-Check der FDM Akademie ordnet Ihre Situation in drei Fragen ein; die Entscheidung trifft der jeweilige Kostenträger.",
        ],
      },
    ],
    fragen: [
      {
        frage: "Wer bezahlt meine Weiterbildung?",
        antwort:
          "Das hängt von Ihrer Lage ab. Bei Arbeitslosigkeit oder drohender Arbeitslosigkeit kann die Agentur für Arbeit oder das Jobcenter die Kosten mit einem Bildungsgutschein übernehmen. Bei Beschäftigten ist eine Förderung nach dem Qualifizierungschancengesetz möglich. Sonst zahlen Sie selbst oder Ihr Arbeitgeber.",
      },
      {
        frage: "Kann ich mehrere Förderungen kombinieren?",
        antwort:
          "Für dieselben Kosten in der Regel nicht. Klären Sie zuerst, welcher Kostenträger für Ihre Lage zuständig ist, und fragen Sie dort nach, ob weitere Leistungen daneben möglich sind.",
      },
      {
        frage: "Gibt es die Bildungsprämie noch?",
        antwort:
          "Nein. Das Bundesprogramm Bildungsprämie ist Ende 2021 ausgelaufen. Einige Bundesländer haben eigene Programme.",
      },
      {
        frage: "Kann ich die Kosten einer Weiterbildung von der Steuer absetzen?",
        antwort:
          "Kosten einer beruflichen Weiterbildung, die Sie selbst tragen, können Sie in der Regel als Werbungskosten angeben. Verbindliche Auskunft gibt das Finanzamt oder eine steuerliche Beratung.",
      },
      {
        frage: "Was kostet eine Weiterbildung bei der FDM Akademie?",
        antwort:
          "Das hängt von Kurs und Umfang ab. Die Kosten und die möglichen Förderwege nennen wir Ihnen in der kostenlosen Beratung.",
      },
    ],
    links: [
      { name: "Förder-Check", pfad: "/#foerder-check" },
      { name: "Bildungsgutschein beantragen: Schritt für Schritt", pfad: "/ratgeber/bildungsgutschein-beantragen" },
      { name: "Qualifizierungschancengesetz: Förderung für Beschäftigte", pfad: "/ratgeber/qualifizierungschancengesetz-foerderung-arbeitgeber" },
      { name: "AVGS oder Bildungsgutschein", pfad: "/ratgeber/avgs-oder-bildungsgutschein" },
    ],
  },
];
