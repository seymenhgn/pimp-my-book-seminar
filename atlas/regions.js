// Approximate geographical reference areas around documented centres of power.
// A shaded area is never a claim to have measured a political or ethnic border.
const wwRegions=(()=>{
 const cores={
 'Hedschas':[[39.1,22.7],[39.8,22.45],[40.65,21.45],[40.0,20.72],[39.52,20.83],[39.19,21.31]],
 'Medina':[[38.91,24.78],[39.46,25.09],[40.11,24.76],[40.01,24.16],[39.41,23.9],[38.96,24.33]],
 'Nadschd':[[43.3,25.97],[44.8,26.67],[46.49,26.21],[47.81,25.5],[47.48,23.5],[46.27,22.8],[44.67,23.3]],
 'Dschabal Schammar':[[39.25,28.28],[41.45,29.03],[43.64,28.34],[43.17,27.05],[41.2,26.54],[40.06,27.06]],
 'Al-Hasa':[[49.27,25.67],[49.75,25.58],[49.87,25.22],[49.53,25.08],[49.32,25.23]],
 'Asir':[[41.85,18.42],[42.41,18.47],[43.11,17.76],[43.02,16.75],[42.78,16.63],[42.52,17.3]],
 'Jemenitisches Hochland':[[43.54,16.32],[44.37,16.48],[44.79,15.51],[44.53,14.61],[43.88,14.33],[43.57,15.49]],
 'Peking':[[115.35,40.31],[116.78,40.51],[117.55,39.82],[117.06,39.24],[116.02,39.35]],
 'Kanton':[[112.51,23.39],[113.19,23.76],[114.31,23.34],[113.86,22.83],[113.25,22.68],[112.71,22.85]],
 'Shanxi':[[111.64,39.72],[113.21,39.45],[113.46,37.86],[112.5,36.69],[111.36,36.51],[111.68,38.04]],
 'Yunnan':[[100.07,25.62],[101.66,26.34],[103.54,25.96],[103.95,24.44],[102.26,23.45],[100.7,24.16]],
 'Xinjiang':[[85.31,44.56],[88.3,44.74],[89.46,43.72],[87.36,43.13],[85.16,43.74]],
 'Äußere Mongolei':[[102.6,48.55],[105.12,49.19],[108.62,48.43],[108.78,47.02],[105.24,46.21],[102.48,46.98]]
 }
 const names={'Hedschas':'mekka','Dschabal Schammar':'hail','Al-Hasa':'hasa','Jemenitisches Hochland':'jemen','Äußere Mongolei':'urga'}
 const data=atlasAsia.map(d=>{
  const group=names[d.name]||d.name.toLowerCase().replaceAll(' ','-')
  const from=d.from<'1914-06-28'?'1914-06-28':d.from
  const name=d.name==='Hedschas'?'Hedschas · Mekka':d.name
  return {...d,name,from,id:group+'-'+(group==='qingdao'?from:from.slice(0,4)),group,kind:d.lon<65?'Arabien':'Ostasien',side:d.tag,areas:cores[d.name]?[cores[d.name]]:[]}
 })
 const areas={
  kiew:[[29.66,50.7],[30.7,50.95],[31.31,50.45],[30.77,49.91],[29.65,50.07]],
  tiflis:[[43.42,42.07],[45,42.15],[45.83,41.73],[44.82,41.42],[43.73,41.65]],
  helsinki:[[24.24,60.43],[25.31,60.5],[25.69,60.25],[24.89,60.16],[24.21,60.21]]
 }
 function phase(id,group,name,side,from,to,lon,lat,note,source,url,extra){
  data.push({id,group,name,kind:'Zerfall des Zarenreichs',side,from,to,lon,lat,note,source,url,extra,areas:[areas[group]]})
 }
 const uk='https://encyclopedia.1914-1918-online.net/article/ukraine/'
 const ge='https://encyclopedia.1914-1918-online.net/article/georgia/'
 phase('rada','kiew','Kyjiw · Kiew','Ukrainische Zentralrada','1917-03-31','1918-04-28',30.52,50.45,'Die im März 1917 entstandene Zentralrada erhob zunächst Autonomieforderungen, später einen Unabhängigkeitsanspruch. Ihre Stellung war umkämpft. Anfang 1918 verlor sie zeitweise die Kontrolle über die Hauptstadt. Der Umriss zeigt den politischen Bezugsraum und keine durchgehende Herrschaft.','1914–1918 Online · Ukraine',uk)
 phase('hetman','kiew','Kyjiw · Kiew','Hetmanat Skoropadskyjs','1918-04-29','1918-12-14',30.52,50.45,'Am 29. April wurde Pawlo Skoropadskyj zum Hetman ausgerufen. Der ukrainische Staat stützte sich auf die Präsenz der Mittelmächte. Staatsbildung und militärische Besetzung lassen sich am selben Ort beobachten. Die US-Meldung referiert einen sowjetischen Pressebericht.','US State Department · FRUS, Russland 1918, Nr. 799','https://history.state.gov/historicaldocuments/frus1918Russiav02/d799',['1914–1918 Online · Ukraine',uk])
 phase('bund','tiflis','Tiflis','Transkaukasische Föderation','1918-04-22','1918-05-25',44.79,41.72,'In Tiflis tagte das gemeinsame Parlament Transkaukasiens. Die Föderation erklärte sich im April unabhängig. Der osmanische Vormarsch und unterschiedliche politische Ziele verschärften die Spannungen innerhalb der Föderation.','1914–1918 Online · Georgia',ge)
 phase('georgien','tiflis','Tiflis','Demokratische Republik Georgien','1918-05-26','1918-12-31',44.79,41.72,'Am 26. Mai erklärte Georgien seine Unabhängigkeit. Die Regierung suchte deutschen Schutz. Die verlinkte zeitgenössische Wirtschaftskarte stellt Grenzansprüche dar, die von den Nachbarn teilweise bestritten wurden. Vergleiche sie mit der russischen Grundfarbe des Grenzmodells.','1914–1918 Online · Georgia',ge,['Library of Congress · Wirtschaftskarte Georgiens','https://www.loc.gov/item/2021668661/'])
 phase('helsingfors','helsinki','Helsingfors · Helsinki','Rote Garden im Bürgerkrieg','1918-02-01','1918-03-31',24.94,60.17,'Nach der Unabhängigkeit Finnlands kontrollierten Rote Garden die Hauptstadt, während Teile des Senats im Norden arbeiteten. Der US-Gesandte in Schweden meldete diesen Machtwechsel aus zweiter Hand. Februar und März bilden einen Ausschnitt des Bürgerkriegs.','US State Department · FRUS, Russland 1918, Nr. 888','https://history.state.gov/historicaldocuments/frus1918Russiav02/d888')
 return data
})()
