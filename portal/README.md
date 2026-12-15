# Der Große Krieg – Ein digitales Quellenportal

Lokale Arbeitsfassung · 15. Dezember 2026 · [Konzept](../docs/Quellenportal.md) · [Bildprotokoll](Bildprotokoll.html)

## Einstieg

[Vorschau.html](Vorschau.html) herunterladen und im Browser öffnen. Auf GitHub wird zunächst der Quelltext angezeigt. Alle Kernfunktionen arbeiten offline. Die Nachweise zu Originalausgaben und Fachliteratur benötigen eine Internetverbindung. Keine Veröffentlichung und kein Zugriff auf den öffentlichen Webauftritt erforderlich.

**Seminarrundgang**. Die schwarz-weiß-rote Flagge über dem Buch öffnet den Eintrag zum Reich. Die Karte von Preußen zeigt die Provinzen vor 1914. Über Wilhelm II. und die Frage zum 5. Juli gelangt man zu vier Textstellen. Erst den Bericht aus Berlin lesen, dann mit Lichnowsky vergleichen. Wer hat das Gespräch selbst geführt? Zurück führt zum Quellenweg. Zum Schluss die Chronik neben das Schulbuchkapitel stellen. Derselbe Verweis kann in zwei Textsorten unterschiedlich sicher klingen.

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

## Prüfbericht

- Astro-Build mit Node 24.22.3 erfolgreich. Chrome unter Windows, 22 Ansichten jeweils bei 320, 390, 768 und 1440 CSS-Pixeln. [Browserprüfung](test.cjs) umfasst neun Stellen, drei Vergleichspaare, den Flaggenrundgang, Tastatur, Zurück, Escape, Fokus, Hell/Dunkel, reduzierte Bewegung, Druckansicht und horizontales Überlaufen. Die mobile Navigation wurde nach Sichtprüfung korrigiert und erneut getestet.
- Separater Offline-Test mit der lokalen Datei. 28 Flaggen führen zu 27 Staaten. Karte auf 1250 Pixel vergrößert, Buch geöffnet, zwei Direktlinks im Lesetext gefunden. Vergleich t93 und s169 sowie Suche nach William II mit Rückkehr zum Suchbegriff geprüft.
- 17 Atlasstationen und neun Szenen im Modul bei 320 Pixeln durchgeschaltet. Das Bildprotokoll zeigt sechs Ausschnitte des Browserlaufs. Keine Untersuchung des Lernerfolgs.

## Vor einer Freigabe

Originalstellen einschließlich der Seitenmarken, Sprecher, Fachnachweise und historischen Flaggenformen redaktionell gegenprüfen. Einige Fachportale beschränken automatisierte Zugriffe. Frontskizzen mit datierten Karten abgleichen. Eine osmanische und eine außereuropäische Eigenperspektive ergänzen. Das Korpus enthält eigene Zusammenfassungen. Eine Freigabe fremder Volltexte oder Übersetzungen wurde nicht vorausgesetzt. Für eine Veröffentlichung zusätzlich Browser außerhalb von Chrome, echte Mobilgeräte, Screenreader, Druckausgabe und Kontraste prüfen. Die Wortstatistik der alten Einzelfassung bleibt im ursprünglichen Untersuchungskontext verfügbar.
