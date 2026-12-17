// Datierte Ausschnitte. Koordinaten und Richtungen sind schematisch. Vgl. Verbaende.md.
const wwForces = (() => {
  const enc = 'https://encyclopedia.1914-1918-online.net/'
  const pdf = enc + 'wp-content/uploads/2023/01/ams/'
  const sources = {
    east: ['1914-1918-online · Eastern Front',pdf+'959258/pdf/1914-1918-Online-eastern_front-2014-10-08.pdf#page=3'],
    retreat: ['National Army Museum · Mons to Christmas','https://www.nam.ac.uk/explore/1914-mons-christmas'],
    kluck: ['Markus Pöhlmann · Kuhl, Hermann Joseph von',enc+'article/kuhl-hermann-joseph-von/?format=pdf#page=1'],
    samoa: ['NZ History · Einnahme Deutsch-Samoas','https://nzhistory.govt.nz/page/capture-german-samoa'],
    tanga: ['National Army Museum · Ostafrika','https://www.nam.ac.uk/explore/east-africa-campaign'],
    gor: ['Richard Lein · Offensive von Gorlice und Tarnów',pdf+'958681/pdf/1914-1918-Online-offensive_gorlice-tarnow-2018-11-15.pdf#page=2'],
    serbia: ['1914-1918-online · Serbien',enc+'article/serbia/?format=pdf#page=10'],
    verdun: ['1914-1918-online · Philippe Pétain',enc+'pdf/1914-1918-Online-petain_philippe-2019-10-02.pdf#page=2'],
    russia: ['1914-1918-online · Russisches Reich',pdf+'959446/pdf/1914-1918-Online-russian_empire-2014-11-30.pdf#page=4'],
    somme: ['William Philpott · Schlachten an der Somme',pdf+'958994/pdf/1914-1918-Online-somme_battles_of-2014-11-01.pdf#page=2'],
    meso: ['National Army Museum · Indische Truppen in Bagdad, 11. März 1917','https://collection.nam.ac.uk/detail.php?acc=1965-10-221-85'],
    italy: ['1914-1918-online · Italienfront',enc+'article/italian-front/?format=pdf#page=13'],
    palestine: ['NZ History · Palästinafeldzug','https://nzhistory.govt.nz/war/palestine-campaign/overview'],
    yildirim: ['Odile Moreau · Heeresgruppe Yıldırım',enc+'article/yildirim-army-group/?format=pdf#page=2'],
    michael: ['Oberste Heeresleitung · Befehl Nr. 7070, 10. März 1918, US-Edition','https://history.army.mil/Portals/143/Images/Publications/Publication%20By%20Title%20Images/U%20Pdf/us-army-ww-1917-1919-11.pdf#page=278'],
    us: ['U.S. Army Center of Military History · American Military History II','https://history.army.mil/portals/143/Images/Publications/catalog/30-22.pdf#page=64']
  }
  const records = [
    {
      id:'ru-1-gumbinnen',name:'Russische 1. Armee',kind:'Armee',side:'Russisches Reich',commander:'Paul von Rennenkampf',
      from:'1914-08-17',to:'1914-08-20',lon:22.57,lat:54.63,ref:'east',
      note:'Nördlich der Masurischen Seen stießen Teile der 1. Armee bei Stallupönen und anschließend bei Gumbinnen auf deutsche Truppen. Die vorgesehenen Angriffsachsen der beiden russischen Armeen lagen so weit auseinander, dass sie einander schwer unterstützen konnten.',
      stages:[['1914-08-17',22.57,54.63,'Stallupönen'],['1914-08-20',22.2,54.59,'Gumbinnen']],
      lines:[[[22.57,54.63],[22.2,54.59]]]
    },
    {
      id:'de-8-gumbinnen',name:'Deutsche 8. Armee · Gumbinnen',kind:'Armee',side:'Deutsches Reich',commander:'Maximilian von Prittwitz und Gaffron',
      from:'1914-08-17',to:'1914-08-20',lon:22.2,lat:54.59,ref:'east',
      note:'Bei Stallupönen kämpfte zunächst das I. Armeekorps. Nach der Schlacht bei Gumbinnen erwog Prittwitz den Rückzug an die Weichsel. Wenige Tage später wechselte der Oberbefehl. Die Karte trennt beide Phasen derselben Armee.'
    },
    {
      id:'gb-bef-mons',name:'Britisches Expeditionskorps',kind:'Expeditionskorps',side:'Großbritannien',commander:'John French',
      from:'1914-08-23',to:'1914-09-01',lon:3.95,lat:50.45,ref:'retreat',
      note:'Nach der Schlacht von Mons musste das Expeditionskorps seine offene Flanke sichern und wich nach Süden aus. Le Cateau und Néry zeigen Gefechte unterschiedlicher Teile des Verbandes. Der Rückzug verlief auf mehreren Straßen.',
      lines:[[[3.95,50.45],[3.54,50.1],[3,49.57],[2.78,49.28]]],
      stages:[['1914-08-23',3.95,50.45,'Mons'],['1914-08-26',3.54,50.1,'Le Cateau'],['1914-09-01',2.78,49.28,'Néry']]
    },
    {
      id:'de-1-marne',name:'Deutsche 1. Armee',kind:'Armee',side:'Deutsches Reich',commander:'Alexander von Kluck',
      from:'1914-08-23',to:'1914-09-09',lon:3.96,lat:50.48,ref:'kluck',
      note:'Am rechten Flügel des deutschen Vormarsches kämpfte die Armee bei Mons und erreichte Anfang September die Marne östlich von Paris. Ein französischer Flankenangriff und der abreißende Anschluss an die Nachbararmee verschärften die Lage. Klucks Stabschef Kuhl verteidigte später seine Entscheidungen.',
      lines:[[[3.96,50.48],[3.54,50.1],[3.01,49.48],[2.95,48.96]]]
    },
    {
      id:'at-1-krasnik',name:'K.u.k. 1. Armee',kind:'Armee',side:'Österreich-Ungarn',commander:'Viktor Dankl',
      from:'1914-08-23',to:'1914-08-25',lon:22.22,lat:50.92,ref:'east',
      note:'Beim Vorstoß nach Norden traf die Armee bei Kraśnik auf die russische 4. Armee. Der örtliche Erfolg verdeckte die bedrohte Lage weiter östlich. Vergleiche die russischen Vorstöße in Richtung Lemberg.'
    },
    {
      id:'ru-2-tannenberg',name:'Russische 2. Armee',kind:'Armee',side:'Russisches Reich',commander:'Alexander Samsonow',
      from:'1914-08-23',to:'1914-08-30',lon:20.43,lat:53.36,ref:'east',
      note:'Südlich der Masurischen Seen rückte die 2. Armee nach Ostpreußen vor. Die langen Märsche und die Trennung von Rennenkampfs Armee erschwerten ihre Versorgung und Führung. Die angedeutete Fläche umfasst den Raum der Einschließung südlich von Allenstein.',
      areas:[[[20.05,53.42],[20.26,53.58],[20.7,53.57],[20.91,53.41],[20.66,53.27],[20.3,53.27],[20.05,53.42]]]
    },
    {
      id:'de-8-tannenberg',name:'Deutsche 8. Armee · Tannenberg',kind:'Armee',side:'Deutsches Reich',commander:'Paul von Hindenburg',
      from:'1914-08-26',to:'1914-08-30',lon:20.13,lat:53.49,ref:'east',
      note:'Hindenburg und sein Stabschef Erich Ludendorff übernahmen einen im Stab bereits vorbereiteten Plan. Die 8. Armee konzentrierte ihre Kräfte gegen Samsonow. Die gegenläufigen Pfeile fassen die Angriffe auf die russischen Flanken zusammen.',
      lines:[[[19.88,53.32],[20.18,53.27],[20.43,53.36]],[[21.14,53.72],[20.99,53.51],[20.76,53.39]]]
    },
    {
      id:'nz-apia',name:'Samoa Advance Party',kind:'Expeditionsverband',side:'Neuseeland im Britischen Empire',commander:'Robert Logan',
      from:'1914-08-29',to:'1914-08-30',lon:-171.75,lat:-13.83,ref:'samoa',
      note:'Der neuseeländische Verband landete am 29. August in Apia. Am nächsten Tag verkündete Logan die britische Militärbesetzung unter neuseeländischer Verwaltung. Die kampflose Landung lässt keine Aussage darüber zu, wie die Bevölkerung die neue Herrschaft bewertete.'
    },
    {
      id:'gb-tanga',name:'Britisch-indischer Landungsverband',kind:'Expeditionsverband',side:'Britisches Empire',commander:'Arthur Aitken',
      from:'1914-11-03',to:'1914-11-05',lon:39.12,lat:-5.07,ref:'tanga',
      note:'Der Landungsversuch bei Tanga scheiterte am Widerstand der deutschen Kolonialtruppe. Aitkens Soldaten kehrten am 5. November auf ihre Schiffe zurück. Die britische Museumserzählung und der dort zitierte Offiziersbrief setzen unterschiedliche Akzente bei der Frage, wer für die Niederlage verantwortlich war.'
    },
    {
      id:'de-11-gorlice',name:'Deutsche 11. Armee',kind:'Armee',side:'Deutsches Reich mit k.u.k. Verbänden',commander:'August von Mackensen',
      from:'1915-05-02',to:'1915-05-15',lon:21.16,lat:49.66,ref:'gor',
      note:'Im Raum Gorlice griff Mackensens 11. Armee gemeinsam mit der k.u.k. 4. Armee an. Bahnlinien im Hinterland ermöglichten den Aufmarsch. Die russische Führung zog Kräfte in Richtung San zurück. Die Linie zeigt die Richtung des Durchbruchs im südlichen Frontabschnitt.',
      lines:[[[21.13,49.67],[21.47,49.75],[21.76,49.75]]]
    },
    {
      id:'ru-3-tarnow',name:'Russische 3. Armee',kind:'Armee',side:'Russisches Reich',commander:'Radko Dimitriew',
      from:'1915-05-02',to:'1915-05-09',lon:21.03,lat:50.01,ref:'gor',
      note:'Auf den Höhen bei Tarnów lag die russische 3. Armee. Die Führung hatte einen Teil ihrer Reserven für die Karpaten vorgesehen. Nach dem Durchbruch gerieten eintreffende Verstärkungen einzeln ins Gefecht. Die Markierung bezeichnet den Ausgangsraum.'
    },
    {
      id:'hg-mackensen-serbien',name:'Heeresgruppe Mackensen',kind:'Heeresgruppe',side:'Mittelmächte',commander:'August von Mackensen',
      from:'1915-10-06',to:'1915-10-20',lon:20.45,lat:44.81,ref:'serbia',
      note:'Der Angriff auf Serbien begann mit Artilleriefeuer und Flussübergängen. Belgrad und das Moravatal bildeten die operativen Ziele. Die beiden Pfeile zeigen die nördlichen Stoßrichtungen der österreichisch-ungarischen und deutschen Verbände in den ersten zwei Wochen.',
      lines:[[[20.39,44.88],[20.45,44.81],[20.52,44.69]],[[21.02,44.77],[21.02,44.65],[21.07,44.57]]]
    },
    {
      id:'fr-2-verdun',name:'Französische 2. Armee',kind:'Armee',side:'Frankreich',commander:'Philippe Pétain',
      from:'1916-02-26',to:'1916-04-30',lon:5.38,lat:49.16,ref:'verdun',
      note:'Pétain übernahm nach dem deutschen Angriff die Verteidigung von Verdun. Die Armee organisierte die Zufuhr von Munition und Verstärkungen und setzte Artillerie und Flugzeuge ein. Die Fläche markiert den Festungsraum als Bezugspunkt dieser Verteidigung.',
      areas:[[[5.21,49.14],[5.29,49.24],[5.44,49.25],[5.54,49.2],[5.51,49.1],[5.36,49.08],[5.21,49.14]]]
    },
    {
      id:'ru-suedwestfront',name:'Russische Südwestfront',kind:'Armeegruppe',side:'Russisches Reich',commander:'Alexei Brussilow',
      from:'1916-06-04',to:'1916-06-30',lon:25.33,lat:50.75,ref:'russia',
      note:'Die russische „Front“ bezeichnete hier einen Zusammenschluss mehrerer Armeen. Brussilow ließ gleichzeitig an vielen Stellen angreifen, um gegnerische Reserven zu binden. Die Pfeile markieren zwei weit auseinanderliegende Abschnitte im Raum Luzk und in der Bukowina.',
      lines:[[[25.88,50.78],[25.33,50.75]],[[26.42,48.44],[25.94,48.29]]]
    },
    {
      id:'gb-4-somme',name:'Britische 4. Armee',kind:'Armee',side:'Großbritannien',commander:'Henry Rawlinson',
      from:'1916-07-01',to:'1916-07-14',lon:2.66,lat:50,ref:'somme',
      note:'Rawlinsons Verbände griffen nördlich der Somme an. Das vorbereitende Feuer hatte viele deutsche Stellungen intakt gelassen. Am 14. Juli gelangen im Bereich des Höhenzugs von Thiepval begrenzte Fortschritte. Der Pfeil bezeichnet die allgemeine Angriffsrichtung.',
      lines:[[[2.65,50],[2.72,50.02],[2.78,50.04]]]
    },
    {
      id:'fr-6-somme',name:'Französische 6. Armee',kind:'Armee',side:'Frankreich',commander:'Émile Fayolle',
      from:'1916-07-01',to:'1916-07-14',lon:2.8,lat:49.9,ref:'somme',
      note:'Fayolles Verbände kämpften beiderseits der Somme. Südlich des Flusses besetzten sie die Höhe von Flaucourt und konnten deutsche Positionen am Nordufer unter Feuer nehmen. Die Karte zeigt diesen Teil des französischen Angriffs.',
      lines:[[[2.8,49.9],[2.88,49.92],[2.93,49.92]]]
    },
    {
      id:'gb-mesopotamien',name:'Britisch-indische Streitkräfte am Tigris',kind:'Expeditionsverband',side:'Britisches Empire',commander:'Frederick Stanley Maude',
      from:'1917-02-17',to:'1917-03-11',lon:45.82,lat:32.51,ref:'meso',
      note:'Maudes Offensive führte von Kut am Tigris über den Raum der Diyala nach Bagdad. Den Einmarsch dokumentiert eine Aufnahme indischer Soldaten. Den Verlauf des Feldzugs erläutert der spätere Museumskatalog.',
      lines:[[[45.82,32.51],[45.2,32.76],[44.53,33.23],[44.37,33.32]]],
      stages:[['1917-02-17',45.82,32.51,'Angriff bei Kut'],['1917-03-04',44.53,33.23,'Diyala südlich von Bagdad'],['1917-03-11',44.37,33.32,'Bagdad']]
    },
    {
      id:'de-at-14-isonzo',name:'14. Armee am Isonzo',kind:'Armee',side:'Deutsches Reich und Österreich-Ungarn',commander:'Otto von Below',
      from:'1917-10-24',to:'1917-10-27',lon:13.74,lat:46.18,ref:'italy',
      note:'Unter Belows Oberbefehl durchbrachen deutsche und österreichisch-ungarische Verbände die italienischen Stellungen bei Tolmein und Flitsch. Die Pfeile skizzieren die Annäherung an Karfreit aus zwei Richtungen.',
      lines:[[[13.74,46.18],[13.67,46.22],[13.58,46.25]],[[13.55,46.34],[13.5,46.29],[13.58,46.25]]]
    },
    {
      id:'it-2-isonzo',name:'Italienische 2. Armee',kind:'Armee',side:'Italien',commander:'Luigi Capello',
      from:'1917-10-24',to:'1917-10-25',lon:13.58,lat:46.25,ref:'italy',
      note:'Die 2. Armee hielt den angegriffenen Abschnitt am oberen Isonzo. Nach dem Zusammenbruch ihres linken Flügels mussten auch Verbände weiter südlich weichen. Das italienische Oberkommando gab im Nachhinein einzelnen Truppenteilen die Schuld. Der Quellenvergleich fragt nach der Rolle der Führung.'
    },
    {
      id:'hg-yildirim-1917',name:'Heeresgruppe Yıldırım · Gaza',kind:'Heeresgruppe',side:'Osmanisches Reich und Deutsches Reich',commander:'Erich von Falkenhayn',
      from:'1917-10-31',to:'1917-12-09',lon:34.47,lat:31.5,ref:'yildirim',
      note:'Die in Aleppo aufgestellte Heeresgruppe sollte zunächst Bagdad zurückgewinnen. Die Bedrohung Palästinas änderte die Priorität. Als die britische Offensive begann, war die Aufstellung noch unvollständig. Gaza markiert den bedrohten Frontabschnitt.'
    },
    {
      id:'gb-eef-1917',name:'Ägyptisches Expeditionsheer',kind:'Expeditionsheer',side:'Britisches Empire',commander:'Edmund Allenby',
      from:'1917-10-31',to:'1917-12-09',lon:34.79,lat:31.25,ref:'palestine',
      note:'Die Einnahme Beerschebas öffnete die östliche Flanke der osmanischen Verteidigung. Nach dem Fall von Gaza rückten Teile von Allenbys Heer in das Bergland vor. Jerusalem kapitulierte am 9. Dezember. Die Stationen verbinden Ereignisse mehrerer Verbände.',
      lines:[[[34.47,31.5],[34.65,31.74],[34.98,31.85],[35.22,31.78]]],
      stages:[['1917-10-31',34.79,31.25,'Beerscheba'],['1917-11-07',34.47,31.5,'Gaza'],['1917-12-09',35.22,31.78,'Jerusalem']]
    },
    {
      id:'hg-rupprecht',name:'Heeresgruppe Kronprinz Rupprecht',kind:'Heeresgruppe',side:'Deutsches Reich',commander:'Rupprecht von Bayern',
      from:'1918-03-10',to:'1918-03-21',lon:3.23,lat:50.18,ref:'michael',
      note:'Der Befehl vom 10. März sah für den Angriff „Michael“ am 21. März vor, britische Truppen im Frontbogen von Cambrai abzuschneiden. Zu den Zielen gehörte die Linie Croisilles–Bapaume–Péronne. Der Punkt bezeichnet den im Auftrag genannten Raum. Der Befehl belegt die Absicht der Führung.'
    },
    {
      id:'hg-kronprinz',name:'Heeresgruppe Deutscher Kronprinz',kind:'Heeresgruppe',side:'Deutsches Reich',commander:'Wilhelm von Preußen',
      from:'1918-03-10',to:'1918-03-21',lon:3.11,lat:49.8,ref:'michael',
      note:'Nach dem Operationsbefehl vom 10. März sollte die 18. Armee im südlichen Abschnitt von „Michael“ die Übergänge über Somme und Crozatkanal gewinnen. Die Marke verweist auf das Zielgebiet. Ob und wann einzelne Übergänge tatsächlich fielen, bleibt anhand des Befehls offen.'
    },
    {
      id:'us-1-mihiel',name:'1. US-Armee · Saint-Mihiel',kind:'Armee',side:'Vereinigte Staaten',commander:'John J. Pershing',
      from:'1918-09-12',to:'1918-09-16',lon:5.7,lat:48.98,ref:'us',
      note:'Die 1. US-Armee griff den deutschen Frontvorsprung von zwei Seiten an. Bei Vigneulles trafen die vorstoßenden Kräfte der 1. und 26. Division aufeinander. Am Abend des 13. September hatte Pershings Armee bereits die meisten ihrer Ziele erreicht.',
      lines:[[[5.59,49.06],[5.64,49.02],[5.7,48.98]],[[5.8,48.88],[5.75,48.93],[5.7,48.98]]]
    },
    {
      id:'hg-yildirim-1918',name:'Heeresgruppe Yıldırım · Rückzug',kind:'Heeresgruppe',side:'Osmanisches Reich und Deutsches Reich',commander:'Otto Liman von Sanders',
      from:'1918-09-19',to:'1918-10-26',lon:35.18,lat:32.58,ref:'yildirim',
      note:'Nach dem britischen Durchbruch bei Megiddo wichen Teile der Heeresgruppe nach Syrien aus. Die Linie fasst die Verlagerung der Kämpfe nach Damaskus zusammen. Am 26. Oktober erhielt der Stab den Rückruf nach Adana. Die Formationen hatten dabei sehr unterschiedliche Schicksale.',
      lines:[[[35.18,32.58],[35.52,32.96],[35.9,33.24],[36.29,33.51]]]
    }
  ]
  return records.map(({ref,...record})=>{
    const [source,url]=sources[ref]
    return {...record,source,url}
  })
})()
