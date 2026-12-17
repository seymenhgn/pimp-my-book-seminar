// GW-Nummern aus boundaries.json. Die Farbe beschreibt eine imperiale Beziehung,
// nicht den taggenauen militärischen Besitz. Nachweise und Grenzen in Dominionen.md.
const atlasDominion = (() => {
  const links = new Map()
  function add(ids, owner, tag, note) {
    for (const id of ids) {
      if (links.has(id)) throw new Error('Doppelte Gebietszuordnung ' + id)
      links.set(id, {owner, tag, note})
    }
  }

  // Amerika und Karibik
  add([3], 'usa', 'US-Territorium', 'Alaska war seit 1912 ein organisiertes Territorium der USA. Der Status als Bundesstaat folgte erst 1959.')
  add([4], 'usa', 'US-Territorium', 'Die USA annektierten Hawaii 1898 und richteten 1900 eine Territorialverwaltung ein.')
  add([6], 'usa', 'US-Territorium', 'Spanien trat Puerto Rico 1898 an die USA ab. Die Insel behielt einen eigenen territorialen Status.')
  add([20,560,900,920], 'gb', 'brit. Dominion', 'Das Dominion regierte sich in inneren Angelegenheiten weitgehend selbst. Die britische Kriegsentscheidung galt 1914 auch für die Dominions. Über Art und Umfang ihrer Beiträge entschieden deren Regierungen.')
  add([21], 'gb', 'brit. Dominion', 'Neufundland bildete ein eigenes Dominion mit einem eigenen Regiment. Erst 1949 wurde es eine Provinz Kanadas.')
  add([31,51,52,53,80,110,338,590,780,827,950], 'gb', 'brit. Kolonie', 'Das Gebiet gehörte zum britischen Kolonialreich. Die politische Mitsprache der Bevölkerung war vor Ort unterschiedlich stark eingeschränkt.')
  add([65,66,120,522,580,585,930,960], 'fr', 'franz. Kolonie', 'Das Gebiet stand unter französischer Kolonialverwaltung. Politische und bürgerliche Rechte waren im französischen Kolonialreich ungleich verteilt.')
  add([115,850], 'nl', 'niederl. Kolonie', 'Die Niederlande verwalteten das Gebiet als Kolonie. Das niederländische Königreich blieb im Weltkrieg neutral.')

  // Afrika
  add([402,404,540,541,860], 'pt', 'portug. Kolonie', 'Das Gebiet gehörte zum portugiesischen Kolonialreich. Portugal beanspruchte auch Gebiete, in denen sein Einfluss vor Ort begrenzt blieb.')
  add([411], 'es', 'span. Kolonie', 'Spanisch-Guinea umfasste das Festlandsgebiet Río Muni und Inseln im Golf von Guinea, darunter Fernando Pó.')
  add([610], 'es', 'span. Kolonialgebiet', 'Die Fläche zeigt den spanischen Gebietsanspruch. Besonders im Inneren der Sahara blieb die tatsächliche Kontrolle gering.')
  add([420,451,475], 'gb', 'brit. Verwaltung', 'Britische Kolonie und Protektoratsgebiete sind hier zu einer Fläche zusammengefasst. Sie unterstanden unterschiedlichen Verwaltungsformen.')
  add([452], 'gb', 'brit. Verwaltung', 'Zur britischen Goldküste zählten die Küstenkolonie, Aschanti und die nördlichen Protektoratsgebiete.')
  add([432], 'fr', 'Franz.-Westafrika', 'Die Bezeichnung Französischer Sudan dient zur Orientierung. 1914 gehörte das Kerngebiet der späteren Kolonie zu Haut-Sénégal et Niger in Französisch-Westafrika.')
  add([433,434,435,436,437,438], 'fr', 'Franz.-Westafrika', 'Die französische Kolonialföderation hatte ihren Verwaltungssitz in Dakar. Teile des Binnenlands standen unter Militärverwaltung.')
  add([481,482,483,484], 'fr', 'Franz.-Äquatorialafrika', 'Frankreich fasste die Gebiete 1910 in einer Kolonialföderation mit Sitz in Brazzaville zusammen. Die gezeigten Teilflächen sind keine selbständigen Staaten.')
  add([490], 'be', 'belg. Kolonie', 'Belgien übernahm 1908 die Kolonialherrschaft vom Kongo-Freistaat Leopolds II. Im Krieg setzte die Kolonialverwaltung Soldaten und Träger auch außerhalb des Kongos ein.')
  add([500,501,521,553,571,572,781,940], 'gb', 'brit. Protektorat', 'Das Protektorat unterstand britischer Aufsicht. Das Ausmaß der direkten Verwaltung und die Handlungsräume lokaler Herrscher unterschieden sich örtlich.')
  add([511], 'gb', 'brit. Protektorat', 'Der Sultan blieb im Amt. Britische Vertreter bestimmten die Außenpolitik und griffen in die Verwaltung des Sultanats ein.')
  add([531], 'it', 'ital. Kolonie', 'Italien rekrutierte in Eritrea Soldaten für seine Kolonialtruppen, unter anderem für den Einsatz in Libyen.')
  add([5200], 'it', 'ital. Verwaltung', 'Im Süden bestand eine italienische Kolonialverwaltung. Weiter nördlich standen Sultanate wie Hobyo unter italienischem Protektorat.')
  add([551,552], 'gb', 'brit. Gesellschaft', 'Die British South Africa Company übte mit einem britischen Freibrief Verwaltungsgewalt aus. Nord- und Südrhodesien hatten getrennte Verwaltungen.')
  add([570], 'gb', 'brit. Kronkolonie', 'Basutoland blieb unter britischer Aufsicht außerhalb der Südafrikanischen Union. Der Oberhäuptling und lokale Autoritäten behielten eigene Aufgaben.')
  add([600], 'fr', 'franz. Protektorat', 'Der Sultan blieb formal an der Spitze. Seit dem Vertrag von Fès 1912 übte Frankreich die Protektoratsmacht aus. Nordmarokko lag überwiegend in der spanischen Zone.')
  add([602], 'es', 'span. Protektorat', 'Die spanische Protektoratszone entstand 1912. Im Rif stieß der spanische Herrschaftsanspruch auf bewaffneten Widerstand.')
  add([615], 'fr', 'franz. Herrschaft', 'Den Norden Algeriens hatte Frankreich in Départements gegliedert. Für die südlichen Gebiete galt eine Sonderverwaltung. Die koloniale Ordnung schränkte die Rechte der Mehrheit ein.')
  add([616], 'fr', 'franz. Protektorat', 'Der Bey regierte unter französischer Aufsicht. Seit 1881 baute Frankreich seine Kontrolle über die Verwaltung aus.')
  add([620], 'it', 'ital. Anspruch', 'Italien beanspruchte Tripolitanien und die Kyrenaika. Widerstand, unter anderem der Sanūsīya, begrenzte die italienische Kontrolle im Krieg zeitweise auf Küstenstützpunkte.')
  add([625], 'gb', 'brit.-ägypt. Kondominium', 'Großbritannien und Ägypten verwalteten den Sudan seit 1899 formal gemeinsam. Großbritannien dominierte die Verwaltung. Das Sultanat Darfur blieb bis 1916 faktisch eigenständig.')

  // Asien und Pazifik
  add([352], 'gb', 'brit. Annexion', 'Großbritannien verwaltete Zypern seit 1878 unter osmanischer Oberhoheit und erklärte am 5. November 1914 die Annexion.')
  add([694], 'gb', 'brit. Schutzvertrag', 'Im Vertrag vom 3. November 1916 sicherte Großbritannien dem Herrscher von Katar Schutz zu. Der Vertrag beschränkte seine Beziehungen zu anderen Mächten.')
  add([696], 'gb', 'brit. Schutzverträge', 'Die Scheichtümer der Vertragsküste waren durch einzelne Verträge an Großbritannien gebunden. Die gemeinsame Fläche fasst mehrere Herrschaften zusammen.')
  add([700], null, 'brit. Einfluss', 'Der Emir regierte Afghanistan selbst. Vertragliche Bindungen an Britisch-Indien beschränkten seinen außenpolitischen Spielraum. Afghanistan blieb im Krieg neutral.')
  add([713], 'jp', 'japan. Kolonie', 'Das Qing-Reich trat Taiwan 1895 an Japan ab. Ein japanischer Generalgouverneur leitete die Kolonialverwaltung.')
  add([730], 'jp', 'japan. Kolonie', 'Nach dem Protektorat von 1905 annektierte Japan Korea 1910 gegen koreanischen Widerstand. Ein japanischer Generalgouverneur übte die Kolonialherrschaft aus.')
  add([7351], 'jp', 'japan. Verwaltung', 'Russland trat den Süden der Insel im Frieden von Portsmouth 1905 an Japan ab. Japan verwaltete ihn als Karafuto.')
  add([750], 'gb', 'brit. Herrschaft', 'Die Fläche umfasst direkt verwaltete Provinzen, darunter Burma, und zahlreiche Fürstenstaaten unter britischer Oberhoheit. Die einzelnen Herrschaftsformen sind hier zusammengefasst.')
  add([760], null, 'brit. Einfluss', 'Der Vertrag von Punakha 1910 band Bhutan bei den auswärtigen Beziehungen an britischen Rat. Die innere Regierung blieb eigenständig.')
  add([811,812], 'fr', 'franz. Protektorat', 'Das Protektorat gehörte zu Französisch-Indochina. Die französische Kolonialverwaltung nutzte bestehende lokale Herrschaftsstrukturen.')
  add([815], 'fr', 'Franz.-Indochina', 'Die Karte fasst die französische Kolonie Cochinchina und die Protektorate Annam und Tonkin zusammen. Alle drei gehörten zur Union von Französisch-Indochina.')
  add([821,822], 'gb', 'brit. Schutzverträge', 'Die malaiischen Herrscher blieben im Amt. Britische Berater und Residenten nahmen in den einzelnen Staaten unterschiedlich starken Einfluss.')
  add([823], 'gb', 'brit. Protektorat', 'Nordborneo stand unter britischem Schutz. Die British North Borneo Company führte die Verwaltung.')
  add([824], 'gb', 'brit. Protektorat', 'Die Familie Brooke regierte Sarawak als Dynastie der sogenannten weißen Radschas. Seit 1888 stand Sarawak unter britischem Schutz.')
  add([835], 'gb', 'brit. Protektorat', 'Der Sultan blieb im Amt. Ein britischer Resident hatte seit 1906 großen Einfluss auf die Regierung.')
  add([840], 'usa', 'US-Kolonialherrschaft', 'Die USA beanspruchten die Philippinen nach der Abtretung durch Spanien 1898. Philippinische Unabhängigkeitskräfte kämpften gegen die amerikanische Herrschaft.')
  add([911], 'gb', 'austral. Territorium', 'Australien, ein Dominion im britischen Empire, verwaltete Papua seit 1906 als eigenes Territorium.')

  // Die Schraffur zeigt eine Besetzung oder Teilbesetzung, keine territorialen Abtretungen.
  const germanColonies = {
    460:'Die Funkstation Kamina verband die deutsche Kolonie mit dem Deutschen Reich. Sie war ein wichtiges Angriffsziel im August 1914.',
    470:'Der Hafen von Duala und die Eisenbahnlinien ins Landesinnere waren für die Versorgung der Kolonie entscheidend. Am 27. September 1914 nahmen alliierte Truppen Duala ein.',
    510:'Die deutsche Kolonialarmee rekrutierte vor allem afrikanische Soldaten. Die Kriegsparteien zwangen zahlreiche Menschen zum Transport von Nachschub.',
    565:'Südafrikanische Truppen besetzten bereits am 18. September 1914 den Hafen Lüderitz. Die Kämpfe im Landesinneren dauerten bis Juli 1915.',
    912:'Zum deutschen Kolonialgebiet zählten der Nordosten Neuguineas und der Bismarck-Archipel mit dem Verwaltungssitz Rabaul.'
  }
  const occupation = new Map([
    [460, ['1914-08-26', 'brit.-franz. besetzt', 'Am 26. August 1914 kapitulierten die deutschen Kräfte bei Kamina. Britische und französische Besatzungsverwaltungen teilten das Gebiet.']],
    [470, ['1916-02-18', 'brit.-franz. besetzt', 'Mit der Kapitulation von Mora im Februar 1916 endete der Feldzug. Frankreich und Großbritannien teilten die Verwaltung Kameruns.']],
    [510, ['1916-10-09', 'teils alliiert besetzt', 'Britische und belgische Truppen besetzten 1916 große Teile der Kolonie. Der Feldzug setzte sich bis 1918 auch außerhalb der Grenzen fort. Die Schraffur zeigt keinen Frontverlauf.']],
    [565, ['1915-07-09', 'südafrikan. besetzt', 'Die deutschen Truppen kapitulierten am 9. Juli 1915 bei Khorab. Truppen der Südafrikanischen Union übernahmen die militärische Kontrolle.']],
    [912, ['1914-09-17', 'austral. besetzt', 'Nach der Kapitulation vom 17. September 1914 übernahm Australien die Militärverwaltung des deutschen Kolonialgebiets.']]
  ])
  return function atlasDominion(r, date) {
    const id = r.id
    if (occupation.has(id)) {
      const [start, tag, note] = occupation.get(id)
      return date < start
        ? {owner:'reich', tag:'dt. Kolonie', note:germanColonies[id]}
        : {owner:'reich', tag, note:'Deutsche Kolonie unter militärischer Besetzung. ' + note, occupied:true}
    }
    if (id === 41 && date >= '1915-07-28') return {owner:null, tag:'US-Besatzung', note:'US-Marines landeten im Juli 1915 in Port-au-Prince. Die USA kontrollierten zentrale Teile der Verwaltung und Finanzen Haitis. Die Republik blieb formal bestehen.', occupied:true}
    if (id === 42 && date >= '1916-11-29') return {owner:null, tag:'US-Besatzung', note:'Auf die Landung amerikanischer Truppen im Mai folgte am 29. November 1916 die Proklamation einer US-Militärregierung. Die Republik wurde nicht annektiert.', occupied:true}
    if (id === 395 && date < '1918-12-01') return {owner:'dk', tag:'dän. Krone', note:'Island hatte seit 1904 eine eigene Regierung innerhalb des dänischen Reichs. Am 1. Dezember 1918 wurde es ein souveränes Königreich in Personalunion mit Dänemark.'}
    if (id === 651) return date < '1914-12-18'
      ? {owner:'gb', tag:'brit. besetzt', note:'Ägypten unterstand formal dem osmanischen Sultan. Seit der Besetzung 1882 bestimmte Großbritannien die Politik maßgeblich.', occupied:true}
      : {owner:'gb', tag:'brit. Protektorat', note:'Großbritannien erklärte Ägypten am 18. Dezember 1914 zum Protektorat und beendete damit die formale Bindung an das Osmanische Reich.'}
    if (id === 7020 || id === 7030) return date < '1918-01-01'
      ? {owner:'ru', tag:'russ. Protektorat', note:'Der einheimische Herrscher blieb im Amt. Russland kontrollierte die Außenbeziehungen. Die Revolutionen von 1917 erschütterten das Machtgefüge.'}
      : {owner:null, tag:'Machtwechsel', note:'Nach der Revolution in Russland zerfiel die frühere Protektoratsordnung. Lokale Herrscher, Reformbewegungen und revolutionäre Kräfte konkurrierten um die Macht.'}
    return links.get(id) ?? null
  }
})()
