// Eigene schematische Kernräume, keine Frontgeometrien. Siehe Besatzung.md.
// Beide Daten gehören zum Darstellungsintervall. Einzelne Zeitfenster sind bewusst kürzer als die Besetzung.
const wwOccupations = (() => {
  const sources = {
    bel:['Chantal Kesteloot · Brussels','https://encyclopedia.1914-1918-online.net/article/brussels/'],
    general:['Christoph Roolf · Generalgouvernement Belgien','https://encyclopedia.1914-1918-online.net/article/generalgouvernement-belgien/'],
    lux:['Großherzogtum Luxemburg · Die Herrscher des Großherzogtums','https://luxembourg.public.lu/dam-assets/publications/a-propos-famille-grand-ducale/A-propos-Famille-grand-ducale-DE.pdf#page=3'],
    lil:['Ville de Lille · Histoire de Lille','https://www.lille.fr/Que-faire-a-Lille/Decouvrir-Lille/Histoire-de-Lille/De-la-Revolution-Industrielle-a-la-Seconde-Guerre-mondiale'],
    cam:['Tourisme en Cambrésis · Cambrai 1918','https://media.tourisme-cambresis.fr/92757.pdf#page=22'],
    dhm:['Deutsches Historisches Museum · Chronik 1915','https://www.dhm.de/lemo/jahreschronik/1915'],
    pol:['Stephan Lehnstaedt · Generalgouvernement Warschau','https://encyclopedia.1914-1918-online.net/article/generalgouvernement-warschau/'],
    ost:['Kai-Achim Klare · Ober Ost','https://encyclopedia.1914-1918-online.net/article/ober-ost/'],
    ua:['1914-1918-Online · Occupation during and after the War (Russian Empire)','https://encyclopedia.1914-1918-online.net/article/occupation-during-and-after-the-war-russian-empire/'],
    srb:['Stadt Belgrad · History','https://www.beograd.rs/en/discover-belgrade/a2014/History.html'],
    ah:['Wolfram Dornik · Occupation during and after the War (Austria-Hungary)','https://encyclopedia.1914-1918-online.net/article/occupation-during-and-after-the-war-austria-hungary/'],
    apia:['John Jennings · Pacific Islands','https://encyclopedia.1914-1918-online.net/article/pacific-islands/'],
    jlm:['Australian War Memorial · The Holy City','https://www.awm.gov.au/visit/exhibitions/captured/official/hurley/holy'],
    iraq:['National Army Museum · Mesopotamia campaign','https://www.nam.ac.uk/explore/mesopotamia-campaign']
  }
  const reich='Deutsches Reich', wien='Österreich-Ungarn', ende='1918-12-31'
  const brussels=[[4.19,50.9],[4.32,50.99],[4.53,50.93],[4.55,50.8],[4.34,50.73],[4.22,50.79]]
  const belgium=[[4.11,51.05],[4.52,51.17],[5.22,51.17],[5.62,50.84],[5.91,50.6],[5.83,50.28],[5.53,49.87],[5.1,50.02],[4.84,50.34],[4.28,50.28],[3.93,50.49],[3.96,50.77]]
  const warsaw=[[18.83,52.61],[19.17,52.88],[20.67,53.01],[21.52,52.92],[22.29,52.36],[22.35,52.07],[21.15,51.85],[20.14,51.52],[19.24,51.38],[18.47,51.63],[18.49,52.16]]
  const lithuania=[[22.94,55.94],[23.53,56.15],[25.46,55.84],[25.94,54.69],[24.78,54.16],[23.71,54.4],[23.1,54.89]]
  const courland=[[21.17,56.52],[21.78,57.12],[22.51,57.38],[23.48,56.99],[24.2,56.54],[23.33,56.34],[22.1,56.45]]
  const bialystok=[[22.82,53.49],[23.59,53.92],[24.36,53.74],[24.35,53.25],[23.58,52.81],[22.91,52.98]]
  const belgrade=[[20.33,44.78],[20.43,44.82],[20.47,44.828],[20.57,44.81],[20.6,44.74],[20.51,44.67],[20.35,44.7]]
  const entries=[]
  function phase(id,group,name,kind,from,to,lon,lat,side,ref,note,...rings){
    const [source,url]=sources[ref]
    const areas=rings.map(points=>[...points,points[0]])
    entries.push({id,group,name,kind,from,to,lon,lat,side,source,url,note,areas})
  }
  phase('lux-1914','lux','Luxemburg','Militärische Besetzung','1914-08-02','1918-11-10',6.13,49.61,reich,'lux',
    'Am 2. August drangen deutsche Truppen in das neutrale Großherzogtum ein. Die Regierung protestierte und blieb im Amt. Die Markierung hebt den Raum um die Hauptstadt hervor. Als zeitliche Grenze dient der Waffenstillstand vom 11. November 1918.',
    [[5.86,49.67],[5.98,49.92],[6.21,49.93],[6.39,49.72],[6.31,49.55],[6.01,49.48],[5.88,49.52]])
  phase('bruessel-einmarsch','bruessel','Brüssel · Einmarsch','Besetzung der Hauptstadt','1914-08-20','1914-08-22',4.35,50.85,reich,'bel',
    'Am 20. August marschierten deutsche Truppen in die belgische Hauptstadt ein. Das Bild konzentriert sich auf Brüssel. Die anschließende Einrichtung des Generalgouvernements veränderte die Verwaltung weit über die Stadt hinaus.',brussels)
  phase('bruessel-verwaltung','bruessel','Brüssel · Generalgouvernement','Besatzungsverwaltung','1914-08-23','1914-10-31',4.35,50.85,reich,'general',
    'Der Kaiser ordnete am 23. August die Einrichtung des Generalgouvernements Belgien an. Während sich die Front nach Westen verlagerte, blieb Brüssel dessen Verwaltungszentrum. Ab November zeigt die Karte größere Teile des besetzten Hinterlands.',brussels)
  phase('bruessel-hinterland','bruessel','Brüssel · Besetztes Hinterland','Generalgouvernement','1914-11-01','1918-11-09',4.35,50.85,reich,'general',
    'Zur Orientierung zeigt die Fläche ab November 1914 einen Ausschnitt um Brabant, Namur und Lüttich. In Teilen Flanderns galten andere militärische Zuständigkeiten. Im Juni 1917 trennten die Besatzer die Zivilverwaltung in zwei Teile mit Sitzen in Brüssel und Namur.',belgium)
  phase('bruessel-abzug','bruessel','Brüssel · Abzug','Auflösung der Besatzung','1918-11-10','1918-11-15',4.35,50.85,reich,'bel',
    'Am 10. November bildete sich in Brüssel ein deutscher Soldatenrat. Nach dem Waffenstillstand blieben noch Truppen in der Stadt. Erst am 16. November zogen die letzten deutschen Soldaten ab. Die Karte wechselt hier wieder auf die Stadt als Beobachtungsraum.',brussels)
  phase('cambrai-1914','cambrai','Cambrai','Deutsche Etappe','1914-08-26','1918-10-08',3.24,50.18,reich,'cam',
    'Die Besetzung des Cambrésis begann im August 1914. Die Karte markiert das Zentrum um Cambrai. Bei der Einnahme durch kanadische Truppen am 9. Oktober 1918 brannte die Innenstadt. Mit dem Rathaus gingen zahlreiche Archivdokumente verloren.',
    [[3.17,50.22],[3.28,50.27],[3.49,50.25],[3.54,50.12],[3.35,50.06],[3.2,50.13]])
  phase('lille-1914','lille','Lille','Deutsche Etappe','1914-10-13','1918-10-16',3.06,50.63,reich,'lil',
    'Nach dem Beschuss meldete ein Aushang des Bürgermeisters am 13. Oktober 1914 die Besetzung. Beschlagnahmen und Deportationen prägten das Leben vieler Menschen. Britische Truppen erreichten Lille am 17. Oktober 1918.',
    [[2.97,50.68],[3.08,50.74],[3.18,50.72],[3.22,50.61],[3.12,50.53],[3,50.57]])
  phase('warschau-einmarsch','warschau','Warschau · Einmarsch','Militärische Besetzung','1915-08-05','1915-08-23',21.01,52.23,reich,'dhm',
    'Am 5. August besetzte die deutsche 9. Armee Warschau. Auf die Eroberung der Stadt folgte im selben Monat die Einrichtung eines neuen Verwaltungssitzes.',
    [[20.78,52.3],[20.98,52.41],[21.26,52.34],[21.19,52.08],[20.88,52.1]])
  phase('warschau-verwaltung','warschau','Warschau · Generalgouvernement','Besatzungsverwaltung','1915-08-24','1916-11-04',21.01,52.23,reich,'pol',
    'Am 24. August wurde Warschau Sitz des deutschen Generalgouvernements. Die Schraffur verbindet ausgewählte Teile des Verwaltungsgebiets um Warschau und Łódź. Österreich-Ungarn kontrollierte den Südosten des früheren Kongresspolen.',warsaw)
  phase('warschau-koenigreich','warschau','Warschau · Königreich Polen','Besatzungsverwaltung','1916-11-05','1918-11-10',21.01,52.23,reich,'pol',
    'Die Generalgouverneure in Warschau und Lublin verkündeten am 5. November 1916 die Gründung eines polnischen Königreichs. Die Besatzer behielten weitreichende Macht. Die unveränderte Schraffur verdeutlicht diesen Fortbestand bis zum deutschen Machtverlust im November 1918.',warsaw)
  phase('lublin-verwaltung','lublin','Lublin','Militärgeneralgouvernement','1915-10-01','1918-10-31',22.57,51.25,wien,'pol',
    'Österreich-Ungarn verwaltete einen eigenen Teil des früheren russischen Polen. Am 1. Oktober 1915 erhielt das Militärgeneralgouvernement den Namen Lublin. Die Karte zeigt seinen östlichen Kern bis zum Ende des Oktobers 1918 als Vergleichszeitraum.',
    [[21.75,51.44],[22.42,51.63],[23.34,51.6],[23.56,51.09],[23.18,50.69],[22.43,50.7],[21.81,51.02]])
  phase('oberost-1915','oberost','Ober Ost · Drei Kernräume','Militärverwaltung','1915-11-01','1918-03-31',23.9,54.9,reich,'ost',
    'Ab Herbst 1915 baute die deutsche Heeresführung eine Militärverwaltung auf. Die drei Flächen veranschaulichen die später gebildeten Bezirke Kurland, Litauen und Białystok-Grodno. Der November dient als Orientierungsmonat.',lithuania,courland,bialystok)
  phase('oberost-1918','oberost','Ober Ost · Ausweitung','Militärverwaltung','1918-04-01','1918-11-10',23.9,54.9,reich,'ost',
    'Nach dem Vormarsch im Frühjahr 1918 reichte der deutsche Machtbereich bis nach Livland und Estland. Die zusätzliche Fläche zeigt den Raum um Dorpat und Reval. Das Zeitfenster endet am Vorabend des Waffenstillstands. Der Rückzug verlief regional unterschiedlich.',lithuania,courland,bialystok,
    [[24.2,59.22],[24.69,59.45],[25.75,59.31],[26.8,58.74],[26.97,57.79],[25.8,57.3],[24.79,57.23],[24.66,58.07],[24.83,58.51]])
  phase('kyjiw-1918','kyjiw','Kyjiw · Hetmanat','Militärpräsenz und Besatzung','1918-05-01','1918-11-10',30.52,50.45,reich,'ua',
    'Die ukrainische Zentralrada hatte die Mittelmächte um Hilfe gegen die Bolschewiki gebeten. Ende April kam der von Deutschland gestützte Hetman Pawlo Skoropadskyj an die Macht. Der Ausschnitt zeigt den Raum um Kyjiw während eines Teils der Besatzungszeit.',
    [[29.46,50.77],[30.13,51.07],[31.06,50.94],[31.54,50.29],[31.32,49.95],[30.3,49.63],[29.24,50.02]])
  phase('belgrad-1914','belgrad','Belgrad · Dezember 1914','Kurzzeitige Besetzung','1914-12-02','1914-12-14',20.46,44.81,wien,'srb',
    'Österreichisch-ungarische Truppen besetzten Belgrad am 2. Dezember. Nach der serbischen Gegenoffensive an der Kolubara mussten sie die Stadt am 15. Dezember wieder räumen.',belgrade)
  phase('belgrad-1915','belgrad','Belgrad · Zweiter Einmarsch','Militärische Besetzung','1915-10-09','1915-12-31',20.46,44.81,'Deutsches Reich und Österreich-Ungarn','dhm',
    'Im Oktober 1915 gelang es den Mittelmächten erneut, Belgrad einzunehmen. Die Stadt wurde zum Zentrum der österreichisch-ungarischen Besatzungsverwaltung für einen Teil Serbiens.',belgrade)
  phase('belgrad-verwaltung','belgrad','Belgrad · Militärregierung','Militärgeneralgouvernement','1916-01-01','1918-09-30',20.46,44.81,wien,'ah',
    'Von Belgrad aus kontrollierte das Militär weite Teile Westserbiens. Die Besatzer internierten zahlreiche Zivilisten und beschlagnahmten Vorräte. Bulgarien verwaltete eigene Zonen im Osten und Süden. Die Fläche zeigt einen nördlichen Ausschnitt vor dem Rückzug.',
    [[19.52,44.66],[19.92,44.65],[20.23,44.68],[20.46,44.82],[20.69,44.72],[20.88,44.07],[20.4,43.81],[19.86,43.83],[19.49,44.18]])
  phase('belgrad-abzug','belgrad','Belgrad · Oktober 1918','Rückzug der Mittelmächte','1918-10-01','1918-10-31',20.46,44.81,wien,'srb',
    'Für den letzten Monat der Besetzung richtet sich der Blick auf die Stadt. Nach dem Durchbruch an der Salonikifront erreichten serbische und verbündete Truppen am 1. November Belgrad.',belgrade)
  phase('apia-1914','apia','Apia · Deutsch-Samoa','Militärische Besetzung','1914-08-29',ende,-171.76,-13.84,'Neuseeland für das Britische Empire','apia',
    'Neuseeländische Truppen landeten am 29. August in Apia. Am folgenden Tag verkündete Robert Logan die britische Militärbesetzung. Die Funkstation war ein britisches Kriegsziel. Die Militärverwaltung bestand über 1918 hinaus.',
    [[-171.9,-13.85],[-171.76,-13.83],[-171.69,-13.87],[-171.75,-13.95],[-171.9,-13.93]])
  phase('bagdad-1917','bagdad','Bagdad','Militärische Besetzung','1917-03-11',ende,44.37,33.32,'Britisches Empire','iraq',
    'Britische und indische Verbände nahmen die osmanische Provinzhauptstadt ein. Nach den Verlusten bei Kut hatten die Briten ihre Nachschubwege und die Versorgung der Verwundeten neu organisiert. Die Schraffur markiert das Stadtumland am Tigris.',
    [[44.03,33.48],[44.33,33.63],[44.66,33.49],[44.79,33.16],[44.4,33.03],[44.1,33.19]])
  phase('jerusalem-1917','jerusalem','Jerusalem','Militärische Besetzung','1917-12-09',ende,35.22,31.78,'Britisches Empire','jlm',
    'Die britisch geführte Egyptian Expeditionary Force nahm Jerusalem am 9. Dezember ein. Im Süden Palästinas hatte sie bereits Jaffa und weite Teile Judäas unter ihre Kontrolle gebracht. Die Darstellung beschränkt sich auf das Umland Jerusalems.',
    [[35.08,31.89],[35.21,31.95],[35.36,31.86],[35.32,31.68],[35.19,31.61],[35.02,31.68]])
  return entries
})()
