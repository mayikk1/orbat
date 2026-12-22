// ---------- ficha ----------
const card=document.getElementById('card');
card.addEventListener('click',e=>{
  const b=e.target.closest('[data-go]');if(b){select(b.dataset.go,true);return}
  const g=e.target.closest('[data-chart]');if(g){chartFrom(g.dataset.chart)}
});
function drawCard(){
  const u=byId[S.sel];if(!u)return;
  const path=[];let p=u.p&&byId[u.p];while(p){path.unshift(p);p=p.p&&byId[p.p]}
  const [et,ec]=estado(u);
  const ef=!window.NOESC&&escFile(u);
  card.innerHTML=`<div class="chead">${ef?`<a href="https://commons.wikimedia.org/wiki/File:${encodeURIComponent(ef)}" title="Escudo en Wikimedia Commons">${emb(u,72,'cesc-big')}</a>`:''}<span class="big">${sym(u,34)}</span></div><div><h2>${esc(u.n)}</h2><p class="path">${path.length?path.map(a=>`<button class="crumb" data-go="${a.id}">${esc(a.s)}</button>`).join(' › '):'Nivel superior'}</p>
  <p><b>Ubicación:</b> ${esc(((window.POS||{})[u.b+':'+u.s]||[])[2]?((window.POS||{})[u.b+':'+u.s][2]+', '):'')}${esc(u.c||'Por confirmar')}</p>
  <p><b>Fuente:</b> ${esc(u.src||'pendiente')} <span class="est ${ec}">${et}</span></p>
  ${u.note?`<p class="note">${esc(u.note)}</p>`:''}
  ${u.items.length?`<p><b>Dotación:</b></p><ul class="items">${u.items.map(i=>`<li>${esc(i)}</li>`).join('')}</ul>`:''}
  ${u.kids.length?`<p><b>Unidades subordinadas:</b> ${u.kids.length} <button class="btn" data-chart="${u.id}">Ver su gráfico ORBAT</button></p>`:`<p><button class="btn" data-chart="${u.p||u.id}">Ver en el gráfico ORBAT</button></p>`}</div>`;
}
// lista de una ciudad, anidada por dependencia
function drawCity(){
  const c=S.city,list=unitsAt(c),ids=new Set(list.map(u=>u.id));
  const up=u=>{let p=u.p;while(p&&!ids.has(p))p=byId[p].p;return p};
  const kids={};list.forEach(u=>{const p=up(u)||'_';(kids[p]=kids[p]||[]).push(u)});
  const item=u=>{const k=kids[u.id]||[];
    const btn=`<button class="go" data-go="${u.id}"><span class="sym">${sym(u,16)}</span>${esc(u.n)}</button>`;
    return k.length?`<li><details><summary>${btn}<span class="nk">${k.length}</span></summary><ul class="clist">${k.map(item).join('')}</ul></details></li>`:`<li>${btn}</li>`};
  card.innerHTML=`<div style="width:100%"><h2>${esc(c)}</h2><p class="path">${list.length} unidad${list.length>1?'es':''} con sede aquí. Despliega para ver las que dependen de cada una.</p><ul class="clist">${(kids._||[]).map(item).join('')}</ul></div>`;
}

// ---------- gráfico ORBAT ----------
const chartEl=document.getElementById('chart'),crumbs=document.getElementById('crumbs');
S.croot=roots[0].id;S.copen=new Set([roots[0].id]);S.view='chart';S.zoom=1;S.center=true;
function chartFrom(id){
  const u=byId[id];S.croot=u.kids.length?id:(u.p||id);S.copen.add(S.croot);
  S.center=true;setView('chart');
}
function cbox(u){
  const kv=u.kids.filter(visible),open=S.copen.has(u.id),[,ec]=estado(u);
  return `<div class="cbox ${u.b}${S.sel===u.id?' sel':''}${match(u)&&S.q?' hit':''}" data-id="${u.id}" tabindex="0">
    <span class="csym">${sym(u,24)}</span><span class="ctx"><b>${esc(u.s)}</b><span>${esc(u.n)}</span><small>${esc(u.c||'Sede por confirmar')}</small></span>
    ${emb(u,30,'cesc')}<i class="dot ${ec}"></i>${kv.length?`<button class="tg" data-tg="${u.id}" aria-label="${open?'Plegar':'Desplegar'}">${open?'−':'+'+kv.length}</button>`:''}</div>`;
}
// los dos primeros niveles se abren en horizontal; por debajo, en columna como en los ORBAT clásicos
function cnode(u,d){
  const kv=u.kids.filter(visible),open=S.copen.has(u.id)&&kv.length;
  if(!open) return `<li>${cbox(u)}</li>`;
  const horiz=d<1||(d<2&&kv.every(k=>k.kids.length));
  return `<li>${cbox(u)}<ul class="${horiz?'h':'v'}">${kv.map(k=>horiz?cnode(k,d+1):vnode(k)).join('')}</ul></li>`;
}
function vnode(u){
  const kv=u.kids.filter(visible),open=S.copen.has(u.id)&&kv.length;
  return `<li>${cbox(u)}${open?`<ul class="v">${kv.map(vnode).join('')}</ul>`:''}</li>`;
}
function drawChart(){
  if(S.view!=='chart')return;
  const r=byId[S.croot],path=[];let p=r.p&&byId[r.p];while(p){path.unshift(p);p=p.p&&byId[p.p]}
  crumbs.innerHTML=path.map(a=>`<button class="crumb" data-up="${a.id}">${esc(a.s)}</button>`).join(' › ')+(path.length?' › ':'')+`<b>${esc(r.s)}</b>`;
  chartEl.innerHTML=`<ul class="h root">${cnode(r,0)}</ul>`;
  chartEl.style.zoom=S.zoom;
  if(S.center){S.center=false;const b=chartEl.querySelector('ul.root>li>.cbox');if(b){const r=b.getBoundingClientRect(),w=cw.getBoundingClientRect();cw.scrollLeft+=r.left-w.left-(w.width-r.width)/2;cw.scrollTop=0}}
}
chartEl.addEventListener('click',e=>{
  const t=e.target.closest('[data-tg]');if(t){const id=t.dataset.tg;S.copen.has(id)?S.copen.delete(id):S.copen.add(id);drawChart();return}
  const b=e.target.closest('.cbox');if(b)select(b.dataset.id,true,true);
});
chartEl.addEventListener('dblclick',e=>{const b=e.target.closest('.cbox');if(b&&byId[b.dataset.id].kids.length){S.croot=b.dataset.id;S.copen.add(S.croot);S.center=true;drawChart()}});
crumbs.addEventListener('click',e=>{const b=e.target.closest('[data-up]');if(b){S.croot=b.dataset.up;S.copen.add(S.croot);S.center=true;drawChart()}});
document.getElementById('cexp').onclick=()=>{const add=u=>{if(u.kids.some(visible)){S.copen.add(u.id);u.kids.forEach(add)}};add(byId[S.croot]);drawChart()};
document.getElementById('ccol').onclick=()=>{S.copen=new Set([S.croot]);drawChart()};
document.getElementById('czin').onclick=()=>{S.zoom=Math.min(1.6,S.zoom+0.15);chartEl.style.zoom=S.zoom};
document.getElementById('czout').onclick=()=>{S.zoom=Math.max(0.4,S.zoom-0.15);chartEl.style.zoom=S.zoom};
// arrastrar para moverse por el gráfico
const cw=document.getElementById('chartwrap');let drag=null;
cw.addEventListener('pointerdown',e=>{if(e.target.closest('.cbox,button')||e.pointerType!=='mouse')return;drag=[e.clientX,e.clientY,cw.scrollLeft,cw.scrollTop];cw.classList.add('grab')});
addEventListener('pointermove',e=>{if(!drag)return;cw.scrollLeft=drag[2]-(e.clientX-drag[0]);cw.scrollTop=drag[3]-(e.clientY-drag[1])});
addEventListener('pointerup',()=>{drag=null;cw.classList.remove('grab')});

// ---------- pestañas ----------
const tabs=document.getElementById('tabs');
function setView(v){
  S.view=v;tabs.querySelectorAll('button').forEach(b=>b.setAttribute('aria-selected',b.dataset.v===v));
  document.getElementById('mapview').hidden=v!=='map';document.getElementById('chartview').hidden=v!=='chart';
  if(v==='map')mapShown();else drawChart();
}
tabs.addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(b){setView(b.dataset.v);try{history.replaceState(null,'',b.dataset.v==='map'?'#mapa':location.pathname+location.search)}catch(_){}}});

function select(id,fromCard,fromChart){
  S.sel=id;S.city=null;let p=byId[id].p;while(p){S.open.add(p);p=byId[p].p}
  if(S.view==='chart'&&!fromChart){const u=byId[id];const inChart=(()=>{let x=u;while(x){if(x.id===S.croot)return true;x=x.p&&byId[x.p]}return false})();
    if(!inChart||true){let q=u.p;while(q){S.copen.add(q);if(q===S.croot)break;q=byId[q].p} if(!inChart){S.croot=u.kids.length?u.id:(u.p||u.id);S.center=true}}}
  drawTree();drawDots();drawCard();drawChart();if(S.view==='map')flyTo(byId[id]);
  if(S.view==='chart'&&!fromChart){const b=chartEl.querySelector(`.cbox[data-id="${id}"]`);b&&b.scrollIntoView({block:'nearest',inline:'center'})}
  window.claude?.hot?.snapshot(()=>({sel:S.sel,open:[...S.open]}));
}

// ---------- filtros y búsqueda ----------
const chips=document.getElementById('chips');
chips.innerHTML=Object.entries(BR).map(([k,[n,v]])=>`<button class="chip" data-b="${k}" aria-pressed="true"><i style="background:var(${v})"></i>${n}</button>`).join('');
chips.addEventListener('click',e=>{const c=e.target.closest('.chip');if(!c)return;const b=c.dataset.b;S.off.has(b)?S.off.delete(b):S.off.add(b);c.setAttribute('aria-pressed',!S.off.has(b));drawTree();drawDots();drawChart()});
const qEl=document.getElementById('q'),resEl=document.getElementById('results');
const norm=t=>t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
function drawResults(){
  const q=norm(qEl.value.trim());
  if(q.length<2){resEl.hidden=true;resEl.innerHTML='';S.q='';drawChart();return}
  S.q=qEl.value.trim().toLowerCase();
  const hits=U.filter(u=>!S.off.has(u.b)&&norm(u.n+' '+u.s+' '+u.c+' '+u.items.join(' ')).includes(q)).slice(0,15);
  resEl.innerHTML=hits.length?hits.map(u=>`<li><button data-pick="${u.id}"><span class="sym">${sym(u,16)}</span>${emb(u,24,'resc')}<span>${esc(u.n)}<small>${esc(u.s)} · ${esc(u.c||'sede por confirmar')}${u.p?' · '+esc(byId[u.p].s):''}</small></span></button></li>`).join(''):'<li style="padding:8px;color:var(--mute)">Sin resultados</li>';
  resEl.hidden=false;drawChart();
}
function pick(id){qEl.value='';S.q='';resEl.hidden=true;select(id,false)}
qEl.addEventListener('input',drawResults);
qEl.addEventListener('keydown',e=>{if(e.key==='Enter'){const b=resEl.querySelector('[data-pick]');if(b){e.preventDefault();pick(b.dataset.pick)}}if(e.key==='Escape'){qEl.value='';drawResults()}});
resEl.addEventListener('click',e=>{const b=e.target.closest('[data-pick]');if(b)pick(b.dataset.pick)});
document.addEventListener('click',e=>{if(!e.target.closest('.sbox'))resEl.hidden=true});
document.getElementById('count').textContent=`${U.length} unidades · ${U.filter(u=>u.ok).length} verificadas · ${U.filter(u=>u.dud).length} dudosas`;

addEventListener('claude:export',e=>e.detail.setRows('#tree',U.map(u=>({Unidad:u.n,Abreviatura:u.s,Depende:u.p?byId[u.p].n:'',Ejército:BR[u.b][0],Ubicación:u.c,Fuente:u.src,Estado:estado(u)[0],Dotación:u.items.join('; ')}))));
const start=d=>{if(d&&d.sel&&byId[d.sel]){S.sel=d.sel;(d.open||[]).forEach(i=>S.open.add(i))}roots.forEach(r=>r.kids.forEach(k=>S.copen.add(k.id)));drawTree();drawMap();drawCard();setView(location.hash==='#mapa'?'map':'chart')};
addEventListener('hashchange',()=>setView(location.hash==='#mapa'?'map':'chart'));
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??{});
const redraw=()=>{for(const k in symCache)delete symCache[k];drawTree();drawCard();drawChart()};
matchMedia('(prefers-color-scheme: dark)').addEventListener('change',redraw);
addEventListener('tema',()=>{redraw();drawDots()});
new MutationObserver(redraw).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
}
