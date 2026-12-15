# Weltatlas · Grenzen und Gebietsstände

## Einstieg

Unter „Weltkarte“ zunächst Österreich-Ungarn im Gebietsmenü wählen, dann „Dez. 1918“. Vergleiche die Linien des neuen Ausschnitts mit „Juni 1914“. Was ist aus Böhmen geworden? Welche Gebiete erscheinen erst nach dem Ende der Doppelmonarchie separat? Über „Mit Zeitachse“ folgt die Grenzdarstellung wieder den 16 Ereignissen. „Bündnisse“ zeigt die beiden europäischen Gruppierungen vor Kriegsbeginn, danach die Kriegsbeteiligung am gewählten Datum.

[Europa im Juni 1914](Bilder/1280-europa.jpg) · [Donauraum im Dezember 1918](Bilder/1280-nachher.jpg) · [Weltübersicht](Bilder/1280-globus.jpg) · [Mobilansicht](Bilder/390-globus.jpg)

## Datengrundlage

Guy Schvitz, Seraina Rüegger, Luc Girardin, Lars-Erik Cederman, Nils Weidmann und Kristian Skrede Gleditsch (2022). Mapping The International System, 1886–2017. The CShapes 2.0 Dataset. Journal of Conflict Resolution 66(1), 144–161. [Projekt und Lizenz](https://icr.ethz.ch/data/cshapes/) · [GeoJSON](https://icr.ethz.ch/data/cshapes/CShapes-2.0.geojson) · [Codebuch](https://icr.ethz.ch/data/cshapes/CShapes-2.0_Codebook.pdf). Abruf am 15. Dezember 2026.

Für die bearbeiteten Grenzdaten in boundaries.json und der eingebetteten Kopie gilt wie für die Vorlage [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Die Nutzung hier dient dem nichtkommerziellen Seminar. Bei Weitergabe Urheber, Quelle, Lizenz und Änderungen beibehalten. Die übrigen Medien haben eigene Nutzungsbedingungen.

Die [Umwandlung](boundaries.mjs) filtert 187 Zeitintervalle, projiziert die Polygone in Mercator-Koordinaten, rundet auf 0,01 projizierte Grad und speichert 174 verschiedene SVG-Pfade. Sie berechnet Positionen für die Beschriftung. Die deutschen Namen und einzelne Positionen sind redaktionell gewählt. Für die Wiederholung im Portalordner mit Node 24 den Befehl `node boundaries.mjs PFAD_ZUR_DATEI.geojson` ausführen. Die Prüfsumme im Skript bindet den Import an die benutzte Version.

Für jedes Gebiet gelten die getrennten Felder für Jahr, Monat und Tag einschließlich des Endtags. Die Zeitstempel im Download verschieben teils das Datum. Der Zeitraum der Anzeige reicht vom 28. Juni 1914 bis 31. Dezember 1918. 150 Einheiten sind am Anfang und 159 am Ende vorhanden. Das sind keine Staatenzahlen. Ein neues Intervall kann auch bei gleichbleibendem Umriss beginnen.

Die russische Hauptstadt folgt der [Umbenennung vom 31. August 1914](https://www.prlib.ru/history/1983280) und dem [Wechsel am 12. März 1918](https://www.prlib.ru/history/619089). Das letzte Datum weicht vom Beginn des Moskauer Datensatzes am 11. März ab.

## Was die Karte nicht entscheiden kann

Die Einheiten umfassen abhängige Gebiete. Im verwendeten GeoJSON fehlen Angaben zur verwaltenden Macht und zur Art der Abhängigkeit. Die Farben unterscheiden Flächen. Sie sagen nichts über Legitimität, Bündnisse oder die tatsächliche Herrschaft vor Ort aus. Das betrifft insbesondere koloniale Verwaltungseinheiten. Deutsche Kolonialnamen dienen der historischen Orientierung und bleiben nach Besetzungen als Gebietsbezeichnung stehen.

Die Karte zeigt weder Fronten noch eine vollständige Rekonstruktion jeder Staatsgründung. Kiew und Tiflis bleiben 1918 in der russischen Fläche. Jerusalem bleibt im osmanischen Polygon. Pachtgebiete wie Kiautschou sind nicht separat erkennbar. Riad, Grönland und einzelne Kleinstaaten liegen außerhalb erfasster Flächen. Prag liegt zwischen dem 3. und 10. November 1918 in einer Datenlücke. Die graue Grundkarte nach Natural Earth nutzt heutige Küstenlinien. Kleine Säume können durch unterschiedliche Generalisierung entstehen.

## Prüfung

[Automatischer Kartentest](map-test.cjs) nach dem Build mit `node map-test.cjs`. Für jeden Tag auf doppelte Gebietskennungen geprüft. In Chrome bei 320, 390, 768, 1280 und 1920 Pixeln Gebietswechsel, Datum, Synchronisierung, Grenzschalter, Regionen und Seitenbreite getestet. Zusätzlich Flächenklick und Wechsel der russischen Hauptstadt bei 1280 Pixeln geprüft. Die Stichproben ersetzen keine Einzelprüfung aller Polygone. Mehrfingerbedienung auf echten Geräten steht aus.

## Bündnisse, Eintritte und Austritte

Die [27 Zeitreihen](participation.json) sind redaktionelle Stichtage für den Vergleich. Vor dem 28. Juli 1914 zeigt die Karte Dreibund und Triple Entente in Europa. Die Absprachen hatten unterschiedliche Reichweiten. Insbesondere Italien und Großbritannien konnten über ihre Beteiligung entscheiden. Ab dem 28. Juli zeigt die Ebene die jeweilige Kriegsseite. Sie erfasst weder sämtliche bilateralen Verträge noch jeden Krieg zwischen zwei Staaten. Die USA gehören zu den assoziierten Mächten. Die Farbgebung wird nur den zugeordneten CShapes-Einheiten gegeben und nicht auf alle abhängigen Gebiete übertragen. Fehlende Einfärbung ist kein Beweis für Neutralität.

- [Bündnissystem vor 1914](https://encyclopedia.1914-1918-online.net/article/alliance-system-1914/) und [Londoner Vertrag 1915](https://encyclopedia.1914-1918-online.net/article/london-treaty-of-1915/) erklären den Seitenwechsel Italiens. Das Datum der Kriegserklärung an Österreich-Ungarn unterscheidet sich vom späteren Krieg mit Deutschland.
- [US-Edition der Friedensverträge](https://history.state.gov/historicaldocuments/frus1919Parisv13/ch19subch5) nennt den Beginn des Kriegszustands mit Deutschland. Für die lateinamerikanischen Staaten folgt die Karte stattdessen der Tabelle in [Latin America](https://encyclopedia.1914-1918-online.net/article/latin-america/). Abweichungen bestehen beispielsweise bei Guatemala, Honduras, Panama und Nicaragua. Für Griechenland dient die [US-Meldung vom 30. Juni 1917](https://history.state.gov/historicaldocuments/frus1917Supp02v01/d159) zur Einordnung der gespaltenen Regierung, die Vertragstabelle nennt den 27. Juni.
- Die Zuordnung von [Montenegro](https://nzhistory.govt.nz/war/kingdom-montenegro-facts) beginnt in Anlehnung an NZHistory am 2. August 1914 und endet mit der Kapitulation am 25. Januar 1916. Die Regierung bestand im Exil fort. [Portugal](https://encyclopedia.1914-1918-online.net/article/portugal/) ist ab der deutschen Kriegserklärung eingetragen. Die vorherigen Kämpfe in Afrika zeigen die Grenzen dieses Kriteriums.
- [Krieg auf dem Balkan](https://encyclopedia.1914-1918-online.net/article/war-in-the-balkans-1-1/) und [Osmanisches Reich](https://encyclopedia.1914-1918-online.net/article/ottoman-empiremiddle-east/) geben den Kontext der Austritte. Die Karte nutzt Unterzeichnungen von Friedensverträgen und Waffenstillständen als Zäsuren. Sie unterscheidet keine Uhrzeiten. Für Rumänien ist der Wiedereintritt am 10. November 1918 berücksichtigt. Die gemeinsame Endmarke 11. November ist eine Darstellungsentscheidung und kein weltweiter Friedensschluss.

## Fronten

Die [14 datierten Skizzen](fronts.json) verwenden je eine verlinkte Kartenvorlage mit Titel und Erläuterung. Eigene schematische Linien nach [West Point](https://dhc.westpoint.edu/atlases/) und [NZHistory](https://nzhistory.govt.nz/media/photo/palestine-campaign-1917-18-map). Keine Reproduktion der Kartentafeln. Die Darstellungen erfassen ausgewählte Abschnitte. Ortsmarkierungen sind gerundete Orientierungspunkte. Die Übersicht für 1915 und die Salonikikarte für 1916 haben redaktionelle Bezugsdaten. Bei unterschiedlichen Ausschnitten bedeutet ein kürzeres Linienende keine Auflösung der Front. Es gibt keine Interpolation zwischen Ständen.

[Die Bündniskarte](Bilder/1280-bund.jpg) · [Ein Vergleich an der Italienfront](Bilder/1280-front.jpg) · [Mobile Ansicht](Bilder/390-front.jpg)

Der [Ebenentest](layer-test.cjs) prüft in Chrome bei fünf Breiten unter anderem Italiens Neutralität und Eintritt, Russland und Rumänien 1918, die 14 Kartenstände und die Vergleichslinie. Bei 320 und 1280 Pixeln werden alle 27 Profile geöffnet und ihre Bilder dekodiert. Bei den übrigen Breiten werden Stichproben geöffnet. Technische Tests ersetzen keine vollständige historische Prüfung.
