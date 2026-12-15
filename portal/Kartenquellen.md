# Weltatlas · Grenzen und Gebietsstände

## Einstieg

Unter „Weltkarte“ zunächst Österreich-Ungarn im Gebietsmenü wählen, dann „Dez. 1918“. Vergleiche die Linien des neuen Ausschnitts mit „Juni 1914“. Was ist aus Böhmen geworden? Welche Gebiete erscheinen erst nach dem Ende der Doppelmonarchie separat? Über „Mit Zeitachse“ folgt die Grenzdarstellung wieder den 16 Ereignissen. Die zusätzliche Ebene für Kriegsparteien stellt ausgewählte Bezugspunkte Ende 1915 dar.

[Europa im Juni 1914](Bilder/1280-europa.jpg) · [Donauraum im Dezember 1918](Bilder/1280-nachher.jpg) · [Weltübersicht](Bilder/1280-globus.jpg) · [Mobilansicht](Bilder/390-globus.jpg)

## Datengrundlage

Guy Schvitz, Seraina Rüegger, Luc Girardin, Lars-Erik Cederman, Nils Weidmann und Kristian Skrede Gleditsch (2022). Mapping The International System, 1886–2017. The CShapes 2.0 Dataset. Journal of Conflict Resolution 66(1), 144–161. [Projekt und Lizenz](https://icr.ethz.ch/data/cshapes/) · [GeoJSON](https://icr.ethz.ch/data/cshapes/CShapes-2.0.geojson) · [Codebuch](https://icr.ethz.ch/data/cshapes/CShapes-2.0_Codebook.pdf). Abruf am 15. Dezember 2026.

Für die bearbeiteten Grenzdaten in boundaries.json und der eingebetteten Kopie gilt wie für die Vorlage [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Die Nutzung hier dient dem nichtkommerziellen Seminar. Bei Weitergabe Urheber, Quelle, Lizenz und Änderungen beibehalten. Die übrigen Medien haben eigene Nutzungsbedingungen.

Die [Umwandlung](boundaries.mjs) filtert 187 Zeitintervalle, projiziert die Polygone in Mercator-Koordinaten, rundet auf 0,01 projizierte Grad und speichert 174 verschiedene SVG-Pfade. Sie berechnet Positionen für die Beschriftung. Die deutschen Namen und einzelne Positionen sind redaktionell gewählt. Für die Wiederholung im Portalordner mit Node 24 den Befehl `node boundaries.mjs PFAD_ZUR_DATEI.geojson` ausführen. Die Prüfsumme im Skript bindet den Import an die benutzte Version.

Für jedes Gebiet gelten die getrennten Felder für Jahr, Monat und Tag einschließlich des Endtags. Die Zeitstempel im Download verschieben teils das Datum. Der Zeitraum der Anzeige reicht vom 28. Juni 1914 bis 31. Dezember 1918. 150 Einheiten sind am Anfang und 159 am Ende vorhanden. Das sind keine Staatenzahlen. Ein neues Intervall kann auch bei gleichbleibendem Umriss beginnen.

Die russische Hauptstadt folgt der [Umbenennung vom 31. August 1914](https://www.prlib.ru/history/1983280) und dem [Wechsel am 12. März 1918](https://www.prlib.ru/history/619089). Das letzte Datum weicht vom Beginn des Moskauer Datensatzes am 11. März ab. In der festen Vergleichsebene Ende 1915 erscheint Petrograd.

## Was die Karte nicht entscheiden kann

Die Einheiten umfassen abhängige Gebiete. Im verwendeten GeoJSON fehlen Angaben zur verwaltenden Macht und zur Art der Abhängigkeit. Die Farben unterscheiden Flächen. Sie sagen nichts über Legitimität, Bündnisse oder die tatsächliche Herrschaft vor Ort aus. Das betrifft insbesondere koloniale Verwaltungseinheiten. Deutsche Kolonialnamen dienen der historischen Orientierung und bleiben nach Besetzungen als Gebietsbezeichnung stehen.

Die Karte zeigt weder Fronten noch eine vollständige Rekonstruktion jeder Staatsgründung. Kiew und Tiflis bleiben 1918 in der russischen Fläche. Jerusalem bleibt im osmanischen Polygon. Pachtgebiete wie Kiautschou sind nicht separat erkennbar. Riad, Grönland und einzelne Kleinstaaten liegen außerhalb erfasster Flächen. Prag liegt zwischen dem 3. und 10. November 1918 in einer Datenlücke. Die graue Grundkarte nach Natural Earth nutzt heutige Küstenlinien. Kleine Säume können durch unterschiedliche Generalisierung entstehen.

## Prüfung

[Automatischer Kartentest](map-test.cjs) nach dem Build mit `node map-test.cjs`. Für jeden Tag auf doppelte Gebietskennungen geprüft. In Chrome bei 320, 390, 768, 1280 und 1920 Pixeln Gebietswechsel, Datum, Synchronisierung, Grenzschalter, Regionen und Seitenbreite getestet. Zusätzlich Flächenklick und Wechsel der russischen Hauptstadt bei 1280 Pixeln geprüft. Die Stichproben ersetzen keine Einzelprüfung aller Polygone. Mehrfingerbedienung auf echten Geräten steht aus.
