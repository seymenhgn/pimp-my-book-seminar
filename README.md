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

## Entwicklung und Veröffentlichung

Die statische Seite benötigt keinen Build. Öffne index.html oder starte aus diesem Ordner einen lokalen Webserver. Der Renderer verwendet bei HTTP einen Worker und bei lokalem Dateizugriff eine Alternative im Hauptfenster. Quellenlinks benötigen Internetzugang.

Das Repository enthält den Quellstand unter atlas/ auf main. Der Zweig gh-pages veröffentlicht ausschließlich den Inhalt dieses Ordners über GitHub Pages. Nach einem Commit kann die Veröffentlichung vom Repository-Stamm aktualisiert werden.

```sh
git push origin main
git subtree push --prefix=atlas origin gh-pages
```

Der ursprüngliche Schulbuchvergleich liegt separat unter [Wer wollte diesen Krieg?](https://seymenhgn.github.io/wer-wollte-diesen-krieg/).
