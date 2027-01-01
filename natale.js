/* Natale a Barbafiamme 🎄
   Neve, lucine, colori natalizi e, ogni tanto, Babbo Natale in slitta, un elfo o una renna che attraversano lo schermo.
   Si accende da solo dal 1° dicembre al 1° gennaio (dal 2 gennaio arriva la Befana, in feste.js). Per spegnerlo prima: in impostazioni.json metti  "natale": false
   Si mette in ogni pagina con <script src="natale.js?v=1"></script> (dopo menu.js). Non tocca i giochi. */
(function(){
  const d=new Date(),m=d.getMonth(),g=d.getDate();
  const periodo=((m===11)||(m===0&&g<=1))&&!/[?&]festa=/.test(location.search);
  const forza=/[?&](natale=1|festa=natale)\b/.test(location.search);   // per provarlo fuori stagione: pagina.html?natale=1
  if(!periodo&&!forza)return;
  const calmo=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  const INK='#1f1d2b';

  const css=`
html.natale{--board:#dcedf5;--dot:#ffffff;--sun:#ffcf3f}
html.natale .tag{background:#c1121f;color:#fff;border-color:#fff}
html.natale .tag::after{content:" 🎄"}
html.natale .bf-menu a[aria-current="page"],html.natale .bf-menu .bf-toggle{background:#e0182b;color:#fff;box-shadow:0 0 0 2px #000,0 4px 0 #000,0 0 16px rgba(255,60,80,.75)}
html.natale .bf-menu a:hover{box-shadow:0 0 0 2px #5dff7a,0 4px 0 #000,0 0 14px rgba(93,255,122,.55)}
.bf-luci{position:absolute;top:0;left:0;right:0;height:30px;pointer-events:none;z-index:4;overflow:hidden}
.bf-luci svg{display:block;width:100%;height:30px}
.bf-luci .l{animation:bfluce 1.8s steps(2,jump-none) infinite}
.bf-luci .l:nth-child(3n+1){animation-delay:-.6s}.bf-luci .l:nth-child(3n+2){animation-delay:-1.2s}
@keyframes bfluce{0%{opacity:1}100%{opacity:.35}}
.bf-cappello{position:absolute;pointer-events:none;z-index:2}
#bf-neve{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:8}
.bf-vola{position:fixed;left:0;top:0;z-index:9;pointer-events:auto;cursor:pointer;will-change:transform;-webkit-tap-highlight-color:transparent}
.bf-vola svg{display:block;overflow:visible}
.bf-vola .salta{animation:bfsalta .42s ease-in-out infinite alternate}
.bf-vola .gamba{transform-box:fill-box;transform-origin:50% 0;animation:bfgamba .3s ease-in-out infinite alternate}
.bf-vola .gamba.b{animation-delay:-.3s}
@keyframes bfsalta{from{transform:translateY(0)}to{transform:translateY(-10px)}}
@keyframes bfgamba{from{transform:rotate(-22deg)}to{transform:rotate(22deg)}}
.bf-fumetto{position:fixed;z-index:9;pointer-events:none;font-family:'Bungee',Impact,'Arial Black',sans-serif;font-size:18px;color:${INK};background:#fff;border:3px solid ${INK};border-radius:14px;padding:6px 12px;box-shadow:3px 3px 0 ${INK};white-space:nowrap}
.bf-stella{position:fixed;z-index:9;pointer-events:none;color:#ffd23f;font-size:16px;text-shadow:0 0 6px #fff}
body.playing #bf-neve,body.playing .bf-vola,body.playing .bf-fumetto{display:none}
@media (prefers-reduced-motion:reduce){.bf-luci .l{animation:none}}`;

  /* ---------- disegni (SVG) ---------- */
  function renna(x,lampo){ // renna generica che guarda a destra; con lampo=true è Lampo, la renna con la stellina tra le corna
    return `<g transform="translate(${x},0)" stroke="${INK}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
      <path d="M62 4 58-8M60-2 53-5M68 4 70-9M69-3 76-6" fill="none" stroke="#7a4a1e" stroke-width="3.5"/>
      <path class="gamba" d="M26 38 20 56" fill="none" stroke="#6b3f17" stroke-width="5"/>
      <path class="gamba b" d="M33 40 33 57" fill="none" stroke="#6b3f17" stroke-width="5"/>
      <path class="gamba b" d="M49 40 55 56" fill="none" stroke="#6b3f17" stroke-width="5"/>
      <path class="gamba" d="M55 38 63 52" fill="none" stroke="#6b3f17" stroke-width="5"/>
      <ellipse cx="40" cy="31" rx="23" ry="12" fill="#a0652d"/>
      <path d="M17 27 10 22" fill="none" stroke-width="4"/>
      <path d="M54 27Q60 18 62 12L70 14Q66 26 60 34Z" fill="#a0652d"/>
      <ellipse cx="69" cy="11" rx="10" ry="7" fill="#a0652d"/>
      <path d="M60 6 54 2 59 10" fill="#a0652d"/>
      <circle cx="79" cy="12" r="3" fill="${INK}"/>
      <circle cx="70" cy="9" r="1.6" fill="${INK}" stroke="none"/>
      <path d="M44 22Q52 30 58 26" fill="none" stroke="#c1121f" stroke-width="4"/>
      <circle cx="51" cy="27" r="2.6" fill="#ffd23f" stroke-width="2"/>
      ${lampo?`<circle cx="64" cy="-10" r="11" fill="#fff3a0" stroke="none" opacity=".7"><animate attributeName="r" values="8;13;8" dur="1.2s" repeatCount="indefinite"/></circle><path d="M64-20 67-13 74-12 69-7 70 0 64-4 58 0 59-7 54-12 61-13Z" fill="#ffd23f" stroke-width="2"/>`:''}
    </g>`;
  }
  const slitta=`<svg width="300" height="100" viewBox="0 -24 300 100" aria-hidden="true">
    <path d="M78 18Q140 6 186 26M78 22Q170 14 262 26" fill="none" stroke="#7a4a1e" stroke-width="2.5"/>
    <g class="salta">${renna(118,false)}${renna(196,false)}</g>
    <g stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
      <path d="M6 4Q4-22 26-18L32 4Z" fill="#7a4a1e"/><path d="M12-14 28-4M10-4 30 0" stroke="#5a3412" stroke-width="2" fill="none"/>
      <rect x="20" y="-16" width="11" height="9" rx="2" fill="#2fb36b"/><rect x="10" y="-22" width="9" height="8" rx="2" fill="#4cc9e0"/>
      <circle cx="56" cy="-4" r="15" fill="#d62839"/>
      <circle cx="58" cy="-24" r="10" fill="#ffd9b0"/>
      <path d="M48-20Q58 4 68-20Q66-10 58-8Q50-10 48-20Z" fill="#fff"/>
      <path d="M48-28Q56-44 72-40L66-28Z" fill="#d62839"/><circle cx="74" cy="-40" r="4" fill="#fff"/>
      <path d="M46-28H70" stroke="#fff" stroke-width="6"/><path d="M46-28H70" fill="none" stroke-width="1"/>
      <circle cx="61" cy="-26" r="1.6" fill="${INK}" stroke="none"/>
      <path d="M66-4 80 2" stroke="#d62839" stroke-width="7"/><circle cx="82" cy="3" r="3.5" fill="#fff"/>
      <path d="M4 6H84Q96 6 92 30H18Q2 30 4 6Z" fill="#d62839"/>
      <path d="M14 16H86" stroke="#ffd23f" stroke-width="3"/>
      <path d="M24 30 22 42M76 30 78 42" fill="none"/>
      <path d="M0 42H94Q108 42 104 30" fill="none" stroke="#ffd23f" stroke-width="5"/>
    </g></svg>`;
  const elfo=`<svg width="64" height="84" viewBox="-4 -14 64 84" aria-hidden="true"><g class="salta" stroke="${INK}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
      <path class="gamba" d="M22 52 20 64" stroke="#d62839" stroke-width="6"/><path class="gamba b" d="M32 52 34 64" stroke="#fff" stroke-width="6"/>
      <path d="M12 66Q20 62 24 66M30 66Q38 62 44 60" fill="none" stroke="#2fb36b" stroke-width="5"/>
      <path d="M14 34Q27 28 40 34L42 54H12Z" fill="#2fb36b"/>
      <path d="M13 46H41" stroke-width="5"/><rect x="24" y="43" width="6" height="6" fill="#ffd23f" stroke-width="2"/>
      <path d="M8 26 2 18 12 22M46 26 52 18 42 22" fill="#ffd9b0"/>
      <circle cx="27" cy="25" r="11" fill="#ffd9b0"/>
      <circle cx="23" cy="24" r="1.6" fill="${INK}" stroke="none"/><circle cx="31" cy="24" r="1.6" fill="${INK}" stroke="none"/>
      <path d="M23 30Q27 33 31 30" fill="none" stroke-width="2"/>
      <path d="M14 18Q22-6 50-8Q34 4 40 18Z" fill="#2fb36b"/><circle cx="51" cy="-8" r="4" fill="#ffd23f"/>
      <path d="M14 18H40" stroke="#d62839" stroke-width="5"/>
      <rect x="38" y="32" width="18" height="16" rx="2" fill="#c1121f"/><path d="M47 32V48M38 40H56" stroke="#ffd23f" stroke-width="3"/>
    </g></svg>`;
  const rennaSola=`<svg width="96" height="86" viewBox="0 -24 96 86" aria-hidden="true"><g class="salta">${renna(4,true)}</g></svg>`;

  /* ---------- lucine e cappello ---------- */
  function luci(){
    if(document.querySelector('.bf-luci'))return;
    const cols=['#e63946','#ffd23f','#2fb36b','#4cc9e0','#ff8a1f'];let s='<path d="M0 6Q30 20 60 6T120 6T180 6T240 6T300 6T360 6T420 6T480 6T540 6T600 6T660 6T720 6T780 6T840 6T900 6T960 6T1020 6T1080 6T1140 6T1200 6T1260 6T1320 6T1380 6T1440 6T1500 6T1560 6T1620 6T1680 6T1740 6T1800 6T1860 6T1920 6" fill="none" stroke="#1f5130" stroke-width="2.5"/>';
    for(let i=0;i<64;i++){const x=15+i*30,y=6+(i%2?0:7);s+=`<g class="l"><rect x="${x-2}" y="${y}" width="4" height="4" fill="${INK}"/><ellipse cx="${x}" cy="${y+10}" rx="5" ry="7" fill="${cols[i%cols.length]}" stroke="${INK}" stroke-width="1.5"/></g>`}
    const div=document.createElement('div');div.className='bf-luci';div.setAttribute('aria-hidden','true');
    div.innerHTML=`<svg viewBox="0 0 1920 30" preserveAspectRatio="xMinYMin slice">${s}</svg>`;
    document.body.prepend(div);
  }
  function cappello(){ // cappello di Babbo Natale sul logo (dentro l'SVG del logo)
    document.querySelectorAll('svg.logo').forEach(svg=>{
      if(svg.querySelector('.bf-cap'))return;
      svg.style.overflow='visible';
      const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('class','bf-cap');
      g.innerHTML=`<g stroke="${INK}" stroke-width="4" stroke-linejoin="round"><path d="M38 34Q60-6 104 2Q128 6 136 30Q122 16 112 22L118 40Z" fill="#d62839"/><circle cx="136" cy="32" r="9" fill="#fff"/><path d="M30 40Q80 22 126 40L124 52Q80 36 32 54Z" fill="#fff"/></g>`;
      svg.append(g);
    });
  }

  /* ---------- neve ---------- */
  function neve(){
    if(calmo)return;
    const c=document.createElement('canvas');c.id='bf-neve';c.setAttribute('aria-hidden','true');document.body.append(c);
    const x=c.getContext('2d');let W=0,H=0,dpr=1,fl=[];
    function size(){dpr=Math.min(2,window.devicePixelRatio||1);W=innerWidth;H=innerHeight;c.width=W*dpr;c.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0);
      const n=Math.round(Math.min(90,Math.max(30,W*H/14000)));
      while(fl.length<n)fl.push(nuovo(true));fl.length=n}
    function nuovo(ovunque){return{x:Math.random()*W,y:ovunque?Math.random()*H:-8,r:1.4+Math.random()*2.8,v:18+Math.random()*34,f:Math.random()*6.28,s:.6+Math.random()*1.2}}
    let t0=performance.now();
    function frame(t){const dt=Math.min(.05,(t-t0)/1000);t0=t;
      if(!document.hidden&&!document.body.classList.contains('playing')){
        x.clearRect(0,0,W,H);x.fillStyle='rgba(255,255,255,.92)';x.strokeStyle='rgba(120,160,190,.55)';x.lineWidth=1;
        for(const p of fl){p.y+=p.v*dt;p.f+=p.s*dt;p.x+=Math.sin(p.f)*12*dt;if(p.y>H+8){Object.assign(p,nuovo(false))}
          x.beginPath();x.arc(p.x,p.y,p.r,0,6.283);x.fill();x.stroke()}
      }
      requestAnimationFrame(frame)}
    addEventListener('resize',size);size();requestAnimationFrame(frame);
  }

  /* ---------- chi passa ---------- */
  const FRASI={slitta:['Oh oh oh!','Buon Natale!','Tanti regali!'],elfo:['Ciao!','Ho un regalo!','Evviva!'],renna:['Sono Lampo!','Ciao, sono Lampo!','Buon Natale da Lampo!']};
  function fumetto(el,tipo){
    const r=el.getBoundingClientRect(),b=document.createElement('div');b.className='bf-fumetto';
    const f=FRASI[tipo];b.textContent=f[Math.floor(Math.random()*f.length)];
    b.style.left=Math.max(8,Math.min(innerWidth-170,r.left+r.width/2-60))+'px';b.style.top=Math.max(8,r.top-44)+'px';
    document.body.append(b);setTimeout(()=>b.remove(),1600);
  }
  function stelline(el,quante){
    const r=el.getBoundingClientRect();
    for(let i=0;i<quante;i++){const s=document.createElement('div');s.className='bf-stella';s.textContent=Math.random()<.5?'✦':'❄';
      s.style.left=(r.left+Math.random()*r.width)+'px';s.style.top=(r.top+r.height*(.3+Math.random()*.6))+'px';document.body.append(s);
      const a=s.animate([{transform:'translate(0,0) scale(1)',opacity:1},{transform:`translate(${(Math.random()-.5)*40}px,${30+Math.random()*40}px) scale(.3)`,opacity:0}],{duration:900+Math.random()*500,easing:'ease-out'});
      a.onfinish=()=>s.remove()}
  }
  let inVolo=false;
  function passa(tipo){
    if(inVolo||document.hidden||document.body.classList.contains('playing'))return;
    tipo=tipo||(()=>{const r=Math.random();return r<.45?'slitta':r<.75?'elfo':'renna'})();
    const W=innerWidth,H=innerHeight,verso=Math.random()<.5?1:-1;
    const el=document.createElement('div');el.className='bf-vola';el.setAttribute('aria-hidden','true');
    el.innerHTML=tipo==='slitta'?slitta:tipo==='elfo'?elfo:rennaSola;
    document.body.append(el);inVolo=true;
    const w=el.offsetWidth,h=el.offsetHeight,sx=verso===1?1:-1;
    const da=verso===1?-w-20:W+20,a=verso===1?W+20:-w-20;
    let kf,dur;
    if(tipo==='slitta'){ // vola in alto, con un'onda
      const y=H*(.08+Math.random()*.22),amp=20+Math.random()*30;dur=Math.max(6000,W*7);
      kf=[0,.25,.5,.75,1].map((p,i)=>({transform:`translate(${da+(a-da)*p}px,${y+(i%2?-amp:amp)*(i===0||i===4?0:1)}px) scaleX(${sx}) rotate(${i%2?-4:3}deg)`}));
    }else if(tipo==='elfo'){ // corre in basso
      const y=H-h-6;dur=Math.max(5500,W*9);
      kf=[{transform:`translate(${da}px,${y}px) scaleX(${sx})`},{transform:`translate(${a}px,${y}px) scaleX(${sx})`}];
    }else{ // la renna fa due grandi salti
      const y=H*(.55+Math.random()*.2);dur=Math.max(4500,W*6);
      kf=[0,.25,.5,.75,1].map((p,i)=>({transform:`translate(${da+(a-da)*p}px,${y-(i%2?110:0)}px) scaleX(${sx})`}));
    }
    const an=el.animate(kf,{duration:dur,easing:'linear'});
    const scia=tipo==='slitta'?setInterval(()=>stelline(el,2),160):null;
    let detto=false;
    el.addEventListener('click',()=>{fumetto(el,tipo);stelline(el,10)});
    const chiacchiera=setTimeout(()=>{if(!detto&&Math.random()<.6){detto=true;fumetto(el,tipo)}},dur*(.35+Math.random()*.2));
    an.onfinish=an.oncancel=()=>{clearInterval(scia);clearTimeout(chiacchiera);el.remove();inVolo=false};
  }
  function programma(primo){setTimeout(()=>{passa();programma(false)},primo?2000+Math.random()*2000:6000+Math.random()*8000)}

  function avvia(){
    const st=document.createElement('style');st.id='bf-natale-css';st.textContent=css;document.head.append(st);
    document.documentElement.classList.add('natale');
    luci();cappello();neve();
    if(!calmo)programma(true);
    window.BFNatale={passa}; // per provare dalla console: BFNatale.passa('slitta')
  }
  function controlla(){
    if(forza)return avvia();
    fetch('impostazioni.json',{cache:'no-store'}).then(r=>r.ok?r.json():{}).catch(()=>({})).then(c=>{if(c.natale!==false)avvia()});
  }
  document.readyState==='loading'?document.addEventListener('DOMContentLoaded',controlla):controlla();
})();
