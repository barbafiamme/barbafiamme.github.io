/* Le feste di Barbafiamme 🧹🎭🐣☀️🎃
   Uno sfondo diverso per ogni periodo dell'anno, che cambia da solo in base alla data:
     Befana     2 - 7 gennaio          calze appese, caramelle che cadono, la Befana che passa sulla scopa
     Carnevale  2 settimane prima del martedì grasso (cambia ogni anno, come la Pasqua)
                                       stelle filanti, coriandoli, un pagliaccio e i palloncini
     Pasqua     10 giorni prima di Pasqua fino a Pasquetta
                                       uova colorate, petali di fiori, il coniglietto e il pulcino
     Estate     10 giugno - 10 settembre
                                       il grande sole, bandierine, bolle di sapone, gabbiano, pallone e granchio
     Halloween  20 ottobre - 2 novembre
                                       zucche sorridenti, foglie, la luna, un fantasmino simpatico, pipistrelli e il gatto
   Natale (1 dicembre - 1 gennaio) resta in natale.js.
   Per provarne uno fuori stagione: pagina.html?festa=befana  (oppure carnevale, pasqua, estate, halloween)
   Per spegnerli tutti: in impostazioni.json metti  "feste": false
   Si mette in ogni pagina con <script src="feste.js?v=1"></script> (dopo menu.js). Non tocca i giochi. */
(function(){
  const INK='#1f1d2b';
  const oggi=new Date();oggi.setHours(12,0,0,0);
  function pasqua(y){ // domenica di Pasqua (calendario gregoriano)
    const a=y%19,b=Math.floor(y/100),c=y%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),
      h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),
      mese=Math.floor((h+l-7*m+114)/31),giorno=((h+l-7*m+114)%31)+1;
    return new Date(y,mese-1,giorno,12);
  }
  function tra(da,a){return oggi>=da&&oggi<=a}
  function giorni(d,n){const x=new Date(d);x.setDate(x.getDate()+n);return x}
  function quale(){
    const y=oggi.getFullYear(),P=pasqua(y),D=(m,g)=>new Date(y,m,g,12);
    if(tra(D(0,2),D(0,7)))return 'befana';
    if(tra(giorni(P,-61),giorni(P,-47)))return 'carnevale'; // fino al martedì grasso
    if(tra(giorni(P,-10),giorni(P,1)))return 'pasqua';      // fino a Pasquetta
    if(tra(D(5,10),D(8,10)))return 'estate';
    if(tra(D(9,20),D(10,2)))return 'halloween';
    return null;
  }
  const chiesta=(location.search.match(/[?&]festa=([a-z]+)/)||[])[1];
  const nome=chiesta||quale();
  if(!nome||nome==='natale')return;
  const calmo=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ================= i disegni ================= */
  const S=`stroke="${INK}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"`;
  const occhio=(x,y,r=1.8)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}" stroke="none"/>`;

  // --- Befana ---
  const befana=`<svg width="210" height="120" viewBox="-6 -34 210 120" aria-hidden="true"><g class="salta" ${S}>
    <path d="M14 62 186 44" stroke="#8a5a2b" stroke-width="6"/>
    <path d="M20 56Q0 50-6 40M22 60Q0 60-6 56M22 64Q2 70-4 74M24 58Q4 56-2 48" stroke="#e0b345" stroke-width="4"/>
    <path d="M18 52 28 66" stroke="#c1121f" stroke-width="5"/>
    <path d="M60 2Q48-22 70-24Q92-22 84 4Z" fill="#8a5a2b"/><path d="M64-20Q72-14 80-20" fill="none"/>
    <circle cx="66" cy="-26" r="5" fill="#e63946"/><rect x="74" y="-32" width="9" height="9" rx="2" fill="#4cc9e0"/><circle cx="60" cy="-20" r="4" fill="#ffd23f"/>
    <path d="M118 52 124 76M130 50 140 72" stroke="#e63946" stroke-width="6"/>
    <path d="M118 58 121 57M120 66 123 65M132 56 135 55M135 64 138 63" stroke="#fff" stroke-width="3"/>
    <path d="M116 78Q124 72 130 78L118 80ZM136 74Q146 68 150 74L138 78Z" fill="${INK}"/>
    <path d="M76 58Q84 14 112 14Q140 16 142 56Z" fill="#3d4a8a"/>
    <rect x="90" y="32" width="12" height="11" rx="2" fill="#ff8a1f" stroke-width="2"/><rect x="114" y="40" width="11" height="10" rx="2" fill="#2fb36b" stroke-width="2"/><rect x="104" y="20" width="9" height="8" rx="2" fill="#ffd23f" stroke-width="2"/>
    <path d="M96 20Q104-4 124-4Q142 0 140 24Q124 30 96 20Z" fill="#8e44ad"/>
    <path d="M136 16 150 30" stroke="#8e44ad" stroke-width="7"/><circle cx="152" cy="32" r="5" fill="#ffd9b0"/>
    <circle cx="128" cy="-12" r="12" fill="#ffd9b0"/>
    <path d="M138-14 150-8 138-6Z" fill="#ffc4a0"/>
    ${occhio(132,-16,2)}<path d="M128-5Q133-1 137-5" fill="none" stroke-width="2"/>
    <circle cx="124" cy="-8" r="2.6" fill="#ff9aa2" stroke="none"/>
    <path d="M114-10Q112-34 132-30Q146-26 140-16Q132-26 118-18Q116-10 122 0Z" fill="#e63946"/>
    <circle cx="124" cy="-24" r="1.8" fill="#fff" stroke="none"/><circle cx="132" cy="-27" r="1.8" fill="#fff" stroke="none"/><circle cx="118" cy="-16" r="1.8" fill="#fff" stroke="none"/>
    <path d="M118 2 112 10 122 6Z" fill="#e63946"/>
  </g></svg>`;
  function calze(){
    const cols=[['#e63946','#fff'],['#2fb36b','#ffd23f'],['#4f7dff','#fff'],['#ff8a1f','#fff'],['#a86bff','#ffd23f']];
    let s=`<path d="M0 4Q60 14 120 4T240 4T360 4T480 4T600 4T720 4T840 4T960 4T1080 4T1200 4T1320 4T1440 4T1560 4T1680 4T1800 4T1920 4" fill="none" stroke="#c9a46a" stroke-width="2"/>`;
    for(let i=0;i<32;i++){const x=30+i*60,y=8,[c,b]=cols[i%cols.length];
      s+=`<g class="dondola" style="transform-origin:${x}px 4px;animation-delay:${-(i%5)*.4}s"><path d="M${x} 4V${y}" stroke="#c9a46a" stroke-width="2"/>
        <path d="M${x-7} ${y+6}H${x+7}V${y+22}Q${x+7} ${y+28} ${x+14} ${y+28}V${y+34}H${x-1}Q${x-7} ${y+34} ${x-7} ${y+26}Z" fill="${c}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>
        <rect x="${x-9}" y="${y}" width="18" height="7" rx="2" fill="${b}" stroke="${INK}" stroke-width="2"/>
        ${i%2?`<circle cx="${x+4}" cy="${y-1}" r="4" fill="#ffd23f" stroke="${INK}" stroke-width="1.5"/>`:''}</g>`}
    return {h:46,svg:s};
  }
  const fazzoletto=`<g stroke="${INK}" stroke-width="4" stroke-linejoin="round"><path d="M28 62Q24 10 80 12Q136 10 132 62Q120 30 80 28Q40 30 28 62Z" fill="#e63946"/><path d="M28 60 18 78 36 70Z" fill="#e63946"/></g><g fill="#fff"><circle cx="60" cy="22" r="3.5"/><circle cx="84" cy="18" r="3.5"/><circle cx="106" cy="24" r="3.5"/><circle cx="44" cy="38" r="3.5"/><circle cx="120" cy="42" r="3.5"/></g>`;

  // --- Carnevale ---
  const pagliaccio=`<svg width="80" height="118" viewBox="-6 -28 80 118" aria-hidden="true"><g class="salta" ${S}>
    <path class="gamba" d="M26 60 22 80" stroke="#e63946" stroke-width="7"/><path class="gamba b" d="M40 60 44 80" stroke="#2fb36b" stroke-width="7"/>
    <path d="M12 84Q20 76 26 82L26 86H12ZM42 82Q50 76 58 84V86H42Z" fill="#ffd23f"/>
    <path d="M14 30H52L56 62H10Z" fill="#fff"/>
    <path d="M14 30 24 46 14 62M24 46 33 30 42 46 52 30M24 46 33 62 42 46 56 62" fill="none" stroke-width="2"/>
    <path d="M14 30 24 46 10 62Z" fill="#e63946" stroke-width="2"/><path d="M33 30 42 46 52 30Z" fill="#4f7dff" stroke-width="2"/><path d="M24 46 33 62 42 46 33 30Z" fill="#ffd23f" stroke-width="2"/><path d="M42 46 56 62 52 30Z" fill="#2fb36b" stroke-width="2"/>
    <path d="M52 34 64 18" stroke="#a86bff" stroke-width="6"/><circle cx="65" cy="16" r="4" fill="#ffd9b0"/>
    <path d="M64 16 62-20" stroke="${INK}" stroke-width="1.5"/>
    <path d="M12 30Q18 22 24 30Q30 22 36 30Q42 22 48 30Q54 22 56 30" fill="#fff"/>
    <circle cx="33" cy="16" r="12" fill="#fff"/>
    ${occhio(28,14)}${occhio(38,14)}<circle cx="33" cy="19" r="4" fill="#e63946"/><path d="M27 23Q33 28 39 23" fill="none" stroke="#e63946" stroke-width="2.5"/>
    <path d="M21 10Q10-6 4 2Q14 0 24 6M45 10Q56-6 62 2Q52 0 42 6M24 6Q33-10 42 6" fill="#a86bff"/>
    <circle cx="4" cy="3" r="4" fill="#ffd23f"/><circle cx="62" cy="3" r="4" fill="#ffd23f"/><circle cx="33" cy="-4" r="4" fill="#ffd23f"/>
  </g>
  <g ${S} class="salta"><ellipse cx="62" cy="-28" rx="11" ry="13" fill="#ff3fa4"/><path d="M60-15 64-15 62-12Z" fill="#ff3fa4"/><path d="M57-33Q59-37 62-37" fill="none" stroke="#fff" stroke-width="2"/></g></svg>`;
  const palloncini=`<svg width="90" height="150" viewBox="0 0 90 150" aria-hidden="true"><g ${S}>
    <path d="M44 146Q40 110 24 60M44 146Q46 100 46 46M44 146Q52 110 68 64" fill="none" stroke-width="1.5"/>
    <ellipse cx="24" cy="44" rx="17" ry="20" fill="#e63946"/><ellipse cx="68" cy="48" rx="17" ry="20" fill="#4f7dff"/><ellipse cx="46" cy="26" rx="17" ry="20" fill="#ffd23f"/>
    <path d="M16 34Q18 28 24 27M60 38Q62 32 68 31M38 16Q40 10 46 9" fill="none" stroke="#fff" stroke-width="3"/>
  </g></svg>`;
  function filanti(){
    const cols=['#ff3fa4','#2de2ff','#ffd23f','#5dff7a','#ff8a1f','#a86bff'];let s='';
    for(let i=0;i<48;i++){const x=10+i*40+(i%3)*6,len=3+(i*7)%4,c=cols[i%cols.length];
      let d=`M${x} 0`;for(let k=0;k<len;k++)d+=` q${k%2?-9:9} 6 0 12`;
      s+=`<path class="dondola" style="transform-origin:${x}px 0;animation-delay:${-(i%4)*.5}s" d="${d}" fill="none" stroke="${c}" stroke-width="3.5" stroke-linecap="round"/>`}
    return {h:64,svg:s};
  }
  const cappellino=`<g stroke="${INK}" stroke-width="4" stroke-linejoin="round" transform="rotate(14 96 30)"><path d="M72 34 96-30 120 34Z" fill="#ff3fa4"/><path d="M80 14 112 14M86-2 106-2M90-16 102-16" stroke="#ffd23f" stroke-width="6"/><path d="M72 34 96-30 120 34Z" fill="none"/><circle cx="96" cy="-32" r="8" fill="#2de2ff"/></g>`;

  // --- Pasqua ---
  const coniglio=`<svg width="100" height="96" viewBox="-4 -26 100 96" aria-hidden="true"><g class="salta" ${S}>
    <path d="M50 8Q40-24 50-24Q58-22 58 6Z" fill="#fff"/><path d="M51 2Q46-16 51-17Q54-15 54 2Z" fill="#ffb3c6" stroke="none"/>
    <path d="M60 8Q64-22 72-20Q78-16 66 10Z" fill="#fff"/>
    <ellipse cx="38" cy="42" rx="26" ry="20" fill="#fff"/>
    <circle cx="12" cy="40" r="7" fill="#fff"/>
    <path class="gamba" d="M28 58Q18 66 30 66" fill="#fff"/><path class="gamba b" d="M50 58Q44 68 58 66" fill="#fff"/>
    <circle cx="62" cy="22" r="16" fill="#fff"/>
    ${occhio(67,19,2.2)}<circle cx="77" cy="24" r="2.6" fill="#ffb3c6"/><path d="M70 29Q74 32 77 28" fill="none" stroke-width="2"/>
    <circle cx="62" cy="28" r="3" fill="#ffb3c6" stroke="none"/>
    <path d="M70 44H94L90 62H74Z" fill="#c98a3c"/><path d="M70 44Q82 26 94 44" fill="none" stroke="#c98a3c" stroke-width="3.5"/>
    <ellipse cx="77" cy="42" rx="5" ry="7" fill="#ff8ac4" stroke-width="2"/><ellipse cx="87" cy="42" rx="5" ry="7" fill="#7fd6ff" stroke-width="2"/><ellipse cx="82" cy="39" rx="5" ry="7" fill="#ffe066" stroke-width="2"/>
    <path d="M72 50H92M73 56H91" stroke="#8a5a2b" stroke-width="2"/>
  </g></svg>`;
  const pulcino=`<svg width="56" height="60" viewBox="-2 -6 56 60" aria-hidden="true"><g class="salta" ${S}>
    <path class="gamba" d="M22 44 20 52M20 52H14" stroke="#ff8a1f"/><path class="gamba b" d="M30 44 32 52M32 52H38" stroke="#ff8a1f"/>
    <ellipse cx="26" cy="32" rx="18" ry="15" fill="#ffe066"/>
    <circle cx="32" cy="14" r="12" fill="#ffe066"/>
    <path d="M30 2Q32-6 36 2" fill="none"/>
    ${occhio(36,12,2)}<path d="M43 14 52 17 43 20Z" fill="#ff8a1f"/>
    <path d="M12 30Q18 40 26 34" fill="none" stroke-width="2.5"/>
  </g></svg>`;
  const farfalla=(c1,c2)=>`<svg width="60" height="50" viewBox="-30 -25 60 50" aria-hidden="true"><g ${S} stroke-width="2.5">
    <g class="ala"><path d="M0 0Q-26-30-26-6Q-26 8 0 2Z" fill="${c1}"/><path d="M0 2Q-20 24-10 20Q-2 16 0 4Z" fill="${c2}"/></g>
    <g class="ala b"><path d="M0 0Q26-30 26-6Q26 8 0 2Z" fill="${c1}"/><path d="M0 2Q20 24 10 20Q2 16 0 4Z" fill="${c2}"/></g>
    <ellipse cx="0" cy="4" rx="3" ry="11" fill="${INK}"/><path d="M-1-6Q-6-16-9-17M1-6Q6-16 9-17" fill="none" stroke-width="1.5"/>
  </g></svg>`;
  function uova(){
    const cols=['#ff8ac4','#7fd6ff','#ffe066','#9be37a','#c9a2ff','#ffb366'];
    let s=`<path d="M0 4Q60 16 120 4T240 4T360 4T480 4T600 4T720 4T840 4T960 4T1080 4T1200 4T1320 4T1440 4T1560 4T1680 4T1800 4T1920 4" fill="none" stroke="#8fd18a" stroke-width="2.5"/>`;
    for(let i=0;i<40;i++){const x=24+i*48,y=i%2?8:13,c=cols[i%cols.length],c2=cols[(i+3)%cols.length];
      s+=`<g class="dondola" style="transform-origin:${x}px 4px;animation-delay:${-(i%5)*.4}s"><path d="M${x} 4V${y}" stroke="#8fd18a" stroke-width="2"/>
        <ellipse cx="${x}" cy="${y+12}" rx="9" ry="12" fill="${c}" stroke="${INK}" stroke-width="2"/>
        ${i%3===0?`<path d="M${x-8} ${y+12}l4-4 4 4 4-4 4 4" fill="none" stroke="${c2}" stroke-width="2.5"/>`:i%3===1?`<path d="M${x-8} ${y+9}H${x+8}M${x-8} ${y+16}H${x+8}" stroke="${c2}" stroke-width="3"/>`:`<circle cx="${x-3}" cy="${y+8}" r="2" fill="${c2}"/><circle cx="${x+3}" cy="${y+14}" r="2" fill="${c2}"/><circle cx="${x-2}" cy="${y+18}" r="2" fill="${c2}"/>`}</g>`}
    return {h:40,svg:s};
  }
  const orecchie=`<g stroke="${INK}" stroke-width="4" stroke-linejoin="round"><path d="M52 30Q36-40 56-42Q72-40 68 28Z" fill="#fff"/><path d="M55 18Q46-26 57-30Q64-26 63 18Z" fill="#ffb3c6" stroke="none"/><g transform="rotate(12 100 28)"><path d="M92 30Q88-40 106-42Q124-40 108 28Z" fill="#fff"/><path d="M96 18Q94-26 105-30Q114-26 104 18Z" fill="#ffb3c6" stroke="none"/></g></g>`;

  // --- Estate ---
  const gabbiano=`<svg width="90" height="50" viewBox="-45 -20 90 50" aria-hidden="true"><g ${S}>
    <g class="ala"><path d="M-4 0Q-20-20-42-8Q-24-10-6 6Z" fill="#fff"/><path d="M-34-10Q-40-10-42-8L-36-6Z" fill="${INK}" stroke-width="1"/></g>
    <g class="ala b"><path d="M4 0Q20-20 42-8Q24-10 6 6Z" fill="#fff"/><path d="M34-10Q40-10 42-8L36-6Z" fill="${INK}" stroke-width="1"/></g>
    <ellipse cx="0" cy="4" rx="16" ry="7" fill="#fff"/><circle cx="14" cy="0" r="6" fill="#fff"/>${occhio(16,-1,1.5)}<path d="M19 1 27 3 19 4Z" fill="#ffb400" stroke-width="1.5"/>
  </g></svg>`;
  const pallone=`<svg width="60" height="60" viewBox="-30 -30 60 60" aria-hidden="true"><g class="gira" ${S}>
    <circle r="26" fill="#fff"/><path d="M0-26A26 26 0 0 1 22.5 13L0 0Z" fill="#e63946"/><path d="M22.5 13A26 26 0 0 1-22.5 13L0 0Z" fill="#ffd23f"/><path d="M-22.5 13A26 26 0 0 1 0-26L0 0Z" fill="#4f7dff"/>
    <circle r="26" fill="none"/><circle r="6" fill="#fff"/><path d="M-14-16Q-10-20-4-21" stroke="#fff" stroke-width="3" fill="none"/>
  </g></svg>`;
  const granchio=`<svg width="84" height="58" viewBox="-42 -30 84 58" aria-hidden="true"><g class="salta" ${S}>
    <path class="gamba" d="M-14 8-26 20M-10 10-18 24" stroke="#e63946" stroke-width="4"/><path class="gamba b" d="M14 8 26 20M10 10 18 24" stroke="#e63946" stroke-width="4"/>
    <path d="M-18-2-30-16M18-2 30-16" stroke="#e63946" stroke-width="5"/>
    <path d="M-30-16Q-42-20-36-28Q-32-22-28-24Q-30-28-24-28Q-22-18-30-16Z" fill="#e63946"/><path d="M30-16Q42-20 36-28Q32-22 28-24Q30-28 24-28Q22-18 30-16Z" fill="#e63946"/>
    <ellipse cx="0" cy="4" rx="22" ry="13" fill="#ff5a4f"/>
    <path d="M-6-8V-16M6-8V-16" stroke-width="2.5"/><circle cx="-6" cy="-18" r="4" fill="#fff"/><circle cx="6" cy="-18" r="4" fill="#fff"/>${occhio(-6,-18)}${occhio(6,-18)}
    <path d="M-7 8Q0 13 7 8" fill="none" stroke-width="2.5"/>
  </g></svg>`;
  function bandierine(){
    const cols=['#e63946','#ffd23f','#2de2ff','#5dff7a','#ff8a1f','#ff3fa4'];
    let s=`<path d="M0 4Q40 12 80 4T160 4T240 4T320 4T400 4T480 4T560 4T640 4T720 4T800 4T880 4T960 4T1040 4T1120 4T1200 4T1280 4T1360 4T1440 4T1520 4T1600 4T1680 4T1760 4T1840 4T1920 4" fill="none" stroke="#fff" stroke-width="2"/>`;
    for(let i=0;i<64;i++){const x=i*30+4,y=i%2?6:8;
      s+=`<path class="dondola" style="transform-origin:${x+11}px ${y}px;animation-delay:${-(i%4)*.35}s" d="M${x} ${y}H${x+22}L${x+11} ${y+22}Z" fill="${cols[i%cols.length]}" stroke="${INK}" stroke-width="1.5" stroke-linejoin="round"/>`}
    return {h:34,svg:s};
  }
  const occhiali=`<g stroke="${INK}" stroke-width="4" stroke-linejoin="round"><rect x="46" y="60" width="32" height="22" rx="9" fill="#1f1d2b"/><rect x="82" y="60" width="32" height="22" rx="9" fill="#1f1d2b"/><path d="M78 68H82M46 66 34 62M114 66 126 62" fill="none"/></g><path d="M52 66L60 64M88 66L96 64" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`;

  // --- Halloween ---
  const fantasmino=`<svg width="80" height="90" viewBox="-40 -40 80 90" aria-hidden="true"><g class="salta" ${S}>
    <path d="M-26 40V-6Q-26-36 0-36Q26-36 26-6V40L17 32 9 40 0 32-9 40-17 32Z" fill="#fff"/>
    <path d="M26 0Q38-6 38-18" fill="none" stroke-width="3"/><path d="M-26 0Q-38 6-36 16" fill="none" stroke-width="3"/>
    <ellipse cx="-8" cy="-10" rx="4" ry="6" fill="${INK}"/><ellipse cx="8" cy="-10" rx="4" ry="6" fill="${INK}"/>
    <circle cx="-7" cy="-12" r="1.5" fill="#fff" stroke="none"/><circle cx="9" cy="-12" r="1.5" fill="#fff" stroke="none"/>
    <path d="M-6 4Q0 10 6 4" fill="none" stroke-width="2.5"/><circle cx="-15" cy="0" r="4" fill="#ffb3c6" stroke="none"/><circle cx="15" cy="0" r="4" fill="#ffb3c6" stroke="none"/>
  </g></svg>`;
  const pipistrello=`<svg width="80" height="40" viewBox="-40 -20 80 40" aria-hidden="true"><g ${S} stroke-width="2.5">
    <g class="ala"><path d="M-6 0Q-20-18-38-8Q-30-4-32 4Q-24 0-20 6Q-14 0-6 6Z" fill="#5b3c8c"/></g>
    <g class="ala b"><path d="M6 0Q20-18 38-8Q30-4 32 4Q24 0 20 6Q14 0 6 6Z" fill="#5b3c8c"/></g>
    <ellipse cx="0" cy="2" rx="9" ry="10" fill="#5b3c8c"/><path d="M-7-5-6-14-2-8M7-5 6-14 2-8" fill="#5b3c8c"/>
    <circle cx="-3.5" cy="0" r="2.5" fill="#ffd23f" stroke="none"/><circle cx="3.5" cy="0" r="2.5" fill="#ffd23f" stroke="none"/><path d="M-3 6Q0 8 3 6" fill="none" stroke-width="1.5"/>
  </g></svg>`;
  const gatto=`<svg width="90" height="70" viewBox="-6 -14 90 70" aria-hidden="true"><g class="salta" ${S}>
    <path d="M8 28Q-6 20 2 4Q6 0 6 8Q2 20 14 26" fill="#2b2540"/>
    <path class="gamba" d="M20 36 18 52" stroke="#2b2540" stroke-width="6"/><path class="gamba b" d="M28 36 30 52" stroke="#2b2540" stroke-width="6"/>
    <path class="gamba b" d="M46 36 44 52" stroke="#2b2540" stroke-width="6"/><path class="gamba" d="M54 36 56 52" stroke="#2b2540" stroke-width="6"/>
    <ellipse cx="38" cy="30" rx="24" ry="12" fill="#2b2540"/>
    <path d="M52 8 54-10 62 2 70-10 72 8Z" fill="#2b2540"/>
    <circle cx="62" cy="14" r="14" fill="#2b2540"/>
    <ellipse cx="57" cy="12" rx="3" ry="4" fill="#ffe066" stroke="none"/><ellipse cx="68" cy="12" rx="3" ry="4" fill="#ffe066" stroke="none"/>
    ${occhio(57,12,1.5)}${occhio(68,12,1.5)}
    <path d="M61 19 63 19 62 21Z" fill="#ff9aa2" stroke="none"/><path d="M58 22Q62 25 66 22" fill="none" stroke="#bdb2e0" stroke-width="1.5"/>
    <path d="M48 18H38M48 21 39 24M76 18H86M76 21 85 24" stroke="#bdb2e0" stroke-width="1.2"/>
    <path d="M26 20Q38 14 50 20" fill="none" stroke="#ff8a1f" stroke-width="4"/>
  </g></svg>`;
  function zucche(){
    let s=`<path d="M0 4Q60 16 120 4T240 4T360 4T480 4T600 4T720 4T840 4T960 4T1080 4T1200 4T1320 4T1440 4T1560 4T1680 4T1800 4T1920 4" fill="none" stroke="#3d8a3a" stroke-width="3"/>`;
    for(let i=0;i<30;i++){const x=32+i*64,y=i%2?10:14;
      s+=`<g class="dondola" style="transform-origin:${x}px 4px;animation-delay:${-(i%5)*.4}s"><path d="M${x} 4V${y}" stroke="#3d8a3a" stroke-width="3"/>
        <ellipse cx="${x}" cy="${y+12}" rx="15" ry="11" fill="#ff8a1f" stroke="${INK}" stroke-width="2"/>
        <path d="M${x-5} ${y+2}Q${x-8} ${y+12} ${x-5} ${y+22}M${x+5} ${y+2}Q${x+8} ${y+12} ${x+5} ${y+22}" fill="none" stroke="#c75a00" stroke-width="1.5"/>
        <path d="M${x-8} ${y+8}l3-3 3 3ZM${x+2} ${y+8}l3-3 3 3Z" fill="#ffe066" stroke="${INK}" stroke-width="1"/>
        <path d="M${x-7} ${y+14}Q${x} ${y+21} ${x+7} ${y+14}Q${x} ${y+17} ${x-7} ${y+14}Z" fill="#ffe066" stroke="${INK}" stroke-width="1"/></g>`}
    return {h:42,svg:s};
  }
  const cappelloStrega=`<g stroke="${INK}" stroke-width="4" stroke-linejoin="round"><path d="M50 40Q76-6 74-40Q96-20 110 40Z" fill="#6b3fa0"/><path d="M52 32Q80 24 108 32L110 42Q80 34 50 42Z" fill="#ff8a1f"/><rect x="74" y="28" width="12" height="11" rx="1" fill="#ffd23f" stroke-width="3"/><path d="M22 46Q80 24 138 46Q80 38 22 46Z" fill="#6b3fa0"/></g><path d="M66 10 68 6 70 10 74 11 70 13 68 17 66 13 62 11Z" fill="#ffd23f"/>`;

  /* ================= le feste ================= */
  const FESTE={
    befana:{emoji:'🧹',tag:'#8e44ad',neon:'#b06cff',cielo:'#1c2a6b',
      festone:calze,logo:fazzoletto,fondo:'luna',cade:'caramelle',
      chi:[{svg:befana,moto:'vola',peso:5,frasi:['Buona Befana!','Caramelle per tutti!','Ciao bimbi!','Avete appeso la calza?'],scia:true},
           {svg:palloncini.replace(/#e63946|#4f7dff|#ffd23f/g,c=>({'#e63946':'#ffd23f','#4f7dff':'#e63946','#ffd23f':'#2fb36b'})[c]),moto:'sale',peso:1,frasi:['Whee!']}]},
    carnevale:{emoji:'🎭',tag:'#ff3fa4',neon:'#ff3fa4',cielo:'#5a1070',
      festone:filanti,logo:cappellino,fondo:null,cade:'coriandoli',
      chi:[{svg:pagliaccio,moto:'corre',peso:3,frasi:['Evviva il Carnevale!','A Carnevale ogni scherzo vale!','Ciao, sono Coriandolo!']},
           {svg:palloncini,moto:'sale',peso:2,frasi:['Pop!','Whee!']}]},
    pasqua:{emoji:'🐣',tag:'#2fb36b',neon:'#7fe07a',cielo:'#13506b',
      festone:uova,logo:orecchie,fondo:'arcobaleno',cade:'petali',
      chi:[{svg:coniglio,moto:'salta',peso:3,frasi:['Buona Pasqua!','Ho le uova!','Ciao, sono Batuffolo!']},
           {svg:pulcino,moto:'corre',peso:2,frasi:['Pio pio!','Buona Pasqua!']},
           {svg:farfalla('#ff8ac4','#ffe066'),moto:'vola',peso:2,frasi:['Ciao!'],piccolo:true}]},
    estate:{emoji:'☀️',tag:'#ff8a1f',neon:'#ffb400',cielo:'#a8421a',
      festone:bandierine,logo:occhiali,fondo:'sole',cade:'bolle',
      chi:[{svg:gabbiano,moto:'vola',peso:2,frasi:['Tutti al mare!','Cra cra!'],piccolo:true},
           {svg:pallone,moto:'salta',peso:2,frasi:['Boing!','Passala!']},
           {svg:granchio,moto:'corre',peso:2,frasi:['Che caldo!','Evviva l\'estate!','Clic clac!']}]},
    halloween:{emoji:'🎃',tag:'#ff8a1f',neon:'#ff8a1f',cielo:'#3a1460',
      festone:zucche,logo:cappelloStrega,fondo:'lunapiena',cade:'foglie',
      chi:[{svg:fantasmino,moto:'vola',peso:3,frasi:['Bu! Ciao!','Dolcetto o scherzetto?','Sono Fumetto, un fantasmino buono!']},
           {svg:pipistrello,moto:'vola',peso:2,frasi:['Squit!'],piccolo:true},
           {svg:gatto,moto:'corre',peso:2,frasi:['Miao!','Felice Halloween!']}]}
  };
  const F=FESTE[nome];if(!F)return;

  const css=`
html.festa-${nome}:root:root body{background-image:radial-gradient(ellipse 120% 60% at 50% -10%,${F.cielo} 0,#1a0a3a 48%,transparent 78%),radial-gradient(rgba(255,255,255,.55) 1px,transparent 1.6px),radial-gradient(rgba(45,226,255,.35) 1px,transparent 1.6px)}
html.festa-${nome}:root:root .tag{background:${F.tag};color:#fff;border-color:#fff}
html.festa-${nome}:root:root .tag::after{content:" ${F.emoji}"}
html.festa-${nome} .bf-menu a[aria-current="page"],html.festa-${nome} .bf-menu .bf-toggle{background:${F.tag};color:#fff;box-shadow:0 0 0 2px #000,0 4px 0 #000,0 0 16px ${F.neon}}
.bf-festone{position:absolute;top:0;left:0;right:0;pointer-events:none;z-index:4;overflow:hidden}
.bf-festone svg{display:block;width:100%}
.bf-festone .dondola,.bf-vola .dondola{transform-box:view-box;animation:bfdondola 2.2s ease-in-out infinite alternate}
@keyframes bfdondola{from{transform:rotate(-5deg)}to{transform:rotate(5deg)}}
.bf-fondo{position:fixed;pointer-events:none;z-index:-1}
.bf-fondo.sole,.bf-fondo.luna,.bf-fondo.lunapiena{z-index:2;top:-70px;right:-70px;width:240px;height:240px}
.bf-fondo.luna,.bf-fondo.lunapiena{top:-40px;right:-40px;width:170px;height:170px}
@media (max-width:700px){.bf-fondo.sole{top:-52px;right:-52px;width:140px;height:140px}.bf-fondo.luna,.bf-fondo.lunapiena{top:-34px;right:-34px;width:104px;height:104px}}
.bf-fondo.sole .raggi{transform-origin:50% 50%;animation:bfgira 40s linear infinite}
.bf-fondo.arcobaleno{left:50%;bottom:-10vh;transform:translateX(-50%);width:min(160vw,1400px);height:min(80vw,700px);opacity:.38}
@keyframes bfgira{to{transform:rotate(360deg)}}
#bf-cade{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:8}
.bf-vola{position:fixed;left:0;top:0;z-index:9;pointer-events:auto;cursor:pointer;will-change:transform;-webkit-tap-highlight-color:transparent}
.bf-vola svg{display:block;overflow:visible}
.bf-vola .salta{animation:bfsalta .42s ease-in-out infinite alternate}
.bf-vola .gamba{transform-box:fill-box;transform-origin:50% 0;animation:bfgamba .3s ease-in-out infinite alternate}
.bf-vola .gamba.b{animation-delay:-.3s}
.bf-vola .ala{transform-box:view-box;transform-origin:50% 50%;animation:bfala .28s ease-in-out infinite alternate}
.bf-vola .ala.b{animation-name:bfala2}
.bf-vola .gira{transform-box:fill-box;transform-origin:50% 50%;animation:bfgira 1.2s linear infinite}
@keyframes bfsalta{from{transform:translateY(0)}to{transform:translateY(-8px)}}
@keyframes bfgamba{from{transform:rotate(-22deg)}to{transform:rotate(22deg)}}
@keyframes bfala{from{transform:scaleY(1)}to{transform:scaleY(-.4)}}
@keyframes bfala2{from{transform:scaleY(1)}to{transform:scaleY(-.4)}}
.bf-fumetto{position:fixed;z-index:9;pointer-events:none;font-family:'Bungee',Impact,'Arial Black',sans-serif;font-size:18px;color:${INK};background:#fff;border:3px solid ${INK};border-radius:14px;padding:6px 12px;box-shadow:3px 3px 0 ${INK};white-space:nowrap}
.bf-stella{position:fixed;z-index:9;pointer-events:none;font-size:16px;text-shadow:0 0 6px #fff}
body.playing #bf-cade,body.playing .bf-vola,body.playing .bf-fumetto{display:none}
@media (prefers-reduced-motion:reduce){.bf-festone .dondola,.bf-fondo .raggi{animation:none}}`;

  /* ================= sfondo, festone, logo ================= */
  function fondo(){
    if(!F.fondo||document.querySelector('.bf-fondo'))return;
    const d=document.createElement('div');d.className='bf-fondo '+F.fondo;d.setAttribute('aria-hidden','true');
    if(F.fondo==='sole'){
      let r='';for(let i=0;i<16;i++){const a=i*22.5;r+=`<path d="M100 ${i%2?8:0}L108 30L92 30Z" transform="rotate(${a} 100 100)" fill="${i%2?'#ffb400':'#ffd23f'}"/>`}
      d.innerHTML=`<svg viewBox="0 0 200 200" width="100%" height="100%"><defs><radialGradient id="bfalone"><stop offset="40%" stop-color="#ffd23f" stop-opacity=".55"/><stop offset="100%" stop-color="#ff8a1f" stop-opacity="0"/></radialGradient></defs>
        <circle cx="100" cy="100" r="100" fill="url(#bfalone)"/><g class="raggi">${r}</g>
        <circle cx="100" cy="100" r="58" fill="#ffd23f" stroke="${INK}" stroke-width="4"/><circle cx="100" cy="100" r="46" fill="#ffe066"/>
        <g transform="translate(78 118)"><circle cx="0" cy="0" r="4" fill="${INK}"/><circle cx="26" cy="0" r="4" fill="${INK}"/><path d="M-2 12Q13 24 28 12" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><circle cx="-10" cy="8" r="5" fill="#ff8a5c" opacity=".7"/><circle cx="36" cy="8" r="5" fill="#ff8a5c" opacity=".7"/></g></svg>`;
    }else if(F.fondo==='luna'){
      d.innerHTML=`<svg viewBox="0 0 200 200" width="100%" height="100%"><circle cx="100" cy="100" r="90" fill="#fff8c8" opacity=".12"/><path d="M120 30A72 72 0 1 0 170 140A58 58 0 1 1 120 30Z" fill="#fff3b0" stroke="${INK}" stroke-width="3"/><circle cx="96" cy="120" r="3" fill="${INK}"/><path d="M92 136Q100 142 110 138" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><text x="40" y="40" font-size="18" fill="#fff3b0">✦</text><text x="160" y="190" font-size="14" fill="#fff3b0">✦</text></svg>`;
    }else if(F.fondo==='lunapiena'){
      d.innerHTML=`<svg viewBox="0 0 200 200" width="100%" height="100%"><circle cx="100" cy="100" r="98" fill="#ffb400" opacity=".15"/><circle cx="100" cy="100" r="74" fill="#ffd27a" stroke="${INK}" stroke-width="3"/><circle cx="76" cy="80" r="12" fill="#f0b85a"/><circle cx="124" cy="120" r="9" fill="#f0b85a"/><circle cx="110" cy="70" r="6" fill="#f0b85a"/><path d="M20 150Q60 130 80 170" fill="none" stroke="#2b2540" stroke-width="6" stroke-linecap="round"/></svg>`;
    }else if(F.fondo==='arcobaleno'){
      const c=['#ff4b4b','#ff8a1f','#ffd23f','#5dff7a','#2de2ff','#4f7dff','#a86bff'];let a='';
      c.forEach((col,i)=>{const r=380-i*22;a+=`<path d="M${400-r} 420A${r} ${r} 0 0 1 ${400+r} 420" fill="none" stroke="${col}" stroke-width="22"/>`});
      d.innerHTML=`<svg viewBox="0 0 800 420" width="100%" height="100%">${a}</svg>`;
    }
    document.body.prepend(d);
  }
  function festone(){
    if(!F.festone||document.querySelector('.bf-festone'))return;
    const f=F.festone(),div=document.createElement('div');div.className='bf-festone';div.setAttribute('aria-hidden','true');div.style.height=f.h+'px';
    div.innerHTML=`<svg viewBox="0 0 1920 ${f.h}" height="${f.h}" preserveAspectRatio="xMinYMin slice" style="height:${f.h}px">${f.svg}</svg>`;
    document.body.prepend(div);
  }
  function logo(){
    if(!F.logo)return;
    document.querySelectorAll('svg.logo').forEach(svg=>{
      if(svg.querySelector('.bf-festa-logo'))return;
      svg.style.overflow='visible';
      const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('class','bf-festa-logo');g.innerHTML=F.logo;svg.append(g);
    });
  }

  /* ================= cose che cadono (o salgono) ================= */
  function cade(){
    if(calmo||!F.cade)return;
    const c=document.createElement('canvas');c.id='bf-cade';c.setAttribute('aria-hidden','true');document.body.append(c);
    const x=c.getContext('2d');let W=0,H=0,fl=[];const su=F.cade==='bolle';
    const COL={caramelle:['#e63946','#ffd23f','#2fb36b','#4cc9e0','#ff8a1f','#ff3fa4'],coriandoli:['#ff3fa4','#2de2ff','#ffd23f','#5dff7a','#ff8a1f','#a86bff','#fff'],
      petali:['#ffb3c6','#fff','#ffe066','#ffd0e0','#c9a2ff'],foglie:['#ff8a1f','#e0552b','#c98a3c','#ffb400','#b5382b'],bolle:['#bdf3ff']};
    const cols=COL[F.cade];
    function size(){const dpr=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);
      const dens=F.cade==='coriandoli'?9000:F.cade==='bolle'?30000:20000;
      const n=Math.round(Math.min(110,Math.max(14,W*H/dens)));while(fl.length<n)fl.push(nuovo(true));fl.length=n}
    function nuovo(ovunque){return{x:Math.random()*W,y:ovunque?Math.random()*H:(su?H+20:-14),
      r:F.cade==='bolle'?6+Math.random()*12:F.cade==='coriandoli'?2.5+Math.random()*2.5:5+Math.random()*4,
      v:(su?-1:1)*(F.cade==='coriandoli'?40+Math.random()*50:16+Math.random()*26),f:Math.random()*6.28,s:.6+Math.random()*1.4,
      a:Math.random()*6.28,va:(Math.random()-.5)*3,c:cols[Math.floor(Math.random()*cols.length)],stella:F.cade==='caramelle'&&Math.random()<.25}}
    function disegna(p){
      x.save();x.translate(p.x,p.y);x.rotate(p.a);x.lineWidth=1.5;x.strokeStyle=INK;x.fillStyle=p.c;
      switch(F.cade){
        case 'caramelle':
          if(p.stella){x.fillStyle='#fff3b0';x.beginPath();for(let i=0;i<10;i++){const rr=i%2?p.r*.45:p.r;x.lineTo(Math.cos(i*.628)*rr,Math.sin(i*.628)*rr)}x.closePath();x.fill();break}
          x.beginPath();x.moveTo(-p.r*.9,0);x.lineTo(-p.r*1.7,-p.r*.6);x.lineTo(-p.r*1.7,p.r*.6);x.closePath();x.moveTo(p.r*.9,0);x.lineTo(p.r*1.7,-p.r*.6);x.lineTo(p.r*1.7,p.r*.6);x.closePath();x.fill();x.stroke();
          x.beginPath();x.ellipse(0,0,p.r,p.r*.75,0,0,6.283);x.fill();x.stroke();
          x.strokeStyle='rgba(255,255,255,.8)';x.lineWidth=2;x.beginPath();x.moveTo(-p.r*.4,-p.r*.3);x.lineTo(p.r*.1,-p.r*.45);x.stroke();break;
        case 'coriandoli':
          x.scale(1,Math.abs(Math.sin(p.f*2))*.8+.2);x.beginPath();x.arc(0,0,p.r,0,6.283);x.fill();break;
        case 'petali':
          for(let i=0;i<5;i++){x.beginPath();x.ellipse(Math.cos(i*1.2566)*p.r*.7,Math.sin(i*1.2566)*p.r*.7,p.r*.6,p.r*.42,i*1.2566,0,6.283);x.fill()}
          x.fillStyle='#ffd23f';x.beginPath();x.arc(0,0,p.r*.35,0,6.283);x.fill();break;
        case 'foglie':
          x.scale(1,Math.abs(Math.sin(p.f))*.6+.4);x.beginPath();x.moveTo(-p.r*1.4,0);x.quadraticCurveTo(0,-p.r*1.1,p.r*1.4,0);x.quadraticCurveTo(0,p.r*1.1,-p.r*1.4,0);x.fill();x.stroke();
          x.beginPath();x.moveTo(-p.r*1.6,0);x.lineTo(p.r*1.2,0);x.stroke();break;
        case 'bolle':
          x.rotate(-p.a);x.strokeStyle='rgba(190,245,255,.75)';x.lineWidth=1.6;x.fillStyle='rgba(190,245,255,.10)';x.beginPath();x.arc(0,0,p.r,0,6.283);x.fill();x.stroke();
          x.strokeStyle='rgba(255,255,255,.9)';x.lineWidth=2;x.beginPath();x.arc(0,0,p.r*.65,3.6,4.4);x.stroke();break;
      }
      x.restore();
    }
    let t0=performance.now();
    function frame(t){const dt=Math.min(.05,(t-t0)/1000);t0=t;
      if(!document.hidden&&!document.body.classList.contains('playing')){
        x.clearRect(0,0,W,H);
        for(const p of fl){p.y+=p.v*dt;p.f+=p.s*dt;p.a+=p.va*dt;p.x+=Math.sin(p.f)*(F.cade==='foglie'?30:14)*dt;
          if(su?p.y<-24:p.y>H+14)Object.assign(p,nuovo(false));disegna(p)}
      }
      requestAnimationFrame(frame)}
    addEventListener('resize',size);size();requestAnimationFrame(frame);
  }

  /* ================= chi passa ================= */
  function fumetto(el,frasi){
    const r=el.getBoundingClientRect(),b=document.createElement('div');b.className='bf-fumetto';
    b.textContent=frasi[Math.floor(Math.random()*frasi.length)];document.body.append(b);
    b.style.left=Math.max(8,Math.min(innerWidth-b.offsetWidth-8,r.left+r.width/2-b.offsetWidth/2))+'px';b.style.top=Math.max(8,r.top-44)+'px';
    setTimeout(()=>b.remove(),1700);
  }
  const SEGNI={befana:['✦','★'],carnevale:['✦','●'],pasqua:['✿','✦'],estate:['✦','○'],halloween:['✦','★']};
  function stelline(el,quante){
    const r=el.getBoundingClientRect(),segni=SEGNI[nome];
    for(let i=0;i<quante;i++){const s=document.createElement('div');s.className='bf-stella';s.textContent=segni[i%2];s.style.color=['#ffd23f','#ff3fa4','#2de2ff','#5dff7a'][i%4];
      s.style.left=(r.left+Math.random()*r.width)+'px';s.style.top=(r.top+r.height*(.3+Math.random()*.6))+'px';document.body.append(s);
      const a=s.animate([{transform:'translate(0,0) scale(1)',opacity:1},{transform:`translate(${(Math.random()-.5)*40}px,${30+Math.random()*40}px) scale(.3)`,opacity:0}],{duration:900+Math.random()*500,easing:'ease-out'});
      a.onfinish=()=>s.remove()}
  }
  function scegli(){const tot=F.chi.reduce((s,c)=>s+c.peso,0);let r=Math.random()*tot;for(const c of F.chi){if((r-=c.peso)<0)return c}return F.chi[0]}
  let inVolo=false;
  function passa(i){
    if(inVolo||document.hidden||document.body.classList.contains('playing'))return;
    const chi=typeof i==='number'?F.chi[i%F.chi.length]:scegli();
    const W=innerWidth,H=innerHeight,verso=Math.random()<.5?1:-1;
    const el=document.createElement('div');el.className='bf-vola';el.setAttribute('aria-hidden','true');el.innerHTML=chi.svg;
    document.body.append(el);inVolo=true;
    const w=el.offsetWidth,h=el.offsetHeight,sx=chi.moto==='sale'?1:verso;
    const da=verso===1?-w-20:W+20,a=verso===1?W+20:-w-20;
    let kf,dur;
    if(chi.moto==='vola'){ // in alto, con un'onda
      const y=H*(.1+Math.random()*.25),amp=20+Math.random()*30;dur=Math.max(chi.piccolo?5000:6500,W*(chi.piccolo?6:7.5));
      kf=[0,.25,.5,.75,1].map((p,k)=>({transform:`translate(${da+(a-da)*p}px,${y+(k%2?-amp:amp)*(k===0||k===4?0:1)}px) scaleX(${sx}) rotate(${k%2?-4:3}deg)`}));
    }else if(chi.moto==='corre'){ // cammina in basso
      const y=H-h-6;dur=Math.max(6000,W*10);
      kf=[{transform:`translate(${da}px,${y}px) scaleX(${sx})`},{transform:`translate(${a}px,${y}px) scaleX(${sx})`}];
    }else if(chi.moto==='salta'){ // saltella in basso
      const y=H-h-6,n=Math.max(4,Math.round(W/160));dur=Math.max(5000,W*8);kf=[];
      for(let k=0;k<=n*2;k++){const p=k/(n*2);kf.push({transform:`translate(${da+(a-da)*p}px,${y-(k%2?90:0)}px) scaleX(${sx})`,easing:k%2?'ease-in':'ease-out'})}
    }else{ // sale dal basso verso il cielo
      const x0=W*(.15+Math.random()*.7);dur=Math.max(7000,H*11);
      kf=[0,.33,.66,1].map((p,k)=>({transform:`translate(${x0+(k%2?30:-30)}px,${H+20-(H+h+60)*p}px)`}));
    }
    const an=el.animate(kf,{duration:dur,easing:'linear'});
    const scia=chi.scia?setInterval(()=>stelline(el,2),160):null;
    el.addEventListener('click',()=>{fumetto(el,chi.frasi);stelline(el,10)});
    const chiacchiera=setTimeout(()=>{if(Math.random()<.6)fumetto(el,chi.frasi)},dur*(.35+Math.random()*.2));
    an.onfinish=an.oncancel=()=>{clearInterval(scia);clearTimeout(chiacchiera);el.remove();inVolo=false};
  }
  function programma(primo){setTimeout(()=>{passa();programma(false)},primo?2000+Math.random()*2000:6000+Math.random()*8000)}

  function avvia(){
    const st=document.createElement('style');st.id='bf-feste-css';st.textContent=css;document.head.append(st);
    document.documentElement.classList.add('festa-'+nome);
    fondo();festone();logo();cade();
    if(!calmo)programma(true);
    window.BFFeste={festa:nome,passa}; // per provare dalla console: BFFeste.passa(0)
  }
  function controlla(){
    if(chiesta)return avvia();
    fetch('impostazioni.json',{cache:'no-store'}).then(r=>r.ok?r.json():{}).catch(()=>({})).then(c=>{if(c.feste!==false)avvia()});
  }
  document.readyState==='loading'?document.addEventListener('DOMContentLoaded',controlla):controlla();
})();
