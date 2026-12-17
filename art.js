// Kleine Gravuren für die Beschläge und die Kartenlegende.
const art=(()=>{
 const icons={
  flag:'<path d="M7 39V3m0 4c10-8 17 7 28 0v19c-10 7-19-8-28-1Z" fill="none" stroke-width="2.4"/><path d="M10 8c9-4 14 7 22 3v12c-8 4-13-7-22-3Z" stroke="none"/><circle cx="7" cy="3" r="2"/>',
  alliance:'<g id="banner"><path d="M10 38 31 5" stroke-width="2.2"/><circle cx="32" cy="4" r="1.7"/><path stroke-width=".8" d="M31 8q5 1 7 6l4 4-5 1 1 5q-5-7-13-8Z"/><path d="M31 11q5 2 6 6" fill="none" stroke="#674817"/></g><use href="#banner" transform="translate(42) scale(-1 1)"/><path d="M21 21l8 3q0 9-8 14-8-5-8-14Z" fill="#192532" stroke-width="1.6"/><path d="M21 24l5 2q-1 6-5 9Z" stroke="none"/>',
  fronts:'<g id="blade"><path d="M32.6 31 7 9 3 3l6 3 24 24Z" stroke-width=".9"/><path d="m27 35 9-9m-4 6 6 6" fill="none" stroke-width="2.8"/><circle cx="38" cy="38" r="1.9"/><path d="M26 34q-3 3 1 4M35 25q3-3 4 1" fill="none" stroke-width="1.4"/></g><use href="#blade" transform="translate(42) scale(-1 1)"/>',
  home:'<path d="M2 36h38v3H2zM5 33h32v2H5zM4 13 21 3l17 10v2H4Z" stroke="none"/><path d="M8 13 21 6l13 7M5 17h32" fill="none" stroke-width="1.6"/><path d="M11 12h20l-10-5Z" fill="#1e2733" stroke="none"/><circle cx="21" cy="10" r="1.8" stroke="none"/>'+[8,16,24,32].map(x=>'<path d="M'+x+' 20h3v11h-3z" stroke="none"/><path d="M'+(x-1)+' 19h5m-5 13h5" stroke-width="1.5"/>').join(''),
  memory:'<path d="M4 38h34v-3H4Zm4-6h26v-3H8Zm6-6h14l-2-16-5-6-5 6Z" fill="none" stroke-width="2.1"/><path d="M21 7v17h5l-2-13Z" stroke="none"/><path d="M10 27Q2 22 3 13q6 4 5 9m24 5q8-5 7-14-6 4-5 9" fill="none" stroke-width="2"/><path d="M6 22q-5 0-5-4T6 22m30 0q5 0 5-4t-5 4M8 25q-2-7 3-9 1 5-3 9m26 0q2-7-3-9-1 5 3 9"/>',
  book:'<path stroke-width="1.6" d="M21 12Q13 6 4 7v24q9-1 17 4 8-5 17-4V7q-9-1-17 5Z" fill="none"/><path d="M21 14v20M1 11v23q12-1 20 3 8-4 20-3V11" fill="none" stroke-width="1.7"/>'+[0,1,2,3,4].map(y=>'<path stroke-width="1.65" fill="none" d="M7 '+(11+y*4)+'q6 0 11 3m6 0q5-3 11-3"/>').join(''),
  map:'<path d="M3 9 15 5l12 4 12-4v28l-12 4-12-4-12 4Zm12-4v28M27 9v28" fill="none" stroke-width="2.1"/><path d="m5 14 5-4 2 2-1 5 6 1 3-4 5-1 4 2 4-4 4 1-2 5-5 2-1 4-7 1-2 6-4-3 2-4-8-3-2-4Zm27 12 4-3v6l-4 2Z" stroke-width=".5"/>',
  calendar:'<rect x="4" y="7" width="34" height="31" rx="2" fill="none" stroke-width="2.4"/><path d="M4 15h34M12 3v8M30 3v8" stroke-width="3"/><path d="M9 22h5m4 0h5m4 0h5M9 30h5m4 0h5m4 0h5" stroke-width="3"/>',
  star:'<path d="m21 3 5.2 12.2 13.4 1.1-10.2 8.6 3.2 13.1L21 31 9.4 38l3.2-13.1L2.4 16.3l13.4-1.1Z" stroke-width="1"/>',
  globe:'<g fill="none" stroke-width="2.2"><circle cx="21" cy="21" r="17"/><ellipse cx="21" cy="21" rx="8.5" ry="17"/><path d="M4 21h34M8 10q13 6 26 0M8 32q13-6 26 0"/></g>',
  ship:'<path d="M3 25q18-1 36-8l-6 13H10ZM9 21v-6h22v4M12 14V8h4v6m4 0V6h4v8m4 0V4h3v10" stroke="none"/><path d="M3 34q5-5 10 0t10 0 10 0 7 0" fill="none" stroke-width="2.5"/>',
  pin:'<g fill="none" stroke-width="2.4"><circle cx="21" cy="21" r="13"/><path d="M21 2v10m0 18v10M2 21h10m18 0h10"/></g><circle cx="21" cy="21" r="4"/>',
  quill:'<path d="M5 39Q14 20 37 3 21 6 14 13l1 5-4-1-2 11Q29 24 31 16l-6 1 7-4 5-10" stroke-width="1.6"/><path d="M10 28Q20 16 32 8" stroke="#5b452c" stroke-width="1.6" fill="none"/>',
  plus:'<path d="M7 21h28M21 7v28" stroke-width="3.3"/>',
  minus:'<path d="M7 21h28" stroke-width="3.3"/>',
  expand:'<path d="M6 17V6h11m8 0h11v11m0 8v11H25m-8 0H6V25" fill="none" stroke-width="3"/>',
  legend:'<path d="M14 9h23M14 21h23M14 33h23" stroke-width="2.5"/><path stroke="none" d="m6 5 4 4-4 4-4-4Zm0 12 4 4-4 4-4-4Zm0 12 4 4-4 4-4-4Z"/>',
  close:'<path d="M9 9l24 24M9 33 33 9" stroke-width="3"/>',
  play:'<path d="M11 5v32l25-16Z"/>',pause:'<path d="M10 6h7v30h-7zm15 0h7v30h-7z"/>',
  next:'<path d="m12 6 16 15-16 15" stroke-width="3.5" fill="none"/>',prev:'<path d="M30 6 14 21l16 15" stroke-width="3.5" fill="none"/>',
  info:'<circle cx="21" cy="21" r="17" stroke-width="2.5" fill="none"/><circle cx="21" cy="12" r="2.5"/><path d="M17 19h5v11m-5 0h10" stroke-width="3" fill="none"/>',
  search:'<circle cx="17.5" cy="17.5" r="12" fill="none" stroke-width="3"/><path d="m26 26 11 11" stroke-width="4"/>'
 }
 let sym=0
 function icon(name){
  const n=++sym
  return '<svg class="icon" aria-hidden="true" viewBox="0 0 42 42" stroke-linecap="round" stroke-linejoin="round" fill="currentColor" stroke="currentColor">'+icons[name].replaceAll('blade','blade'+n).replaceAll('banner','banner'+n)+'</svg>'
 }
 function emblem(){
  const sprig='<path d="M34 75C5 66 3 34 21 18" fill="none" stroke="#d0a45f" stroke-width="1.7"/>'+Array.from({length:9},(_,i)=>{
   const a=(i-2.5)*.24,x=42-32*Math.cos(a),y=42+32*Math.sin(a)
   return '<g transform="translate('+x+' '+y+') rotate('+(90-a*180/Math.PI)+')"><path d="M0 0Q-7-1-10 5Q-4 6 0 0M0 0Q-7 0-10-7Q-4-6 0 0Z" fill="url(#metal)"/></g>'
  }).join('')
  return '<svg viewBox="0 0 84 84" class="emblem" aria-hidden="true"><defs><linearGradient id="metal" x1="0" x2=".45" y1="0" y2="1"><stop stop-color="#b48340"/><stop offset=".38" stop-color="#ffebae"/><stop offset=".7" stop-color="#d4a961"/><stop offset="1" stop-color="#966630"/></linearGradient></defs><g transform="translate(0 -3)">'+sprig+'<g transform="translate(84) scale(-1 1)">'+sprig+'</g></g><path fill="url(#metal)" d="m42 3 2.4 6.2L51 10l-5 4.4 1.3 6.6-5.3-3.8-5.3 3.8 1.3-6.6-5-4.4 6.6-.8Z"/><path d="M42 33Q31 26 21 27v25q9 0 21 6 12-6 21-6V27Q53 26 42 33Z" fill="url(#metal)" stroke="#ffdfa1" stroke-width=".9"/><path d="M42 33v24M25 33q8 0 13 4m-13 0q8 0 13 4m-13 0q8 0 13 4m-13 0q8 0 13 4m21-16q-8 0-13 4m13 0q-8 0-13 4m13 0q-8 0-13 4m13 0q-8 0-13 4" stroke="#704c23" fill="none" stroke-width="1.35"/><path d="M18 31v24q12 0 24 6 12-6 24-6V31M33 76l17-7m1 7-17-7" fill="none" stroke="url(#metal)" stroke-width="2"/></svg>'
 }
 function compass(){
  let rays='',ticks=''
  for(let i=0;i<16;i++){
   let len=i%4?i%2?26:34:47
   rays+='<g transform="rotate('+22.5*i+')"><path d="M0 0 -7 -7 0 -'+len+' 7 -7Z" stroke="#3b2b19" stroke-width=".8" fill="#f3d996"/><path d="M0 0 0 -'+len+' 7 -7Z" fill="#433522"/></g>'
  }
  for(let i=0;i<72;i++)ticks+='<path d="M0 -43v'+(i%3?3:6)+'" transform="rotate('+i*5+')"/>'
  return '<svg viewBox="-62 -62 124 124" aria-hidden="true"><circle r="45" fill="#253238" stroke="#3e2e1d" stroke-width="2"/><circle r="43" fill="none" stroke="#ebcc86" stroke-width="1"/><circle r="36" fill="#a5844e" stroke="#ebcc86"/><g stroke="#ebcc86" stroke-width="1">'+ticks+'</g><g>'+rays+'</g><circle r="6" fill="url(#metal)" stroke="#513312"/><circle r="2.4" fill="#4a2d18"/><g text-anchor="middle" fill="#2b251e" font-size="13" font-family="Cinzel,Georgia" font-weight="700" stroke="#e9dfbc" stroke-width="2" paint-order="stroke"><text y="-50">N</text><text x="54" y="5">O</text><text y="60">S</text><text x="-54" y="5">W</text></g></svg>'
 }
 return {icon,emblem,compass}
})()
