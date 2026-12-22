// ---------- mapa (Leaflet, una marca por unidad, agrupadas al alejarse) ----------
const map=L.map('map',{zoomControl:true}).setView([40.2,-3.7],6);
const ignWMTS=(layer,fmt)=>`https://www.ign.es/wmts/${layer}?request=GetTile&service=WMTS&VERSION=1.0.0&Layer=${fmt}&Style=default&Format=image/jpeg&TileMatrixSet=GoogleMapsCompatible&TileMatrix={z}&TileRow={y}&TileCol={x}`;
const capas={
  'Mapa base (IGN)':L.tileLayer(ignWMTS('ign-base','IGNBaseTodo'),{maxZoom:17,attribution:'© <a href="https://www.ign.es/">Instituto Geográfico Nacional</a>'}),
  'Satélite (PNOA, IGN)':L.tileLayer(ignWMTS('pnoa-ma','OI.OrthoimageCoverage'),{maxZoom:19,attribution:'PNOA cedido por © <a href="https://www.scne.es/">Instituto Geográfico Nacional</a>'}),
  'Satélite mundial (Esri)':L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',{maxZoom:18,attribution:'Imágenes © Esri, Maxar, Earthstar Geographics'}),
  'Callejero (OpenStreetMap)':L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}),
};
capas['Mapa base (IGN)'].addTo(map);
L.control.layers(capas,null,{position:'topright'}).addTo(map);
L.control.scale({imperial:false}).addTo(map);
document.getElementById('zcan').onclick=()=>map.setView([28.3,-15.6],7);
document.getElementById('zesp').onclick=()=>map.setView([40.2,-3.7],6);

const cities={};U.forEach(u=>{if(u.c&&CITY[u.c])(cities[u.c]=cities[u.c]||[]).push(u)});
const unitsAt=c=>cities[c].filter(u=>!S.off.has(u.b));
const selCity=()=>S.sel&&byId[S.sel].c;
// varias unidades en la misma ciudad: se reparten en un pequeño círculo alrededor del punto
const EDIT=/[?&]editar\b/.test(location.search),POSX=Object.assign({},window.POS||{});
// en modo edición, recupera las posiciones guardadas en este navegador
if(EDIT){try{Object.assign(POSX,JSON.parse(localStorage.getItem('orbat-ubic')||'{}'))}catch(_){}}
const keyOf=u=>u.b+':'+u.s;
// posición base: la de ubicaciones.js si existe; si no, el centro de su ciudad
const base=u=>{const p=POSX[keyOf(u)];return p?[p[0],p[1]]:(u.c&&CITY[u.c]?CITY[u.c]:null)};
const pos={};{const grp={};U.forEach(u=>{const b=base(u);if(!b)return;const k=b.join();(grp[k]=grp[k]||[]).push(u)});
 Object.values(grp).forEach(g=>g.forEach((u,i)=>{const [la,lo]=base(u);if(g.length===1){pos[u.id]=[la,lo];return}const a=2*Math.PI*i/g.length,r=0.0012*Math.sqrt(g.length);pos[u.id]=[la+r*Math.sin(a),lo+r*Math.cos(a)/Math.cos(la*Math.PI/180)]}))}
const clusters=L.markerClusterGroup({showCoverageOnHover:false,maxClusterRadius:45,spiderfyOnMaxZoom:true,
  iconCreateFunction:c=>{const ms=c.getAllChildMarkers(),bs=[...new Set(ms.map(m=>m.options.b))],col=bs.length===1?css(BR[bs[0]][1]):'#2a2e1c',n=ms.length,sz=n<10?30:n<40?36:42;
    return L.divIcon({className:'clu',iconSize:[sz,sz],html:`<span style="background:${col}">${n}</span>`})}}).addTo(map);
const mk={};
function drawDots(){
  clusters.clearLayers();
  const add=[];
  U.forEach(u=>{if(!pos[u.id]||S.off.has(u.b))return;
    const on=u.id===S.sel,e=escFile(u);let html,w,h;
    if(e){w=h=on?44:32;html=emb(u,w,'mesc')}else{html=sym(u,on?26:20);w=+(html.match(/width="([\d.]+)"/)||[0,30])[1];h=+(html.match(/height="([\d.]+)"/)||[0,24])[1]}
    const m=L.marker(pos[u.id],{b:u.b,draggable:EDIT,title:`${u.s} · ${u.n}`,zIndexOffset:on?1000:0,icon:L.divIcon({className:'umk'+(e?' e':'')+(on?' on':''),iconSize:[w,h],html})});
    m.on('click',()=>select(u.id,false));m.on('dragend',e=>{const ll=e.target.getLatLng();pos[u.id]=[ll.lat,ll.lng];dispatchEvent(new CustomEvent('mover',{detail:{key:keyOf(u),name:u.n,lat:ll.lat,lng:ll.lng}}))});mk[u.id]=m;add.push(m)});
  clusters.addLayers(add);
}
function drawMap(){drawDots()}
window.__orbat={POSX,keyOf};
function flyTo(u){const m=mk[u.id];if(!m)return;if(map.getZoom()<10)map.flyTo(pos[u.id],10,{duration:.6});else clusters.zoomToShowLayer(m)}
let mapReady=false;
function mapShown(){map.invalidateSize();if(!mapReady){mapReady=true;map.setView([40.2,-3.7],6)}if(S.sel)flyTo(byId[S.sel])}
const coordEl=document.getElementById('coord');
const dms=(v,p,n)=>{const a=Math.abs(v),d=Math.floor(a),mi=Math.floor((a-d)*60),s=Math.round(((a-d)*60-mi)*60);return `${d}°${String(mi).padStart(2,'0')}'${String(s).padStart(2,'0')}"${v>=0?p:n}`};
map.on('mousemove',e=>{coordEl.textContent=`${dms(e.latlng.lat,'N','S')}  ${dms(e.latlng.lng,'E','W')}`});
map.on('mouseout',()=>{coordEl.textContent=''});

