// Panel de colores: se abre añadiendo ?editar a la dirección
(()=>{
if(!/[?&]editar\b/.test(location.search)) return;
const VARS=[['Interfaz',[['--hd','Fondo del encabezado'],['--hdink','Título del encabezado'],['--hdsub','Subtítulo del encabezado'],['--olive','Línea y pestaña activa'],['--bg','Fondo de la página'],['--ui','Fondo de botones'],['--uiline','Borde de botones'],['--uiink','Texto de botones']]],
 ['Contenido',[['--panel','Fondo de paneles'],['--ink','Texto principal'],['--mute','Texto secundario'],['--line','Bordes'],['--cl','Líneas del gráfico'],['--grid','Cuadrícula'],['--acc','Selección']]],
 ['Ejércitos',[['--conj','Conjunto'],['--et','Tierra'],['--arm','Armada'],['--ea','Aire y Espacio'],['--ume','UME']]]];
const root=document.documentElement,KEY='orbat-tema';
const get=v=>getComputedStyle(root).getPropertyValue(v).trim();
const toHex=c=>{if(/^#[0-9a-f]{6}$/i.test(c))return c;const x=document.createElement('canvas').getContext('2d');x.fillStyle=c;return x.fillStyle};
let saved={};try{saved=JSON.parse(localStorage.getItem(KEY)||'{}')}catch(_){}
Object.entries(saved).forEach(([k,v])=>root.style.setProperty(k,v));
const st=document.createElement('style');st.textContent=`#tema{position:fixed;right:12px;bottom:12px;z-index:2000;width:300px;max-height:80vh;overflow:auto;background:#fff;color:#1f2226;border:2px solid #1f2226;font:13px "IBM Plex Mono",monospace;padding:10px}
#tema h3{margin:10px 0 4px;font:500 13px "IBM Plex Mono",monospace;text-transform:uppercase;letter-spacing:.05em}
#tema label{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:2px 0}
#tema input[type=color]{width:44px;height:28px;border:1px solid #999;padding:0;background:none;cursor:pointer}
#tema .b{display:flex;gap:6px;margin-top:10px;flex-wrap:wrap}#tema button{min-height:34px;padding:0 10px;border:1px solid #1f2226;background:#f2f2f2;cursor:pointer;font:inherit}
#tema textarea{width:100%;height:120px;margin-top:8px;font:11px monospace}#tema .x{float:right}`;
document.head.appendChild(st);
const p=document.createElement('div');p.id='tema';
p.innerHTML=`<button class="x" id="tx" aria-label="Cerrar panel">×</button><b>Colores</b>`+VARS.map(([g,l])=>`<h3>${g}</h3>`+l.map(([v,n])=>`<label>${n}<input type="color" data-v="${v}" value="${toHex(get(v))}"></label>`).join('')).join('')+
`<div class="b"><button id="tc">Copiar tema.css</button><button id="tr">Restablecer</button></div><p id="tm" aria-live="polite" style="margin:6px 0 0"></p><textarea id="tt" readonly hidden></textarea>`;
document.body.appendChild(p);
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(saved))}catch(_){}};
p.addEventListener('input',e=>{const v=e.target.dataset.v;if(!v)return;root.style.setProperty(v,e.target.value);saved[v]=e.target.value;save();dispatchEvent(new Event('tema'))});
const css=()=>':root{\n'+VARS.flatMap(([,l])=>l).map(([v,n])=>`  ${(v+":").padEnd(10)} ${toHex(get(v))};  /* ${n} */`).join('\n')+'\n}\n';
p.querySelector('#tc').onclick=async()=>{const t=css(),ta=p.querySelector('#tt');ta.value=t;ta.hidden=false;ta.select();
  try{await navigator.clipboard.writeText(t);p.querySelector('#tm').textContent='Copiado. Pégalo en el bloque :root de tema.css (o mándamelo).'}catch(_){p.querySelector('#tm').textContent='Selecciona el texto de abajo y cópialo.'}};
p.querySelector('#tr').onclick=()=>{saved={};save();VARS.flatMap(([,l])=>l).forEach(([v])=>root.style.removeProperty(v));p.querySelectorAll('input[type=color]').forEach(i=>i.value=toHex(get(i.dataset.v)));dispatchEvent(new Event('tema'))};
p.querySelector('#tx').onclick=()=>p.remove();
// ---- Ubicaciones: arrastra una unidad en el mapa y copia el resultado ----
const ub=document.createElement('div');ub.innerHTML=`<h3>Ubicaciones</h3><p style="margin:0 0 6px">En el mapa, arrastra una unidad a su base. Usa solo bases o acuartelamientos públicos.</p><p id="ubn" style="margin:0 0 4px"></p><ul id="ubl" style="margin:0;padding-left:16px;max-height:120px;overflow:auto"></ul><div class="b"><button id="ubc">Copiar ubicaciones.js</button><button id="ubd">Descartar posiciones</button></div><textarea id="ubt" readonly hidden></textarea>`;
p.insertBefore(ub,p.querySelector('.b'));
const r3=v=>Math.round(v*1000)/1000,UK='orbat-ubic';
let moved={};try{moved=JSON.parse(localStorage.getItem(UK)||'{}')}catch(_){}
const saveUb=()=>{try{localStorage.setItem(UK,JSON.stringify(moved))}catch(_){}};
const listUb=()=>{const n=Object.keys(moved).length;p.querySelector('#ubl').innerHTML=Object.entries(moved).map(([k,v])=>`<li>${k.replace(/[<>&]/g,'')}: ${v[0]}, ${v[1]}</li>`).join('');p.querySelector('#ubn').textContent=n?`${n} unidad${n>1?'es':''} movida${n>1?'s':''}, guardada${n>1?'s':''} en este navegador.`:'Ninguna unidad movida todavía.'};
addEventListener('mover',ev=>{const d=ev.detail;const prev=(window.POS||{})[d.key]||moved[d.key]||[];moved[d.key]=[r3(d.lat),r3(d.lng),prev[2]||''];saveUb();listUb()});
listUb();
p.querySelector('#ubd').onclick=()=>{if(!Object.keys(moved).length)return;moved={};saveUb();listUb();p.querySelector('#tm').textContent='Posiciones descartadas. Recarga la página para ver las originales.'};
p.querySelector('#ubc').onclick=async()=>{const all=Object.assign({},window.POS||{});Object.entries(moved).forEach(([k,v])=>{all[k]=[v[0],v[1],v[2]]});
  const t='// UBICACIONES DE ORBAT·FAS: "rama:ABREVIATURA": [latitud, longitud, "nombre público de la base"]\n// Solo bases o acuartelamientos públicos, redondeado a 3 decimales (unos 100 m).\nwindow.POS={\n'+Object.entries(all).map(([k,v])=>`  ${JSON.stringify(k)}: [${v[0]}, ${v[1]}, ${JSON.stringify(v[2]||'')}],`).join('\n')+'\n};\n';
  const ta=p.querySelector('#ubt');ta.value=t;ta.hidden=false;ta.select();
  try{await navigator.clipboard.writeText(t);p.querySelector('#tm').textContent='Ubicaciones copiadas. Pega el texto en ubicaciones.js (o mándamelo).'}catch(_){p.querySelector('#tm').textContent='Selecciona el texto y cópialo.'}};
})();
