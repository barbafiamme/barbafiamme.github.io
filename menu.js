/* Menu di Barbafiamme: riempie <nav class="bf-menu" data-page="..."></nav> su ogni pagina.
   Su computer: una riga di pulsanti. Su telefono: un pulsante "Menu" che apre una griglia di pulsanti grandi. */
(function(){
  /* Icone in pixel art da sala giochi: ogni lettera è un quadretto colorato (il punto è vuoto). */
  const PAL={R:'#ff2a6d',Y:'#faff00',O:'#ff7b00',W:'#ffffff',C:'#00f0ff',D:'#1a0f2e',G:'#39ff14',P:'#ff2bd6',V:'#b026ff',S:'#e8e8ff',T:'#ffb347',K:'#12082a'};
  const GLOW={home:'#ff2bd6',amici:'#ff2a6d',record:'#faff00',disegni:'#00f0ff',crea:'#39ff14'};
  const PIX={
    home:['.PPPPPPPPPP.','.PYYYYYYYYP.','.VVVVVVVVVV.','.VKKKKKKKKV.','.VKCCCCCCKV.','.VKCWCCCCKV.','.VKCCCCCCKV.','.VKKKKKKKKV.','VVVGVVVVPVVV','VVVVVVVVVVVV','.VVVVOOVVVV.','.VVVVVVVVVV.'],
    amici:['....RRRR....','...RWWRRR...','...RWRRRR...','...RRRRRR...','....RRRR....','.....SS.....','.....SS.....','.....SS.....','..VVVVVVVV..','.VVVVVVVVVV.','VVCVVVVVPVVV','VVVVVVVVVVVV'],
    record:['.YYYYYYYYYY.','YYWWYYYYYYYY','Y.YWYYYYYY.Y','Y.YWYYYYYY.Y','Y.YYYYYYYY.Y','.YYYYYYYYYY.','..YYYYYYYY..','....YYYY....','.....YY.....','....OOOO....','...OOOOOO...','..OOOOOOOO..'],
    disegni:['.........PP.','........PPPP','.......CPPPP','......CCCPP.','.....CCCCC..','....CCCCC...','...CCCCC....','..TCCCC.....','.TTTCC......','.TTTT.......','PPTT........','PP..........'],
    crea:['............','..G......G..','...G....G...','..GGGGGGGG..','.GGWGGGGWGG.','.GGDGGGGDGG.','GGGGGGGGGGGG','G.GGGGGGGG.G','G.G......G.G','...GG..GG...','............','............']
  };
  function pix(name){
    let r='';PIX[name].forEach((row,y)=>{let x=0;while(x<row.length){const c=row[x];let n=1;while(row[x+n]===c)n++;if(c!=='.')r+=`<rect x="${x}" y="${y}" width="${n}" height="1" fill="${PAL[c]}"/>`;x+=n}});
    return `<svg viewBox="-1 -1 14 14" class="bf-px" style="--g:${GLOW[name]}" aria-hidden="true" focusable="false"><g fill="#000" opacity=".9" transform="translate(1 1)">${r.replace(/fill="[^"]+"/g,'')}</g>${r}</svg>`;
  }
  const ITEMS=[
    ['home','index.html','Home'],
    ['amici','amici.html','Piccoli Inventori'],
    ['record','record.html','Sala dei Record'],
    ['disegni','disegni.html','Disegni'],
    ['crea','crea.html','Crea il tuo gioco']
  ];
  const css=`
.bf-menu{width:100%;font-family:'Bungee','Baloo 2','Trebuchet MS',system-ui,sans-serif}
.bf-menu ul{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:10px}
.bf-menu a,.bf-menu .bf-toggle{display:inline-flex;align-items:center;gap:7px;font-family:inherit;font-weight:400;font-size:15px;line-height:1.2;color:#f4eeff;text-decoration:none;background:#1a1236;border:3px solid #000;border-radius:10px;padding:7px 12px;box-shadow:0 0 0 2px #4a3f7a,0 4px 0 #000;white-space:nowrap;cursor:pointer;text-shadow:0 1px 0 #000}
.bf-menu a:hover{box-shadow:0 0 0 2px #2de2ff,0 4px 0 #000,0 0 14px rgba(45,226,255,.55)}
.bf-menu a:active,.bf-menu .bf-toggle:active{transform:translateY(3px);box-shadow:0 0 0 2px #4a3f7a,0 1px 0 #000}
.bf-menu a[aria-current="page"]{background:#ffd23f;color:#000;text-shadow:none;box-shadow:0 0 0 2px #000,0 4px 0 #000,0 0 16px rgba(255,210,63,.75)}
.bf-menu a:focus-visible,.bf-menu .bf-toggle:focus-visible{outline:3px dashed #ffd23f;outline-offset:3px}
.bf-menu .bf-toggle{display:none}
.bf-menu .bf-px{width:24px;height:24px;flex:none;display:block;overflow:visible;shape-rendering:crispEdges;image-rendering:pixelated;filter:drop-shadow(0 0 1.5px var(--g)) drop-shadow(0 0 5px var(--g))}
.bf-menu a:hover .bf-px{filter:drop-shadow(0 0 2px var(--g)) drop-shadow(0 0 9px var(--g)) brightness(1.15)}
.bf-menu .bf-ico-px{display:block;line-height:0}
.bf-menu .bf-lab{display:inline-flex;align-items:center;gap:8px}
.bf-menu a:hover .bf-px,.bf-menu a:focus-visible .bf-px{animation:bf-hop .5s steps(2,start) infinite}
.bf-menu a[aria-current="page"] .bf-px,.bf-menu .bf-toggle .bf-px{background:#140d2c;border-radius:5px;padding:3px;box-shadow:0 0 0 2px #000,inset 0 0 6px rgba(45,226,255,.35)}
@keyframes bf-hop{50%{transform:translateY(-3px)}}
@media (prefers-reduced-motion:reduce){.bf-menu a:hover .bf-px,.bf-menu a:focus-visible .bf-px{animation:none}}
@media (max-width:640px){
  .bf-menu .bf-toggle{display:flex;width:100%;justify-content:space-between;font-size:17px;padding:11px 14px;background:#ffd23f;color:#000;text-shadow:none;box-shadow:0 0 0 2px #000,0 4px 0 #000,0 0 16px rgba(255,210,63,.6)}
  .bf-menu .bf-toggle .bf-ico{font-size:22px;line-height:1}
  .bf-menu ul{display:none;margin-top:12px;grid-template-columns:1fr 1fr;gap:12px}
  .bf-menu.open ul{display:grid}
  .bf-menu li{min-width:0}
  .bf-menu ul a{width:100%;box-sizing:border-box;flex-direction:column;justify-content:center;gap:3px;min-height:78px;padding:8px 6px;font-size:14px;white-space:normal;text-align:center;line-height:1.15}
  .bf-menu ul a .bf-px{width:34px;height:34px}
  .bf-menu li:last-child:nth-child(odd){grid-column:1/-1}
}`;
  function build(nav,n){
    if(!document.getElementById('bf-menu-css')){const s=document.createElement('style');s.id='bf-menu-css';s.textContent=css;document.head.append(s)}
    const page=nav.dataset.page||'';nav.setAttribute('aria-label','Menu del sito');
    const listId='bf-menu-list-'+n,cur=ITEMS.find(i=>i[0]===page);
    const tg=document.createElement('button');tg.type='button';tg.className='bf-toggle';tg.setAttribute('aria-expanded','false');tg.setAttribute('aria-controls',listId);
    const lab=document.createElement('span');lab.className='bf-lab';if(cur){lab.innerHTML=pix(cur[0]);lab.append(document.createTextNode(cur[2]))}else lab.textContent='Menu';
    const ico=document.createElement('span');ico.className='bf-ico';ico.setAttribute('aria-hidden','true');ico.textContent='☰';
    const sr=document.createElement('span');sr.textContent='Menu';sr.style.cssText='position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)';
    tg.append(lab,sr,ico);
    const ul=document.createElement('ul');ul.id=listId;
    ITEMS.forEach(([id,href,label])=>{const li=document.createElement('li'),a=document.createElement('a');a.href=href;
      const i=document.createElement('span');i.setAttribute('aria-hidden','true');i.className='bf-ico-px';i.innerHTML=pix(id);a.append(i,document.createTextNode(label));
      if(id===page)a.setAttribute('aria-current','page');a.addEventListener('click',()=>set(false));li.append(a);ul.append(li)});
    function set(o){nav.classList.toggle('open',o);tg.setAttribute('aria-expanded',o);ico.textContent=o?'✕':'☰'}
    tg.addEventListener('click',()=>set(!nav.classList.contains('open')));
    document.addEventListener('click',e=>{if(!nav.contains(e.target))set(false)});
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){set(false);tg.focus()}});
    nav.textContent='';nav.append(tg,ul)}
  function run(){document.querySelectorAll('nav.bf-menu').forEach(build)}
  document.readyState==='loading'?document.addEventListener('DOMContentLoaded',run):run();
})();
