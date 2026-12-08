import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata("datenschutz");

export default function DatenschutzPage() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-3xl mx-auto px-6">
        <h1 className="text-3xl font-bold mb-10" style={{ color: "#1e293b" }}>
          Datenschutzerklärung
        </h1>

        <div className="space-y-8 text-slate-700 text-sm leading-relaxed">
          <div>
            <h2 className="font-bold text-base mb-2" style={{ color: "#1e293b" }}>
              1. Datenschutz auf einen Blick
            </h2>
            <h3 className="font-semibold mb-1">Allgemeine Hinweise</h3>
            <p>
              Die folgenden Hinweise geben einen einfachen Überblick darüber,
              was mit Ihren personenbezogenen Daten passiert, wenn Sie diese
              Website besuchen. Personenbezogene Daten sind alle Daten, mit
              denen Sie persönlich identifiziert werden können.
            </p>
          </div>

          <div>
            <h2 className="font-bold text-base mb-2" style={{ color: "#1e293b" }}>
              2. Verantwortlicher
            </h2>
            <p>
              Verantwortlich für die Datenverarbeitung auf dieser Website ist:
              <br />
              <br />
              FDM GmbH
              <br />
              Schillerstraße 21
              <br />
              73054 Eislingen/Fils
              <br />
              Telefon: 07161 – 6275120
              <br />
              E-Mail: beratung@fdm-akademie.de
              <br />
              Vertreten durch: Dursun Alver (Geschäftsführer)
            </p>
          </div>

          <div>
            <h2 className="font-bold text-base mb-2" style={{ color: "#1e293b" }}>
              3. Datenerfassung auf dieser Website
            </h2>
            <h3 className="font-semibold mb-1">Server-Log-Dateien</h3>
            <p className="mb-3">
              Der Provider der Seiten erhebt und speichert automatisch
              Informationen in sogenannten Server-Log-Dateien, die Ihr Browser
              automatisch übermittelt. Dies sind: Browsertyp und
              Browserversion, verwendetes Betriebssystem, Referrer URL,
              Hostname des zugreifenden Rechners, Uhrzeit der Serveranfrage,
              IP-Adresse.
            </p>
            <h3 className="font-semibold mb-1">Kontaktformular</h3>
            <p>
              Wenn Sie uns per Kontaktformular Anfragen zukommen lassen, werden
              Ihre Angaben aus dem Anfrageformular inklusive der von Ihnen dort
              angegebenen Kontaktdaten zwecks Bearbeitung der Anfrage und für
              den Fall von Anschlussfragen bei uns gespeichert. Diese Daten
              geben wir nicht ohne Ihre Einwilligung weiter. Rechtsgrundlage
              sind Ihre Einwilligung (Art. 6 Abs. 1 lit. a DSGVO) und die
              Durchführung vorvertraglicher Maßnahmen auf Ihre Anfrage hin
              (Art. 6 Abs. 1 lit. b DSGVO).
              Die Angaben werden in unserer Kundenverwaltung gespeichert; die
              dafür eingesetzten Dienstleister nennen wir in Abschnitt 5.
            </p>
          </div>

          <div>
            <h2 className="font-bold text-base mb-2" style={{ color: "#1e293b" }}>
              4. Anfragen zur geförderten Weiterbildung (FDM Akademie)
            </h2>
            <h3 className="font-semibold mb-1">Welche Daten wir verarbeiten</h3>
            <p className="mb-3">
              Wenn Sie über das Formular auf der Seite „Geförderte
              Weiterbildung“, über eine Kursseite, per E-Mail oder telefonisch
              eine Beratung anfragen, verarbeiten wir die Angaben, die Sie uns
              machen: Anrede, Name, E-Mail-Adresse, Telefonnummer, Postleitzahl
              und Ort, Ihre aktuelle berufliche Situation, den gewünschten Kurs
              und den Inhalt Ihrer Nachricht. Zusätzlich speichern wir den
              Zeitpunkt der Anfrage, den Zeitpunkt Ihrer Einwilligung und die
              Seite, über die die Anfrage gesendet wurde. Pflichtangaben sind
              im Formular gekennzeichnet. Bitte teilen Sie uns im Freitext
              keine besonders schutzwürdigen Daten mit, etwa zu Ihrer
              Gesundheit.
            </p>
            <h3 className="font-semibold mb-1">Aufnahmebogen, Vertrag und Befragungen</h3>
            <p className="mb-3">
              Für ein Angebot erhalten Sie einen persönlichen Link zu einem
              Aufnahmebogen. Darin erfragen wir die Angaben, die wir für
              Angebot, Vertrag und die Abstimmung mit dem Kostenträger
              brauchen, insbesondere Geburtsdatum, Anschrift, Telefonnummer,
              die zuständige Agentur für Arbeit oder das Jobcenter, Ihre
              Kundennummer dort, Angaben zu Schulabschluss, Ausbildung und
              bisheriger Tätigkeit, den gewünschten Beginn und das Zeitmodell
              sowie bei Beschäftigten Angaben zum Arbeitgeber. Nach Ihrer
              Gesundheit fragen wir nicht. Den Teilnehmervertrag können Sie
              online unterschreiben; dabei speichern wir Ihren Namen, das Bild
              Ihrer Unterschrift, den Zeitpunkt, die IP-Adresse, die Kennung
              Ihres Browsers und einen Prüfwert des unterschriebenen
              Dokuments als Nachweis. Zum Beginn, während und nach der
              Weiterbildung bitten wir Sie um kurze Rückmeldungen
              (Teilnehmerbefragung) und fragen bis zu sechs Monate nach dem
              Ende nach Ihrem beruflichen Verbleib; dazu verpflichten uns
              die Vorgaben für zugelassene Bildungsträger. Rechtsgrundlage ist
              Art. 6 Abs. 1 lit. b und c DSGVO.
            </p>
            <h3 className="font-semibold mb-1">Zweck und Rechtsgrundlage</h3>
            <p className="mb-3">
              Wir verwenden die Daten, um Ihre Anfrage zu bearbeiten, Sie zu
              passenden Weiterbildungen und Fördermöglichkeiten zu beraten, Sie
              dazu zu kontaktieren und Ihnen auf Wunsch ein Angebot zu
              erstellen. Rechtsgrundlage ist Ihre Einwilligung (Art. 6 Abs. 1
              lit. a DSGVO) sowie die Durchführung vorvertraglicher Maßnahmen
              auf Ihre Anfrage hin (Art. 6 Abs. 1 lit. b DSGVO). Sie können
              Ihre Einwilligung jederzeit mit Wirkung für die Zukunft
              widerrufen, zum Beispiel per E-Mail an beratung@fdm-akademie.de. Die
              Verarbeitung bis zum Widerruf bleibt rechtmäßig.
            </p>
            <h3 className="font-semibold mb-1">Verwaltung der Anfragen</h3>
            <p className="mb-3">
              Ihre Anfrage wird in unserem internen Verwaltungssystem für
              Anfragen (CRM) gespeichert. Zugriff haben nur die Beschäftigten
              der FDM GmbH, die mit Beratung und Teilnehmerverwaltung betraut
              sind. Nach Eingang erhalten Sie eine Eingangsbestätigung per
              E-Mail.
            </p>
            <h3 className="font-semibold mb-1">E-Mail-Verkehr</h3>
            <p className="mb-3">
              Wenn Sie auf unsere E-Mails antworten oder uns an
              beratung@fdm-akademie.de schreiben, wird Ihre Nachricht aus
              unserem Postfach abgerufen, Ihrer Anfrage zugeordnet und zusammen
              mit dem bisherigen Schriftwechsel im CRM gespeichert.
            </p>
            <h3 className="font-semibold mb-1">Unterlagen, die Sie uns senden</h3>
            <p className="mb-3">
              Senden Sie uns per E-Mail Unterlagen, zum Beispiel ein Foto oder
              eine PDF-Datei Ihres Bildungsgutscheins, speichern wir diese
              Dateien zu Ihrer Anfrage. Wir entnehmen daraus die Angaben, die
              wir für Beratung und Angebot benötigen, etwa Bildungsziel, Dauer,
              Gültigkeit, ausstellende Stelle und Gutscheinnummer. Zugriff auf
              die Dateien haben nur die mit der Beratung betrauten
              Beschäftigten. Bitte senden Sie uns nur Unterlagen, die für Ihre
              Weiterbildung erforderlich sind, und schwärzen Sie Angaben, die
              wir dafür nicht brauchen. Löschen wir Ihre Daten, löschen wir
              auch diese Dateien.
            </p>
            <h3 className="font-semibold mb-1">Portal „Mein Bereich“</h3>
            <p className="mb-3">
              Interessenten und Teilnehmende können einen Zugang zu unserem
              Portal unter portal.fdm-akademie.de erhalten. Die Nutzung ist
              freiwillig; alles, was dort möglich ist, geht auch per E-Mail.
              Sie melden sich mit Ihrer E-Mail-Adresse und einem
              sechsstelligen Einmalcode an, den wir Ihnen per E-Mail senden
              und der zehn Minuten gilt. Ein Passwort gibt es nicht. Den Code
              speichern wir nur als Prüfwert. Nach der Anmeldung setzen wir
              ein technisch notwendiges Cookie, das Sie bis zu 30 Tage
              angemeldet hält und mit der Abmeldung erlischt; es dient nicht
              der Auswertung Ihres Verhaltens. Wir speichern zu Ihrem Zugang
              Ihre E-Mail-Adresse, den Zeitpunkt der Einladung und der letzten
              Anmeldung sowie Anmeldeversuche, um Missbrauch zu verhindern.
            </p>
            <p className="mb-3">
              Im Portal sehen Sie den Stand Ihrer Anmeldung und die
              Unterlagen, die wir Ihnen gesendet haben. Sie können uns
              Unterlagen (zum Beispiel den Bildungsgutschein) und Nachrichten
              senden; beides wird wie eine E-Mail von Ihnen Ihrer Anfrage
              zugeordnet und kann vom KI-Assistenten ausgewertet werden.
              Während einer Weiterbildung können Sie dort außerdem Ihre
              Anschrift und Telefonnummer ändern, Abwesenheiten melden und
              eine Teilnahmebescheinigung abrufen; den Abruf vermerken wir.
              Rechtsgrundlage ist die Durchführung vorvertraglicher Maßnahmen
              und des Vertrags über Ihre Weiterbildung (Art. 6 Abs. 1 lit. b
              DSGVO). Wir sperren einen Zugang, wenn der Verdacht besteht,
              dass Unbefugte ihn nutzen, und löschen ihn zusammen mit Ihren
              übrigen Daten.
            </p>
            <h3 className="font-semibold mb-1">Lebenslauf im Portal</h3>
            <p className="mb-3">
              Im Portal können Sie auf Wunsch einen Lebenslauf erstellen
              lassen. Sie tragen dazu Ihren beruflichen Werdegang, Ihre
              Ausbildung und Ihre Kenntnisse ein. Unser KI-Assistent ordnet
              und formuliert diese Angaben mit Blick auf die gewählte
              Weiterbildung; er fügt nichts hinzu, was Sie nicht angegeben
              haben. Wir speichern Ihre Angaben und den daraus erstellten
              Lebenslauf zu Ihrer Anfrage. Bitte tragen Sie keine Angaben zu
              Gesundheit, Religion oder Familie ein. Den Lebenslauf sehen
              zunächst nur Sie und unser Beratungsteam. Ihr Arbeitgeber
              erhält ihn nur, wenn Sie ihn im Portal ausdrücklich für ihn
              freigeben (Art. 6 Abs. 1 lit. a DSGVO); die Freigabe können Sie
              dort jederzeit mit Wirkung für die Zukunft zurücknehmen. Im
              Übrigen ist Rechtsgrundlage die Durchführung vorvertraglicher
              Maßnahmen auf Ihre Anfrage (Art. 6 Abs. 1 lit. b DSGVO).
            </p>
            <h3 className="font-semibold mb-1">Abwesenheiten und Nachweise</h3>
            <p className="mb-3">
              Melden Sie uns als Teilnehmerin oder Teilnehmer eine Abwesenheit
              (im Portal oder per E-Mail), speichern wir den Zeitraum und ob
              Sie krank waren oder aus einem anderen Grund gefehlt haben. Nach
              einer Diagnose fragen wir nicht; im Portal gibt es dafür kein
              Textfeld. Einen Nachweis, etwa die
              Arbeitsunfähigkeitsbescheinigung, können Sie als Foto oder
              PDF-Datei einreichen; die Ausfertigung ohne Diagnose genügt.
              Nachweise liegen nur in Ihrer Teilnehmerakte, werden nicht vom
              KI-Assistenten ausgewertet und sind nur für die mit der
              Teilnehmerbetreuung betrauten Beschäftigten einsehbar. Wir
              benötigen diese Angaben, um Fehlzeiten zu dokumentieren und
              gegenüber dem Kostenträger nachzuweisen (Art. 6 Abs. 1 lit. b
              und c DSGVO; soweit es sich um Angaben zur Gesundheit handelt,
              in Verbindung mit Art. 9 Abs. 2 lit. b DSGVO).
            </p>
            <h3 className="font-semibold mb-1">Einsatz eines KI-Assistenten</h3>
            <p className="mb-3">
              Zur Unterstützung unserer Beratung setzen wir einen KI-Assistenten
              ein (Sprachmodell „Claude“ des Anbieters Anthropic). Er wertet den
              Inhalt Ihrer Anfrage, Ihrer Antworten und der von Ihnen gesandten
              Unterlagen (zum Beispiel des Bildungsgutscheins oder eines Schreibens
              der Agentur für Arbeit) aus, schlägt passende
              Kurse aus unserem Angebot vor und formuliert Antworten. Antworten
              auf Ihre Anfrage und das Angebot mit den Unterlagen können
              automatisch erstellt und versendet werden. Die erste E-Mail, die Sie auf
              diesem Weg von uns erhalten, weist darauf hin, dass sie mit
              Unterstützung unseres digitalen Assistenten erstellt wurde; das
              gilt dann auch für den weiteren Schriftwechsel. Unser Beratungsteam
              sieht jeden Vorgang ein und übernimmt, sobald es auf eine
              persönliche Einschätzung ankommt. Entscheidungen mit rechtlicher
              Wirkung für Sie, etwa über Ihre Aufnahme oder den Abschluss des
              Teilnehmervertrags, treffen unsere Mitarbeiterinnen und
              Mitarbeiter. Über eine
              Förderung entscheidet ausschließlich die Agentur für Arbeit oder
              das Jobcenter. Eine automatisierte Entscheidung im Sinne von
              Art. 22 DSGVO findet nicht statt. Rechtsgrundlage ist unser
              berechtigtes Interesse an einer schnellen und sachgerechten
              Bearbeitung Ihrer Anfrage (Art. 6 Abs. 1 lit. f DSGVO). Sie
              können dieser Verarbeitung jederzeit widersprechen; wir
              bearbeiten Ihre Anfrage dann ohne den Assistenten.
            </p>
            <h3 className="font-semibold mb-1">Telefonassistent</h3>
            <p className="mb-3">
              Rufen Sie uns an, kann ein digitaler Telefonassistent Ihren
              Anruf entgegennehmen. Das ist ein KI-System, kein Mensch; er
              stellt sich zu Beginn als digitaler Assistent vor und sagt auf
              Nachfrage, dass er eine KI ist. Er berät nicht, sondern nimmt
              Ihr Anliegen, Ihren Namen und Ihre E-Mail-Adresse oder
              Rufnummer auf, damit unser Beratungsteam Ihnen antworten kann.
              Das Gespräch wird dafür in Echtzeit in Text umgewandelt. Wir
              speichern die Mitschrift, eine Zusammenfassung, Ihre Rufnummer
              sowie Zeitpunkt und Dauer des Anrufs zu Ihrer Anfrage; eine
              Tonaufnahme speichern wir nicht. Die Mitschrift kann wie eine
              schriftliche Anfrage vom KI-Assistenten ausgewertet werden.
              Angaben zu Ihrer Gesundheit erfragt der Assistent nicht.
              Rechtsgrundlage ist die Bearbeitung Ihrer Anfrage (Art. 6 Abs.
              1 lit. b DSGVO) und unser berechtigtes Interesse, auch dann
              erreichbar zu sein, wenn gerade niemand persönlich abnehmen
              kann (Art. 6 Abs. 1 lit. f DSGVO). Möchten Sie nicht mit dem
              Assistenten sprechen, sagen Sie es ihm oder legen Sie auf; er
              nimmt dann nichts auf. Sie erreichen uns stattdessen per E-Mail
              oder über das Formular auf dieser Website und können dort um
              einen persönlichen Rückruf bitten.
            </p>
            <h3 className="font-semibold mb-1">Weitergabe im Rahmen der Förderung</h3>
            <p className="mb-3">
              Entscheiden Sie sich für eine Weiterbildung, geben wir die dafür
              erforderlichen Daten an die Stellen weiter, die an der
              Durchführung und Förderung beteiligt sind. Das sind insbesondere
              die Agentur für Arbeit oder das Jobcenter, bei Beschäftigten
              gegebenenfalls der Arbeitgeber, sowie unsere Kooperationspartner,
              die den Unterricht durchführen. Darüber informieren wir Sie vor
              der Anmeldung gesondert.
            </p>
            <h3 className="font-semibold mb-1">Zugang für Arbeitgeber</h3>
            <p className="mb-3">
              Beantragt oder trägt Ihr Arbeitgeber Ihre Weiterbildung mit (zum
              Beispiel bei einer Förderung für Beschäftigte), kann er einen
              eigenen Zugang zum Portal erhalten. Wir geben Ihre Anmeldung
              dafür einzeln frei. Ihr Arbeitgeber sieht dann Ihren Namen, die
              Weiterbildung, den Zeitraum, den Stand der Anmeldung und das
              Angebot mit den Kosten und den Unterlagen, die er für seinen
              Antrag benötigt. Die vorbereiteten Formulare der Agentur für
              Arbeit enthalten die dafür nötigen Angaben zu Ihrer Person
              (Geburtsdatum, Anschrift, E-Mail-Adresse, Kundennummer). Er
              sieht nicht Ihre Fehlzeiten, Ihren Schriftwechsel mit uns oder
              Ihren Aufnahmebogen; Ihren Lebenslauf sieht er nur, wenn Sie
              ihn selbst freigegeben haben. Der Arbeitgeber kann weitere
              Ansprechpersonen seines Unternehmens benennen, die dieselbe
              Sicht mit eigener E-Mail-Adresse erhalten. Die Ansprechpersonen
              können uns dort Schreiben der Agentur für Arbeit (zum Beispiel
              den Bescheid) und Nachrichten senden. Hochgeladene Schreiben
              wertet unser KI-Assistent aus (Art des Schreibens, Zeitraum,
              bewilligte Leistungen, Auflagen und Fristen), damit wir die
              nächsten Schritte ohne Verzögerung einleiten können; das
              Ergebnis prüft unser Beratungsteam. Bestätigt der Arbeitgeber
              im Portal die Übernahme der Lehrgangskosten, speichern wir dazu
              Namen, Funktion und E-Mail-Adresse der bestätigenden Person,
              den Zeitpunkt, die IP-Adresse und den bestätigten Text als
              Nachweis. Von den Ansprechpersonen speichern wir im Übrigen
              Namen, E-Mail-Adresse und den Zeitpunkt der Anmeldungen.
              Rechtsgrundlage ist die Durchführung der Weiterbildung und der
              Förderung, an der Ihr Arbeitgeber beteiligt ist (Art. 6 Abs. 1
              lit. b und f DSGVO).
            </p>
            <h3 className="font-semibold mb-1">Speicherdauer</h3>
            <p className="mb-3">
              Wir speichern Ihre Daten nur so lange, wie es für den jeweiligen
              Zweck erforderlich ist:
            </p>
            <ul className="list-disc pl-5 space-y-2 mb-3">
              <li>
                Anfragen, aus denen keine Teilnahme entsteht, löschen wir
                zwölf Monate nach dem letzten Kontakt mit Ihnen, samt
                Schriftwechsel, Gesprächsmitschriften, eingereichten
                Unterlagen und Portalzugang. So lange halten wir die Angaben
                für Anschlussfragen und einen späteren Kursbeginn bereit.
              </li>
              <li>
                Kommt ein Vertrag zustande, bewahren wir die Teilnehmerakte
                (Vertrag, Nachweise über Teilnahme und Fehlzeiten, Abrechnung,
                Schriftwechsel dazu) zehn Jahre nach Ablauf des Jahres auf, in
                dem die Weiterbildung endete. Dazu verpflichten uns das
                Handels- und Steuerrecht (§ 257 HGB, § 147 AO) sowie die
                Nachweise gegenüber Kostenträger und Zertifizierungsstelle.
                Rechnungen bewahren wir nach den steuerrechtlichen Fristen auf.
              </li>
              <li>
                Abgeschlossene Vorgänge führen wir in einem Archiv: Sie
                bleiben gespeichert, werden aber nicht mehr bearbeitet und
                erhalten keine Nachrichten mehr von uns.
              </li>
              <li>
                Löschen wir einen Vorgang, ist er sofort für die Bearbeitung
                gesperrt und wird nach 30 Tagen endgültig entfernt, samt den
                zugehörigen Dateien. Diese Frist schützt vor versehentlichem
                Löschen. Verlangen Sie selbst die Löschung, entfernen wir die
                Daten ohne diese Frist, soweit keine Aufbewahrungspflicht
                entgegensteht.
              </li>
              <li>
                Einmalcodes für das Portal verfallen nach zehn Minuten, die
                Anmeldung im Portal nach 30 Tagen.
              </li>
            </ul>
            <p>
              Widerrufen Sie eine Einwilligung oder widersprechen Sie der
              Verarbeitung, löschen wir die betroffenen Daten früher, soweit
              keine gesetzlichen Aufbewahrungspflichten entgegenstehen.
            </p>
          </div>

          <div>
            <h2 className="font-bold text-base mb-2" style={{ color: "#1e293b" }}>
              5. Eingesetzte Dienstleister
            </h2>
            <p className="mb-3">
              Für den Betrieb der Website und die Bearbeitung von Anfragen
              setzen wir Dienstleister ein, die Daten in unserem Auftrag
              verarbeiten (Art. 28 DSGVO):
            </p>
            <ul className="list-disc pl-5 space-y-2 mb-3">
              <li>
                <strong>Vercel Inc.</strong>, USA: Hosting dieser Website und
                unseres CRM samt dem Portal. Dabei werden die unter „Server-Log-Dateien“
                genannten Zugriffsdaten und die Inhalte der Formulare
                verarbeitet.
              </li>
              <li>
                <strong>Vercel Inc.</strong>, USA: Reichweitenmessung dieser
                Website (Vercel Web Analytics). Die Messung kommt ohne Cookies
                aus und speichert nichts auf Ihrem Gerät. Erfasst werden die
                aufgerufene Seite, die verweisende Seite, Land, Gerätetyp,
                Betriebssystem und Browser. Ihre IP-Adresse wird nicht
                gespeichert; Besuche werden über einen anonymen Kennwert
                gezählt, der täglich verfällt, sodass Sie nicht über mehrere
                Tage oder Websites hinweg wiedererkannt werden. Nach dem
                Absenden eines Formulars wird zusätzlich gezählt, dass eine
                Anfrage gesendet wurde, ohne Angaben aus dem Formular.
                Rechtsgrundlage ist unser berechtigtes Interesse, unser Angebot
                zu verbessern (Art. 6 Abs. 1 lit. f DSGVO).
              </li>
              <li>
                <strong>Supabase Inc.</strong>, USA: Datenbank und Dateiablage
                unseres CRM und des Portals. Die
                Daten werden in einem Rechenzentrum in Frankfurt am Main
                gespeichert.
              </li>
              <li>
                <strong>ALL-INKL.COM – Neue Medien Münnich</strong>,
                Deutschland: E-Mail-Postfächer und Versand unserer E-Mails.
              </li>
              <li>
                <strong>Placetel</strong> (BroadSoft Germany GmbH, Köln, ein
                Unternehmen der Cisco-Gruppe): Telefonanlage und
                Telefonassistent. Verarbeitet werden Ihre Rufnummer, die
                Verbindungsdaten und der Inhalt des Gesprächs mit dem
                Assistenten, der dafür in Text umgewandelt wird. Für
                Spracherkennung, Sprachmodell und Sprachausgabe kann der
                Anbieter weitere Unterauftragnehmer einsetzen.
              </li>
              <li>
                <strong>Anthropic PBC</strong>, USA: Bereitstellung des
                KI-Assistenten. Übermittelt werden der Inhalt Ihrer Anfrage und
                des Schriftwechsels, Mitschriften von Anrufen, von Ihnen oder
                Ihrem Arbeitgeber eingereichte Unterlagen und Schreiben (zum
                Beispiel Bildungsgutschein oder Bescheid) sowie Ihre Angaben
                für den Lebenslauf. Nachweise zu Abwesenheiten werden nicht
                übermittelt. Der Anbieter verwendet diese Daten nicht
                zum Training seiner Modelle.
              </li>
            </ul>
            <p>
              Bei Anbietern mit Sitz in den USA kann eine Verarbeitung
              außerhalb der Europäischen Union nicht ausgeschlossen werden. Die
              Übermittlung stützt sich auf den Angemessenheitsbeschluss der
              Europäischen Kommission zum EU-U.S. Data Privacy Framework, soweit
              der Anbieter danach zertifiziert ist, und im Übrigen auf die
              Standardvertragsklauseln der Europäischen Kommission (Art. 45, 46
              DSGVO).
            </p>
          </div>

          <div>
            <h2 className="font-bold text-base mb-2" style={{ color: "#1e293b" }}>
              6. Ihre Rechte
            </h2>
            <p className="mb-3">
              Sie haben jederzeit das Recht auf unentgeltliche Auskunft über
              Ihre gespeicherten personenbezogenen Daten, deren Herkunft und
              Empfänger und den Zweck der Datenverarbeitung sowie ein Recht auf
              Berichtigung oder Löschung dieser Daten.
            </p>
            <p className="mb-3">
              Außerdem können Sie die Einschränkung der Verarbeitung verlangen,
              der Verarbeitung auf Grundlage berechtigter Interessen
              widersprechen, eine erteilte Einwilligung jederzeit widerrufen
              und Ihre Daten in einem gängigen Format erhalten
              (Datenübertragbarkeit).
            </p>
            <p>
              Wenn Sie Fragen zum Datenschutz haben, wenden Sie sich bitte an:
              beratung@fdm-akademie.de
            </p>
          </div>

          <div>
            <h2 className="font-bold text-base mb-2" style={{ color: "#1e293b" }}>
              7. Cookies
            </h2>
            <p>
              Diese Website setzt keine Cookies zur Auswertung oder für
              Werbung. Die Reichweitenmessung (Abschnitt 5) kommt ohne
              Cookies aus. Ihre Auswahl im Cookie-Hinweis speichern wir nur
              in Ihrem Browser. Das Portal setzt
              nach der Anmeldung ein technisch notwendiges Cookie (siehe
              Abschnitt 4).
            </p>
          </div>

          <div>
            <h2 className="font-bold text-base mb-2" style={{ color: "#1e293b" }}>
              8. Externe Links
            </h2>
            <p>
              Diese Website enthält Links zur externen Plattform alvatar.de.
              Für den Datenschutz auf alvatar.de gilt die dort hinterlegte
              Datenschutzerklärung. Wir haben keinen Einfluss auf externe
              Inhalte.
            </p>
          </div>

          <div>
            <h2 className="font-bold text-base mb-2" style={{ color: "#1e293b" }}>
              9. Beschwerderecht
            </h2>
            <p>
              Sie haben das Recht, sich bei einer Datenschutz-Aufsichtsbehörde
              über die Verarbeitung Ihrer personenbezogenen Daten zu
              beschweren. Zuständige Aufsichtsbehörde in
              Baden-Württemberg ist der Landesbeauftragte für den Datenschutz
              und die Informationsfreiheit Baden-Württemberg.
            </p>
          </div>

          <p className="text-xs text-slate-400 pt-4 border-t border-slate-200">
            Stand: Dezember 2026
          </p>
        </div>
      </div>
    </section>
  );
}
