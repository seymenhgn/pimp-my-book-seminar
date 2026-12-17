# Der Erste Weltkrieg · 1914–1918

[Zur öffentlichen Karte](https://seymenhgn.github.io/pimp-my-book-seminar/) · [Legende](https://seymenhgn.github.io/pimp-my-book-seminar/#legende) · [Quellenwerkstatt](https://seymenhgn.github.io/pimp-my-book-seminar/#vergleich/s70/s181)

## Karten lesen

Über „Kartenausschnitt“ gelangst du zu den Ardennen, nach Arabien, Ostasien, Korea oder Afrika. Wähle eine Marke, um den historischen Kommentar und den Nachweis zu lesen. Die Jahre am unteren Rand wechseln zu einem ausgewählten Ereignis des Jahres. Für ein genaues Datum öffne die Uhr oben rechts. Über die Weltkugel stehen alle Gebiete und Schauplätze auch als Liste zur Verfügung.

Vergleiche [Ostasien 1914](https://seymenhgn.github.io/pimp-my-book-seminar/#region/ostasien/1914) mit [Ostasien 1918](https://seymenhgn.github.io/pimp-my-book-seminar/#region/ostasien/1918). Wie unterscheidet sich die Aussage der Grundfarbe von den Befunden in den einzelnen Provinzen? Die Beschriftungen sind eine Auswahl und werden mit zunehmender Vergrößerung dichter.

- [Kartengrundlage, Koalitionen und Frontverläufe](Kartenquellen.md)
- [Regionale Herrschaft in Asien](Asia.md)
- [Koloniale Abhängigkeiten](Dominionen.md)
- [Militärgeografie](Terrain.md)

Die KI-gestützte Seminararbeit bietet eine kommentierte Auswahl. Prüfe Zitate und historische Schlussfolgerungen an den verlinkten Editionen. Die Nachweise für Bilder und weitere Medien stehen in der Ausstellung unter „Projekt“.

## [Themenatlas](https://seymenhgn.github.io/pimp-my-book-seminar/#thema)

Über den Themenatlas lassen sich sechs Kartenebenen zu einem Stichtag kombinieren. Die Auswahl umfasst 116 Einträge, darunter mehrere Phasen am selben Ort.

| Karte | Einträge | Quellen und Methode |
| --- | ---: | --- |
| [Infrastruktur](https://seymenhgn.github.io/pimp-my-book-seminar/#thema/logistik) | 22 | [Logistik.md](Logistik.md) |
| [Armeen und Heeresgruppen](https://seymenhgn.github.io/pimp-my-book-seminar/#thema/verbaende) | 25 | [Verbaende.md](Verbaende.md) |
| [Besatzungsgebiete](https://seymenhgn.github.io/pimp-my-book-seminar/#thema/besatzung) | 21 | [Besatzung.md](Besatzung.md) |
| [Seekrieg](https://seymenhgn.github.io/pimp-my-book-seminar/#thema/see) | 12 | [Seekrieg.md](Seekrieg.md) |
| [Regionale Herrschaft](https://seymenhgn.github.io/pimp-my-book-seminar/#thema/herrschaft) | 29 | [Herrschaft.md](Herrschaft.md) |
| [Schlachtenatlas](https://seymenhgn.github.io/pimp-my-book-seminar/#thema/schlachten) | 7 | [Schlachten.md](Schlachten.md) |

**Zwei Einstiege** · [Verdun mit Nachschubwegen und Armeen](https://seymenhgn.github.io/pimp-my-book-seminar/#thema/schlachten/verdun/1916-02-26/logistik+verbaende) · [Besatzungsphasen in Brüssel](https://seymenhgn.github.io/pimp-my-book-seminar/#thema/besatzung/bruessel-hinterland)

Wähle ein Beispiel und ändere den Stichtag oder öffne eine datierte Station. Unter „Ebenen kombinieren“ kannst du die gleichzeitig belegten Beispiele anderer Themen einblenden. Der Link in der Adressleiste speichert Eintrag, Datum und Ebenen. Gold markiert die Auswahl, Hellblau weitere Beispiele desselben Themas und Violett die zugeschalteten Ebenen. [Hinweise zum Relief](Relief.md)

## Entwicklung und Veröffentlichung

Die statische Seite benötigt keinen Build. Öffne index.html oder starte aus diesem Ordner einen lokalen Webserver. Der Renderer verwendet bei HTTP einen Worker und bei lokalem Dateizugriff eine Alternative im Hauptfenster. Quellenlinks benötigen Internetzugang.

Das Repository enthält den Quellstand unter atlas/ auf main. Der Zweig gh-pages veröffentlicht ausschließlich den Inhalt dieses Ordners über GitHub Pages. Nach einem Commit kann die Veröffentlichung vom Repository-Stamm aktualisiert werden.

```sh
git push origin main
git subtree push --prefix=atlas origin gh-pages
```

Die Prüfung der Zeitfenster und Kartendaten läuft vom Repository-Stamm mit `node tests/themen.cjs --data`. Für die Browserprüfung mit installiertem Playwright und Chrome nutze `node tests/themen.cjs` lokal oder `node tests/themen.cjs https://seymenhgn.github.io/pimp-my-book-seminar/` für die Veröffentlichung.

Der ursprüngliche Schulbuchvergleich liegt separat unter [Wer wollte diesen Krieg?](https://seymenhgn.github.io/wer-wollte-diesen-krieg/).
