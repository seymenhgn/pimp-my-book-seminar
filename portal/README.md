# Der Große Krieg · Interaktive Ausstellung

[Vorschau öffnen](Vorschau.html) · [Bildprotokoll](Bildprotokoll.html) · [Quellenmatrix](Quellenmatrix.md) · [Forschungscheck](Forschungscheck.md) · [Medien und Rechte](Medienbericht.md)

Die HTML-Datei herunterladen und im Browser öffnen. Die Ausstellung funktioniert lokal ohne Internet. Externe Editionen, Forschungsaufsätze und Kataloge benötigen eine Verbindung.

## Menschen im Krieg

[Zur interaktiven Galerie](Portraets.html) · [25 Personen, ihre Quellen und Vergleichsfragen](Portraets.md)

## Julikrise

[Interaktive Mindmap](Julikrise.html) · [Rundgänge, Quellen und Prüfbericht](Julikrise.md)

## Weltatlas und Hoheitszeichen

[Bündnisse](Buendnisse.html) · [Fronten](Fronten.html) · [Staaten](Staaten.html) · [Kartenquellen](Kartenquellen.md) · [Wappenverzeichnis](Wappen.md)

Die drei Direktlinks greifen auf die benachbarte Vorschau.html zu. Im ZIP zuerst den Ordner entpacken. Als Einzeldatei genügt die Vorschau.html. Zum Vergleich der Fronten unter „Fronten“ einen späteren Stand wählen und „Vergleichslinie“ aktivieren. Frühere Stände werden gestrichelt dargestellt. Die Profile sind über den Flaggenkranz, das Lexikon und die Karte erreichbar.

## Ein Rundgang in zehn Minuten

1. Über „Geschichte entdecken“ nach Sarajevo gehen. Wer bewertet in Penfields Telegramm die Antwort Serbiens?
2. Unter „Julikrise“ den 5. Juli auswählen. Eine Linie auswählen und ihre Begründung lesen. Die Kategorien in der Legende lassen sich einzeln ein- und ausblenden. Auf kleinen Bildschirmen zeigt „Übersicht“ das gesamte Netz.
3. Im dritten Kapitel den Bericht aus Berlin neben Lichnowskys Rückblick legen. Wer konnte das Gespräch selbst beobachten?
4. In Kapitel 06 Feldpost mit der historischen Auswertung eines Tagebuchs vergleichen. Welche Rolle spielen Adressaten und Zensur?
5. Im Archiv das Titelblatt des Schulbuchs ansehen. In welchen historischen Moment fällt seine Veröffentlichung?

## Gestaltungsentscheidung

Die frühere Buchansicht rückte die Edition in den Mittelpunkt. Vor der ersten Frage standen viele gleichwertige Navigationsziele. Für den Einstieg wurden drei Ansätze nach denselben Kriterien abgewogen. Die Einschätzung ist redaktionell, eine Nutzungsstudie steht aus.

| Einstieg | Atmosphäre | Orientierung | Wissenschaftlicher Nutzen | Aufwand | Zugänglichkeit |
|---|---|---|---|---|---|
| Lesetisch | Nähe zum Druck | Werk zuerst | Herkunft sofort sichtbar | gering | kleine Schrift im Scan |
| Atlas | räumlicher Überblick | viele Ebenen | Vergleiche über Zeit und Raum, Gefahr falscher Grenzgenauigkeit | hoch | benötigt Textalternative |
| Foto und Leitfrage | konkrete menschliche Situation | ein Haupteinstieg | datierte Aufnahmen mit Nachweis, mögliche Entkontextualisierung | mittel | ohne Ton nutzbar, Bewegung pausierbar |

Die Fotofassung eröffnet die Ausstellung. Das Bild ist datiert, da es aus einem anderen Kriegsjahr stammen kann als das Ereignis der Leitfrage. Zehn Kapitel, Personen, Lexikon, Flaggen, Weltkarte, Kartenfilm, Archiv und Filmkritik erschließen unterschiedliche Perspektiven. Auf dem Lesetisch stehen das Buch und seine Überlieferung im Mittelpunkt.

## Entwickeln

Im Verzeichnis portal mit Node 24 und npm ausführen.

```sh
npm ci
npm run build
npm run preview -- --host 127.0.0.1 --port 4173
```

In einem zweiten Terminal im selben Verzeichnis mit installiertem Chrome die Prüfungen starten.

```sh
npm test -- http://127.0.0.1:4173/
```

Für die Weiterentwicklung mit Live-Vorschau dient npm run dev. Die statische Ausgabe besteht aus dist/index.html. Nach einem geprüften Build als Vorschau.html kopieren. Der Einstieg verwendet Hash-Adressen, etwa #weg/juli oder #vergleich/s169/t93. Damit funktionieren direkte Links auch unter einem Unterpfad. Keine externen Skripte oder API-Schlüssel.

## Redaktion und Technik

- [Korpus](../docs/portal-korpus.json) bleibt die einzige Quelle für die ausgewählten Bücher, Fundstellen und Wege. IDs stabil halten. [Lesarten](reading.json) verwenden dieselben Schlüssel. Änderungen im Korpus auch in der Aufgabenstellung prüfen.
- [Lexikon](lexikon.json) enthält Personen, Staaten, Ereignisse und Begriffe. refs verweist auf lokale Stellen, links auf verwandte Einträge und url auf einen Fachnachweis. Ein verwandter Eintrag ist keine Aussage über persönlichen Kontakt. Länder ohne lokale Fundstelle sind eigens gekennzeichnet.
- [Anwendung](app.js), [Atlas](atlas.js), [Flaggen](flags.js) und [Gestaltung](style.css) werden beim Build über [Astro](src/pages/index.astro) eingebunden. Kuratierte Texte werden als HTML gerendert. Nur redaktionell kontrollierte Inhalte importieren. Keine Eingaben aus Fremdquellen als HTML übernehmen.
- [Prüfung](src/validate.ts) kontrolliert IDs, Fundstellen, Themen, Flaggenziele und die Prüfsummen der zugelassenen Bilder. Neue Bilder erst in [Methode](method.html) dokumentieren, dann in die Freigabeliste eintragen. Angaben zu Herkunft und Vereinfachungen der Flaggen und Karten stehen zusätzlich im jeweiligen Bereich.


## Prüfbericht vom 15. Dezember 2026

Astro 5.16.6 mit Node 24.22.3 erzeugte eine statische Einzeldatei. Datenprüfung im Build und [Browserprüfung](test.cjs) mit Chrome unter Windows bestanden. Direkter Aufruf der lokalen Vorschau mit 41 Routen bei 320, 390, 768, 1440, 1920 und 2560 CSS-Pixeln, insgesamt 246 Aufrufe. Geprüft wurden unter anderem horizontales Überlaufen, JavaScript-Fehler, Rückmeldung in allen zehn Kapiteln, Filmstart und Pause, Vergleich Singh und Turjman, Tastaturbedienung einzelner Schalter, Verlauf, reduzierte Bewegung und Direktaufruf. Die Druckprüfung kontrolliert die Sichtbarkeit des Inhalts.

Die unabhängige Sichtprüfung ergab zu kleine Knotenbeschriftungen auf schmalen Geräten. Nach der Korrektur startet das Netz dort vergrößert. Die früheren Grenzskizzen wurden durch den [datierten Weltatlas](Kartenquellen.md) ersetzt. Startseite, Weltkarte, Netz und Lesetisch wurden anschließend in der [Bildübersicht](Bilder/Rundblick.jpg) gesichtet.

## Offene Arbeiten

- Die [Lücken der Grenzdaten](Kartenquellen.md) insbesondere für Kleinstaaten, Pachtgebiete und Grenzkonflikte abgleichen. Weitere Frontabschnitte, Flaggenvarianten, Bevölkerungsbezüge und abweichende Eintrittsdaten fachlich prüfen. Die 27 Profile bilden eine Auswahl.
- Vergleichstexte sind redaktionelle Paraphrasen. Die neun Kernstellen, Übersetzungen und die übrigen Editionen einzeln gegenprüfen. Ein direkt ediertes osmanisches Selbstzeugnis sowie weitere afrikanische, russische und kindliche Perspektiven fehlen.
- Bildrechte und Herkunft einschließlich Film, Datierung und Urheberschaft nach Medienbericht einzeln abschließen. Keine Freigabe zur Veröffentlichung.
- Sämtliche externen Links und Bedienpfade, echte Mobilgeräte, Screenreader, Kontrast, Druckbild, weitere Browser, Ladezeiten und Lernerfolg sind noch nicht umfassend geprüft. Die eingebetteten Medien laden mit der HTML-Datei.
