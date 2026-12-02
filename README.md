# RechtsQuest 2.0 – Festival-Akte | Lernkurs Grundlagen Recht (Klasse 11)

Ein responsiver, deutschsprachiger Lernkurs in der Sie-Form. Keine SQL-Datenbank, kein Supabase, keine externe Auth-Plattform. Netlify Functions und Netlify Blobs übernehmen Authentifizierung, Speicherung und Lehrerzugang. Die statische Kursoberfläche funktioniert auch ohne Konto.

## Update von Version 1 auf Version 2 – Kartenlabor

**Dieses ZIP ist ein vollständiges Repository, kein Zusatzordner.** Wenn RechtsQuest bereits veröffentlicht ist, entpacken Sie das ZIP und ersetzen/ergänzen Sie die Projektdateien im bestehenden GitHub-Repository. Committen Sie die Änderungen. Lassen Sie die bisherige Netlify-Site mit diesem Repository verbunden und deployen Sie neu. Die bisherigen Environment Variables (`TEACHER_CODE` bzw. `TEACHER_CODES`, optional `ALLOWED_CLASSES`) bleiben unverändert. Kein SQL-Setup, keine zusätzlichen Schlüssel oder npm-Pakete.

Der Store `rechtsquest-v1`, Nutzer-Keys, Aufgaben-IDs und Gast-Speicherschlüssel `rechtsquest-guest-v1` bleiben unverändert. Bestehende Lernstände ohne Karteikartenfeld werden automatisch beim ersten Kartenereignis erweitert. **Keinen Klassenreset ausführen**, wenn bisherige Fortschritte erhalten bleiben sollen. Ein neues Netlify-Projekt hätte einen anderen Blob-Speicher; die Beibehaltung der bisherigen Daten ist deshalb an dieselbe Site gebunden. Sichern Sie Ihre bisherigen Projektdaten gemäß schulischem Datenschutzkonzept vor der Aktualisierung. Gastdaten bleiben bei gleicher Browser-Origin erhalten.

### Kartenlabor (Menü und Startseite)

139 mitgelieferte Karten, nach den sechs Themenwelten sortiert:

| Stapel | Karten |
|---|---:|
| Die Rechtsordnung | 20 |
| Rechts- und Geschäftsfähigkeit | 19 |
| Rechtsobjekte & Eigentum | 27 |
| Willenserklärungen & Form | 20 |
| Nichtigkeit & Anfechtbarkeit | 19 |
| Kaufvertrag & Mängel | 34 |
| **Gesamt** | **139** |

Die Kartendaten in `public/flash-content.mjs` übernehmen alle Theorieblöcke der 20 Lernstationen aus `content.mjs`, ergänzt um kurze Abrufkarten und 40 Anwendungs-/Beurteilungskarten aus den vorhandenen Übungsfällen. Die Abschlussprüfung selbst wird nicht in den Stapeln vorweggenommen. Keine neuen fachlichen Themen. Das Lernziel ist juristische Fallbeurteilung, daher gibt es keine künstlichen Rechenwegkarten. Die 135 Aufgaben und die PDF-Portfoliofunktion des ursprünglichen Kurses sind weiterhin vorhanden.

- Vorderseite: Frage, Definition oder Fall. Rückseite: kompakte Lösung mit Hervorhebungen, Icons und HTML/CSS-Zuordnungsschaubildern, wo passend. Aufdecken per Klick/Touch; Tastatur: Leertaste, dann 1–4 (wenn kein Formular- oder Bedienelement fokussiert ist).
- Fällige Wiederholungen und neue Karten werden vorrangig angeboten. Eine Lernrunde enthält bis zu 20 Karten; alternativ alle Karten oder freies Training ohne Änderung des Wiederholungsplans. Eine Karte wird in einer Runde einmal vorgelegt; nach Ablauf des Intervalls wird sie erneut fällig. „Gefestigt“ bedeutet letzte Bewertung Fast sicher/Sicher und noch nicht erneut fällig, keine objektiv getestete Wissensbeherrschung.
- Standardintervalle: Noch einmal = 5 Minuten, Unsicher = 1 Tag, Fast sicher = 3 Tage, Sicher = 7 Tage. Je Bewertung können Minuten, Stunden oder Tage eingestellt werden (1 Minute bis 365 Tage; aufsteigende Intervalle). Bei zwei aufeinanderfolgenden guten Bewertungen wird das vorherige Intervall mindestens um Faktor 1,5 bzw. 2 verlängert, gedeckelt auf 365 Tage. Bei niedrigeren Bewertungen gilt wieder der konfigurierte Grundwert. Änderungen betreffen zukünftige Bewertungen. Das ist ein vereinfachtes Spaced-Repetition-Verfahren, keine exakte Implementierung von Anki/FSRS.
- Stapel anlegen, umbenennen, löschen; Karten anlegen, bearbeiten, löschen und über das Stapelauswahlfeld verschieben; Such- und Statusfilter. Verschieben allein bewahrt die Bewertung, Inhaltsänderungen setzen sie zurück. Gelöschte Kursstapel/-karten können wieder eingeblendet werden. Löschung eigener Karten ist endgültig; vorher exportieren.
- JSON-Export pro Stapel (mit Vorder-/Rückseiten) und JSON-Reimport als neuer Stapel; Anki-TSV-Export (UTF-8, Tabulator, HTML-Felder mit Hervorhebungen). Kein Anki-Konto erforderlich. TSV in Anki als Textdatei importieren, Felder Vorder-/Rückseite zuordnen. Kein APKG/FSRS-Sync und kein Import von Anki-Dateien. Exporte enthalten weder Passwörter, Kontodaten, XP noch persönliche Wiederholungspläne. Bis zu 50 aktive Stapel, 400 eigene Karten, 1 MB Kartenspeicher pro Konto; JSON-Import maximal 200 Karten / 240 KB.
- Gamification: einmalig 3 XP pro unveränderter Kurskarte bei „Fast sicher“ oder „Sicher“, bis zu 417 zusätzliche XP. Das bestehende Level-/Shop-System verwendet dasselbe XP-Guthaben. Eigene Karten, Duplikate und freies Training erzeugen keine XP. Löschen und Wiederherstellen führen nicht zu doppelten XP; Lernserien (UTC-Tage), fünf neue Kartenabzeichen, Rundenübersicht und Fortschritt je Stapel. Selbsteinschätzung ist keine objektive Leistungsbewertung.
- Gastmodus: lokaler Lernstand. Schülerkonto: Karteikarten, Stapel, Einstellungen und Bewertungen werden als Ereignisse über dieselbe Netlify Function serverseitig validiert und im vorhandenen Nutzer-Blob gespeichert. Beim nächsten Login auf einem anderen Gerät erscheint der Cloud-Stand. Bei bereits geöffneten Tabs kann „Cloud-Lernstand aktualisieren“ genutzt werden. Gleichzeitige Doppelbewertungen werden abgewiesen. Gast- und Kontostände bleiben getrennt. Exportierte Stapel können manuell importiert werden, nicht deren Wiederholungsplan. Kein Offline-Cloud-Sync.
- Lehrerbereich: Kartenfortschritt und Stapelübersicht pro Schüler in Details. Klassen-/Nutzerreset löscht auch Karteikarten-Lernstand, eigene Stapel und Karten-XP. Kontoentfernung löscht die Kartendaten mit dem übrigen Nutzer-Blob. Lehrkraft-Vorschau ohne schreibende Kartenaktionen. Eigene Karten können personenbezogene Daten enthalten; vor dem Unterricht Datenschutzinformationen ergänzen und Lernende auf Datensparsamkeit hinweisen.

### Update-Test vor dem Unterricht

Öffnen Sie die bestehende Site nach dem Redeploy. Prüfen Sie mit einem Testkonto: (1) alter Aufgabenfortschritt, (2) Kartenlabor und Bewertung, (3) Einstellungen und eigener Stapel, (4) JSON-Export/-Import und Anki-TSV, (5) erneuter Login auf einem zweiten Gerät, (6) Lehrer-Details und Reset eines Testkontos. Prüfen Sie dabei Safari/iOS, Android/Chrome und Desktop. Für die automatisierten Tests genügt `npm test`.

## 1. Netlify in Betrieb nehmen

1. ZIP entpacken. **Den Inhalt des entpackten Ordners** (insbesondere `netlify.toml`, `package.json`, `public/`, `netlify/`) in ein neues GitHub-Repository hochladen. Ein privates Repository ist möglich. Keine Zugangsdaten in GitHub eintragen.
2. In Netlify: **Add new project / Import an existing project → GitHub**. Repository auswählen. Bei einer abweichenden Ordnerstruktur muss der Base directory auf den Ordner mit `netlify.toml` zeigen. Standardmäßig liegt dieser in der Repository-Wurzel.
3. Unter **Project configuration → Environment variables** eine Variable `TEACHER_CODE` anlegen. Den Wert selbst festlegen: ein langer, zufälliger Code mit mindestens 12 Zeichen. Den Scope nach Möglichkeit auf **Functions** begrenzen. Nicht als öffentliche Frontend-Variable verwenden.
4. Optional `ALLOWED_CLASSES` anlegen, z. B. `BGY11A,BGY11B`. Dann können nur diese Klassen angelegt bzw. verwendet werden. Schreibweise der Klasse wird automatisch vereinheitlicht (Großbuchstaben, Leerzeichen am Rand entfernt). Verteilen Sie die genaue Klassenbezeichnung an Ihre Lernenden.
5. Deploy starten bzw. nach Einrichtung der Variablen neu deployen. Netlify installiert die Abhängigkeiten über npm, führt `npm run build` aus und veröffentlicht `public`. Functions liegen in `netlify/functions`. Node.js 22 ist in `netlify.toml` eingestellt. Die Build-Einstellungen werden automatisch übernommen.
6. Die veröffentlichte URL öffnen und zuerst als Testschüler registrieren, eine Aufgabe bearbeiten, in einem zweiten Browser anmelden. Anschließend den Lehrerzugang testen und das Testkonto entfernen. Danach fachlich und datenschutzrechtlich freigeben.

**Nur `TEACHER_CODE` ist für den einfachen Lehrerzugang erforderlich.** Für Schülerkonten ist keine zusätzliche AUTH-Variable erforderlich. Netlify Blobs erhält den site-eigenen Kontext automatisch in der Function. Ein Datenbank-Setup oder manuelles Anlegen von Tabellen ist nicht nötig; der Store `rechtsquest-v1` entsteht beim ersten Schreiben.

### Mehrere Klassen und Lehrkräfte (empfohlen)

Mit einem globalen `TEACHER_CODE` kann jede Person, die diesen Code kennt, sich für jede freigeschaltete Klasse anmelden. Für echte Trennung zwischen Lehrkräften verwenden Sie **stattdessen** `TEACHER_CODES` mit einem JSON-Objekt, z. B.:

```json
{"BGY11A":"HIER-EINEN-EIGENEN-LANGEN-ZUFALLSCODE-EINTRAGEN","BGY11B":"HIER-EINEN-ANDEREN-ZUFALLSCODE-EINTRAGEN"}
```

Das Beispiel enthält Platzhalter, keine einsatzfähigen Geheimnisse. Wenn `TEACHER_CODES` gesetzt ist, hat es Vorrang vor `TEACHER_CODE`. Klassenschlüssel müssen exakt der normalisierten Schreibweise entsprechen. Eine Lehrkraft meldet sich jeweils mit Klasse und Code an; ein Wechsel der Klasse erfordert Ab- und Neuanmeldung. Eine Klasse ist kein geheimes Zugangsmerkmal. `ALLOWED_CLASSES` beschränkt die Klassenwahl, verhindert aber nicht, dass Dritte bei Kenntnis einer freigegebenen Klasse ein Schülerkonto anlegen. Verteilen Sie keine Lehrercodes an Schüler.

Netlify-UI-Bezeichnungen können sich ändern. Dokumentation:
- https://docs.netlify.com/build/functions/overview/
- https://docs.netlify.com/build/data-and-storage/netlify-blobs/
- https://docs.netlify.com/build/environment-variables/overview/

## 2. Kursumfang und Aufbau

Roter Faden: die fiktive Schülerfirma **PixelWerk**, die ein Medienfestival organisiert. Fälle rund um Veranstaltungsauflagen, Ausbildung und Ferienjobs, Onlinehandel, geliehene und gestohlene Technik, Verträge und Reklamationen. Die neu geschriebenen Fälle sind absichtlich fiktiv, aber praxisnah; keine erfundenen realen Gerichtsurteile oder Nachrichten. Icons, SVG-Illustration und interaktive Schaubilder sind eigenständig gestaltet. Aus urheberrechtlichen Gründen werden keine fremden Bilder aus Unterrichtsskripten öffentlich weiterveröffentlicht.

| Themenwelt | Lernstationen | Reguläre Übungen | Bonus |
|---|---:|---:|---:|
| 1 Die Rechtsordnung | 3 | 12 | 1 |
| 2 Rechts- und Geschäftsfähigkeit | 3 | 16 | 1 |
| 3 Rechtsobjekte & Eigentum | 4 | 24 | 1 |
| 4 Willenserklärungen & Form | 3 | 16 | 1 |
| 5 Nichtigkeit & Anfechtbarkeit | 2 | 16 | 1 |
| 6 Kaufvertrag & Mängel | 5 | 24 | 2 |
| Abschlussprüfung | 1 | 20 | 0 |
| **Gesamt** | **21** | **128** | **7** |

Die 128 regulären Aufgaben verteilen sich insgesamt exakt auf AFB I: 32 (25 %), AFB II: 64 (50 %), AFB III: 32 (25 %); 7 Bonusaufgaben ausschließlich AFB II–III. In jeder der 20 Lernstationen sind alle drei Anforderungsbereiche vertreten. Die Lernansicht zeigt die AFB-Einstufung je Aufgabe, nicht die Verteilung. Kein Zeitlimit. Gesetzliche Fristen werden selbstverständlich dort genannt, wo sie zum Lernstoff gehören.

Aufgabenformate: Einzel- und Mehrfachauswahl, Richtig/Falsch, kurze Eingabe, Zuordnung per Drag-and-drop, Tap-to-match oder Auswahlmenü, Reihenfolge per Drag-and-drop oder Pfeiltasten sowie längere Freitextantworten mit Selbstkorrektur. Keine automatisierte Freitextbewertung. Musterlösungen mit Bestätigungsdialog; bei Freitext sind Antwort, Vergleich, Korrektur und Selbstmarkierung möglich. 20 Abschlussfälle und zehn rückgängig markierbare Kompetenzen (Skala 1–5). Keine mathematisch motivierten Slider, weil keine Rechenkompetenz als zentraler Lerngegenstand vorliegt. Dafür vier Entscheidungslabore, Altersvergleich und anklickbare Schaubilder.

Die Datei `public/content.mjs` enthält sämtliche Lerninhalte, Aufgaben, Musterlösungen, Glossarbegriffe, Kompetenzliste und Shopartikel. Neue Aufgaben innerhalb einer Station bitte nur am Ende ergänzen oder die bereits vergebenen IDs bewusst stabil halten, damit alte Lernstände korrekt zugeordnet bleiben.

## 3. Fortschritt, XP, Galerie und PDF

- Gastmodus: Speicherung in LocalStorage dieses Browsers. Kein automatischer Import eines Gaststands ins Konto. Bei Anmeldung wird der getrennte Cloud-Lernstand geladen. Bei Abmeldung bleibt der ursprüngliche Gaststand erhalten.
- Schüler: Klasse + individueller Nickname + Passwort (8–128 Zeichen). Nicknamen sind je Klasse eindeutig (Groß-/Kleinschreibung für Anmeldung nicht entscheidend). Keine E-Mail, kein Klarname nötig. Eingaben mit „Antwort prüfen“, „Antwort speichern“, „Entwurf speichern“ bzw. „Selbst als korrekt abhaken“ sichern. Nicht gespeicherte Entwürfe sind nur im laufenden Tab verfügbar. Cloud-Speichern benötigt Internet; bei Fehler wird dies sichtbar gemeldet, und die Eingabe kann erneut gespeichert werden.
- XP: 10/20/30 für AFB I/II/III, 40 für Bonus, bei automatisch prüfbaren Aufgaben nach erstmaligem Anzeigen der Lösung reduziert. Pro Aufgabe nur einmal XP. Freitext-XP beruhen ausdrücklich auf Selbstkontrolle. Level je 150 verdiente XP. Kaufen verbraucht Guthaben, nicht Level-Fortschritt. 15 freischaltbare Avatare, Tiere und Outfits, sichtbare ausgerüstete Kombination, Galerie, 9 Kursabzeichen plus 5 Kartenabzeichen. Keine öffentlichen Ranglisten, keine Echtgeldzahlungen, kein Zufallsspiel.
- PDF: In „Lernportfolio / PDF“ wird clientseitig eine DIN-A4-PDF mit allen gespeicherten Antworten, Aufgaben, Status und optional den bereits angesehenen Lösungen erzeugt. Die Checkliste ist ebenfalls enthalten. Alternativ ist eine browserbasierte Druckansicht verfügbar; unter iOS ggf. über Drucken/Teilen als PDF sichern. PDF-Dateien werden nicht in Netlify Blobs gespeichert. Standard-PDF-Schrift unterstützt vor allem lateinische Zeichen; für andere Schriften oder Emoji im Freitext die Druckansicht verwenden.
- Lehrkraft: Übersicht je Klasse und je Lernenden, Kapitel-Fortschritt, Antworten, Selbstbewertung, XP, Prüfung, Reset je Person oder gesamte Klasse, Passwort-Reset, Nutzerentfernung. Reset entfernt alle Antworten, Bewertungen, XP, Galerie, Abzeichen und eigene Karteikarten des betroffenen Lernstands. Konten bleiben beim Reset erhalten. Beim Löschen wird das Konto entfernt; ein neuer Schüler könnte denselben Nicknamen später erneut registrieren. Lehrer können vorläufige Passwörter setzen; Lernende können sie im Konto selbst ändern. Passwort-Reset oder -Änderung widerruft bestehende Sitzungen.

## 4. Technische Architektur und Sicherheit

- Frontend: HTML/CSS/ES-Module, responsive Layouts, keine Frameworks, externe CDN-Anfragen oder Tracker. Normaler Browser auf Windows, Android, macOS, iOS/iPadOS. Drag-and-drop hat Touch- und Tastaturalternativen. Moderne Browser erforderlich.
- Backend: `netlify/functions/api.mjs` delegiert an `netlify/lib/handler.mjs`. Nur POST mit JSON, Herkunftsprüfung, serverseitige Klassen-/Rollenprüfung, serverseitige Bewertung und XP-/Shop-Logik. Passwörter mit zufälligem Salz und scrypt gehasht, Sitzungstoken zufällig und nur gehasht in Blobs gespeichert; HttpOnly-, Secure-, SameSite-Strict-Cookie. Sitzungen haben sieben Tage Gültigkeit. Ein allgemeines JWT-/AUTH-Secret ist nicht nötig. Lehrercode bleibt serverseitig. Rate-Limits gegen einfache Brute-Force-Angriffe.
- Speicherung: pro Nutzer ein Blob, nach Klasse gruppiert (Keys sind gehasht). Strong Consistency und bedingte atomare Schreiboperationen (`onlyIfNew`/`onlyIfMatch`) schützen vor einfachen Überschreibungsrennen. Einzelereignisse werden serverseitig angewandt, nicht komplette vom Client gelieferte Zustände übernommen. Reset-Epochen verhindern, dass alte offene Tabs gelöschten Fortschritt wiederherstellen. Bei gleichzeitigen Änderungen derselben Aufgabe gilt die zuletzt erfolgreich gespeicherte Antwort. Klassenreset ist kein klassenweiter atomarer Vorgang; bei Fehlern kann er erneut ausgeführt werden.
- Der Kurs ist bewusst ein Lernkurs und keine beaufsichtigte Prüfungsplattform. Die Musterlösungen befinden sich auch im öffentlich ausgelieferten Kurscode, und Freitext wird selbst bewertet. XP und Abschlussresultate sind daher keine fälschungssicheren Noten.
- Speicher-/Funktionsquoten und eventuelle Kosten hängen vom Netlify-Tarif ab; prüfen Sie sie vor dem Einsatz. Keine Zusage zu DSGVO-Konformität: Vor dem Unterricht Einsatzfreigabe, Datenverarbeitungsvertrag, Datenregion, Löschfristen, Verantwortliche, Rechtsgrundlage und Datenschutzinformation mit der Schule klären. Keine personenbezogenen Informationen in Freitexten eintragen. Abgelaufene Sitzungstoken-Hashes und Rate-Limit-Einträge werden nicht automatisch durch eine geplante Bereinigung gelöscht; sie können nach Schulvorgabe im Blob-Dashboard entfernt werden. Die Daten bleiben über Deploys erhalten, solange dasselbe Netlify-Projekt/Store genutzt wird. Für eine verbindliche Datensicherung/Löschung ist ein schulisches Konzept erforderlich.

## 5. Fachliche Hinweise zur Freigabe durch die Lehrkraft

Die Lernziele, Begriffe, Reihenfolge und Aufgabentypen sind aus den bereitgestellten Skripten, Lösungsblättern und der Probeklassenarbeit abgeleitet. Insbesondere ihre Prüfungsschwerpunkte (Rechtsquellen; Staat als Vertragspartner; Minderjährige; Eigentumsübertragung; Formvorschriften; Nichtigkeit und Anfechtung; Kaufvertrag) sind enthalten. Folgende erkennbare Vereinfachungen der Unterrichtsunterlagen wurden präzisiert, damit die automatisch geprüften Lösungen fachlich richtig bleiben:

- Nacherfüllung: **Käufer** wählt grundsätzlich Reparatur oder Ersatzlieferung (§ 439 Abs. 1 BGB); Verkäufer kann die gewählte Variante unter Voraussetzungen verweigern. Keine starre Regel „ein Ersatzversuch / zwei Reparaturversuche“ in allen Situationen.
- Versandgefahr: § 447 BGB für den Versendungskauf; beim üblichen Verbrauchsgüterkauf Ausnahme § 475 Abs. 2 BGB. Gerichtsstand nicht pauschal immer Erfüllungsort; allgemeiner Gerichtsstand nach ZPO und besonderer Erfüllungsortsgerichtsstand.
- § 108 Abs. 2: Zweiwochenfrist erst nach Aufforderung an den gesetzlichen Vertreter. § 110: vollständige Leistung mit zulässigen Mitteln statt starrer Geldgrenze. Ein fehlender Konsens führt bei zustimmungsbedürftigen Minderjährigenverträgen zunächst zur schwebenden Unwirksamkeit, nicht automatisch zur Nichtigkeit. Einseitige Erklärungen haben Sonderregeln.
- § 120: Fehler der zur Übermittlung verwendeten Person/Einrichtung, nicht jedes Missverständnis am Telefon. Inhalts- und Erklärungsirrtum werden getrennt.
- Wohnraummietvertrag über ein Jahr ohne Schriftform: grundsätzlich unbefristet, nicht nichtig (§ 550). Eigenhändiges Testament: vollständig handschriftlich und unterschrieben (§ 2247). § 11 BBiG verlangt Abfassung des wesentlichen Vertragsinhalts in Textform, nicht zwingend Schriftform als Wirksamkeitsvoraussetzung.
- § 449 Abs. 2: Rückforderung aufgrund Eigentumsvorbehalt grundsätzlich erst nach Rücktritt. Gutgläubigkeit umfasst auch den Ausschluss grob fahrlässiger Unkenntnis. Rechtsmangel bedeutet Rechte Dritter (§ 435); fehlende Eigentümerstellung des Verkäufers allein ist nicht immer Rechtsmangel.
- Strafmündigkeit: unter 14 nicht strafmündig; Heranwachsende 18 bis einschließlich 20. Deliktfähigkeit zwischen 7 und 17 hängt auch von Einsicht und Umständen ab. Tiere sind keine Sachen, aber Sachvorschriften sind entsprechend anwendbar (§ 90a).
- Rechtsrangordnung wird didaktisch vereinfacht; EU-Anwendungsvorrang und Völkerrecht sind komplexer. Privatrecht kann zwingende Vorschriften enthalten. Anpreisungen sind normalerweise kein Angebot, entscheidend ist der erkennbare Rechtsbindungswille; eine individuelle Adressierung allein ist nicht das einzige Kriterium. Schweigen ist nicht generell Ablehnung, sondern grundsätzlich keine Willenserklärung.

Gesetzestexte (Stand der Konzeption: 2. Dezember 2026): https://www.gesetze-im-internet.de/bgb/ ; https://www.gesetze-im-internet.de/bbig_2005/__11.html ; https://www.gesetze-im-internet.de/zpo/ ; https://www.gesetze-im-internet.de/stgb/__19.html ; https://www.gesetze-im-internet.de/jgg/__1.html . KI-Hinweis wie gewünscht im Footer; die Formulierung zur erfolgten Prüfung durch die Lehrkraft gilt erst nach tatsächlicher fachlicher/redaktioneller Freigabe. Orientierung: https://www.uni-hamburg.de/lehre-navi/lehrende/orientierungsrahmen-gki.html

## 6. Tests und lokale Entwicklung

`npm test` führt die Tests für Aufgabenlösungen, AFB-Verteilung, Selbstkorrektur, XP, Shop, Checkliste und Backend mit simuliertem Blob-Speicher aus. Dieser Test benötigt keine npm-Installation. `node tests/local-server.mjs` startet optional eine lokale Vorschau auf `http://127.0.0.1:4173`, inklusive flüchtigem Test-Backend. Nur für lokale Tests, nicht für den Produktiveinsatz! Daten verschwinden beim Beenden. Der lokale Test-Lehrercode ist `local-demo-only-123` (auf Netlify ist dieser nicht gültig, solange Sie ihn dort nicht selbst eintragen). Ohne jsPDF-Installation verwendet die Vorschau die Druckansicht. Mit Internet: `npm install`, `npm run build`, danach die Vorschau starten. Für vollständige Netlify-Tests `npx netlify-cli dev` verwenden oder auf einer Testsite deployen.

**Prüfstatus dieser Lieferung:** JavaScript-Syntaxprüfung und elf automatisierte Node-Tests erfolgreich (sechs ursprüngliche Tests und fünf zusätzliche Kartentests), darunter klassenübergreifende Zugriffstrennung, Login, geräteübergreifender Abruf im simulierten Speicher, Reset, Löschung und Passwortwechsel; Kartentermine, Intervallvalidierung, XP-Schutz, Stapelverwaltung, Import, Migration alter Lernstände und Karten-API. Ein Live-Deploy auf Netlify, echte Blobs, npm-Installation und eine grafische Browserprüfung konnten in der Erstellungsumgebung nicht durchgeführt werden (Netz-/Browserbeschränkungen). Deshalb ist die Funktionsprüfung auf einer Netlify-Testsite vor der Nutzung erforderlich. Die Abhängigkeiten sind in `package.json` auf verifizierte veröffentlichte Versionen festgelegt; ein Lockfile konnte mangels npm-Zugriff nicht erzeugt werden. Der erste Netlify-Build installiert sie regulär. Danach empfiehlt sich, lokal ein Lockfile zu erzeugen und zu committen.
