# Gelände der Detailkarten

[Mapzen Terrain Tiles im AWS Open Data Registry](https://registry.opendata.aws/terrain-tiles/) · [Datenherkunft und Lizenzhinweise](https://github.com/tilezen/joerd/blob/master/docs/attribution.md) · [Kartenausschnitte](reliefs.js)

Die sieben Ausschnitte decken Verdun, Somme und Cambrai, die belgische Maas, den Isonzo, Ostpreußen, Gallipoli und den Raum Megiddo ab. Die modernen Höhenmodelle verdeutlichen Höhenzüge, Täler und Engstellen. Kriegsbedingte Geländeveränderungen, frühere Uferlinien, historische Vegetation und Befestigungen lassen sich daraus allein nicht rekonstruieren.

## Herkunft

Mapzen Terrain Tiles, abgerufen am 17. Dezember 2026 aus dem öffentlichen AWS-Datensatz elevation-tiles-prod. Die Kacheln können mehrere Datengrundlagen kombinieren.

- Europäische Geländedaten unter Verwendung von Copernicus-Daten und -Informationen, finanziert von der Europäischen Union (EU-DEM).
- Geländedaten Österreich © offene Daten Österreichs, Digitales Geländemodell Österreich.
- Globale Daten GMTED2010 und SRTM mit freundlicher Genehmigung des U.S. Geological Survey. SRTM ist eine Mission von NASA und NGA.
- Globale Daten ETOPO1 der U.S. National Oceanic and Atmospheric Administration.

## Berechnung

Das Skript [tools/relief.cjs](https://github.com/seymenhgn/pimp-my-book-seminar/blob/main/tools/relief.cjs) liest pro Ausschnitt sechs mal sechs Terrarium-Kacheln in Web Mercator auf Zoomstufe 9 oder 10. Es berechnet eine Schummerung aus den Höhendifferenzen benachbarter Rasterzellen und betont Höhenstufen von 32 Metern. Die Darstellung ist für die Orientierung ausgelegt. Für genaue Höhenmessungen eignen sich die zugrunde liegenden Daten.

Die abgeleiteten WebP-Dateien liegen im Ordner media. Der Browser lädt sie beim Vergrößern vom selben Server wie die Karte. Nur zur erneuten Berechnung werden Node.js ab Version 20, sharp und eine Internetverbindung benötigt. Dazu aus dem Verzeichnis atlas den Befehl `node ../tools/relief.cjs` ausführen.
